import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TValueSetParameter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  valueString?: string
  _valueString?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueDecimal?: number
  _valueDecimal?: TElement
  valueUri?: string
  _valueUri?: TElement
  valueCode?: string
  _valueCode?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetParameter extends z.ZodType<TValueSetParameter> {
  get typeName(): 'ValueSetParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetParameter = z.lazy(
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
        name: z.string().optional(),
        _name: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The value of the parameter.')
          .optional(),
        _valueString: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe('The value of the parameter.')
          .optional(),
        _valueBoolean: Element.optional(),
        valueInteger: z
          .number()
          .describe('The value of the parameter.')
          .optional(),
        _valueInteger: Element.optional(),
        valueDecimal: z
          .number()
          .describe('The value of the parameter.')
          .optional(),
        _valueDecimal: Element.optional(),
        valueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe('The value of the parameter.')
          .optional(),
        _valueUri: Element.optional(),
        valueCode: z
          .string()
          .regex(new RegExp('^[^\\s]+(\\s[^\\s]+)*$'))
          .describe('The value of the parameter.')
          .optional(),
        _valueCode: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The value of the parameter.')
          .optional(),
        _valueDateTime: Element.optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetParameter =
  ZValueSetParameter as unknown as IValueSetParameter

Object.defineProperty(ValueSetParameter, 'typeName', {
  get: () => 'ValueSetParameter',
  enumerable: true,
  configurable: true,
})
