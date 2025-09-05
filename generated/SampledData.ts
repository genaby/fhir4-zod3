import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'

export type TSampledData = {
  id?: string
  extension?: Array<TExtension>
  origin: TQuantity
  period?: number
  _period?: TElement
  factor?: number
  _factor?: TElement
  lowerLimit?: number
  _lowerLimit?: TElement
  upperLimit?: number
  _upperLimit?: TElement
  dimensions?: number
  _dimensions?: TElement
  data?: string
  _data?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISampledData extends z.ZodType<TSampledData> {
  get typeName(): 'SampledData'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSampledData = z.lazy(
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
        origin: Quantity,
        period: z.number().optional(),
        _period: Element.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        lowerLimit: z.number().optional(),
        _lowerLimit: Element.optional(),
        upperLimit: z.number().optional(),
        _upperLimit: Element.optional(),
        dimensions: z.number().positive().optional(),
        _dimensions: Element.optional(),
        data: z.string().optional(),
        _data: Element.optional(),
      })
      .passthrough()
      .describe(
        'A series of measurements taken by a device, with upper and lower limits. There may be more than one dimension in the data.'
      )
  )
)
export const SampledData = ZSampledData as unknown as ISampledData

Object.defineProperty(SampledData, 'typeName', {
  get: () => 'SampledData',
  enumerable: true,
  configurable: true,
})
