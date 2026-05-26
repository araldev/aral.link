import type { Request, Response } from 'express'
import type { CustomCode, ShortUrlControllerDto, Url, UrlObject } from '../models/shortUrl'
import type { ShortUrlService } from '../services/shortUrl'


export class ShortUrlController implements ShortUrlControllerDto {
  private urlSrvice: ShortUrlService

  constructor(urlService: ShortUrlService) {
    this.urlSrvice = urlService
  }
  createShortUrl(originalUrl: Url, customCode?: CustomCode): Promise<UrlObject | undefined> {
    throw new Error('Method not implemented.')
  }
  getOriginalUrl(shortUrl: Url): Promise<Url | null> {
    throw new Error('Method not implemented.')
  }
  findAllUrlsByUserId(userId: number): Promise<UrlObject[]> {
    throw new Error('Method not implemented.')
  }
  updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject> {
    throw new Error('Method not implemented.')
  }
  deleteUrlById(id: number): Promise<void> {
    throw new Error('Method not implemented.')
  }
}
