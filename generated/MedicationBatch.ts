import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'

export type TMedicationBatch = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  lotNumber?: string
  _lotNumber?: TElement
  expirationDate?: TDateTime
  _expirationDate?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationBatch extends z.ZodType<TMedicationBatch> {
  get typeName(): 'MedicationBatch'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationBatch = z.lazy(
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
        lotNumber: z.string().optional(),
        _lotNumber: Element.optional(),
        expirationDate: DateTime.optional(),
        _expirationDate: Element.optional(),
      })
      .passthrough()
      .describe(
        'This resource is primarily used for the identification and definition of a medication for the purposes of prescribing, dispensing, and administering a medication as well as for making statements about medication use.'
      )
  )
)
export const MedicationBatch = ZMedicationBatch as unknown as IMedicationBatch

Object.defineProperty(MedicationBatch, 'typeName', {
  get: () => 'MedicationBatch',
  enumerable: true,
  configurable: true,
})
