import express from 'express'
import { PrismaClient } from '../prisma/generated'
import { PrismaLibSQL } from '@prisma/adapter-libsql'
import 'dotenv/config'

const PORT = process.env.PORT || 1234

const connectionString = `${process.env.TURSO_DB_URL}`
const authToken = `${process.env.TURSO_AUTH_TOKEN}`

const adapter = new PrismaLibSQL({
  url: connectionString,
  authToken,
})
const prisma = new PrismaClient({ adapter })

const app = express()

app.post('./shorturl', (req, res) => {
  const {url} = req.body

  res.send({message: 'successful'})
})

const server = app.listen(PORT, () => {
  console.log(`✅Servidor iniciado en http://localhost:${PORT}`)
})