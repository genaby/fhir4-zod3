import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { ContactDetail, type TContactDetail } from './ContactDetail'

export type TContributor = {
  id?: string
  extension?: Array<TExtension>
  type?: 'author' | 'editor' | 'reviewer' | 'endorser'
  _type?: TElement
  name?: string
  _name?: TElement
  contact?: Array<TContactDetail>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContributor extends z.ZodType<TContributor> {
  get typeName(): 'Contributor'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContributor = z.lazy(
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
          .enum(['author', 'editor', 'reviewer', 'endorser'])
          .describe('The type of contributor.')
          .optional(),
        _type: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the contributor.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A contributor to the content of a knowledge asset, including authors, editors, reviewers, and endorsers.'
      )
  )
)
export const Contributor = ZContributor as unknown as IContributor

Object.defineProperty(Contributor, 'typeName', {
  get: () => 'Contributor',
  enumerable: true,
  configurable: true,
})
