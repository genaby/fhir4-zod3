import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Canonical, type TCanonical } from './Canonical'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'

export type TStructureMapStructure = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  url: TCanonical
  mode?: TCode
  _mode?: TElement
  alias?: string
  _alias?: TElement
  documentation?: string
  _documentation?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapStructure
  extends z.ZodType<TStructureMapStructure> {
  get typeName(): 'StructureMapStructure'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapStructure = z.lazy(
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
        url: Canonical,
        mode: Code.optional(),
        _mode: Element.optional(),
        alias: z.string().optional(),
        _alias: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapStructure =
  ZStructureMapStructure as unknown as IStructureMapStructure

Object.defineProperty(StructureMapStructure, 'typeName', {
  get: () => 'StructureMapStructure',
  enumerable: true,
  configurable: true,
})
