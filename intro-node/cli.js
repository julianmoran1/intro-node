import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

console.log(process.argv)

const args = process.argv.slice(2)
console.log(args)

// 1. recuperar la carpeta a listar
const dir = process.argv[2] ?? '.'

// leer los nombres de los archivos
const files = await readdir(dir)
console.log(files)

// formateo
const formatBytes = (size) => {
  if (size < 1024) return `${size} B`
  return `${(size / 1024).toFixed(2)} KB`
}


// recuperar la información de cada archivo
const entries = await Promise.all(
  files.map(async (name) => {
    const fullPath = join(dir, name)
    const info = await stat(fullPath)

    return {
      name,
      isDir: info.isDirectory(),
      size: formatBytes(info.size)
    }
  })
)

for (const entry of entries) {
  // renderizar la información
  const icon = entry.isDir ? 'DIR'.padEnd(5) : 'FILE'.padEnd(5) // '' : '📄'
  const size = entry.isDir ? '-' : entry.size
  console.log(`${icon} - ${entry.name.padEnd(15)} ${size}`)
}

// mejoras
// 1. que aparezcan primero las carpetas
// 2. que aparezcan en orden alfabético

