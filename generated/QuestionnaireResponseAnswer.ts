import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'
import { Coding, type TCoding } from './Coding'
import { Quantity, type TQuantity } from './Quantity'
import { Reference, type TReference } from './Reference'
import {
  QuestionnaireResponseItem,
  type TQuestionnaireResponseItem,
} from './QuestionnaireResponseItem'

export type TQuestionnaireResponseAnswer = {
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
  item?: Array<TQuestionnaireResponseItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireResponseAnswer
  extends z.ZodType<TQuestionnaireResponseAnswer> {
  get typeName(): 'QuestionnaireResponseAnswer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireResponseAnswer = z.lazy(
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
            'The answer (or one of the answers) provided by the respondent to the question.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueDecimal: z
          .number()
          .describe(
            'The answer (or one of the answers) provided by the respondent to the question.'
          )
          .optional(),
        _valueDecimal: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'The answer (or one of the answers) provided by the respondent to the question.'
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
            'The answer (or one of the answers) provided by the respondent to the question.'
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
            'The answer (or one of the answers) provided by the respondent to the question.'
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
            'The answer (or one of the answers) provided by the respondent to the question.'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The answer (or one of the answers) provided by the respondent to the question.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'The answer (or one of the answers) provided by the respondent to the question.'
          )
          .optional(),
        _valueUri: Element.optional(),
        valueAttachment: Attachment.optional(),
        valueCoding: Coding.optional(),
        valueQuantity: Quantity.optional(),
        valueReference: Reference.optional(),
        item: z
          .array(QuestionnaireResponseItem)
          .describe(
            'Nested groups and/or questions found within this particular answer.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions and their answers. The questions are ordered and grouped into coherent subsets, corresponding to the structure of the grouping of the questionnaire being responded to.'
      )
  )
)
export const QuestionnaireResponseAnswer =
  ZQuestionnaireResponseAnswer as unknown as IQuestionnaireResponseAnswer

Object.defineProperty(QuestionnaireResponseAnswer, 'typeName', {
  get: () => 'QuestionnaireResponseAnswer',
  enumerable: true,
  configurable: true,
})
