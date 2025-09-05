import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'

export type TCoding = {
  id?: string
  extension?: Array<TExtension>
  system?: TUri
  _system?: TElement
  version?: string
  _version?: TElement
  code?: TCode
  _code?: TElement
  display?: string
  _display?: TElement
  userSelected?: boolean
  _userSelected?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoding extends z.ZodType<TCoding> {
  get typeName(): 'Coding'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoding = z.lazy(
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
        system: Uri.optional(),
        _system: Element.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        userSelected: z.boolean().optional(),
        _userSelected: Element.optional(),
      })
      .passthrough()
      .describe('A reference to a code defined by a terminology system.')
  )
)
export const Coding = ZCoding as unknown as ICoding

Object.defineProperty(Coding, 'typeName', {
  get: () => 'Coding',
  enumerable: true,
  configurable: true,
})
