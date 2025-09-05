import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Identifier, type TIdentifier } from './Identifier'
import { Instant, type TInstant } from './Instant'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { BundleLink, type TBundleLink } from './BundleLink'
import { BundleEntry, type TBundleEntry } from './BundleEntry'
import { Signature, type TSignature } from './Signature'

export type TBundle = {
  resourceType: 'Bundle'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  identifier?: TIdentifier
  type?: TCode
  _type?: TElement
  timestamp?: TInstant
  _timestamp?: TElement
  total?: TUnsignedInt
  _total?: TElement
  link?: Array<TBundleLink>
  entry?: Array<TBundleEntry>
  signature?: TSignature
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBundle extends z.ZodType<TBundle> {
  get typeName(): 'Bundle'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBundle = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Bundle').describe('This is a Bundle resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        identifier: Identifier.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        timestamp: Instant.optional(),
        _timestamp: Element.optional(),
        total: UnsignedInt.optional(),
        _total: Element.optional(),
        link: z
          .array(BundleLink)
          .describe('A series of links that provide context to this bundle.')
          .optional(),
        entry: z
          .array(BundleEntry)
          .describe(
            'An entry in a bundle resource - will either contain a resource or information about a resource (transactions and history only).'
          )
          .optional(),
        signature: Signature.optional(),
      })
      .passthrough()
      .describe('A container for a collection of resources.')
  )
)
export const Bundle = ZBundle as unknown as IBundle

Object.defineProperty(Bundle, 'typeName', {
  get: () => 'Bundle',
  enumerable: true,
  configurable: true,
})
