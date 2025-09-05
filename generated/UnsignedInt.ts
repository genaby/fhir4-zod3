import { z } from 'zod'

export type TUnsignedInt = number
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IUnsignedInt extends z.ZodType<TUnsignedInt> {
  get typeName(): 'UnsignedInt'
}

export const ZUnsignedInt = z
  .number()
  .describe('An integer with a value that is not negative (e.g. >= 0)')
export const UnsignedInt = ZUnsignedInt as unknown as IUnsignedInt

Object.defineProperty(UnsignedInt, 'typeName', {
  get: () => 'UnsignedInt',
  enumerable: true,
  configurable: true,
})
