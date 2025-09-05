import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'

export type TObservationDefinitionQuantitativeDetails = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  customaryUnit?: TCodeableConcept
  unit?: TCodeableConcept
  conversionFactor?: number
  _conversionFactor?: TElement
  decimalPrecision?: number
  _decimalPrecision?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IObservationDefinitionQuantitativeDetails
  extends z.ZodType<TObservationDefinitionQuantitativeDetails> {
  get typeName(): 'ObservationDefinitionQuantitativeDetails'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZObservationDefinitionQuantitativeDetails = z.lazy(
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
        customaryUnit: CodeableConcept.optional(),
        unit: CodeableConcept.optional(),
        conversionFactor: z.number().optional(),
        _conversionFactor: Element.optional(),
        decimalPrecision: z.number().int().optional(),
        _decimalPrecision: Element.optional(),
      })
      .passthrough()
      .describe(
        'Set of definitional characteristics for a kind of observation or measurement produced or consumed by an orderable health care service.'
      )
  )
)
export const ObservationDefinitionQuantitativeDetails =
  ZObservationDefinitionQuantitativeDetails as unknown as IObservationDefinitionQuantitativeDetails

Object.defineProperty(ObservationDefinitionQuantitativeDetails, 'typeName', {
  get: () => 'ObservationDefinitionQuantitativeDetails',
  enumerable: true,
  configurable: true,
})
