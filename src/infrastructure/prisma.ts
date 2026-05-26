import { Prisma } from '../../prisma/generated'
import { PrismaClient } from "../../prisma/generated/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import type { IDataBaseClient, PrismaUrlObject, Url, UrlObject } from '../models/shortUrl';

const { PrismaClientKnownRequestError } = Prisma

export function isUniqueConstraintError(err: unknown): boolean {
  return err instanceof PrismaClientKnownRequestError && err.code === 'P2002'
}

const adapter = new PrismaLibSQL({
  url: `${process.env.TURSO_DB_URL}`,
  authToken: `${process.env.TURSO_AUTH_TOKEN}`,
});

export const prismaCLient = new PrismaClient({ adapter });

export class PrismaAdapter implements IDataBaseClient {
  private client: PrismaClient

  constructor(client: PrismaClient) {
    this.client = client
  }

  private static mapUrlObjectIntoUrlThatPrismaExpects(urlObject: Omit<UrlObject, 'id'>) {
    return {
      originalUrl: urlObject.originalUrl,
      shortUrl: urlObject.shortUrl,
      customCode: urlObject.customCode ?? null,
    }
  }
  private static mapUrlThatPrismaReturnsIntoUrlObject(urlObject: PrismaUrlObject): UrlObject {
    return {
      id: urlObject.idUrl,
      originalUrl: urlObject.originalUrl,
      shortUrl: urlObject.shortUrl,
      customCode: urlObject.customCode ?? undefined,
    }
  }

  async create(urlObject: Omit<UrlObject, 'id'>) {
    const result = await this.client.url.create({
      data: PrismaAdapter.mapUrlObjectIntoUrlThatPrismaExpects(urlObject)
    })
    return PrismaAdapter.mapUrlThatPrismaReturnsIntoUrlObject(result)
  }

  async findUnique(args: { where: { shortUrl: Url } }) {
    const result = await this.client.url.findUnique({
      where: { shortUrl: args.where.shortUrl }
    })

    if (!result) return null

    return PrismaAdapter.mapUrlThatPrismaReturnsIntoUrlObject(result)
  }

  async findMany(args: { where: { userId: number } }) {
    const results = await this.client.url.findMany({
      where: { idUser: args.where.userId }
    })
    return results.map(PrismaAdapter.mapUrlThatPrismaReturnsIntoUrlObject)
  }

  async update(args: { where: { id: number }, data: Partial<UrlObject> }) {
    const { customCode, originalUrl, shortUrl } = args.data
    const result = await this.client.url.update({
      where: { idUrl: args.where.id },
      data: {
        ...(originalUrl !== undefined && { originalUrl }),
        ...(shortUrl !== undefined && { shortUrl }),
        ...(customCode !== undefined && { customCode: customCode ?? null }),
      }
    })
    return PrismaAdapter.mapUrlThatPrismaReturnsIntoUrlObject(result)
  }

  async delete(args: { where: { id: number } }) {
    await this.client.url.delete({ where: { idUrl: args.where.id } })
  }
}

export const prismaAdapter = new PrismaAdapter(prismaCLient)
