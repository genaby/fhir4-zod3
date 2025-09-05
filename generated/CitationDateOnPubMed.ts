import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'

export type TCitationDateOnPubMed = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  publicationState?: TCode
  _publicationState?: TElement
  date?: TDateTime
  _date?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationDateOnPubMed
  extends z.ZodType<TCitationDateOnPubMed> {
  get typeName(): 'CitationDateOnPubMed'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationDateOnPubMed = z.lazy(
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
        publicationState: Code.optional(),
        _publicationState: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationDateOnPubMed =
  ZCitationDateOnPubMed as unknown as ICitationDateOnPubMed

Object.defineProperty(CitationDateOnPubMed, 'typeName', {
  get: () => 'CitationDateOnPubMed',
  enumerable: true,
  configurable: true,
})
