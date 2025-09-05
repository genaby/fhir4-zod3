import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Identifier, type TIdentifier } from './Identifier'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { Date, type TDate } from './Date'

export type TCitationPublishedIn = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  identifier?: Array<TIdentifier>
  title?: string
  _title?: TElement
  publisher?: TReference
  publisherLocation?: string
  _publisherLocation?: TElement
  startDate?: TDate
  _startDate?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationPublishedIn extends z.ZodType<TCitationPublishedIn> {
  get typeName(): 'CitationPublishedIn'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationPublishedIn = z.lazy(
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
        type: CodeableConcept.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'Journal identifiers include ISSN, ISO Abbreviation and NLMuniqueID; Book identifiers include ISBN.'
          )
          .optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        publisher: Reference.optional(),
        publisherLocation: z.string().optional(),
        _publisherLocation: Element.optional(),
        startDate: Date.optional(),
        _startDate: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationPublishedIn =
  ZCitationPublishedIn as unknown as ICitationPublishedIn

Object.defineProperty(CitationPublishedIn, 'typeName', {
  get: () => 'CitationPublishedIn',
  enumerable: true,
  configurable: true,
})
