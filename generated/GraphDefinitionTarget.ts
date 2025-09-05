import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import {
  GraphDefinitionCompartment,
  type TGraphDefinitionCompartment,
} from './GraphDefinitionCompartment'
import {
  GraphDefinitionLink,
  type TGraphDefinitionLink,
} from './GraphDefinitionLink'

export type TGraphDefinitionTarget = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  params?: string
  _params?: TElement
  profile?: TCanonical
  compartment?: Array<TGraphDefinitionCompartment>
  link?: Array<TGraphDefinitionLink>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGraphDefinitionTarget
  extends z.ZodType<TGraphDefinitionTarget> {
  get typeName(): 'GraphDefinitionTarget'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGraphDefinitionTarget = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        params: z.string().optional(),
        _params: Element.optional(),
        profile: Canonical.optional(),
        compartment: z
          .array(GraphDefinitionCompartment)
          .describe('Compartment Consistency Rules.')
          .optional(),
        link: z
          .array(GraphDefinitionLink)
          .describe('Additional links from target resource.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A formal computable definition of a graph of resources - that is, a coherent set of resources that form a graph by following references. The Graph Definition resource defines a set and makes rules about the set.'
      )
  )
)
export const GraphDefinitionTarget =
  ZGraphDefinitionTarget as unknown as IGraphDefinitionTarget

Object.defineProperty(GraphDefinitionTarget, 'typeName', {
  get: () => 'GraphDefinitionTarget',
  enumerable: true,
  configurable: true,
})
