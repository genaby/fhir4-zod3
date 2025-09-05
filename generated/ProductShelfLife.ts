import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'

export type TProductShelfLife = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  periodQuantity?: TQuantity
  periodString?: string
  _periodString?: TElement
  specialPrecautionsForStorage?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IProductShelfLife extends z.ZodType<TProductShelfLife> {
  get typeName(): 'ProductShelfLife'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZProductShelfLife = z.lazy(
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
        periodQuantity: Quantity.optional(),
        periodString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The shelf life time period can be specified using a numerical value for the period of time and its unit of time measurement The unit of measurement shall be specified in accordance with ISO 11240 and the resulting terminology The symbol and the symbol identifier shall be used.'
          )
          .optional(),
        _periodString: Element.optional(),
        specialPrecautionsForStorage: z
          .array(CodeableConcept)
          .describe(
            'Special precautions for storage, if any, can be specified using an appropriate controlled vocabulary The controlled term and the controlled term identifier shall be specified.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The shelf-life and storage information for a medicinal product item or container can be described using this class.'
      )
  )
)
export const ProductShelfLife =
  ZProductShelfLife as unknown as IProductShelfLife

Object.defineProperty(ProductShelfLife, 'typeName', {
  get: () => 'ProductShelfLife',
  enumerable: true,
  configurable: true,
})
