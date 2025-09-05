import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Coding, type TCoding } from './Coding'
import { Reference, type TReference } from './Reference'

export type TQuestionnaireAnswerOption = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  valueInteger?: number
  _valueInteger?: TElement
  valueDate?: string
  _valueDate?: TElement
  valueTime?: string
  _valueTime?: TElement
  valueString?: string
  _valueString?: TElement
  valueCoding?: TCoding
  valueReference?: TReference
  initialSelected?: boolean
  _initialSelected?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireAnswerOption
  extends z.ZodType<TQuestionnaireAnswerOption> {
  get typeName(): 'QuestionnaireAnswerOption'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireAnswerOption = z.lazy(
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
        valueInteger: z
          .number()
          .describe(
            "A potential answer that's allowed as the answer to this question."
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
            "A potential answer that's allowed as the answer to this question."
          )
          .optional(),
        _valueDate: Element.optional(),
        valueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            "A potential answer that's allowed as the answer to this question."
          )
          .optional(),
        _valueTime: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            "A potential answer that's allowed as the answer to this question."
          )
          .optional(),
        _valueString: Element.optional(),
        valueCoding: Coding.optional(),
        valueReference: Reference.optional(),
        initialSelected: z.boolean().optional(),
        _initialSelected: Element.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions intended to guide the collection of answers from end-users. Questionnaires provide detailed control over order, presentation, phraseology and grouping to allow coherent, consistent data collection.'
      )
  )
)
export const QuestionnaireAnswerOption =
  ZQuestionnaireAnswerOption as unknown as IQuestionnaireAnswerOption

Object.defineProperty(QuestionnaireAnswerOption, 'typeName', {
  get: () => 'QuestionnaireAnswerOption',
  enumerable: true,
  configurable: true,
})
