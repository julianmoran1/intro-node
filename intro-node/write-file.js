import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const route = join('output','files', 'documents')
await mkdir(route, { recursive: true })

const content = await readFile('archivo.txt', 'utf-8')
console.log(content)

const upperContent = content.toUpperCase()
const filepath = join(route, 'archivo-uppercase.txt' )
await writeFile(filepath, upperContent)
console.log('nuevo archivo con contenido en mayúsculas creado')
