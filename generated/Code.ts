import { z } from 'zod'

export type TCode = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICode extends z.ZodType<TCode> {
  get typeName(): 'Code'
}

export const ZCode = z
  .string()
  .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
  .describe(
    'A string which has at least one character and no leading or trailing whitespace and where there is no whitespace other than single spaces in the contents'
  )
export const Code = ZCode as unknown as ICode

Object.defineProperty(Code, 'typeName', {
  get: () => 'Code',
  enumerable: true,
  configurable: true,
})
