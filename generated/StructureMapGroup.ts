import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { StructureMapInput, type TStructureMapInput } from './StructureMapInput'
import { StructureMapRule, type TStructureMapRule } from './StructureMapRule'

export type TStructureMapGroup = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: TId
  _name?: TElement
  extends?: TId
  _extends?: TElement
  typeMode?: TCode
  _typeMode?: TElement
  documentation?: string
  _documentation?: TElement
  input: Array<TStructureMapInput>
  rule: Array<TStructureMapRule>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapGroup extends z.ZodType<TStructureMapGroup> {
  get typeName(): 'StructureMapGroup'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapGroup = z.lazy(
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
        extends: Id.optional(),
        _extends: Element.optional(),
        typeMode: Code.optional(),
        _typeMode: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        input: z
          .array(StructureMapInput)
          .describe(
            'A name assigned to an instance of data. The instance must be provided when the mapping is invoked.'
          ),
        rule: z
          .array(StructureMapRule)
          .describe('Transform Rule from source to target.'),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapGroup =
  ZStructureMapGroup as unknown as IStructureMapGroup

Object.defineProperty(StructureMapGroup, 'typeName', {
  get: () => 'StructureMapGroup',
  enumerable: true,
  configurable: true,
})
