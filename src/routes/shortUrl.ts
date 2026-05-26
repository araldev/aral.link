import { Router } from 'express'
import type { Request, Response } from 'express'
import type { ShortUrlController } from '../controllers/shortUrl'
export class ShortUrlRouter {
  private router: Router
  constructor(private controller: ShortUrlController) {
    this.router = Router()
    this.setupRoutes()
  }
  private setupRoutes(): void {
    this.router.post('/short', async (req: Request, res: Response) => {
      const { url, customCode } = req.body
      const result = await this.controller.createShortUrl(url, customCode)
      res.status(201).send({ shortUrl: result?.shortUrl })
    })
    this.router.get('/:shortUrl', async (req: Request, res: Response) => {
      const shortUrlParam = req.params.shortUrl
      if (typeof shortUrlParam !== 'string') {
        res.status(400).send({ error: 'invalid short url' })
        return
      }
      const original = await this.controller.getOriginalUrl(shortUrlParam)
      if (!original) {
        res.status(404).send({ error: 'URL not found' })
        return
      }
      res.redirect(301, original)
    })
  }
  getRouter(): Router {
    return this.router
  }
}