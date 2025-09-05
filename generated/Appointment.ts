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
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { Instant, type TInstant } from './Instant'
import { DateTime, type TDateTime } from './DateTime'
import {
  AppointmentParticipant,
  type TAppointmentParticipant,
} from './AppointmentParticipant'
import { Period, type TPeriod } from './Period'

export type TAppointment = {
  resourceType: 'Appointment'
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
  cancelationReason?: TCodeableConcept
  serviceCategory?: Array<TCodeableConcept>
  serviceType?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  appointmentType?: TCodeableConcept
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  priority?: TUnsignedInt
  _priority?: TElement
  description?: string
  _description?: TElement
  supportingInformation?: Array<TReference>
  start?: TInstant
  _start?: TElement
  end?: TInstant
  _end?: TElement
  minutesDuration?: number
  _minutesDuration?: TElement
  slot?: Array<TReference>
  created?: TDateTime
  _created?: TElement
  comment?: string
  _comment?: TElement
  patientInstruction?: string
  _patientInstruction?: TElement
  basedOn?: Array<TReference>
  participant: Array<TAppointmentParticipant>
  requestedPeriod?: Array<TPeriod>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAppointment extends z.ZodType<TAppointment> {
  get typeName(): 'Appointment'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAppointment = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Appointment')
          .describe('This is a Appointment resource'),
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
            'This records identifiers associated with this appointment concern that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate (e.g. in CDA documents, or in written / printed documentation).'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        cancelationReason: CodeableConcept.optional(),
        serviceCategory: z
          .array(CodeableConcept)
          .describe(
            'A broad categorization of the service that is to be performed during this appointment.'
          )
          .optional(),
        serviceType: z
          .array(CodeableConcept)
          .describe(
            'The specific service that is to be performed during this appointment.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe(
            'The specialty of a practitioner that would be required to perform the service requested in this appointment.'
          )
          .optional(),
        appointmentType: CodeableConcept.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'The coded reason that this appointment is being scheduled. This is more clinical than administrative.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Reason the appointment has been scheduled to take place, as specified using information from another resource. When the patient arrives and the encounter begins it may be used as the admission diagnosis. The indication will typically be a Condition (with other resources referenced in the evidence.detail), or a Procedure.'
          )
          .optional(),
        priority: UnsignedInt.optional(),
        _priority: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        supportingInformation: z
          .array(Reference)
          .describe(
            'Additional information to support the appointment provided when making the appointment.'
          )
          .optional(),
        start: Instant.optional(),
        _start: Element.optional(),
        end: Instant.optional(),
        _end: Element.optional(),
        minutesDuration: z.number().positive().optional(),
        _minutesDuration: Element.optional(),
        slot: z
          .array(Reference)
          .describe(
            "The slots from the participants' schedules that will be filled by the appointment."
          )
          .optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
        patientInstruction: z.string().optional(),
        _patientInstruction: Element.optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'The service request this appointment is allocated to assess (e.g. incoming referral or procedure request).'
          )
          .optional(),
        participant: z
          .array(AppointmentParticipant)
          .describe('List of participants involved in the appointment.'),
        requestedPeriod: z
          .array(Period)
          .describe(
            'A set of date ranges (potentially including times) that the appointment is preferred to be scheduled within.\n\nThe duration (usually in minutes) could also be provided to indicate the length of the appointment to fill and populate the start/end times for the actual allocated time. However, in other situations the duration may be calculated by the scheduling system.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A booking of a healthcare event among patient(s), practitioner(s), related person(s) and/or device(s) for a specific date/time. This may result in one or more Encounter(s).'
      )
  )
)
export const Appointment = ZAppointment as unknown as IAppointment

Object.defineProperty(Appointment, 'typeName', {
  get: () => 'Appointment',
  enumerable: true,
  configurable: true,
})
