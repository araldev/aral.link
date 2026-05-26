import type { CustomCode, IDataBaseClient, UrlObject, ShortUrlRepositoryDto, Url } from "../models/shortUrl";

export class ShortUrlRepository implements ShortUrlRepositoryDto{
  private clientRepository
  private MAX_RETRIES = 5

  constructor (clientRepository: IDataBaseClient) {
    this.clientRepository = clientRepository;
  }
  
  async createShortUrl(originalUrl: Url, customCode?: CustomCode) {
      return this.clientRepository.create({
        originalUrl,
        customCode,
        shortUrl: "",
      })
  }
  async getOriginalUrl(shortUrl: Url) {
    const result = await this.clientRepository.findUnique({ where: { shortUrl } })
    return result?.originalUrl ?? null
  }
  updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject> {
    return this.clientRepository.update({ where: { id }, data })
  }
  findAllUrlsByUserId(userId: number): Promise<UrlObject[]> {
    return this.clientRepository.findMany({ where: { userId } })
  }
  deleteUrlById(id: number): Promise<void> {
    return this.clientRepository.delete({ where: { id } })
  }
}