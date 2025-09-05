import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import { Instant, type TInstant } from './Instant'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'

export type TSignature = {
  id?: string
  extension?: Array<TExtension>
  type: Array<TCoding>
  when?: TInstant
  _when?: TElement
  who: TReference
  onBehalfOf?: TReference
  targetFormat?: TCode
  _targetFormat?: TElement
  sigFormat?: TCode
  _sigFormat?: TElement
  data?: string
  _data?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISignature extends z.ZodType<TSignature> {
  get typeName(): 'Signature'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSignature = z.lazy(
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
        type: z
          .array(Coding)
          .describe(
            'An indication of the reason that the entity signed this document. This may be explicitly included as part of the signature information and can be used when determining accountability for various actions concerning the document.'
          ),
        when: Instant.optional(),
        _when: Element.optional(),
        who: Reference,
        onBehalfOf: Reference.optional(),
        targetFormat: Code.optional(),
        _targetFormat: Element.optional(),
        sigFormat: Code.optional(),
        _sigFormat: Element.optional(),
        data: z.string().base64().describe('base64 encoded bytes').optional(),
        _data: Element.optional(),
      })
      .passthrough()
      .describe(
        'A signature along with supporting context. The signature may be a digital signature that is cryptographic in nature, or some other signature acceptable to the domain. This other signature may be as simple as a graphical image representing a hand-written signature, or a signature ceremony Different signature approaches have different utilities.'
      )
  )
)
export const Signature = ZSignature as unknown as ISignature

Object.defineProperty(Signature, 'typeName', {
  get: () => 'Signature',
  enumerable: true,
  configurable: true,
})
