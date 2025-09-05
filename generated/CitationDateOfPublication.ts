import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Date, type TDate } from './Date'
import { Element, type TElement } from './Element'

export type TCitationDateOfPublication = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  date?: TDate
  _date?: TElement
  year?: string
  _year?: TElement
  month?: string
  _month?: TElement
  day?: string
  _day?: TElement
  season?: string
  _season?: TElement
  text?: string
  _text?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationDateOfPublication
  extends z.ZodType<TCitationDateOfPublication> {
  get typeName(): 'CitationDateOfPublication'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationDateOfPublication = z.lazy(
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
        date: Date.optional(),
        _date: Element.optional(),
        year: z.string().optional(),
        _year: Element.optional(),
        month: z.string().optional(),
        _month: Element.optional(),
        day: z.string().optional(),
        _day: Element.optional(),
        season: z.string().optional(),
        _season: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationDateOfPublication =
  ZCitationDateOfPublication as unknown as ICitationDateOfPublication

Object.defineProperty(CitationDateOfPublication, 'typeName', {
  get: () => 'CitationDateOfPublication',
  enumerable: true,
  configurable: true,
})
