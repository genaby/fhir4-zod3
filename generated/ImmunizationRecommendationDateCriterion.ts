import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'

export type TImmunizationRecommendationDateCriterion = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  value?: TDateTime
  _value?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImmunizationRecommendationDateCriterion
  extends z.ZodType<TImmunizationRecommendationDateCriterion> {
  get typeName(): 'ImmunizationRecommendationDateCriterion'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunizationRecommendationDateCriterion = z.lazy(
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
        code: CodeableConcept,
        value: DateTime.optional(),
        _value: Element.optional(),
      })
      .passthrough()
      .describe(
        "A patient's point-in-time set of recommendations (i.e. forecasting) according to a published schedule with optional supporting justification."
      )
  )
)
export const ImmunizationRecommendationDateCriterion =
  ZImmunizationRecommendationDateCriterion as unknown as IImmunizationRecommendationDateCriterion

Object.defineProperty(ImmunizationRecommendationDateCriterion, 'typeName', {
  get: () => 'ImmunizationRecommendationDateCriterion',
  enumerable: true,
  configurable: true,
})
