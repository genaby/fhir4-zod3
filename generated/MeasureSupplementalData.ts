import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Expression, type TExpression } from './Expression'

export type TMeasureSupplementalData = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCodeableConcept
  usage?: Array<TCodeableConcept>
  description?: string
  _description?: TElement
  criteria: TExpression
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeasureSupplementalData
  extends z.ZodType<TMeasureSupplementalData> {
  get typeName(): 'MeasureSupplementalData'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeasureSupplementalData = z.lazy(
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
        code: CodeableConcept.optional(),
        usage: z
          .array(CodeableConcept)
          .describe(
            'An indicator of the intended usage for the supplemental data element. Supplemental data indicates the data is additional information requested to augment the measure information. Risk adjustment factor indicates the data is additional information used to calculate risk adjustment factors when applying a risk model to the measure calculation.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        criteria: Expression,
      })
      .passthrough()
      .describe(
        'The Measure resource provides the definition of a quality measure.'
      )
  )
)
export const MeasureSupplementalData =
  ZMeasureSupplementalData as unknown as IMeasureSupplementalData

Object.defineProperty(MeasureSupplementalData, 'typeName', {
  get: () => 'MeasureSupplementalData',
  enumerable: true,
  configurable: true,
})
