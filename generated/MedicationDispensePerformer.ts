import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TMedicationDispensePerformer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  function?: TCodeableConcept
  actor: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationDispensePerformer
  extends z.ZodType<TMedicationDispensePerformer> {
  get typeName(): 'MedicationDispensePerformer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationDispensePerformer = z.lazy(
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
        'Indicates that a medication product is to be or has been dispensed for a named person/patient.  This includes a description of the medication product (supply) provided and the instructions for administering the medication.  The medication dispense is the result of a pharmacy system responding to a medication order.'
      )
  )
)
export const MedicationDispensePerformer =
  ZMedicationDispensePerformer as unknown as IMedicationDispensePerformer

Object.defineProperty(MedicationDispensePerformer, 'typeName', {
  get: () => 'MedicationDispensePerformer',
  enumerable: true,
  configurable: true,
})
