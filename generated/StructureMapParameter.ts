import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TStructureMapParameter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  valueId?: string
  _valueId?: TElement
  valueString?: string
  _valueString?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueDecimal?: number
  _valueDecimal?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureMapParameter
  extends z.ZodType<TStructureMapParameter> {
  get typeName(): 'StructureMapParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureMapParameter = z.lazy(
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
        valueId: z
          .string()
          .regex(new RegExp('^[A-Za-z0-9\\-\\.]{1,64}$'))
          .describe('Parameter value - variable or literal.')
          .optional(),
        _valueId: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Parameter value - variable or literal.')
          .optional(),
        _valueString: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe('Parameter value - variable or literal.')
          .optional(),
        _valueBoolean: Element.optional(),
        valueInteger: z
          .number()
          .describe('Parameter value - variable or literal.')
          .optional(),
        _valueInteger: Element.optional(),
        valueDecimal: z
          .number()
          .describe('Parameter value - variable or literal.')
          .optional(),
        _valueDecimal: Element.optional(),
      })
      .passthrough()
      .describe(
        'A Map of relationships between 2 structures that can be used to transform data.'
      )
  )
)
export const StructureMapParameter =
  ZStructureMapParameter as unknown as IStructureMapParameter

Object.defineProperty(StructureMapParameter, 'typeName', {
  get: () => 'StructureMapParameter',
  enumerable: true,
  configurable: true,
})
