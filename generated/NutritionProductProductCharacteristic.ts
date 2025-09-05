import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Attachment, type TAttachment } from './Attachment'

export type TNutritionProductProductCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  valueCodeableConcept?: TCodeableConcept
  valueString?: string
  _valueString?: TElement
  valueQuantity?: TQuantity
  valueBase64Binary?: string
  _valueBase64Binary?: TElement
  valueAttachment?: TAttachment
  valueBoolean?: boolean
  _valueBoolean?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionProductProductCharacteristic
  extends z.ZodType<TNutritionProductProductCharacteristic> {
  get typeName(): 'NutritionProductProductCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionProductProductCharacteristic = z.lazy(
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
        type: CodeableConcept,
        valueCodeableConcept: CodeableConcept.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The actual characteristic value corresponding to the type.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueQuantity: Quantity.optional(),
        valueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe(
            'The actual characteristic value corresponding to the type.'
          )
          .optional(),
        _valueBase64Binary: Element.optional(),
        valueAttachment: Attachment.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'The actual characteristic value corresponding to the type.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
      })
      .passthrough()
      .describe('A food or fluid product that is consumed by patients.')
  )
)
export const NutritionProductProductCharacteristic =
  ZNutritionProductProductCharacteristic as unknown as INutritionProductProductCharacteristic

Object.defineProperty(NutritionProductProductCharacteristic, 'typeName', {
  get: () => 'NutritionProductProductCharacteristic',
  enumerable: true,
  configurable: true,
})
