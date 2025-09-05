import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TProdCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  height?: TQuantity
  width?: TQuantity
  depth?: TQuantity
  weight?: TQuantity
  nominalVolume?: TQuantity
  externalDiameter?: TQuantity
  shape?: string
  _shape?: TElement
  color?: Array<string>
  _color?: Array<TElement>
  imprint?: Array<string>
  _imprint?: Array<TElement>
  image?: Array<TAttachment>
  scoring?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IProdCharacteristic extends z.ZodType<TProdCharacteristic> {
  get typeName(): 'ProdCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZProdCharacteristic = z.lazy(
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
        height: Quantity.optional(),
        width: Quantity.optional(),
        depth: Quantity.optional(),
        weight: Quantity.optional(),
        nominalVolume: Quantity.optional(),
        externalDiameter: Quantity.optional(),
        shape: z.string().optional(),
        _shape: Element.optional(),
        color: z
          .array(z.string())
          .describe(
            'Where applicable, the color can be specified An appropriate controlled vocabulary shall be used The term and the term identifier shall be used.'
          )
          .optional(),
        _color: z.array(Element).describe('Extensions for color').optional(),
        imprint: z
          .array(z.string())
          .describe('Where applicable, the imprint can be specified as text.')
          .optional(),
        _imprint: z
          .array(Element)
          .describe('Extensions for imprint')
          .optional(),
        image: z
          .array(Attachment)
          .describe(
            'Where applicable, the image can be provided The format of the image attachment shall be specified by regional implementations.'
          )
          .optional(),
        scoring: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'The marketing status describes the date when a medicinal product is actually put on the market or the date as of which it is no longer available.'
      )
  )
)
export const ProdCharacteristic =
  ZProdCharacteristic as unknown as IProdCharacteristic

Object.defineProperty(ProdCharacteristic, 'typeName', {
  get: () => 'ProdCharacteristic',
  enumerable: true,
  configurable: true,
})
