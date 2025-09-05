import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Coding, type TCoding } from './Coding'
import { Code, type TCode } from './Code'
import {
  QuestionnaireEnableWhen,
  type TQuestionnaireEnableWhen,
} from './QuestionnaireEnableWhen'
import { Canonical, type TCanonical } from './Canonical'
import {
  QuestionnaireAnswerOption,
  type TQuestionnaireAnswerOption,
} from './QuestionnaireAnswerOption'
import {
  QuestionnaireInitial,
  type TQuestionnaireInitial,
} from './QuestionnaireInitial'

export type TQuestionnaireItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  linkId?: string
  _linkId?: TElement
  definition?: TUri
  _definition?: TElement
  code?: Array<TCoding>
  prefix?: string
  _prefix?: TElement
  text?: string
  _text?: TElement
  type?: TCode
  _type?: TElement
  enableWhen?: Array<TQuestionnaireEnableWhen>
  enableBehavior?: TCode
  _enableBehavior?: TElement
  required?: boolean
  _required?: TElement
  repeats?: boolean
  _repeats?: TElement
  readOnly?: boolean
  _readOnly?: TElement
  maxLength?: number
  _maxLength?: TElement
  answerValueSet?: TCanonical
  answerOption?: Array<TQuestionnaireAnswerOption>
  initial?: Array<TQuestionnaireInitial>
  item?: Array<TQuestionnaireItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireItem extends z.ZodType<TQuestionnaireItem> {
  get typeName(): 'QuestionnaireItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireItem = z.lazy(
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
        linkId: z.string().optional(),
        _linkId: Element.optional(),
        definition: Uri.optional(),
        _definition: Element.optional(),
        code: z
          .array(Coding)
          .describe(
            'A terminology code that corresponds to this group or question (e.g. a code from LOINC, which defines many questions and answers).'
          )
          .optional(),
        prefix: z.string().optional(),
        _prefix: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        enableWhen: z
          .array(QuestionnaireEnableWhen)
          .describe(
            'A constraint indicating that this item should only be enabled (displayed/allow answers to be captured) when the specified condition is true.'
          )
          .optional(),
        enableBehavior: Code.optional(),
        _enableBehavior: Element.optional(),
        required: z.boolean().optional(),
        _required: Element.optional(),
        repeats: z.boolean().optional(),
        _repeats: Element.optional(),
        readOnly: z.boolean().optional(),
        _readOnly: Element.optional(),
        maxLength: z.number().int().optional(),
        _maxLength: Element.optional(),
        answerValueSet: Canonical.optional(),
        answerOption: z
          .array(QuestionnaireAnswerOption)
          .describe(
            'One of the permitted answers for a "choice" or "open-choice" question.'
          )
          .optional(),
        initial: z
          .array(QuestionnaireInitial)
          .describe(
            'One or more values that should be pre-populated in the answer when initially rendering the questionnaire for user input.'
          )
          .optional(),
        item: z
          .array(QuestionnaireItem)
          .describe(
            'Text, questions and other groups to be nested beneath a question or group.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions intended to guide the collection of answers from end-users. Questionnaires provide detailed control over order, presentation, phraseology and grouping to allow coherent, consistent data collection.'
      )
  )
)
export const QuestionnaireItem =
  ZQuestionnaireItem as unknown as IQuestionnaireItem

Object.defineProperty(QuestionnaireItem, 'typeName', {
  get: () => 'QuestionnaireItem',
  enumerable: true,
  configurable: true,
})
