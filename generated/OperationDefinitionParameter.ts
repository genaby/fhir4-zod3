import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import {
  OperationDefinitionBinding,
  type TOperationDefinitionBinding,
} from './OperationDefinitionBinding'
import {
  OperationDefinitionReferencedFrom,
  type TOperationDefinitionReferencedFrom,
} from './OperationDefinitionReferencedFrom'

export type TOperationDefinitionParameter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: TCode
  _name?: TElement
  use?: TCode
  _use?: TElement
  min?: number
  _min?: TElement
  max?: string
  _max?: TElement
  documentation?: string
  _documentation?: TElement
  type?: TCode
  _type?: TElement
  targetProfile?: Array<TCanonical>
  searchType?: TCode
  _searchType?: TElement
  binding?: TOperationDefinitionBinding
  referencedFrom?: Array<TOperationDefinitionReferencedFrom>
  part?: Array<TOperationDefinitionParameter>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationDefinitionParameter
  extends z.ZodType<TOperationDefinitionParameter> {
  get typeName(): 'OperationDefinitionParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationDefinitionParameter = z.lazy(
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
        name: Code.optional(),
        _name: Element.optional(),
        use: Code.optional(),
        _use: Element.optional(),
        min: z.number().int().optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        targetProfile: z
          .array(Canonical)
          .describe(
            'Used when the type is "Reference" or "canonical", and identifies a profile structure or implementation Guide that applies to the target of the reference this parameter refers to. If any profiles are specified, then the content must conform to at least one of them. The URL can be a local reference - to a contained StructureDefinition, or a reference to another StructureDefinition or Implementation Guide by a canonical URL. When an implementation guide is specified, the target resource SHALL conform to at least one profile defined in the implementation guide.'
          )
          .optional(),
        searchType: Code.optional(),
        _searchType: Element.optional(),
        binding: OperationDefinitionBinding.optional(),
        referencedFrom: z
          .array(OperationDefinitionReferencedFrom)
          .describe(
            'Identifies other resource parameters within the operation invocation that are expected to resolve to this resource.'
          )
          .optional(),
        part: z
          .array(OperationDefinitionParameter)
          .describe('The parts of a nested Parameter.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A formal computable definition of an operation (on the RESTful interface) or a named query (using the search interaction).'
      )
  )
)
export const OperationDefinitionParameter =
  ZOperationDefinitionParameter as unknown as IOperationDefinitionParameter

Object.defineProperty(OperationDefinitionParameter, 'typeName', {
  get: () => 'OperationDefinitionParameter',
  enumerable: true,
  configurable: true,
})
