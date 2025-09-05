import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  CitationPublishedIn,
  type TCitationPublishedIn,
} from './CitationPublishedIn'
import {
  CitationPeriodicRelease,
  type TCitationPeriodicRelease,
} from './CitationPeriodicRelease'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'

export type TCitationPublicationForm = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  publishingModel?: TCodeableConcept
  publishedIn?: TCitationPublishedIn
  periodicRelease?: Array<TCitationPeriodicRelease>
  articleDate?: TDateTime
  _articleDate?: TElement
  revisionDate?: TDateTime
  _revisionDate?: TElement
  language?: Array<TCodeableConcept>
  pageString?: string
  _pageString?: TElement
  firstPage?: string
  _firstPage?: TElement
  lastPage?: string
  _lastPage?: TElement
  pageCount?: string
  _pageCount?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationPublicationForm
  extends z.ZodType<TCitationPublicationForm> {
  get typeName(): 'CitationPublicationForm'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationPublicationForm = z.lazy(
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
        publishingModel: CodeableConcept.optional(),
        publishedIn: CitationPublishedIn.optional(),
        periodicRelease: z
          .array(CitationPeriodicRelease)
          .describe('The specific issue in which the cited article resides.')
          .optional(),
        articleDate: DateTime.optional(),
        _articleDate: Element.optional(),
        revisionDate: DateTime.optional(),
        _revisionDate: Element.optional(),
        language: z
          .array(CodeableConcept)
          .describe('Language in which this form of the article is published.')
          .optional(),
        pageString: z.string().optional(),
        _pageString: Element.optional(),
        firstPage: z.string().optional(),
        _firstPage: Element.optional(),
        lastPage: z.string().optional(),
        _lastPage: Element.optional(),
        pageCount: z.string().optional(),
        _pageCount: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationPublicationForm =
  ZCitationPublicationForm as unknown as ICitationPublicationForm

Object.defineProperty(CitationPublicationForm, 'typeName', {
  get: () => 'CitationPublicationForm',
  enumerable: true,
  configurable: true,
})
