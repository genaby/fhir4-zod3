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
import { DateTime, type TDateTime } from './DateTime'
import {
  AdverseEventSuspectEntity,
  type TAdverseEventSuspectEntity,
} from './AdverseEventSuspectEntity'

export type TAdverseEvent = {
  resourceType: 'AdverseEvent'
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
  actuality?: TCode
  _actuality?: TElement
  category?: Array<TCodeableConcept>
  event?: TCodeableConcept
  subject: TReference
  encounter?: TReference
  date?: TDateTime
  _date?: TElement
  detected?: TDateTime
  _detected?: TElement
  recordedDate?: TDateTime
  _recordedDate?: TElement
  resultingCondition?: Array<TReference>
  location?: TReference
  seriousness?: TCodeableConcept
  severity?: TCodeableConcept
  outcome?: TCodeableConcept
  recorder?: TReference
  contributor?: Array<TReference>
  suspectEntity?: Array<TAdverseEventSuspectEntity>
  subjectMedicalHistory?: Array<TReference>
  referenceDocument?: Array<TReference>
  study?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAdverseEvent extends z.ZodType<TAdverseEvent> {
  get typeName(): 'AdverseEvent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAdverseEvent = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('AdverseEvent')
          .describe('This is a AdverseEvent resource'),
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
        actuality: Code.optional(),
        _actuality: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'The overall type of event, intended for search and filtering purposes.'
          )
          .optional(),
        event: CodeableConcept.optional(),
        subject: Reference,
        encounter: Reference.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        detected: DateTime.optional(),
        _detected: Element.optional(),
        recordedDate: DateTime.optional(),
        _recordedDate: Element.optional(),
        resultingCondition: z
          .array(Reference)
          .describe(
            'Includes information about the reaction that occurred as a result of exposure to a substance (for example, a drug or a chemical).'
          )
          .optional(),
        location: Reference.optional(),
        seriousness: CodeableConcept.optional(),
        severity: CodeableConcept.optional(),
        outcome: CodeableConcept.optional(),
        recorder: Reference.optional(),
        contributor: z
          .array(Reference)
          .describe(
            'Parties that may or should contribute or have contributed information to the adverse event, which can consist of one or more activities.  Such information includes information leading to the decision to perform the activity and how to perform the activity (e.g. consultant), information that the activity itself seeks to reveal (e.g. informant of clinical history), or information about what activity was performed (e.g. informant witness).'
          )
          .optional(),
        suspectEntity: z
          .array(AdverseEventSuspectEntity)
          .describe(
            'Describes the entity that is suspected to have caused the adverse event.'
          )
          .optional(),
        subjectMedicalHistory: z
          .array(Reference)
          .describe('AdverseEvent.subjectMedicalHistory.')
          .optional(),
        referenceDocument: z
          .array(Reference)
          .describe('AdverseEvent.referenceDocument.')
          .optional(),
        study: z.array(Reference).describe('AdverseEvent.study.').optional(),
      })
      .passthrough()
      .describe(
        'Actual or  potential/avoided event causing unintended physical injury resulting from or contributed to by medical care, a research study or other healthcare setting factors that requires additional monitoring, treatment, or hospitalization, or that results in death.'
      )
  )
)
export const AdverseEvent = ZAdverseEvent as unknown as IAdverseEvent

Object.defineProperty(AdverseEvent, 'typeName', {
  get: () => 'AdverseEvent',
  enumerable: true,
  configurable: true,
})
