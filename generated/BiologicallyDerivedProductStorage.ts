import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Period, type TPeriod } from './Period'

export type TBiologicallyDerivedProductStorage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  description?: string
  _description?: TElement
  temperature?: number
  _temperature?: TElement
  scale?: TCode
  _scale?: TElement
  duration?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBiologicallyDerivedProductStorage
  extends z.ZodType<TBiologicallyDerivedProductStorage> {
  get typeName(): 'BiologicallyDerivedProductStorage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBiologicallyDerivedProductStorage = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        temperature: z.number().optional(),
        _temperature: Element.optional(),
        scale: Code.optional(),
        _scale: Element.optional(),
        duration: Period.optional(),
      })
      .passthrough()
      .describe(
        'A material substance originating from a biological entity intended to be transplanted or infused\ninto another (possibly the same) biological entity.'
      )
  )
)
export const BiologicallyDerivedProductStorage =
  ZBiologicallyDerivedProductStorage as unknown as IBiologicallyDerivedProductStorage

Object.defineProperty(BiologicallyDerivedProductStorage, 'typeName', {
  get: () => 'BiologicallyDerivedProductStorage',
  enumerable: true,
  configurable: true,
})
