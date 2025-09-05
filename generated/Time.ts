import { z } from 'zod'

export type TTime = string
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITime extends z.ZodType<TTime> {
  get typeName(): 'Time'
}

export const ZTime = z
  .string()
  .regex(
    new RegExp('^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$')
  )
  .describe('A time during the day, with no date specified')
export const Time = ZTime as unknown as ITime

Object.defineProperty(Time, 'typeName', {
  get: () => 'Time',
  enumerable: true,
  configurable: true,
})
