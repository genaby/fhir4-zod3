import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  MedicationKnowledgeDosage,
  type TMedicationKnowledgeDosage,
} from './MedicationKnowledgeDosage'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  MedicationKnowledgePatientCharacteristics,
  type TMedicationKnowledgePatientCharacteristics,
} from './MedicationKnowledgePatientCharacteristics'

export type TMedicationKnowledgeAdministrationGuidelines = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  dosage?: Array<TMedicationKnowledgeDosage>
  indicationCodeableConcept?: TCodeableConcept
  indicationReference?: TReference
  patientCharacteristics?: Array<TMedicationKnowledgePatientCharacteristics>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationKnowledgeAdministrationGuidelines
  extends z.ZodType<TMedicationKnowledgeAdministrationGuidelines> {
  get typeName(): 'MedicationKnowledgeAdministrationGuidelines'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationKnowledgeAdministrationGuidelines = z.lazy(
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
        dosage: z
          .array(MedicationKnowledgeDosage)
          .describe('Dosage for the medication for the specific guidelines.')
          .optional(),
        indicationCodeableConcept: CodeableConcept.optional(),
        indicationReference: Reference.optional(),
        patientCharacteristics: z
          .array(MedicationKnowledgePatientCharacteristics)
          .describe(
            'Characteristics of the patient that are relevant to the administration guidelines (for example, height, weight, gender, etc.).'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Information about a medication that is used to support knowledge.'
      )
  )
)
export const MedicationKnowledgeAdministrationGuidelines =
  ZMedicationKnowledgeAdministrationGuidelines as unknown as IMedicationKnowledgeAdministrationGuidelines

Object.defineProperty(MedicationKnowledgeAdministrationGuidelines, 'typeName', {
  get: () => 'MedicationKnowledgeAdministrationGuidelines',
  enumerable: true,
  configurable: true,
})
