import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { BundleLink, type TBundleLink } from './BundleLink'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { ResourceList, type TResourceList } from './ResourceList'
import { BundleSearch, type TBundleSearch } from './BundleSearch'
import { BundleRequest, type TBundleRequest } from './BundleRequest'
import { BundleResponse, type TBundleResponse } from './BundleResponse'

export type TBundleEntry = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  link?: Array<TBundleLink>
  fullUrl?: TUri
  _fullUrl?: TElement
  resource?: TResourceList
  search?: TBundleSearch
  request?: TBundleRequest
  response?: TBundleResponse
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBundleEntry extends z.ZodType<TBundleEntry> {
  get typeName(): 'BundleEntry'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBundleEntry = z.lazy(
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
        link: z
          .array(BundleLink)
          .describe('A series of links that provide context to this entry.')
          .optional(),
        fullUrl: Uri.optional(),
        _fullUrl: Element.optional(),
        resource: ResourceList.optional(),
        search: BundleSearch.optional(),
        request: BundleRequest.optional(),
        response: BundleResponse.optional(),
      })
      .passthrough()
      .describe('A container for a collection of resources.')
  )
)
export const BundleEntry = ZBundleEntry as unknown as IBundleEntry

Object.defineProperty(BundleEntry, 'typeName', {
  get: () => 'BundleEntry',
  enumerable: true,
  configurable: true,
})
