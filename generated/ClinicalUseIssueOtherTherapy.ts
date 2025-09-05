import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { CodeableReference, type TCodeableReference } from './CodeableReference'

export type TClinicalUseIssueOtherTherapy = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  relationshipType: TCodeableConcept
  therapy?: TCodeableReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClinicalUseIssueOtherTherapy
  extends z.ZodType<TClinicalUseIssueOtherTherapy> {
  get typeName(): 'ClinicalUseIssueOtherTherapy'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClinicalUseIssueOtherTherapy = z.lazy(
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
        relationshipType: CodeableConcept,
        therapy: CodeableReference.optional(),
      })
      .passthrough()
      .describe(
        'A single issue - either an indication, contraindication, interaction or an undesirable effect for a medicinal product, medication, device or procedure.'
      )
  )
)
export const ClinicalUseIssueOtherTherapy =
  ZClinicalUseIssueOtherTherapy as unknown as IClinicalUseIssueOtherTherapy

Object.defineProperty(ClinicalUseIssueOtherTherapy, 'typeName', {
  get: () => 'ClinicalUseIssueOtherTherapy',
  enumerable: true,
  configurable: true,
})
