import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Coding, type TCoding } from './Coding'
import { Quantity, type TQuantity } from './Quantity'
import { Reference, type TReference } from './Reference'

export type TQuestionnaireEnableWhen = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  question?: string
  _question?: TElement
  operator?: TCode
  _operator?: TElement
  answerBoolean?: boolean
  _answerBoolean?: TElement
  answerDecimal?: number
  _answerDecimal?: TElement
  answerInteger?: number
  _answerInteger?: TElement
  answerDate?: string
  _answerDate?: TElement
  answerDateTime?: string
  _answerDateTime?: TElement
  answerTime?: string
  _answerTime?: TElement
  answerString?: string
  _answerString?: TElement
  answerCoding?: TCoding
  answerQuantity?: TQuantity
  answerReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireEnableWhen
  extends z.ZodType<TQuestionnaireEnableWhen> {
  get typeName(): 'QuestionnaireEnableWhen'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireEnableWhen = z.lazy(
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
        question: z.string().optional(),
        _question: Element.optional(),
        operator: Code.optional(),
        _operator: Element.optional(),
        answerBoolean: z
          .boolean()
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerBoolean: Element.optional(),
        answerDecimal: z
          .number()
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerDecimal: Element.optional(),
        answerInteger: z
          .number()
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerInteger: Element.optional(),
        answerDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerDate: Element.optional(),
        answerDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerDateTime: Element.optional(),
        answerTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerTime: Element.optional(),
        answerString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'A value that the referenced question is tested using the specified operator in order for the item to be enabled.'
          )
          .optional(),
        _answerString: Element.optional(),
        answerCoding: Coding.optional(),
        answerQuantity: Quantity.optional(),
        answerReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions intended to guide the collection of answers from end-users. Questionnaires provide detailed control over order, presentation, phraseology and grouping to allow coherent, consistent data collection.'
      )
  )
)
export const QuestionnaireEnableWhen =
  ZQuestionnaireEnableWhen as unknown as IQuestionnaireEnableWhen

Object.defineProperty(QuestionnaireEnableWhen, 'typeName', {
  get: () => 'QuestionnaireEnableWhen',
  enumerable: true,
  configurable: true,
})
