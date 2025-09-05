import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TMedicationAdministrationPerformer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  function?: TCodeableConcept
  actor: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationAdministrationPerformer
  extends z.ZodType<TMedicationAdministrationPerformer> {
  get typeName(): 'MedicationAdministrationPerformer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationAdministrationPerformer = z.lazy(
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
        function: CodeableConcept.optional(),
        actor: Reference,
      })
      .passthrough()
      .describe(
        'Describes the event of a patient consuming or otherwise being administered a medication.  This may be as simple as swallowing a tablet or it may be a long running infusion.  Related resources tie this event to the authorizing prescription, and the specific encounter between patient and health care practitioner.'
      )
  )
)
export const MedicationAdministrationPerformer =
  ZMedicationAdministrationPerformer as unknown as IMedicationAdministrationPerformer

Object.defineProperty(MedicationAdministrationPerformer, 'typeName', {
  get: () => 'MedicationAdministrationPerformer',
  enumerable: true,
  configurable: true,
})
