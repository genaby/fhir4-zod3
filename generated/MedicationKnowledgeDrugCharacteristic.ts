import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'

export type TMedicationKnowledgeDrugCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  valueCodeableConcept?: TCodeableConcept
  valueString?: string
  _valueString?: TElement
  valueQuantity?: TQuantity
  valueBase64Binary?: string
  _valueBase64Binary?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationKnowledgeDrugCharacteristic
  extends z.ZodType<TMedicationKnowledgeDrugCharacteristic> {
  get typeName(): 'MedicationKnowledgeDrugCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationKnowledgeDrugCharacteristic = z.lazy(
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
        type: CodeableConcept.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Description of the characteristic.')
          .optional(),
        _valueString: Element.optional(),
        valueQuantity: Quantity.optional(),
        valueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe('Description of the characteristic.')
          .optional(),
        _valueBase64Binary: Element.optional(),
      })
      .passthrough()
      .describe(
        'Information about a medication that is used to support knowledge.'
      )
  )
)
export const MedicationKnowledgeDrugCharacteristic =
  ZMedicationKnowledgeDrugCharacteristic as unknown as IMedicationKnowledgeDrugCharacteristic

Object.defineProperty(MedicationKnowledgeDrugCharacteristic, 'typeName', {
  get: () => 'MedicationKnowledgeDrugCharacteristic',
  enumerable: true,
  configurable: true,
})
