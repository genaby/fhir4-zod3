import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Id, type TId } from './Id'
import { Reference, type TReference } from './Reference'
import { TriggerDefinition, type TTriggerDefinition } from './TriggerDefinition'
import {
  PlanDefinitionCondition,
  type TPlanDefinitionCondition,
} from './PlanDefinitionCondition'
import { DataRequirement, type TDataRequirement } from './DataRequirement'
import {
  PlanDefinitionRelatedAction,
  type TPlanDefinitionRelatedAction,
} from './PlanDefinitionRelatedAction'
import { Age, type TAge } from './Age'
import { Period, type TPeriod } from './Period'
import { Duration, type TDuration } from './Duration'
import { Range, type TRange } from './Range'
import { Timing, type TTiming } from './Timing'
import {
  PlanDefinitionParticipant,
  type TPlanDefinitionParticipant,
} from './PlanDefinitionParticipant'
import { Canonical, type TCanonical } from './Canonical'
import {
  PlanDefinitionDynamicValue,
  type TPlanDefinitionDynamicValue,
} from './PlanDefinitionDynamicValue'

export type TPlanDefinitionAction = {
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
  reason?: Array<TCodeableConcept>
  documentation?: Array<TRelatedArtifact>
  goalId?: Array<TId>
  _goalId?: Array<TElement>
  subjectCodeableConcept?: TCodeableConcept
  subjectReference?: TReference
  subjectCanonical?: string
  _subjectCanonical?: TElement
  trigger?: Array<TTriggerDefinition>
  condition?: Array<TPlanDefinitionCondition>
  input?: Array<TDataRequirement>
  output?: Array<TDataRequirement>
  relatedAction?: Array<TPlanDefinitionRelatedAction>
  timingDateTime?: string
  _timingDateTime?: TElement
  timingAge?: TAge
  timingPeriod?: TPeriod
  timingDuration?: TDuration
  timingRange?: TRange
  timingTiming?: TTiming
  participant?: Array<TPlanDefinitionParticipant>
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
  definitionCanonical?: string
  _definitionCanonical?: TElement
  definitionUri?: string
  _definitionUri?: TElement
  transform?: TCanonical
  dynamicValue?: Array<TPlanDefinitionDynamicValue>
  action?: Array<TPlanDefinitionAction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPlanDefinitionAction
  extends z.ZodType<TPlanDefinitionAction> {
  get typeName(): 'PlanDefinitionAction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPlanDefinitionAction = z.lazy(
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
            'A code that provides a meaning, grouping, or classification for the action or action group. For example, a section may have a LOINC code for the section of a documentation template. In pharmaceutical quality, an action (Test) such as pH could be classified as a physical property.'
          )
          .optional(),
        reason: z
          .array(CodeableConcept)
          .describe(
            'A description of why this action is necessary or appropriate.'
          )
          .optional(),
        documentation: z
          .array(RelatedArtifact)
          .describe(
            'Didactic or other informational resources associated with the action that can be provided to the CDS recipient. Information resources can include inline text commentary and links to web resources.'
          )
          .optional(),
        goalId: z
          .array(Id)
          .describe(
            'Identifies goals that this action supports. The reference must be to a goal element defined within this plan definition. In pharmaceutical quality, a goal represents acceptance criteria (Goal) for a given action (Test), so the goalId would be the unique id of a defined goal element establishing the acceptance criteria for the action.'
          )
          .optional(),
        _goalId: z.array(Element).describe('Extensions for goalId').optional(),
        subjectCodeableConcept: CodeableConcept.optional(),
        subjectReference: Reference.optional(),
        subjectCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A code, group definition, or canonical reference that describes the intended subject of the action and its children, if any. Canonical references are allowed to support the definition of protocols for drug and substance quality specifications, and is allowed to reference a MedicinalProductDefinition, SubstanceDefinition, AdministrableProductDefinition, ManufacturedItemDefinition, or PackagedProductDefinition resource.'
          )
          .optional(),
        _subjectCanonical: Element.optional(),
        trigger: z
          .array(TriggerDefinition)
          .describe('A description of when the action should be triggered.')
          .optional(),
        condition: z
          .array(PlanDefinitionCondition)
          .describe(
            'An expression that describes applicability criteria or start/stop conditions for the action.'
          )
          .optional(),
        input: z
          .array(DataRequirement)
          .describe('Defines input data requirements for the action.')
          .optional(),
        output: z
          .array(DataRequirement)
          .describe('Defines the outputs of the action, if any.')
          .optional(),
        relatedAction: z
          .array(PlanDefinitionRelatedAction)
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
          .array(PlanDefinitionParticipant)
          .describe(
            'Indicates who should participate in performing the action described.'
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
        definitionCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A reference to an ActivityDefinition that describes the action to be taken in detail, or a PlanDefinition that describes a series of actions to be taken.'
          )
          .optional(),
        _definitionCanonical: Element.optional(),
        definitionUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A reference to an ActivityDefinition that describes the action to be taken in detail, or a PlanDefinition that describes a series of actions to be taken.'
          )
          .optional(),
        _definitionUri: Element.optional(),
        transform: Canonical.optional(),
        dynamicValue: z
          .array(PlanDefinitionDynamicValue)
          .describe(
            "Customizations that should be applied to the statically defined resource. For example, if the dosage of a medication must be computed based on the patient's weight, a customization would be used to specify an expression that calculated the weight, and the path on the resource that would contain the result."
          )
          .optional(),
        action: z
          .array(PlanDefinitionAction)
          .describe(
            'Sub actions that are contained within the action. The behavior of this action determines the functionality of the sub-actions. For example, a selection behavior of at-most-one indicates that of the sub-actions, at most one may be chosen as part of realizing the action definition.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource allows for the definition of various types of plans as a sharable, consumable, and executable artifact. The resource is general enough to support the description of a broad range of clinical and non-clinical artifacts such as clinical decision support rules, order sets, protocols, and drug quality specifications.'
      )
  )
)
export const PlanDefinitionAction =
  ZPlanDefinitionAction as unknown as IPlanDefinitionAction

Object.defineProperty(PlanDefinitionAction, 'typeName', {
  get: () => 'PlanDefinitionAction',
  enumerable: true,
  configurable: true,
})
