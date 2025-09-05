import { z } from 'zod'
import { Extension, type TExtension } from './Extension'

export type TElement = { id?: string; extension?: Array<TExtension> }
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElement extends z.ZodType<TElement> {
  get typeName(): 'Element'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElement = z.lazy(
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
      })
      .passthrough()
      .describe('Base definition for all elements in a resource.')
  )
)
export const Element = ZElement as unknown as IElement

Object.defineProperty(Element, 'typeName', {
  get: () => 'Element',
  enumerable: true,
  configurable: true,
})
