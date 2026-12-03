import { HttpException, HttpStatus, Injectable, OnModuleDestroy } from '@nestjs/common'

// Límite de intentos de login FALLIDOS. Los aciertos no cuentan: en una clase, 25 niños que entran
// a la vez desde la misma IP de la escuela no deben bloquearse entre sí.
//
//  - por IP y usuario: LOGIN_FAIL_LIMIT_USER fallos por minuto (por defecto 5). Frena adivinar la clave de una cuenta.
//  - por IP en total:  LOGIN_FAIL_LIMIT_IP fallos por minuto (por defecto 40). Frena probar muchos usuarios.
//    Es alto a propósito: niños de 5 a 7 años se equivocan mucho al escribir y comparten la IP de la escuela.
//
// Los contadores viven en la memoria de la API (con una sola réplica es suficiente). Si se reinicia la API
// o se usan varias réplicas, cada una cuenta por separado.
const WINDOW_MS = 60_000
const MAX_KEYS = 20_000

@Injectable()
export class LoginAttemptsService implements OnModuleDestroy {
  private readonly maxPerUser = Number(process.env.LOGIN_FAIL_LIMIT_USER) || 5
  private readonly maxPerIp = Number(process.env.LOGIN_FAIL_LIMIT_IP) || 40
  private readonly fails = new Map<string, number[]>()
  private readonly timer = setInterval(() => this.sweep(), WINDOW_MS)

  constructor() {
    this.timer.unref() // no impide que la API se cierre
  }

  onModuleDestroy() {
    clearInterval(this.timer)
  }

  private keys(ip: string, username: string) {
    return { ipKey: `ip:${ip}`, userKey: `u:${ip}|${username.trim().toLowerCase().slice(0, 60)}` }
  }

  // Fallos de esa clave dentro del último minuto
  private recent(key: string) {
    const now = Date.now()
    const list = (this.fails.get(key) || []).filter((t) => now - t < WINDOW_MS)
    if (list.length) this.fails.set(key, list)
    else this.fails.delete(key)
    return list
  }

  // Se llama ANTES de revisar la contraseña. Si ya está bloqueado, ni siquiera se comprueba (aunque sea la correcta).
  assertAllowed(ip: string, username: string) {
    const { ipKey, userKey } = this.keys(ip, username)
    if (this.recent(ipKey).length >= this.maxPerIp || this.recent(userKey).length >= this.maxPerUser) {
      throw new HttpException('Demasiados intentos fallidos. Espera un minuto e inténtalo de nuevo.', HttpStatus.TOO_MANY_REQUESTS)
    }
  }

  recordFailure(ip: string, username: string) {
    const { ipKey, userKey } = this.keys(ip, username)
    const now = Date.now()
    for (const k of [ipKey, userKey]) this.fails.set(k, [...this.recent(k), now])
    // Si alguien manda miles de usuarios distintos para llenar la memoria, se descartan los más viejos
    if (this.fails.size > MAX_KEYS) this.sweep(true)
  }

  // Un acierto reinicia el contador de ese usuario en esa IP (el de la IP en total se va solo con el minuto)
  clear(ip: string, username: string) {
    this.fails.delete(this.keys(ip, username).userKey)
  }

  private sweep(force = false) {
    for (const k of [...this.fails.keys()]) this.recent(k)
    if (force && this.fails.size > MAX_KEYS) {
      const excess = this.fails.size - MAX_KEYS
      for (const k of [...this.fails.keys()].slice(0, excess)) this.fails.delete(k)
    }
  }
}
