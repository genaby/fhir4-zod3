import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import {
  EncounterStatusHistory,
  type TEncounterStatusHistory,
} from './EncounterStatusHistory'
import { Coding, type TCoding } from './Coding'
import {
  EncounterClassHistory,
  type TEncounterClassHistory,
} from './EncounterClassHistory'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  EncounterParticipant,
  type TEncounterParticipant,
} from './EncounterParticipant'
import { Period, type TPeriod } from './Period'
import { Duration, type TDuration } from './Duration'
import {
  EncounterDiagnosis,
  type TEncounterDiagnosis,
} from './EncounterDiagnosis'
import {
  EncounterHospitalization,
  type TEncounterHospitalization,
} from './EncounterHospitalization'
import { EncounterLocation, type TEncounterLocation } from './EncounterLocation'

export type TEncounter = {
  resourceType: 'Encounter'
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
  status?: TCode
  _status?: TElement
  statusHistory?: Array<TEncounterStatusHistory>
  class: TCoding
  classHistory?: Array<TEncounterClassHistory>
  type?: Array<TCodeableConcept>
  serviceType?: TCodeableConcept
  priority?: TCodeableConcept
  subject?: TReference
  episodeOfCare?: Array<TReference>
  basedOn?: Array<TReference>
  participant?: Array<TEncounterParticipant>
  appointment?: Array<TReference>
  period?: TPeriod
  length?: TDuration
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  diagnosis?: Array<TEncounterDiagnosis>
  account?: Array<TReference>
  hospitalization?: TEncounterHospitalization
  location?: Array<TEncounterLocation>
  serviceProvider?: TReference
  partOf?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEncounter extends z.ZodType<TEncounter> {
  get typeName(): 'Encounter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEncounter = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Encounter')
          .describe('This is a Encounter resource'),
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
          .describe('Identifier(s) by which this encounter is known.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusHistory: z
          .array(EncounterStatusHistory)
          .describe(
            'The status history permits the encounter resource to contain the status history without needing to read through the historical versions of the resource, or even have the server store them.'
          )
          .optional(),
        class: Coding,
        classHistory: z
          .array(EncounterClassHistory)
          .describe(
            'The class history permits the tracking of the encounters transitions without needing to go  through the resource history.  This would be used for a case where an admission starts of as an emergency encounter, then transitions into an inpatient scenario. Doing this and not restarting a new encounter ensures that any lab/diagnostic results can more easily follow the patient and not require re-processing and not get lost or cancelled during a kind of discharge from emergency to inpatient.'
          )
          .optional(),
        type: z
          .array(CodeableConcept)
          .describe(
            'Specific type of encounter (e.g. e-mail consultation, surgical day-care, skilled nursing, rehabilitation).'
          )
          .optional(),
        serviceType: CodeableConcept.optional(),
        priority: CodeableConcept.optional(),
        subject: Reference.optional(),
        episodeOfCare: z
          .array(Reference)
          .describe(
            'Where a specific encounter should be classified as a part of a specific episode(s) of care this field should be used. This association can facilitate grouping of related encounters together for a specific purpose, such as government reporting, issue tracking, association via a common problem.  The association is recorded on the encounter as these are typically created after the episode of care and grouped on entry rather than editing the episode of care to append another encounter to it (the episode of care could span years).'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'The request this encounter satisfies (e.g. incoming referral or procedure request).'
          )
          .optional(),
        participant: z
          .array(EncounterParticipant)
          .describe('The list of people responsible for providing the service.')
          .optional(),
        appointment: z
          .array(Reference)
          .describe('The appointment that scheduled this encounter.')
          .optional(),
        period: Period.optional(),
        length: Duration.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Reason the encounter takes place, expressed as a code. For admissions, this can be used for a coded admission diagnosis.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Reason the encounter takes place, expressed as a code. For admissions, this can be used for a coded admission diagnosis.'
          )
          .optional(),
        diagnosis: z
          .array(EncounterDiagnosis)
          .describe('The list of diagnosis relevant to this encounter.')
          .optional(),
        account: z
          .array(Reference)
          .describe(
            'The set of accounts that may be used for billing for this Encounter.'
          )
          .optional(),
        hospitalization: EncounterHospitalization.optional(),
        location: z
          .array(EncounterLocation)
          .describe(
            'List of locations where  the patient has been during this encounter.'
          )
          .optional(),
        serviceProvider: Reference.optional(),
        partOf: Reference.optional(),
      })
      .passthrough()
      .describe(
        'An interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.'
      )
  )
)
export const Encounter = ZEncounter as unknown as IEncounter

Object.defineProperty(Encounter, 'typeName', {
  get: () => 'Encounter',
  enumerable: true,
  configurable: true,
})
