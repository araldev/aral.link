import z from "zod"
import type { urlCustomCodeSchema, urlSchema } from "../utils/valitators"

export type Url = z.infer<typeof urlSchema>
export type CustomCode = z.infer<typeof urlCustomCodeSchema>

export interface UrlObject {
  id: number
  originalUrl: Url
  customCode?: CustomCode | null
  shortUrl: Url
}

export type PrismaUrlObject = Omit<UrlObject, 'id'> & { idUrl: number, idUser:number | null }

export type InputUrlObject = Omit<UrlObject, 'id'> 

export interface IDataBaseClient {
  create(shortUrl: InputUrlObject): Promise<UrlObject>;
  findUnique(args: { where: { shortUrl: string } }): Promise<UrlObject | null>;
  findMany(args: { where: { userId: number } }): Promise<UrlObject[]>;
  update(args: { where: { id: number }; data: Partial<UrlObject> }): Promise<UrlObject>;
  delete(args: { where: { id: number } }): Promise<void>;
}

export interface ShortUrlRepositoryDto {
  createShortUrl(originalUrl: Url, customCode?: CustomCode): Promise<UrlObject>
  getOriginalUrl(shortUrl: Url): Promise<Url | null>
  findAllUrlsByUserId(userId: number): Promise<UrlObject[]>
  updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject>
  deleteUrlById(id: number): Promise<void>
}

export interface ShortUrlServiceDto {
  createShortUrl(originalUrl: Url, customCode?: CustomCode): Promise<UrlObject | undefined>
  getOriginalUrl(shortUrl: Url): Promise<Url | null>
  findAllUrlsByUserId(userId: number): Promise<UrlObject[]>
  updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject>
  deleteUrlById(id: number): Promise<void>
}

export interface ShortUrlControllerDto {
  createShortUrl(originalUrl: Url, customCode?: CustomCode): Promise<UrlObject | undefined>
  getOriginalUrl(shortUrl: Url): Promise<Url | null>
  findAllUrlsByUserId(userId: number): Promise<UrlObject[]>
  updateUrlById(id: number, data: Partial<UrlObject>): Promise<UrlObject>
  deleteUrlById(id: number): Promise<void>
}