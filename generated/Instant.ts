import { z } from 'zod'

export type TInstant = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInstant extends z.ZodType<TInstant> {
  get typeName(): 'Instant'
}

export const ZInstant = z
  .string()
  .regex(
    new RegExp(
      '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
    )
  )
  .describe('An instant in time - known at least to the second')
export const Instant = ZInstant as unknown as IInstant

Object.defineProperty(Instant, 'typeName', {
  get: () => 'Instant',
  enumerable: true,
  configurable: true,
})
