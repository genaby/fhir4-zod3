import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'

export type TManufacturedItemDefinitionProperty = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  valueCodeableConcept?: TCodeableConcept
  valueQuantity?: TQuantity
  valueDate?: string
  _valueDate?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueAttachment?: TAttachment
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IManufacturedItemDefinitionProperty
  extends z.ZodType<TManufacturedItemDefinitionProperty> {
  get typeName(): 'ManufacturedItemDefinitionProperty'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZManufacturedItemDefinitionProperty = z.lazy(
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
        valueQuantity: Quantity.optional(),
        valueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe('A value for the characteristic.')
          .optional(),
        _valueDate: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe('A value for the characteristic.')
          .optional(),
        _valueBoolean: Element.optional(),
        valueAttachment: Attachment.optional(),
      })
      .passthrough()
      .describe(
        'The definition and characteristics of a medicinal manufactured item, such as a tablet or capsule, as contained in a packaged medicinal product.'
      )
  )
)
export const ManufacturedItemDefinitionProperty =
  ZManufacturedItemDefinitionProperty as unknown as IManufacturedItemDefinitionProperty

Object.defineProperty(ManufacturedItemDefinitionProperty, 'typeName', {
  get: () => 'ManufacturedItemDefinitionProperty',
  enumerable: true,
  configurable: true,
})
