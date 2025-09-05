import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import {
  ConceptMapDependsOn,
  type TConceptMapDependsOn,
} from './ConceptMapDependsOn'

export type TConceptMapTarget = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  display?: string
  _display?: TElement
  equivalence?: TCode
  _equivalence?: TElement
  comment?: string
  _comment?: TElement
  dependsOn?: Array<TConceptMapDependsOn>
  product?: Array<TConceptMapDependsOn>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConceptMapTarget extends z.ZodType<TConceptMapTarget> {
  get typeName(): 'ConceptMapTarget'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConceptMapTarget = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        equivalence: Code.optional(),
        _equivalence: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
        dependsOn: z
          .array(ConceptMapDependsOn)
          .describe(
            'A set of additional dependencies for this mapping to hold. This mapping is only applicable if the specified element can be resolved, and it has the specified value.'
          )
          .optional(),
        product: z
          .array(ConceptMapDependsOn)
          .describe(
            'A set of additional outcomes from this mapping to other elements. To properly execute this mapping, the specified element must be mapped to some data element or source that is in context. The mapping may still be useful without a place for the additional data elements, but the equivalence cannot be relied on.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A statement of relationships from one set of concepts to one or more other concepts - either concepts in code systems, or data element/data element concepts, or classes in class models.'
      )
  )
)
export const ConceptMapTarget =
  ZConceptMapTarget as unknown as IConceptMapTarget

Object.defineProperty(ConceptMapTarget, 'typeName', {
  get: () => 'ConceptMapTarget',
  enumerable: true,
  configurable: true,
})
