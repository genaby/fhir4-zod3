import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'

export type TBundleLink = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  relation?: string
  _relation?: TElement
  url?: TUri
  _url?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBundleLink extends z.ZodType<TBundleLink> {
  get typeName(): 'BundleLink'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBundleLink = z.lazy(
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
        relation: z.string().optional(),
        _relation: Element.optional(),
        url: Uri.optional(),
        _url: Element.optional(),
      })
      .passthrough()
      .describe('A container for a collection of resources.')
  )
)
export const BundleLink = ZBundleLink as unknown as IBundleLink

Object.defineProperty(BundleLink, 'typeName', {
  get: () => 'BundleLink',
  enumerable: true,
  configurable: true,
})
