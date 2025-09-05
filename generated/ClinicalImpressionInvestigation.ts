import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TClinicalImpressionInvestigation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  item?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClinicalImpressionInvestigation
  extends z.ZodType<TClinicalImpressionInvestigation> {
  get typeName(): 'ClinicalImpressionInvestigation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClinicalImpressionInvestigation = z.lazy(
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
        item: z
          .array(Reference)
          .describe('A record of a specific investigation that was undertaken.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of a clinical assessment performed to determine what problem(s) may affect the patient and before planning the treatments or management strategies that are best to manage a patient\'s condition. Assessments are often 1:1 with a clinical consultation / encounter,  but this varies greatly depending on the clinical workflow. This resource is called "ClinicalImpression" rather than "ClinicalAssessment" to avoid confusion with the recording of assessment tools such as Apgar score.'
      )
  )
)
export const ClinicalImpressionInvestigation =
  ZClinicalImpressionInvestigation as unknown as IClinicalImpressionInvestigation

Object.defineProperty(ClinicalImpressionInvestigation, 'typeName', {
  get: () => 'ClinicalImpressionInvestigation',
  enumerable: true,
  configurable: true,
})
