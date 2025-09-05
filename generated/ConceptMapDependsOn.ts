import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TConceptMapDependsOn = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  property?: TUri
  _property?: TElement
  system?: TCanonical
  value?: string
  _value?: TElement
  display?: string
  _display?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConceptMapDependsOn extends z.ZodType<TConceptMapDependsOn> {
  get typeName(): 'ConceptMapDependsOn'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConceptMapDependsOn = z.lazy(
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
        property: Uri.optional(),
        _property: Element.optional(),
        system: Canonical.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
      })
      .passthrough()
      .describe(
        'A statement of relationships from one set of concepts to one or more other concepts - either concepts in code systems, or data element/data element concepts, or classes in class models.'
      )
  )
)
export const ConceptMapDependsOn =
  ZConceptMapDependsOn as unknown as IConceptMapDependsOn

Object.defineProperty(ConceptMapDependsOn, 'typeName', {
  get: () => 'ConceptMapDependsOn',
  enumerable: true,
  configurable: true,
})
