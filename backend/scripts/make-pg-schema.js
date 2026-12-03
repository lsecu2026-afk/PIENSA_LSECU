// Genera prisma/schema.postgres.prisma a partir de prisma/schema.prisma (el de desarrollo, con SQLite),
// cambiando solo el proveedor de la base de datos. Así hay un único esquema que mantener.
const fs = require('fs')
const path = require('path')

const src = path.join(__dirname, '..', 'prisma', 'schema.prisma')
const out = path.join(__dirname, '..', 'prisma', 'schema.postgres.prisma')

const text = fs.readFileSync(src, 'utf8')
if (!/provider\s*=\s*"sqlite"/.test(text)) throw new Error('schema.prisma debe usar provider = "sqlite" (es el esquema de desarrollo).')

fs.writeFileSync(out, '// ARCHIVO GENERADO por scripts/make-pg-schema.js. No lo edites: cambia schema.prisma.\n' + text.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"'))
console.log('Generado prisma/schema.postgres.prisma')
