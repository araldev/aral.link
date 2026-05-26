import express from 'express'
import 'dotenv/config'
import { ShortUrlRouter } from './routes/shortUrl'
import { ShortUrlController } from './controllers/shortUrl'
import { ShortUrlService } from './services/shortUrl'
import { ShortUrlRepository } from './repositories/shortUrl'
import { prismaAdapter } from './infrastructure/prisma'

const PORT = process.env.PORT || 1234

const adapter = prismaAdapter
const shortUrlRepository = new ShortUrlRepository(adapter)
const shortUrlService = new ShortUrlService(shortUrlRepository)
const shortUrlController = new ShortUrlController(shortUrlService)
const shortUrlRouter = new ShortUrlRouter(shortUrlController)

const app = express()
app.use(express.json())

app.use('/url', shortUrlRouter.getRouter())

const server = app.listen(PORT, () => {
  console.log(`✅Servidor iniciado en http://localhost:${PORT}`)
})