import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CitationKeyword, type TCitationKeyword } from './CitationKeyword'

export type TCitationKeywordList = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  owner?: string
  _owner?: TElement
  keyword: Array<TCitationKeyword>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationKeywordList extends z.ZodType<TCitationKeywordList> {
  get typeName(): 'CitationKeywordList'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationKeywordList = z.lazy(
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
        owner: z.string().optional(),
        _owner: Element.optional(),
        keyword: z
          .array(CitationKeyword)
          .describe('For each keyword in the keyword list.'),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationKeywordList =
  ZCitationKeywordList as unknown as ICitationKeywordList

Object.defineProperty(CitationKeywordList, 'typeName', {
  get: () => 'CitationKeywordList',
  enumerable: true,
  configurable: true,
})
