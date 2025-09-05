import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { GoalTarget, type TGoalTarget } from './GoalTarget'
import { Date, type TDate } from './Date'
import { Annotation, type TAnnotation } from './Annotation'

export type TGoal = {
  resourceType: 'Goal'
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
  identifier?: Array<TIdentifier>
  lifecycleStatus?: TCode
  _lifecycleStatus?: TElement
  achievementStatus?: TCodeableConcept
  category?: Array<TCodeableConcept>
  priority?: TCodeableConcept
  description: TCodeableConcept
  subject: TReference
  startDate?: string
  _startDate?: TElement
  startCodeableConcept?: TCodeableConcept
  target?: Array<TGoalTarget>
  statusDate?: TDate
  _statusDate?: TElement
  statusReason?: string
  _statusReason?: TElement
  expressedBy?: TReference
  addresses?: Array<TReference>
  note?: Array<TAnnotation>
  outcomeCode?: Array<TCodeableConcept>
  outcomeReference?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGoal extends z.ZodType<TGoal> {
  get typeName(): 'Goal'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGoal = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Goal').describe('This is a Goal resource'),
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
        identifier: z
          .array(Identifier)
          .describe(
            'Business identifiers assigned to this goal by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        lifecycleStatus: Code.optional(),
        _lifecycleStatus: Element.optional(),
        achievementStatus: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe('Indicates a category the goal falls within.')
          .optional(),
        priority: CodeableConcept.optional(),
        description: CodeableConcept,
        subject: Reference,
        startDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The date or event after which the goal should begin being pursued.'
          )
          .optional(),
        _startDate: Element.optional(),
        startCodeableConcept: CodeableConcept.optional(),
        target: z
          .array(GoalTarget)
          .describe('Indicates what should be done by when.')
          .optional(),
        statusDate: Date.optional(),
        _statusDate: Element.optional(),
        statusReason: z.string().optional(),
        _statusReason: Element.optional(),
        expressedBy: Reference.optional(),
        addresses: z
          .array(Reference)
          .describe(
            'The identified conditions and other health record elements that are intended to be addressed by the goal.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe('Any comments related to the goal.')
          .optional(),
        outcomeCode: z
          .array(CodeableConcept)
          .describe(
            'Identifies the change (or lack of change) at the point when the status of the goal is assessed.'
          )
          .optional(),
        outcomeReference: z
          .array(Reference)
          .describe("Details of what's changed (or not changed).")
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes the intended objective(s) for a patient, group or organization care, for example, weight loss, restoring an activity of daily living, obtaining herd immunity via immunization, meeting a process improvement objective, etc.'
      )
  )
)
export const Goal = ZGoal as unknown as IGoal

Object.defineProperty(Goal, 'typeName', {
  get: () => 'Goal',
  enumerable: true,
  configurable: true,
})
