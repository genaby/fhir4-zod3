import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Instant, type TInstant } from './Instant'
import { Uri, type TUri } from './Uri'
import { Canonical, type TCanonical } from './Canonical'
import { Coding, type TCoding } from './Coding'

export type TMeta = {
  id?: string
  extension?: Array<TExtension>
  versionId?: TId
  _versionId?: TElement
  lastUpdated?: TInstant
  _lastUpdated?: TElement
  source?: TUri
  _source?: TElement
  profile?: Array<TCanonical>
  security?: Array<TCoding>
  tag?: Array<TCoding>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMeta extends z.ZodType<TMeta> {
  get typeName(): 'Meta'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMeta = z.lazy(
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
        versionId: Id.optional(),
        _versionId: Element.optional(),
        lastUpdated: Instant.optional(),
        _lastUpdated: Element.optional(),
        source: Uri.optional(),
        _source: Element.optional(),
        profile: z
          .array(Canonical)
          .describe(
            'A list of profiles (references to [[[StructureDefinition]]] resources) that this resource claims to conform to. The URL is a reference to [[[StructureDefinition.url]]].'
          )
          .optional(),
        security: z
          .array(Coding)
          .describe(
            'Security labels applied to this resource. These tags connect specific resources to the overall security policy and infrastructure.'
          )
          .optional(),
        tag: z
          .array(Coding)
          .describe(
            'Tags applied to this resource. Tags are intended to be used to identify and relate resources to process and workflow, and applications are not required to consider the tags when interpreting the meaning of a resource.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The metadata about a resource. This is content in the resource that is maintained by the infrastructure. Changes to the content might not always be associated with version changes to the resource.'
      )
  )
)
export const Meta = ZMeta as unknown as IMeta

Object.defineProperty(Meta, 'typeName', {
  get: () => 'Meta',
  enumerable: true,
  configurable: true,
})
