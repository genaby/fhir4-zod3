import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Range, type TRange } from './Range'
import { Element, type TElement } from './Element'

export type TObservationReferenceRange = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  low?: TQuantity
  high?: TQuantity
  type?: TCodeableConcept
  appliesTo?: Array<TCodeableConcept>
  age?: TRange
  text?: string
  _text?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IObservationReferenceRange
  extends z.ZodType<TObservationReferenceRange> {
  get typeName(): 'ObservationReferenceRange'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZObservationReferenceRange = z.lazy(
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
        low: Quantity.optional(),
        high: Quantity.optional(),
        type: CodeableConcept.optional(),
        appliesTo: z
          .array(CodeableConcept)
          .describe(
            'Codes to indicate the target population this reference range applies to.  For example, a reference range may be based on the normal population or a particular sex or race.  Multiple `appliesTo`  are interpreted as an "AND" of the target populations.  For example, to represent a target population of African American females, both a code of female and a code for African American would be used.'
          )
          .optional(),
        age: Range.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
      })
      .passthrough()
      .describe(
        'Measurements and simple assertions made about a patient, device or other subject.'
      )
  )
)
export const ObservationReferenceRange =
  ZObservationReferenceRange as unknown as IObservationReferenceRange

Object.defineProperty(ObservationReferenceRange, 'typeName', {
  get: () => 'ObservationReferenceRange',
  enumerable: true,
  configurable: true,
})
