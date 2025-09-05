import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'
import { Coding, type TCoding } from './Coding'
import { Quantity, type TQuantity } from './Quantity'
import { Reference, type TReference } from './Reference'

export type TContractAnswer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueDecimal?: number
  _valueDecimal?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueDate?: string
  _valueDate?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valueTime?: string
  _valueTime?: TElement
  valueString?: string
  _valueString?: TElement
  valueUri?: string
  _valueUri?: TElement
  valueAttachment?: TAttachment
  valueCoding?: TCoding
  valueQuantity?: TQuantity
  valueReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractAnswer extends z.ZodType<TContractAnswer> {
  get typeName(): 'ContractAnswer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractAnswer = z.lazy(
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
        valueBoolean: z
          .boolean()
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueDecimal: z
          .number()
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueDecimal: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueInteger: Element.optional(),
        valueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueDate: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Response to an offer clause or question text,  which enables selection of values to be agreed to, e.g., the period of participation, the date of occupancy of a rental, warrently duration, or whether biospecimen may be used for further research.'
          )
          .optional(),
        _valueUri: Element.optional(),
        valueAttachment: Attachment.optional(),
        valueCoding: Coding.optional(),
        valueQuantity: Quantity.optional(),
        valueReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractAnswer = ZContractAnswer as unknown as IContractAnswer

Object.defineProperty(ContractAnswer, 'typeName', {
  get: () => 'ContractAnswer',
  enumerable: true,
  configurable: true,
})
