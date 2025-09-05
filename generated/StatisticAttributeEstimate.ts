import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Annotation, type TAnnotation } from './Annotation'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import {
  StatisticAttributeEstimate1,
  type TStatisticAttributeEstimate1,
} from './StatisticAttributeEstimate1'

export type TStatisticAttributeEstimate = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  description?: string
  _description?: TElement
  note?: Array<TAnnotation>
  type?: TCodeableConcept
  quantity?: TQuantity
  level?: number
  _level?: TElement
  range?: TRange
  attributeEstimate?: Array<TStatisticAttributeEstimate1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStatisticAttributeEstimate
  extends z.ZodType<TStatisticAttributeEstimate> {
  get typeName(): 'StatisticAttributeEstimate'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStatisticAttributeEstimate = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        note: z
          .array(Annotation)
          .describe('Footnote or explanatory note about the estimate.')
          .optional(),
        type: CodeableConcept.optional(),
        quantity: Quantity.optional(),
        level: z.number().optional(),
        _level: Element.optional(),
        range: Range.optional(),
        attributeEstimate: z
          .array(StatisticAttributeEstimate1)
          .describe(
            'A nested attribute estimate; which is the attribute estimate of an attribute estimate.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A fact or piece of data from a  study of a large quantity of numerical data.  A mathematical or quantified characteristic of a group of observations.'
      )
  )
)
export const StatisticAttributeEstimate =
  ZStatisticAttributeEstimate as unknown as IStatisticAttributeEstimate

Object.defineProperty(StatisticAttributeEstimate, 'typeName', {
  get: () => 'StatisticAttributeEstimate',
  enumerable: true,
  configurable: true,
})
