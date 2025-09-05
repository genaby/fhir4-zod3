import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'

export type TPeriod = {
  id?: string
  extension?: Array<TExtension>
  start?: TDateTime
  _start?: TElement
  end?: TDateTime
  _end?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPeriod extends z.ZodType<TPeriod> {
  get typeName(): 'Period'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPeriod = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        start: DateTime.optional(),
        _start: Element.optional(),
        end: DateTime.optional(),
        _end: Element.optional(),
      })
      .passthrough()
      .describe(
        'A time period defined by a start and end date and optionally time.'
      )
  )
)
export const Period = ZPeriod as unknown as IPeriod

Object.defineProperty(Period, 'typeName', {
  get: () => 'Period',
  enumerable: true,
  configurable: true,
})
