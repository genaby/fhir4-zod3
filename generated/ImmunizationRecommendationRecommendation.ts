import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  ImmunizationRecommendationDateCriterion,
  type TImmunizationRecommendationDateCriterion,
} from './ImmunizationRecommendationDateCriterion'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TImmunizationRecommendationRecommendation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  vaccineCode?: Array<TCodeableConcept>
  targetDisease?: TCodeableConcept
  contraindicatedVaccineCode?: Array<TCodeableConcept>
  forecastStatus: TCodeableConcept
  forecastReason?: Array<TCodeableConcept>
  dateCriterion?: Array<TImmunizationRecommendationDateCriterion>
  description?: string
  _description?: TElement
  series?: string
  _series?: TElement
  doseNumberPositiveInt?: number
  _doseNumberPositiveInt?: TElement
  doseNumberString?: string
  _doseNumberString?: TElement
  seriesDosesPositiveInt?: number
  _seriesDosesPositiveInt?: TElement
  seriesDosesString?: string
  _seriesDosesString?: TElement
  supportingImmunization?: Array<TReference>
  supportingPatientInformation?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImmunizationRecommendationRecommendation
  extends z.ZodType<TImmunizationRecommendationRecommendation> {
  get typeName(): 'ImmunizationRecommendationRecommendation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunizationRecommendationRecommendation = z.lazy(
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
        vaccineCode: z
          .array(CodeableConcept)
          .describe(
            'Vaccine(s) or vaccine group that pertain to the recommendation.'
          )
          .optional(),
        targetDisease: CodeableConcept.optional(),
        contraindicatedVaccineCode: z
          .array(CodeableConcept)
          .describe(
            'Vaccine(s) which should not be used to fulfill the recommendation.'
          )
          .optional(),
        forecastStatus: CodeableConcept,
        forecastReason: z
          .array(CodeableConcept)
          .describe('The reason for the assigned forecast status.')
          .optional(),
        dateCriterion: z
          .array(ImmunizationRecommendationDateCriterion)
          .describe(
            'Vaccine date recommendations.  For example, earliest date to administer, latest date to administer, etc.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        series: z.string().optional(),
        _series: Element.optional(),
        doseNumberPositiveInt: z
          .number()
          .describe(
            'Nominal position of the recommended dose in a series (e.g. dose 2 is the next recommended dose).'
          )
          .optional(),
        _doseNumberPositiveInt: Element.optional(),
        doseNumberString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Nominal position of the recommended dose in a series (e.g. dose 2 is the next recommended dose).'
          )
          .optional(),
        _doseNumberString: Element.optional(),
        seriesDosesPositiveInt: z
          .number()
          .describe('The recommended number of doses to achieve immunity.')
          .optional(),
        _seriesDosesPositiveInt: Element.optional(),
        seriesDosesString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The recommended number of doses to achieve immunity.')
          .optional(),
        _seriesDosesString: Element.optional(),
        supportingImmunization: z
          .array(Reference)
          .describe(
            'Immunization event history and/or evaluation that supports the status and recommendation.'
          )
          .optional(),
        supportingPatientInformation: z
          .array(Reference)
          .describe(
            'Patient Information that supports the status and recommendation.  This includes patient observations, adverse reactions and allergy/intolerance information.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        "A patient's point-in-time set of recommendations (i.e. forecasting) according to a published schedule with optional supporting justification."
      )
  )
)
export const ImmunizationRecommendationRecommendation =
  ZImmunizationRecommendationRecommendation as unknown as IImmunizationRecommendationRecommendation

Object.defineProperty(ImmunizationRecommendationRecommendation, 'typeName', {
  get: () => 'ImmunizationRecommendationRecommendation',
  enumerable: true,
  configurable: true,
})
