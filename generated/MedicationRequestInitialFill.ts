import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'
import { Duration, type TDuration } from './Duration'

export type TMedicationRequestInitialFill = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  quantity?: TQuantity
  duration?: TDuration
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationRequestInitialFill
  extends z.ZodType<TMedicationRequestInitialFill> {
  get typeName(): 'MedicationRequestInitialFill'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationRequestInitialFill = z.lazy(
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
        quantity: Quantity.optional(),
        duration: Duration.optional(),
      })
      .passthrough()
      .describe(
        'An order or request for both supply of the medication and the instructions for administration of the medication to a patient. The resource is called "MedicationRequest" rather than "MedicationPrescription" or "MedicationOrder" to generalize the use across inpatient and outpatient settings, including care plans, etc., and to harmonize with workflow patterns.'
      )
  )
)
export const MedicationRequestInitialFill =
  ZMedicationRequestInitialFill as unknown as IMedicationRequestInitialFill

Object.defineProperty(MedicationRequestInitialFill, 'typeName', {
  get: () => 'MedicationRequestInitialFill',
  enumerable: true,
  configurable: true,
})
