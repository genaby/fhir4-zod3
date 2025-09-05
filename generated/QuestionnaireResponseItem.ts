import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import {
  QuestionnaireResponseAnswer,
  type TQuestionnaireResponseAnswer,
} from './QuestionnaireResponseAnswer'

export type TQuestionnaireResponseItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  linkId?: string
  _linkId?: TElement
  definition?: TUri
  _definition?: TElement
  text?: string
  _text?: TElement
  answer?: Array<TQuestionnaireResponseAnswer>
  item?: Array<TQuestionnaireResponseItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireResponseItem
  extends z.ZodType<TQuestionnaireResponseItem> {
  get typeName(): 'QuestionnaireResponseItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireResponseItem = z.lazy(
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
        text: z.string().optional(),
        _text: Element.optional(),
        answer: z
          .array(QuestionnaireResponseAnswer)
          .describe("The respondent's answer(s) to the question.")
          .optional(),
        item: z
          .array(QuestionnaireResponseItem)
          .describe(
            'Questions or sub-groups nested beneath a question or group.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions and their answers. The questions are ordered and grouped into coherent subsets, corresponding to the structure of the grouping of the questionnaire being responded to.'
      )
  )
)
export const QuestionnaireResponseItem =
  ZQuestionnaireResponseItem as unknown as IQuestionnaireResponseItem

Object.defineProperty(QuestionnaireResponseItem, 'typeName', {
  get: () => 'QuestionnaireResponseItem',
  enumerable: true,
  configurable: true,
})
