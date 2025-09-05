import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'

export type TRatio = {
  id?: string
  extension?: Array<TExtension>
  numerator?: TQuantity
  denominator?: TQuantity
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRatio extends z.ZodType<TRatio> {
  get typeName(): 'Ratio'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRatio = z.lazy(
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
        numerator: Quantity.optional(),
        denominator: Quantity.optional(),
      })
      .passthrough()
      .describe(
        'A relationship of two Quantity values - expressed as a numerator and a denominator.'
      )
  )
)
export const Ratio = ZRatio as unknown as IRatio

Object.defineProperty(Ratio, 'typeName', {
  get: () => 'Ratio',
  enumerable: true,
  configurable: true,
})
