import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import { Identifier, type TIdentifier } from './Identifier'

export type TCitationRelatedArticle = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  citationReference?: TReference
  citationMarkdown?: string
  _citationMarkdown?: TElement
  identifier?: Array<TIdentifier>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationRelatedArticle
  extends z.ZodType<TCitationRelatedArticle> {
  get typeName(): 'CitationRelatedArticle'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationRelatedArticle = z.lazy(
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
        citationReference: Reference.optional(),
        citationMarkdown: z.string().optional(),
        _citationMarkdown: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe('Citation identifier for the related article.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationRelatedArticle =
  ZCitationRelatedArticle as unknown as ICitationRelatedArticle

Object.defineProperty(CitationRelatedArticle, 'typeName', {
  get: () => 'CitationRelatedArticle',
  enumerable: true,
  configurable: true,
})
