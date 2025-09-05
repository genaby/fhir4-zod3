import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'
import { Code, type TCode } from './Code'
import { Annotation, type TAnnotation } from './Annotation'

export type TAllergyIntoleranceReaction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  substance?: TCodeableConcept
  manifestation: Array<TCodeableConcept>
  description?: string
  _description?: TElement
  onset?: TDateTime
  _onset?: TElement
  severity?: TCode
  _severity?: TElement
  exposureRoute?: TCodeableConcept
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAllergyIntoleranceReaction
  extends z.ZodType<TAllergyIntoleranceReaction> {
  get typeName(): 'AllergyIntoleranceReaction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAllergyIntoleranceReaction = z.lazy(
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
        substance: CodeableConcept.optional(),
        manifestation: z
          .array(CodeableConcept)
          .describe(
            'Clinical symptoms and/or signs that are observed or associated with the adverse reaction event.'
          ),
        description: z.string().optional(),
        _description: Element.optional(),
        onset: DateTime.optional(),
        _onset: Element.optional(),
        severity: Code.optional(),
        _severity: Element.optional(),
        exposureRoute: CodeableConcept.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Additional text about the adverse reaction event not captured in other fields.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Risk of harmful or undesirable, physiological response which is unique to an individual and associated with exposure to a substance.'
      )
  )
)
export const AllergyIntoleranceReaction =
  ZAllergyIntoleranceReaction as unknown as IAllergyIntoleranceReaction

Object.defineProperty(AllergyIntoleranceReaction, 'typeName', {
  get: () => 'AllergyIntoleranceReaction',
  enumerable: true,
  configurable: true,
})
