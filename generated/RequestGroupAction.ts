import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import {
  RequestGroupCondition,
  type TRequestGroupCondition,
} from './RequestGroupCondition'
import {
  RequestGroupRelatedAction,
  type TRequestGroupRelatedAction,
} from './RequestGroupRelatedAction'
import { Age, type TAge } from './Age'
import { Period, type TPeriod } from './Period'
import { Duration, type TDuration } from './Duration'
import { Range, type TRange } from './Range'
import { Timing, type TTiming } from './Timing'
import { Reference, type TReference } from './Reference'

export type TRequestGroupAction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  prefix?: string
  _prefix?: TElement
  title?: string
  _title?: TElement
  description?: string
  _description?: TElement
  textEquivalent?: string
  _textEquivalent?: TElement
  priority?: TCode
  _priority?: TElement
  code?: Array<TCodeableConcept>
  documentation?: Array<TRelatedArtifact>
  condition?: Array<TRequestGroupCondition>
  relatedAction?: Array<TRequestGroupRelatedAction>
  timingDateTime?: string
  _timingDateTime?: TElement
  timingAge?: TAge
  timingPeriod?: TPeriod
  timingDuration?: TDuration
  timingRange?: TRange
  timingTiming?: TTiming
  participant?: Array<TReference>
  type?: TCodeableConcept
  groupingBehavior?: TCode
  _groupingBehavior?: TElement
  selectionBehavior?: TCode
  _selectionBehavior?: TElement
  requiredBehavior?: TCode
  _requiredBehavior?: TElement
  precheckBehavior?: TCode
  _precheckBehavior?: TElement
  cardinalityBehavior?: TCode
  _cardinalityBehavior?: TElement
  resource?: TReference
  action?: Array<TRequestGroupAction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRequestGroupAction extends z.ZodType<TRequestGroupAction> {
  get typeName(): 'RequestGroupAction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRequestGroupAction = z.lazy(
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
        prefix: z.string().optional(),
        _prefix: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        textEquivalent: z.string().optional(),
        _textEquivalent: Element.optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        code: z
          .array(CodeableConcept)
          .describe(
            'A code that provides meaning for the action or action group. For example, a section may have a LOINC code for a section of a documentation template.'
          )
          .optional(),
        documentation: z
          .array(RelatedArtifact)
          .describe(
            'Didactic or other informational resources associated with the action that can be provided to the CDS recipient. Information resources can include inline text commentary and links to web resources.'
          )
          .optional(),
        condition: z
          .array(RequestGroupCondition)
          .describe(
            'An expression that describes applicability criteria, or start/stop conditions for the action.'
          )
          .optional(),
        relatedAction: z
          .array(RequestGroupRelatedAction)
          .describe(
            'A relationship to another action such as "before" or "30-60 minutes after start of".'
          )
          .optional(),
        timingDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'An optional value describing when the action should be performed.'
          )
          .optional(),
        _timingDateTime: Element.optional(),
        timingAge: Age.optional(),
        timingPeriod: Period.optional(),
        timingDuration: Duration.optional(),
        timingRange: Range.optional(),
        timingTiming: Timing.optional(),
        participant: z
          .array(Reference)
          .describe(
            'The participant that should perform or be responsible for this action.'
          )
          .optional(),
        type: CodeableConcept.optional(),
        groupingBehavior: Code.optional(),
        _groupingBehavior: Element.optional(),
        selectionBehavior: Code.optional(),
        _selectionBehavior: Element.optional(),
        requiredBehavior: Code.optional(),
        _requiredBehavior: Element.optional(),
        precheckBehavior: Code.optional(),
        _precheckBehavior: Element.optional(),
        cardinalityBehavior: Code.optional(),
        _cardinalityBehavior: Element.optional(),
        resource: Reference.optional(),
        action: z.array(RequestGroupAction).describe('Sub actions.').optional(),
      })
      .passthrough()
      .describe(
        'A group of related requests that can be used to capture intended activities that have inter-dependencies such as "give this medication after that one".'
      )
  )
)
export const RequestGroupAction =
  ZRequestGroupAction as unknown as IRequestGroupAction

Object.defineProperty(RequestGroupAction, 'typeName', {
  get: () => 'RequestGroupAction',
  enumerable: true,
  configurable: true,
})
