import { z } from 'zod'

export type TDate = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDate extends z.ZodType<TDate> {
  get typeName(): 'Date'
}

export const ZDate = z
  .string()
  .regex(
    new RegExp(
      '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
    )
  )
  .describe(
    'A date or partial date (e.g. just year or year + month). There is no time zone. The format is a union of the schema types gYear, gYearMonth and date.  Dates SHALL be valid dates.'
  )
export const Date = ZDate as unknown as IDate

Object.defineProperty(Date, 'typeName', {
  get: () => 'Date',
  enumerable: true,
  configurable: true,
})
