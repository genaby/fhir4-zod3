import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'

export type TVisionPrescriptionPrism = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  amount?: number
  _amount?: TElement
  base?: TCode
  _base?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IVisionPrescriptionPrism
  extends z.ZodType<TVisionPrescriptionPrism> {
  get typeName(): 'VisionPrescriptionPrism'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZVisionPrescriptionPrism = z.lazy(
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
        amount: z.number().optional(),
        _amount: Element.optional(),
        base: Code.optional(),
        _base: Element.optional(),
      })
      .passthrough()
      .describe(
        'An authorization for the provision of glasses and/or contact lenses to a patient.'
      )
  )
)
export const VisionPrescriptionPrism =
  ZVisionPrescriptionPrism as unknown as IVisionPrescriptionPrism

Object.defineProperty(VisionPrescriptionPrism, 'typeName', {
  get: () => 'VisionPrescriptionPrism',
  enumerable: true,
  configurable: true,
})
