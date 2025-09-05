import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TMedicationRequestSubstitution = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  allowedBoolean?: boolean
  _allowedBoolean?: TElement
  allowedCodeableConcept?: TCodeableConcept
  reason?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationRequestSubstitution
  extends z.ZodType<TMedicationRequestSubstitution> {
  get typeName(): 'MedicationRequestSubstitution'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationRequestSubstitution = z.lazy(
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
        allowedBoolean: z
          .boolean()
          .describe(
            'True if the prescriber allows a different drug to be dispensed from what was prescribed.'
          )
          .optional(),
        _allowedBoolean: Element.optional(),
        allowedCodeableConcept: CodeableConcept.optional(),
        reason: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'An order or request for both supply of the medication and the instructions for administration of the medication to a patient. The resource is called "MedicationRequest" rather than "MedicationPrescription" or "MedicationOrder" to generalize the use across inpatient and outpatient settings, including care plans, etc., and to harmonize with workflow patterns.'
      )
  )
)
export const MedicationRequestSubstitution =
  ZMedicationRequestSubstitution as unknown as IMedicationRequestSubstitution

Object.defineProperty(MedicationRequestSubstitution, 'typeName', {
  get: () => 'MedicationRequestSubstitution',
  enumerable: true,
  configurable: true,
})
