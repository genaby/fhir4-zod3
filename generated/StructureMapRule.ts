import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import {
  StructureMapSource,
  type TStructureMapSource,
} from './StructureMapSource'
import {
  StructureMapTarget,
  type TStructureMapTarget,
} from './StructureMapTarget'
import {
  StructureMapDependent,
  type TStructureMapDependent,
} from './StructureMapDependent'

export type TStructureMapRule = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: TId
  _name?: TElement
  source: Array<TStructureMapSource>
  target?: Array<TStructureMapTarget>
  rule?: Array<TStructureMapRule>
  dependent?: Array<TStructureMapDependent>
  documentation?: string
  _documentation?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapRule extends z.ZodType<TStructureMapRule> {
  get typeName(): 'StructureMapRule'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapRule = z.lazy(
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
        name: Id.optional(),
        _name: Element.optional(),
        source: z
          .array(StructureMapSource)
          .describe('Source inputs to the mapping.'),
        target: z
          .array(StructureMapTarget)
          .describe('Content to create because of this mapping rule.')
          .optional(),
        rule: z
          .array(StructureMapRule)
          .describe('Rules contained in this rule.')
          .optional(),
        dependent: z
          .array(StructureMapDependent)
          .describe('Which other rules to apply in the context of this rule.')
          .optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapRule =
  ZStructureMapRule as unknown as IStructureMapRule

Object.defineProperty(StructureMapRule, 'typeName', {
  get: () => 'StructureMapRule',
  enumerable: true,
  configurable: true,
})
