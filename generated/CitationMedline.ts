import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Date, type TDate } from './Date'
import {
  CitationDateOnPubMed,
  type TCitationDateOnPubMed,
} from './CitationDateOnPubMed'
import {
  CitationRelatedArticle,
  type TCitationRelatedArticle,
} from './CitationRelatedArticle'

export type TCitationMedline = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  state?: TCode
  _state?: TElement
  owner?: TCode
  _owner?: TElement
  dateCreated?: TDate
  _dateCreated?: TElement
  dateCompleted?: TDate
  _dateCompleted?: TElement
  dateRevised?: TDate
  _dateRevised?: TElement
  dateOnPubMed?: Array<TCitationDateOnPubMed>
  publicationState?: TCode
  _publicationState?: TElement
  relatedArticle?: Array<TCitationRelatedArticle>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationMedline extends z.ZodType<TCitationMedline> {
  get typeName(): 'CitationMedline'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationMedline = z.lazy(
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
        state: Code.optional(),
        _state: Element.optional(),
        owner: Code.optional(),
        _owner: Element.optional(),
        dateCreated: Date.optional(),
        _dateCreated: Element.optional(),
        dateCompleted: Date.optional(),
        _dateCompleted: Element.optional(),
        dateRevised: Date.optional(),
        _dateRevised: Element.optional(),
        dateOnPubMed: z
          .array(CitationDateOnPubMed)
          .describe('Date of PubMed publication.')
          .optional(),
        publicationState: Code.optional(),
        _publicationState: Element.optional(),
        relatedArticle: z
          .array(CitationRelatedArticle)
          .describe('Citation details for the related article.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationMedline = ZCitationMedline as unknown as ICitationMedline

Object.defineProperty(CitationMedline, 'typeName', {
  get: () => 'CitationMedline',
  enumerable: true,
  configurable: true,
})
