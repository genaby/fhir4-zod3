import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TOperationDefinitionBinding = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  strength?: TCode
  _strength?: TElement
  valueSet: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationDefinitionBinding
  extends z.ZodType<TOperationDefinitionBinding> {
  get typeName(): 'OperationDefinitionBinding'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationDefinitionBinding = z.lazy(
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
        strength: Code.optional(),
        _strength: Element.optional(),
        valueSet: Canonical,
      })
      .passthrough()
      .describe(
        'A formal computable definition of an operation (on the RESTful interface) or a named query (using the search interaction).'
      )
  )
)
export const OperationDefinitionBinding =
  ZOperationDefinitionBinding as unknown as IOperationDefinitionBinding

Object.defineProperty(OperationDefinitionBinding, 'typeName', {
  get: () => 'OperationDefinitionBinding',
  enumerable: true,
  configurable: true,
})
