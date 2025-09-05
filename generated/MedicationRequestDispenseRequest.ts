import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  MedicationRequestInitialFill,
  type TMedicationRequestInitialFill,
} from './MedicationRequestInitialFill'
import { Duration, type TDuration } from './Duration'
import { Period, type TPeriod } from './Period'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Reference, type TReference } from './Reference'

export type TMedicationRequestDispenseRequest = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  initialFill?: TMedicationRequestInitialFill
  dispenseInterval?: TDuration
  validityPeriod?: TPeriod
  numberOfRepeatsAllowed?: TUnsignedInt
  _numberOfRepeatsAllowed?: TElement
  quantity?: TQuantity
  expectedSupplyDuration?: TDuration
  performer?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationRequestDispenseRequest
  extends z.ZodType<TMedicationRequestDispenseRequest> {
  get typeName(): 'MedicationRequestDispenseRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationRequestDispenseRequest = z.lazy(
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
        initialFill: MedicationRequestInitialFill.optional(),
        dispenseInterval: Duration.optional(),
        validityPeriod: Period.optional(),
        numberOfRepeatsAllowed: UnsignedInt.optional(),
        _numberOfRepeatsAllowed: Element.optional(),
        quantity: Quantity.optional(),
        expectedSupplyDuration: Duration.optional(),
        performer: Reference.optional(),
      })
      .passthrough()
      .describe(
        'An order or request for both supply of the medication and the instructions for administration of the medication to a patient. The resource is called "MedicationRequest" rather than "MedicationPrescription" or "MedicationOrder" to generalize the use across inpatient and outpatient settings, including care plans, etc., and to harmonize with workflow patterns.'
      )
  )
)
export const MedicationRequestDispenseRequest =
  ZMedicationRequestDispenseRequest as unknown as IMedicationRequestDispenseRequest

Object.defineProperty(MedicationRequestDispenseRequest, 'typeName', {
  get: () => 'MedicationRequestDispenseRequest',
  enumerable: true,
  configurable: true,
})
