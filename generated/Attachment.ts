import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { DateTime, type TDateTime } from './DateTime'

export type TAttachment = {
  id?: string
  extension?: Array<TExtension>
  contentType?: TCode
  _contentType?: TElement
  language?: TCode
  _language?: TElement
  data?: string
  _data?: TElement
  url?: string
  _url?: TElement
  size?: TUnsignedInt
  _size?: TElement
  hash?: string
  _hash?: TElement
  title?: string
  _title?: TElement
  creation?: TDateTime
  _creation?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAttachment extends z.ZodType<TAttachment> {
  get typeName(): 'Attachment'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAttachment = z.lazy(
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
        contentType: Code.optional(),
        _contentType: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        data: z.string().base64().describe('base64 encoded bytes').optional(),
        _data: Element.optional(),
        url: z.string().url().optional(),
        _url: Element.optional(),
        size: UnsignedInt.optional(),
        _size: Element.optional(),
        hash: z.string().base64().describe('base64 encoded bytes').optional(),
        _hash: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        creation: DateTime.optional(),
        _creation: Element.optional(),
      })
      .passthrough()
      .describe('For referring to data content defined in other formats.')
  )
)
export const Attachment = ZAttachment as unknown as IAttachment

Object.defineProperty(Attachment, 'typeName', {
  get: () => 'Attachment',
  enumerable: true,
  configurable: true,
})
