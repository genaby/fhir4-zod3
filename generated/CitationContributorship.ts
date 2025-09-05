import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CitationEntry, type TCitationEntry } from './CitationEntry'
import { CitationSummary1, type TCitationSummary1 } from './CitationSummary1'

export type TCitationContributorship = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  complete?: boolean
  _complete?: TElement
  entry?: Array<TCitationEntry>
  summary?: Array<TCitationSummary1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationContributorship
  extends z.ZodType<TCitationContributorship> {
  get typeName(): 'CitationContributorship'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationContributorship = z.lazy(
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
        complete: z.boolean().optional(),
        _complete: Element.optional(),
        entry: z
          .array(CitationEntry)
          .describe(
            'An individual entity named in the author list or contributor list.'
          )
          .optional(),
        summary: z
          .array(CitationSummary1)
          .describe(
            'Used to record a display of the author/contributor list without separate coding for each list member.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationContributorship =
  ZCitationContributorship as unknown as ICitationContributorship

Object.defineProperty(CitationContributorship, 'typeName', {
  get: () => 'CitationContributorship',
  enumerable: true,
  configurable: true,
})
