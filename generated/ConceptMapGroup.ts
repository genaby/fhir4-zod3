import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { ConceptMapElement, type TConceptMapElement } from './ConceptMapElement'
import {
  ConceptMapUnmapped,
  type TConceptMapUnmapped,
} from './ConceptMapUnmapped'

export type TConceptMapGroup = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  source?: TUri
  _source?: TElement
  sourceVersion?: string
  _sourceVersion?: TElement
  target?: TUri
  _target?: TElement
  targetVersion?: string
  _targetVersion?: TElement
  element: Array<TConceptMapElement>
  unmapped?: TConceptMapUnmapped
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConceptMapGroup extends z.ZodType<TConceptMapGroup> {
  get typeName(): 'ConceptMapGroup'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConceptMapGroup = z.lazy(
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
        source: Uri.optional(),
        _source: Element.optional(),
        sourceVersion: z.string().optional(),
        _sourceVersion: Element.optional(),
        target: Uri.optional(),
        _target: Element.optional(),
        targetVersion: z.string().optional(),
        _targetVersion: Element.optional(),
        element: z
          .array(ConceptMapElement)
          .describe(
            'Mappings for an individual concept in the source to one or more concepts in the target.'
          ),
        unmapped: ConceptMapUnmapped.optional(),
      })
      .passthrough()
      .describe(
        'A statement of relationships from one set of concepts to one or more other concepts - either concepts in code systems, or data element/data element concepts, or classes in class models.'
      )
  )
)
export const ConceptMapGroup = ZConceptMapGroup as unknown as IConceptMapGroup

Object.defineProperty(ConceptMapGroup, 'typeName', {
  get: () => 'ConceptMapGroup',
  enumerable: true,
  configurable: true,
})
