import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Identifier, type TIdentifier } from './Identifier'

export type TReference = {
  id?: string
  extension?: Array<TExtension>
  reference?: string
  _reference?: TElement
  type?: TUri
  _type?: TElement
  identifier?: TIdentifier
  display?: string
  _display?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IReference extends z.ZodType<TReference> {
  get typeName(): 'Reference'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZReference = z.lazy(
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
        reference: z.string().optional(),
        _reference: Element.optional(),
        type: Uri.optional(),
        _type: Element.optional(),
        identifier: Identifier.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
      })
      .passthrough()
      .describe('A reference from one resource to another.')
  )
)
export const Reference = ZReference as unknown as IReference

Object.defineProperty(Reference, 'typeName', {
  get: () => 'Reference',
  enumerable: true,
  configurable: true,
})
