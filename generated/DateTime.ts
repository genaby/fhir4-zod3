import { z } from 'zod'

export type TDateTime = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDateTime extends z.ZodType<TDateTime> {
  get typeName(): 'DateTime'
}

export const ZDateTime = z
  .string()
  .regex(
    new RegExp(
      '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
    )
  )
  .describe(
    'A date, date-time or partial date (e.g. just year or year + month).  If hours and minutes are specified, a time zone SHALL be populated. The format is a union of the schema types gYear, gYearMonth, date and dateTime. Seconds must be provided due to schema type constraints but may be zero-filled and may be ignored.                 Dates SHALL be valid dates.'
  )
export const DateTime = ZDateTime as unknown as IDateTime

Object.defineProperty(DateTime, 'typeName', {
  get: () => 'DateTime',
  enumerable: true,
  configurable: true,
})
