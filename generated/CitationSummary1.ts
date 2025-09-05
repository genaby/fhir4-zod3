import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'

export type TCitationSummary1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  style?: TCodeableConcept
  source?: TCodeableConcept
  value?: string
  _value?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationSummary1 extends z.ZodType<TCitationSummary1> {
  get typeName(): 'CitationSummary1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationSummary1 = z.lazy(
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
        style: CodeableConcept.optional(),
        source: CodeableConcept.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationSummary1 =
  ZCitationSummary1 as unknown as ICitationSummary1

Object.defineProperty(CitationSummary1, 'typeName', {
  get: () => 'CitationSummary1',
  enumerable: true,
  configurable: true,
})
