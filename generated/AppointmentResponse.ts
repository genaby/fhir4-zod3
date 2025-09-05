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
import { Instant, type TInstant } from './Instant'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TAppointmentResponse = {
  resourceType: 'AppointmentResponse'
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
  appointment: TReference
  start?: TInstant
  _start?: TElement
  end?: TInstant
  _end?: TElement
  participantType?: Array<TCodeableConcept>
  actor?: TReference
  participantStatus?: TCode
  _participantStatus?: TElement
  comment?: string
  _comment?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAppointmentResponse extends z.ZodType<TAppointmentResponse> {
  get typeName(): 'AppointmentResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAppointmentResponse = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('AppointmentResponse')
          .describe('This is a AppointmentResponse resource'),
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
            'This records identifiers associated with this appointment response concern that are defined by business processes and/ or used to refer to it when a direct URL reference to the resource itself is not appropriate.'
          )
          .optional(),
        appointment: Reference,
        start: Instant.optional(),
        _start: Element.optional(),
        end: Instant.optional(),
        _end: Element.optional(),
        participantType: z
          .array(CodeableConcept)
          .describe('Role of participant in the appointment.')
          .optional(),
        actor: Reference.optional(),
        participantStatus: Code.optional(),
        _participantStatus: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
      })
      .passthrough()
      .describe(
        'A reply to an appointment request for a patient and/or practitioner(s), such as a confirmation or rejection.'
      )
  )
)
export const AppointmentResponse =
  ZAppointmentResponse as unknown as IAppointmentResponse

Object.defineProperty(AppointmentResponse, 'typeName', {
  get: () => 'AppointmentResponse',
  enumerable: true,
  configurable: true,
})
