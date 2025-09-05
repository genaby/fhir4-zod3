import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'

export type TRange = {
  id?: string
  extension?: Array<TExtension>
  low?: TQuantity
  high?: TQuantity
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRange extends z.ZodType<TRange> {
  get typeName(): 'Range'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRange = z.lazy(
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
        low: Quantity.optional(),
        high: Quantity.optional(),
      })
      .passthrough()
      .describe('A set of ordered Quantities defined by a low and high limit.')
  )
)
export const Range = ZRange as unknown as IRange

Object.defineProperty(Range, 'typeName', {
  get: () => 'Range',
  enumerable: true,
  configurable: true,
})
