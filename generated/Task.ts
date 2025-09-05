import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'
import { TaskRestriction, type TTaskRestriction } from './TaskRestriction'
import { TaskInput, type TTaskInput } from './TaskInput'
import { TaskOutput, type TTaskOutput } from './TaskOutput'

export type TTask = {
  resourceType: 'Task'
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
  instantiatesCanonical?: TCanonical
  instantiatesUri?: TUri
  _instantiatesUri?: TElement
  basedOn?: Array<TReference>
  groupIdentifier?: TIdentifier
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  businessStatus?: TCodeableConcept
  intent?: TCode
  _intent?: TElement
  priority?: TCode
  _priority?: TElement
  code?: TCodeableConcept
  description?: string
  _description?: TElement
  focus?: TReference
  for?: TReference
  encounter?: TReference
  executionPeriod?: TPeriod
  authoredOn?: TDateTime
  _authoredOn?: TElement
  lastModified?: TDateTime
  _lastModified?: TElement
  requester?: TReference
  performerType?: Array<TCodeableConcept>
  owner?: TReference
  location?: TReference
  reasonCode?: TCodeableConcept
  reasonReference?: TReference
  insurance?: Array<TReference>
  note?: Array<TAnnotation>
  relevantHistory?: Array<TReference>
  restriction?: TTaskRestriction
  input?: Array<TTaskInput>
  output?: Array<TTaskOutput>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITask extends z.ZodType<TTask> {
  get typeName(): 'Task'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTask = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Task').describe('This is a Task resource'),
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
          .describe('The business identifier for this task.')
          .optional(),
        instantiatesCanonical: Canonical.optional(),
        instantiatesUri: Uri.optional(),
        _instantiatesUri: Element.optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'BasedOn refers to a higher-level authorization that triggered the creation of the task.  It references a "request" resource such as a ServiceRequest, MedicationRequest, ServiceRequest, CarePlan, etc. which is distinct from the "request" resource the task is seeking to fulfill.  This latter resource is referenced by FocusOn.  For example, based on a ServiceRequest (= BasedOn), a task is created to fulfill a procedureRequest ( = FocusOn ) to collect a specimen from a patient.'
          )
          .optional(),
        groupIdentifier: Identifier.optional(),
        partOf: z
          .array(Reference)
          .describe('Task that this particular task is part of.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        businessStatus: CodeableConcept.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        code: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        focus: Reference.optional(),
        for: Reference.optional(),
        encounter: Reference.optional(),
        executionPeriod: Period.optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        lastModified: DateTime.optional(),
        _lastModified: Element.optional(),
        requester: Reference.optional(),
        performerType: z
          .array(CodeableConcept)
          .describe('The kind of participant that should perform the task.')
          .optional(),
        owner: Reference.optional(),
        location: Reference.optional(),
        reasonCode: CodeableConcept.optional(),
        reasonReference: Reference.optional(),
        insurance: z
          .array(Reference)
          .describe(
            'Insurance plans, coverage extensions, pre-authorizations and/or pre-determinations that may be relevant to the Task.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Free-text information captured about the task as it progresses.'
          )
          .optional(),
        relevantHistory: z
          .array(Reference)
          .describe(
            'Links to Provenance records for past versions of this Task that identify key state transitions or updates that are likely to be relevant to a user looking at the current version of the task.'
          )
          .optional(),
        restriction: TaskRestriction.optional(),
        input: z
          .array(TaskInput)
          .describe(
            'Additional information that may be needed in the execution of the task.'
          )
          .optional(),
        output: z
          .array(TaskOutput)
          .describe('Outputs produced by the Task.')
          .optional(),
      })
      .passthrough()
      .describe('A task to be performed.')
  )
)
export const Task = ZTask as unknown as ITask

Object.defineProperty(Task, 'typeName', {
  get: () => 'Task',
  enumerable: true,
  configurable: true,
})
