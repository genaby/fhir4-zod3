import { z } from 'zod'

export type TUri = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IUri extends z.ZodType<TUri> {
  get typeName(): 'Uri'
}

export const ZUri = z
  .string()
  .regex(new RegExp('^\\S*$'))
  .describe('String of characters used to identify a name or a resource')
export const Uri = ZUri as unknown as IUri

Object.defineProperty(Uri, 'typeName', {
  get: () => 'Uri',
  enumerable: true,
  configurable: true,
})
