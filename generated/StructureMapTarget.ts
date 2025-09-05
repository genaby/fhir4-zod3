import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import {
  StructureMapParameter,
  type TStructureMapParameter,
} from './StructureMapParameter'

export type TStructureMapTarget = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  context?: TId
  _context?: TElement
  contextType?: TCode
  _contextType?: TElement
  element?: string
  _element?: TElement
  variable?: TId
  _variable?: TElement
  listMode?: Array<TCode>
  _listMode?: Array<TElement>
  listRuleId?: TId
  _listRuleId?: TElement
  transform?: TCode
  _transform?: TElement
  parameter?: Array<TStructureMapParameter>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapTarget extends z.ZodType<TStructureMapTarget> {
  get typeName(): 'StructureMapTarget'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapTarget = z.lazy(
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
        context: Id.optional(),
        _context: Element.optional(),
        contextType: Code.optional(),
        _contextType: Element.optional(),
        element: z.string().optional(),
        _element: Element.optional(),
        variable: Id.optional(),
        _variable: Element.optional(),
        listMode: z
          .array(Code)
          .describe('If field is a list, how to manage the list.')
          .optional(),
        _listMode: z
          .array(Element)
          .describe('Extensions for listMode')
          .optional(),
        listRuleId: Id.optional(),
        _listRuleId: Element.optional(),
        transform: Code.optional(),
        _transform: Element.optional(),
        parameter: z
          .array(StructureMapParameter)
          .describe('Parameters to the transform.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapTarget =
  ZStructureMapTarget as unknown as IStructureMapTarget

Object.defineProperty(StructureMapTarget, 'typeName', {
  get: () => 'StructureMapTarget',
  enumerable: true,
  configurable: true,
})
