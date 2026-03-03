import { createServer} from 'node:http'
import { uptime } from 'node:process'
import { json } from 'node:stream/consumers'
import { randomUUID } from 'node:crypto'

process.loadEnvFile()
const port = process.env.PORT ?? 3000

function sendJson(res, statusCode, data){
res.statusCode = statusCode
res.setHeader('Content-Type', 'application/json; charset=utf-8')
res.end(JSON.stringify(data))
}

let users = [
  {id: 1, name: 'julian'},
  {id: 2, name: 'vero'},
]

const server = createServer( async (req, res) => {
  const { method, url} = req
  const [ pathname, queryString ] = url.split('?')
  const searchParams = new URLSearchParams(queryString)
  console.log(queryString)
  console.log('Recived request', method, pathname)
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')

  // if (req.method !== 'GET'){
  //   return sendJson(res, 405, {error: 'method not supported'})
  // }

  if (req.method === 'GET') {
    if (pathname === '/') {
      return res.end('Hola desde Node nuevo 😊')
    }

    if (pathname === '/users') {

      if (
        Number.isNaN(Number(searchParams.get('limit'))) ||
        Number.isNaN(Number(searchParams.get('offset')))
      ) {
        return sendJson(res, 400, {"error": "Offset and limit must be numbers"})
      }

      const limit = Number(searchParams.get('limit')) || users.length
      const offset = Number(searchParams.get('offset')) || 0
      const paginatedUsers = users.slice(offset, offset + limit)
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      return sendJson(res, 200, paginatedUsers)
    }
  }

  if (method === 'POST') {
    if (pathname === '/users') {
      const body = await json(req)

      if (!body || !body.name) {
        return sendJson(res, 400, {"message": "el nombre es requerido"} )
      }

      const newUser = {
        id: randomUUID(),
        name: body.name
      }
      console.log(newUser)

      users.push(newUser)
      console.log(users)
      return sendJson(res, 200, {"message": "usuario creado"} )
    }
  }


    if (pathname === '/health') {
    return sendJson(res, 200, {status: 'ok', uptime: process.uptime})
  }

  res.statusCode = 404
  return sendJson(res, 404, 'Not found')
})

server.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`)
})