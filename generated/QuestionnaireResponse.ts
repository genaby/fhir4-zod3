import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { Canonical, type TCanonical } from './Canonical'
import { DateTime, type TDateTime } from './DateTime'
import {
  QuestionnaireResponseItem,
  type TQuestionnaireResponseItem,
} from './QuestionnaireResponseItem'

export type TQuestionnaireResponse = {
  resourceType: 'QuestionnaireResponse'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  basedOn?: Array<TReference>
  partOf?: Array<TReference>
  questionnaire?: TCanonical
  status?: TCode
  _status?: TElement
  subject?: TReference
  encounter?: TReference
  authored?: TDateTime
  _authored?: TElement
  author?: TReference
  source?: TReference
  item?: Array<TQuestionnaireResponseItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuestionnaireResponse
  extends z.ZodType<TQuestionnaireResponse> {
  get typeName(): 'QuestionnaireResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuestionnaireResponse = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('QuestionnaireResponse')
          .describe('This is a QuestionnaireResponse resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: Identifier.optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'The order, proposal or plan that is fulfilled in whole or in part by this QuestionnaireResponse.  For example, a ServiceRequest seeking an intake assessment or a decision support recommendation to assess for post-partum depression.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A procedure or observation that this questionnaire was performed as part of the execution of.  For example, the surgery a checklist was executed as part of.'
          )
          .optional(),
        questionnaire: Canonical.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        authored: DateTime.optional(),
        _authored: Element.optional(),
        author: Reference.optional(),
        source: Reference.optional(),
        item: z
          .array(QuestionnaireResponseItem)
          .describe(
            'A group or question item from the original questionnaire for which answers are provided.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A structured set of questions and their answers. The questions are ordered and grouped into coherent subsets, corresponding to the structure of the grouping of the questionnaire being responded to.'
      )
  )
)
export const QuestionnaireResponse =
  ZQuestionnaireResponse as unknown as IQuestionnaireResponse

Object.defineProperty(QuestionnaireResponse, 'typeName', {
  get: () => 'QuestionnaireResponse',
  enumerable: true,
  configurable: true,
})
