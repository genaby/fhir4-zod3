import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Reference, type TReference } from './Reference'
import {
  ClinicalUseIssueOtherTherapy,
  type TClinicalUseIssueOtherTherapy,
} from './ClinicalUseIssueOtherTherapy'

export type TClinicalUseIssueContraindication = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  diseaseSymptomProcedure?: TCodeableReference
  diseaseStatus?: TCodeableReference
  comorbidity?: Array<TCodeableReference>
  indication?: Array<TReference>
  otherTherapy?: Array<TClinicalUseIssueOtherTherapy>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClinicalUseIssueContraindication
  extends z.ZodType<TClinicalUseIssueContraindication> {
  get typeName(): 'ClinicalUseIssueContraindication'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClinicalUseIssueContraindication = z.lazy(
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
        diseaseSymptomProcedure: CodeableReference.optional(),
        diseaseStatus: CodeableReference.optional(),
        comorbidity: z
          .array(CodeableReference)
          .describe('A comorbidity (concurrent condition) or coinfection.')
          .optional(),
        indication: z
          .array(Reference)
          .describe('The indication which this is a contraidication for.')
          .optional(),
        otherTherapy: z
          .array(ClinicalUseIssueOtherTherapy)
          .describe(
            'Information about the use of the medicinal product in relation to other therapies described as part of the contraindication.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A single issue - either an indication, contraindication, interaction or an undesirable effect for a medicinal product, medication, device or procedure.'
      )
  )
)
export const ClinicalUseIssueContraindication =
  ZClinicalUseIssueContraindication as unknown as IClinicalUseIssueContraindication

Object.defineProperty(ClinicalUseIssueContraindication, 'typeName', {
  get: () => 'ClinicalUseIssueContraindication',
  enumerable: true,
  configurable: true,
})
