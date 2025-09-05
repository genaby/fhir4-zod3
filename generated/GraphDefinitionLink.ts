import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import {
  GraphDefinitionTarget,
  type TGraphDefinitionTarget,
} from './GraphDefinitionTarget'

export type TGraphDefinitionLink = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  path?: string
  _path?: TElement
  sliceName?: string
  _sliceName?: TElement
  min?: number
  _min?: TElement
  max?: string
  _max?: TElement
  description?: string
  _description?: TElement
  target?: Array<TGraphDefinitionTarget>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGraphDefinitionLink extends z.ZodType<TGraphDefinitionLink> {
  get typeName(): 'GraphDefinitionLink'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGraphDefinitionLink = z.lazy(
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
        path: z.string().optional(),
        _path: Element.optional(),
        sliceName: z.string().optional(),
        _sliceName: Element.optional(),
        min: z.number().int().optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        target: z
          .array(GraphDefinitionTarget)
          .describe('Potential target for the link.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A formal computable definition of a graph of resources - that is, a coherent set of resources that form a graph by following references. The Graph Definition resource defines a set and makes rules about the set.'
      )
  )
)
export const GraphDefinitionLink =
  ZGraphDefinitionLink as unknown as IGraphDefinitionLink

Object.defineProperty(GraphDefinitionLink, 'typeName', {
  get: () => 'GraphDefinitionLink',
  enumerable: true,
  configurable: true,
})
