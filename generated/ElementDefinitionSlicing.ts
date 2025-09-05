import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  ElementDefinitionDiscriminator,
  type TElementDefinitionDiscriminator,
} from './ElementDefinitionDiscriminator'
import { Element, type TElement } from './Element'

export type TElementDefinitionSlicing = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  discriminator?: Array<TElementDefinitionDiscriminator>
  description?: string
  _description?: TElement
  ordered?: boolean
  _ordered?: TElement
  rules?: 'closed' | 'open' | 'openAtEnd'
  _rules?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElementDefinitionSlicing
  extends z.ZodType<TElementDefinitionSlicing> {
  get typeName(): 'ElementDefinitionSlicing'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinitionSlicing = z.lazy(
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
        discriminator: z
          .array(ElementDefinitionDiscriminator)
          .describe(
            'Designates which child elements are used to discriminate between the slices when processing an instance. If one or more discriminators are provided, the value of the child elements in the instance data SHALL completely distinguish which slice the element in the resource matches based on the allowed values for those elements in each of the slices.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        ordered: z.boolean().optional(),
        _ordered: Element.optional(),
        rules: z
          .enum(['closed', 'open', 'openAtEnd'])
          .describe(
            'Whether additional slices are allowed or not. When the slices are ordered, profile authors can also say that additional slices are only allowed at the end.'
          )
          .optional(),
        _rules: Element.optional(),
      })
      .passthrough()
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinitionSlicing =
  ZElementDefinitionSlicing as unknown as IElementDefinitionSlicing

Object.defineProperty(ElementDefinitionSlicing, 'typeName', {
  get: () => 'ElementDefinitionSlicing',
  enumerable: true,
  configurable: true,
})
