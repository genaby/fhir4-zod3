import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Instant, type TInstant } from './Instant'
import { ResourceList, type TResourceList } from './ResourceList'

export type TBundleResponse = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  status?: string
  _status?: TElement
  location?: TUri
  _location?: TElement
  etag?: string
  _etag?: TElement
  lastModified?: TInstant
  _lastModified?: TElement
  outcome?: TResourceList
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBundleResponse extends z.ZodType<TBundleResponse> {
  get typeName(): 'BundleResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBundleResponse = z.lazy(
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
        status: z.string().optional(),
        _status: Element.optional(),
        location: Uri.optional(),
        _location: Element.optional(),
        etag: z.string().optional(),
        _etag: Element.optional(),
        lastModified: Instant.optional(),
        _lastModified: Element.optional(),
        outcome: ResourceList.optional(),
      })
      .passthrough()
      .describe('A container for a collection of resources.')
  )
)
export const BundleResponse = ZBundleResponse as unknown as IBundleResponse

Object.defineProperty(BundleResponse, 'typeName', {
  get: () => 'BundleResponse',
  enumerable: true,
  configurable: true,
})
