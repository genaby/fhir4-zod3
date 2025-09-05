import { z } from 'zod'

export type TId = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IId extends z.ZodType<TId> {
  get typeName(): 'Id'
}

export const ZId = z
  .string()
  .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
  .describe(
    'Any combination of letters, numerals, "-" and ".", with a length limit of 64 characters.  (This might be an integer, an unprefixed OID, UUID or any other identifier pattern that meets these constraints.)  Ids are case-insensitive.'
  )
export const Id = ZId as unknown as IId

Object.defineProperty(Id, 'typeName', {
  get: () => 'Id',
  enumerable: true,
  configurable: true,
})
