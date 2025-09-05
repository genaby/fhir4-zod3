import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TEncounterHospitalization = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  preAdmissionIdentifier?: TIdentifier
  origin?: TReference
  admitSource?: TCodeableConcept
  reAdmission?: TCodeableConcept
  dietPreference?: Array<TCodeableConcept>
  specialCourtesy?: Array<TCodeableConcept>
  specialArrangement?: Array<TCodeableConcept>
  destination?: TReference
  dischargeDisposition?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEncounterHospitalization
  extends z.ZodType<TEncounterHospitalization> {
  get typeName(): 'EncounterHospitalization'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEncounterHospitalization = z.lazy(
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
        preAdmissionIdentifier: Identifier.optional(),
        origin: Reference.optional(),
        admitSource: CodeableConcept.optional(),
        reAdmission: CodeableConcept.optional(),
        dietPreference: z
          .array(CodeableConcept)
          .describe('Diet preferences reported by the patient.')
          .optional(),
        specialCourtesy: z
          .array(CodeableConcept)
          .describe('Special courtesies (VIP, board member).')
          .optional(),
        specialArrangement: z
          .array(CodeableConcept)
          .describe(
            'Any special requests that have been made for this hospitalization encounter, such as the provision of specific equipment or other things.'
          )
          .optional(),
        destination: Reference.optional(),
        dischargeDisposition: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'An interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.'
      )
  )
)
export const EncounterHospitalization =
  ZEncounterHospitalization as unknown as IEncounterHospitalization

Object.defineProperty(EncounterHospitalization, 'typeName', {
  get: () => 'EncounterHospitalization',
  enumerable: true,
  configurable: true,
})
