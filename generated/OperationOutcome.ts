import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import {
  OperationOutcomeIssue,
  type TOperationOutcomeIssue,
} from './OperationOutcomeIssue'

export type TOperationOutcome = {
  resourceType: 'OperationOutcome'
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
  issue: Array<TOperationOutcomeIssue>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationOutcome extends z.ZodType<TOperationOutcome> {
  get typeName(): 'OperationOutcome'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationOutcome = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('OperationOutcome')
          .describe('This is a OperationOutcome resource'),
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
        issue: z
          .array(OperationOutcomeIssue)
          .describe(
            'An error, warning, or information message that results from a system action.'
          ),
      })
      .passthrough()
      .describe(
        'A collection of error, warning, or information messages that result from a system action.'
      )
  )
)
export const OperationOutcome =
  ZOperationOutcome as unknown as IOperationOutcome

Object.defineProperty(OperationOutcome, 'typeName', {
  get: () => 'OperationOutcome',
  enumerable: true,
  configurable: true,
})
