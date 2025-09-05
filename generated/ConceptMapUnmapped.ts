import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TConceptMapUnmapped = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  mode?: TCode
  _mode?: TElement
  code?: TCode
  _code?: TElement
  display?: string
  _display?: TElement
  url?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConceptMapUnmapped extends z.ZodType<TConceptMapUnmapped> {
  get typeName(): 'ConceptMapUnmapped'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConceptMapUnmapped = z.lazy(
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
        mode: Code.optional(),
        _mode: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        url: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'A statement of relationships from one set of concepts to one or more other concepts - either concepts in code systems, or data element/data element concepts, or classes in class models.'
      )
  )
)
export const ConceptMapUnmapped =
  ZConceptMapUnmapped as unknown as IConceptMapUnmapped

Object.defineProperty(ConceptMapUnmapped, 'typeName', {
  get: () => 'ConceptMapUnmapped',
  enumerable: true,
  configurable: true,
})
