import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Range, type TRange } from './Range'
import { Period, type TPeriod } from './Period'

export type TRiskAssessmentPrediction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  outcome?: TCodeableConcept
  probabilityDecimal?: number
  _probabilityDecimal?: TElement
  probabilityRange?: TRange
  qualitativeRisk?: TCodeableConcept
  relativeRisk?: number
  _relativeRisk?: TElement
  whenPeriod?: TPeriod
  whenRange?: TRange
  rationale?: string
  _rationale?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRiskAssessmentPrediction
  extends z.ZodType<TRiskAssessmentPrediction> {
  get typeName(): 'RiskAssessmentPrediction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRiskAssessmentPrediction = z.lazy(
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
        outcome: CodeableConcept.optional(),
        probabilityDecimal: z
          .number()
          .describe(
            'Indicates how likely the outcome is (in the specified timeframe).'
          )
          .optional(),
        _probabilityDecimal: Element.optional(),
        probabilityRange: Range.optional(),
        qualitativeRisk: CodeableConcept.optional(),
        relativeRisk: z.number().optional(),
        _relativeRisk: Element.optional(),
        whenPeriod: Period.optional(),
        whenRange: Range.optional(),
        rationale: z.string().optional(),
        _rationale: Element.optional(),
      })
      .passthrough()
      .describe(
        'An assessment of the likely outcome(s) for a patient or other subject as well as the likelihood of each outcome.'
      )
  )
)
export const RiskAssessmentPrediction =
  ZRiskAssessmentPrediction as unknown as IRiskAssessmentPrediction

Object.defineProperty(RiskAssessmentPrediction, 'typeName', {
  get: () => 'RiskAssessmentPrediction',
  enumerable: true,
  configurable: true,
})
