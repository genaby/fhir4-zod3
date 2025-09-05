import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Coding, type TCoding } from './Coding'

export type TCodeSystemProperty1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  valueCode?: string
  _valueCode?: TElement
  valueCoding?: TCoding
  valueString?: string
  _valueString?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valueDecimal?: number
  _valueDecimal?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeSystemProperty1 extends z.ZodType<TCodeSystemProperty1> {
  get typeName(): 'CodeSystemProperty1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeSystemProperty1 = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        valueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe('The value of this property.')
          .optional(),
        _valueCode: Element.optional(),
        valueCoding: Coding.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The value of this property.')
          .optional(),
        _valueString: Element.optional(),
        valueInteger: z
          .number()
          .describe('The value of this property.')
          .optional(),
        _valueInteger: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe('The value of this property.')
          .optional(),
        _valueBoolean: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The value of this property.')
          .optional(),
        _valueDateTime: Element.optional(),
        valueDecimal: z
          .number()
          .describe('The value of this property.')
          .optional(),
        _valueDecimal: Element.optional(),
      })
      .passthrough()
      .describe(
        'The CodeSystem resource is used to declare the existence of and describe a code system or code system supplement and its key properties, and optionally define a part or all of its content.'
      )
  )
)
export const CodeSystemProperty1 =
  ZCodeSystemProperty1 as unknown as ICodeSystemProperty1

Object.defineProperty(CodeSystemProperty1, 'typeName', {
  get: () => 'CodeSystemProperty1',
  enumerable: true,
  configurable: true,
})
