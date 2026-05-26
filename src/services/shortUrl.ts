import { UrlError } from "../errors/urlError";
import { isUniqueConstraintError } from "../infrastructure/prisma";
import type { CustomCode, ShortUrlRepositoryDto, ShortUrlServiceDto, Url, UrlObject } from "../models/shortUrl";

export class ShortUrlService implements ShortUrlServiceDto {
   private shortUrlRepository: ShortUrlRepositoryDto
    private MAX_RETRIES = 5
  
    constructor (shortUrlRepository: ShortUrlRepositoryDto) {
      this.shortUrlRepository = shortUrlRepository;
    }
    
    async createShortUrl(originalUrl: Url, customCode?: CustomCode) {
      // validaciones con zod

      for (let attempt = 0; attempt < this.MAX_RETRIES; attempt++) {
        try {
          return await this.shortUrlRepository.createShortUrl(
            originalUrl,
            customCode
          )
        } catch (error) {
          if(isUniqueConstraintError(error)) continue

          throw new UrlError('Error creating short URL')
        }
      }
        
      throw new UrlError('Could not generate unique code after retries')
    }
    getOriginalUrl(shortUrl: Url): Promise<Url | null> {
      throw new Error("Method not implemented.");
    }
    updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject> {
      throw new Error("Method not implemented.");
    }
    findAllUrlsByUserId(userId: number): Promise<UrlObject[]> {
      throw new Error("Method not implemented.");
    }
    deleteUrlById(id: number): Promise<void> {
      throw new Error("Method not implemented.");
    }
}