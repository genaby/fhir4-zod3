import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TElementDefinitionBinding = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  strength?: 'required' | 'extensible' | 'preferred' | 'example'
  _strength?: TElement
  description?: string
  _description?: TElement
  valueSet?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElementDefinitionBinding
  extends z.ZodType<TElementDefinitionBinding> {
  get typeName(): 'ElementDefinitionBinding'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinitionBinding = z.lazy(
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
        strength: z
          .enum(['required', 'extensible', 'preferred', 'example'])
          .describe(
            'Indicates the degree of conformance expectations associated with this binding - that is, the degree to which the provided value set must be adhered to in the instances.'
          )
          .optional(),
        _strength: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        valueSet: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinitionBinding =
  ZElementDefinitionBinding as unknown as IElementDefinitionBinding

Object.defineProperty(ElementDefinitionBinding, 'typeName', {
  get: () => 'ElementDefinitionBinding',
  enumerable: true,
  configurable: true,
})
