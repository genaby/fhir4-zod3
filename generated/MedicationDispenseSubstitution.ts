import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TMedicationDispenseSubstitution = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  wasSubstituted?: boolean
  _wasSubstituted?: TElement
  type?: TCodeableConcept
  reason?: Array<TCodeableConcept>
  responsibleParty?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationDispenseSubstitution
  extends z.ZodType<TMedicationDispenseSubstitution> {
  get typeName(): 'MedicationDispenseSubstitution'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationDispenseSubstitution = z.lazy(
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
        wasSubstituted: z.boolean().optional(),
        _wasSubstituted: Element.optional(),
        type: CodeableConcept.optional(),
        reason: z
          .array(CodeableConcept)
          .describe(
            'Indicates the reason for the substitution (or lack of substitution) from what was prescribed.'
          )
          .optional(),
        responsibleParty: z
          .array(Reference)
          .describe(
            'The person or organization that has primary responsibility for the substitution.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Indicates that a medication product is to be or has been dispensed for a named person/patient.  This includes a description of the medication product (supply) provided and the instructions for administering the medication.  The medication dispense is the result of a pharmacy system responding to a medication order.'
      )
  )
)
export const MedicationDispenseSubstitution =
  ZMedicationDispenseSubstitution as unknown as IMedicationDispenseSubstitution

Object.defineProperty(MedicationDispenseSubstitution, 'typeName', {
  get: () => 'MedicationDispenseSubstitution',
  enumerable: true,
  configurable: true,
})
