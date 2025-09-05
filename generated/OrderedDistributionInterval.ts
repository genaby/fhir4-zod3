import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Statistic, type TStatistic } from './Statistic'

export type TOrderedDistributionInterval = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  rankOrder?: number
  _rankOrder?: TElement
  intervalStatistic?: Array<TStatistic>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOrderedDistributionInterval
  extends z.ZodType<TOrderedDistributionInterval> {
  get typeName(): 'OrderedDistributionInterval'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOrderedDistributionInterval = z.lazy(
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
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        rankOrder: z.number().int().optional(),
        _rankOrder: Element.optional(),
        intervalStatistic: z
          .array(Statistic)
          .describe(
            'Values and parameters for a single statistic related to the interval.'
          )
          .optional(),
      })
      .passthrough()
      .describe('An ordered list (distribution) of statistics.')
  )
)
export const OrderedDistributionInterval =
  ZOrderedDistributionInterval as unknown as IOrderedDistributionInterval

Object.defineProperty(OrderedDistributionInterval, 'typeName', {
  get: () => 'OrderedDistributionInterval',
  enumerable: true,
  configurable: true,
})
