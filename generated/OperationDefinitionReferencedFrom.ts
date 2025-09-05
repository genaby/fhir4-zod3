import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TOperationDefinitionReferencedFrom = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  source?: string
  _source?: TElement
  sourceId?: string
  _sourceId?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationDefinitionReferencedFrom
  extends z.ZodType<TOperationDefinitionReferencedFrom> {
  get typeName(): 'OperationDefinitionReferencedFrom'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationDefinitionReferencedFrom = z.lazy(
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
        source: z.string().optional(),
        _source: Element.optional(),
        sourceId: z.string().optional(),
        _sourceId: Element.optional(),
      })
      .passthrough()
      .describe(
        'A formal computable definition of an operation (on the RESTful interface) or a named query (using the search interaction).'
      )
  )
)
export const OperationDefinitionReferencedFrom =
  ZOperationDefinitionReferencedFrom as unknown as IOperationDefinitionReferencedFrom

Object.defineProperty(OperationDefinitionReferencedFrom, 'typeName', {
  get: () => 'OperationDefinitionReferencedFrom',
  enumerable: true,
  configurable: true,
})
