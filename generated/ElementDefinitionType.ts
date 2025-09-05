import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TElementDefinitionType = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TUri
  _code?: TElement
  profile?: Array<TCanonical>
  targetProfile?: Array<TCanonical>
  aggregation?: Array<'contained' | 'referenced' | 'bundled'>
  _aggregation?: Array<TElement>
  versioning?: 'either' | 'independent' | 'specific'
  _versioning?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElementDefinitionType
  extends z.ZodType<TElementDefinitionType> {
  get typeName(): 'ElementDefinitionType'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinitionType = z.lazy(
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
        code: Uri.optional(),
        _code: Element.optional(),
        profile: z
          .array(Canonical)
          .describe(
            'Identifies a profile structure or implementation Guide that applies to the datatype this element refers to. If any profiles are specified, then the content must conform to at least one of them. The URL can be a local reference - to a contained StructureDefinition, or a reference to another StructureDefinition or Implementation Guide by a canonical URL. When an implementation guide is specified, the type SHALL conform to at least one profile defined in the implementation guide.'
          )
          .optional(),
        targetProfile: z
          .array(Canonical)
          .describe(
            'Used when the type is "Reference" or "canonical", and identifies a profile structure or implementation Guide that applies to the target of the reference this element refers to. If any profiles are specified, then the content must conform to at least one of them. The URL can be a local reference - to a contained StructureDefinition, or a reference to another StructureDefinition or Implementation Guide by a canonical URL. When an implementation guide is specified, the target resource SHALL conform to at least one profile defined in the implementation guide.'
          )
          .optional(),
        aggregation: z
          .array(z.enum(['contained', 'referenced', 'bundled']))
          .describe(
            'If the type is a reference to another resource, how the resource is or can be aggregated - is it a contained resource, or a reference, and if the context is a bundle, is it included in the bundle.'
          )
          .optional(),
        _aggregation: z
          .array(Element)
          .describe('Extensions for aggregation')
          .optional(),
        versioning: z
          .enum(['either', 'independent', 'specific'])
          .describe(
            'Whether this reference needs to be version specific or version independent, or whether either can be used.'
          )
          .optional(),
        _versioning: Element.optional(),
      })
      .passthrough()
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinitionType =
  ZElementDefinitionType as unknown as IElementDefinitionType

Object.defineProperty(ElementDefinitionType, 'typeName', {
  get: () => 'ElementDefinitionType',
  enumerable: true,
  configurable: true,
})
