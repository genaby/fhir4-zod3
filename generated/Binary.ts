import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Reference, type TReference } from './Reference'

export type TBinary = {
  resourceType: 'Binary'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  contentType?: TCode
  _contentType?: TElement
  securityContext?: TReference
  data?: string
  _data?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBinary extends z.ZodType<TBinary> {
  get typeName(): 'Binary'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBinary = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Binary').describe('This is a Binary resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        contentType: Code.optional(),
        _contentType: Element.optional(),
        securityContext: Reference.optional(),
        data: z.string().base64().describe('base64 encoded bytes').optional(),
        _data: Element.optional(),
      })
      .passthrough()
      .describe(
        'A resource that represents the data of a single raw artifact as digital content accessible in its native format.  A Binary resource can contain any content, whether text, image, pdf, zip archive, etc.'
      )
  )
)
export const Binary = ZBinary as unknown as IBinary

Object.defineProperty(Binary, 'typeName', {
  get: () => 'Binary',
  enumerable: true,
  configurable: true,
})
