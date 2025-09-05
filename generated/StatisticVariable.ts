import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'

export type TStatisticVariable = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  variableDefinition: TReference
  handling?: TCode
  _handling?: TElement
  valueCategory?: Array<TCodeableConcept>
  valueQuantity?: Array<TQuantity>
  valueRange?: Array<TRange>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStatisticVariable extends z.ZodType<TStatisticVariable> {
  get typeName(): 'StatisticVariable'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStatisticVariable = z.lazy(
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
        variableDefinition: Reference,
        handling: Code.optional(),
        _handling: Element.optional(),
        valueCategory: z
          .array(CodeableConcept)
          .describe(
            'Description for grouping of ordinal or polychotomous variables.'
          )
          .optional(),
        valueQuantity: z
          .array(Quantity)
          .describe(
            'Discrete value for grouping of ordinal or polychotomous variables.'
          )
          .optional(),
        valueRange: z
          .array(Range)
          .describe(
            'Range of values for grouping of ordinal or polychotomous variables.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A fact or piece of data from a  study of a large quantity of numerical data.  A mathematical or quantified characteristic of a group of observations.'
      )
  )
)
export const StatisticVariable =
  ZStatisticVariable as unknown as IStatisticVariable

Object.defineProperty(StatisticVariable, 'typeName', {
  get: () => 'StatisticVariable',
  enumerable: true,
  configurable: true,
})
