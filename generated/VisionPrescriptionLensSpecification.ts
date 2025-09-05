import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import {
  VisionPrescriptionPrism,
  type TVisionPrescriptionPrism,
} from './VisionPrescriptionPrism'
import { Quantity, type TQuantity } from './Quantity'
import { Annotation, type TAnnotation } from './Annotation'

export type TVisionPrescriptionLensSpecification = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  product: TCodeableConcept
  eye?: TCode
  _eye?: TElement
  sphere?: number
  _sphere?: TElement
  cylinder?: number
  _cylinder?: TElement
  axis?: number
  _axis?: TElement
  prism?: Array<TVisionPrescriptionPrism>
  add?: number
  _add?: TElement
  power?: number
  _power?: TElement
  backCurve?: number
  _backCurve?: TElement
  diameter?: number
  _diameter?: TElement
  duration?: TQuantity
  color?: string
  _color?: TElement
  brand?: string
  _brand?: TElement
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IVisionPrescriptionLensSpecification
  extends z.ZodType<TVisionPrescriptionLensSpecification> {
  get typeName(): 'VisionPrescriptionLensSpecification'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZVisionPrescriptionLensSpecification = z.lazy(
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
        product: CodeableConcept,
        eye: Code.optional(),
        _eye: Element.optional(),
        sphere: z.number().optional(),
        _sphere: Element.optional(),
        cylinder: z.number().optional(),
        _cylinder: Element.optional(),
        axis: z.number().int().optional(),
        _axis: Element.optional(),
        prism: z
          .array(VisionPrescriptionPrism)
          .describe('Allows for adjustment on two axis.')
          .optional(),
        add: z.number().optional(),
        _add: Element.optional(),
        power: z.number().optional(),
        _power: Element.optional(),
        backCurve: z.number().optional(),
        _backCurve: Element.optional(),
        diameter: z.number().optional(),
        _diameter: Element.optional(),
        duration: Quantity.optional(),
        color: z.string().optional(),
        _color: Element.optional(),
        brand: z.string().optional(),
        _brand: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Notes for special requirements such as coatings and lens materials.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An authorization for the provision of glasses and/or contact lenses to a patient.'
      )
  )
)
export const VisionPrescriptionLensSpecification =
  ZVisionPrescriptionLensSpecification as unknown as IVisionPrescriptionLensSpecification

Object.defineProperty(VisionPrescriptionLensSpecification, 'typeName', {
  get: () => 'VisionPrescriptionLensSpecification',
  enumerable: true,
  configurable: true,
})
