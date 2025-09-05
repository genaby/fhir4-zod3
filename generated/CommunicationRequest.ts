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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  CommunicationRequestPayload,
  type TCommunicationRequestPayload,
} from './CommunicationRequestPayload'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'

export type TCommunicationRequest = {
  resourceType: 'CommunicationRequest'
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
  basedOn?: Array<TReference>
  replaces?: Array<TReference>
  groupIdentifier?: TIdentifier
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  category?: Array<TCodeableConcept>
  priority?: TCode
  _priority?: TElement
  doNotPerform?: boolean
  _doNotPerform?: TElement
  medium?: Array<TCodeableConcept>
  subject?: TReference
  about?: Array<TReference>
  encounter?: TReference
  payload?: Array<TCommunicationRequestPayload>
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  authoredOn?: TDateTime
  _authoredOn?: TElement
  requester?: TReference
  recipient?: Array<TReference>
  sender?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICommunicationRequest
  extends z.ZodType<TCommunicationRequest> {
  get typeName(): 'CommunicationRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCommunicationRequest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CommunicationRequest')
          .describe('This is a CommunicationRequest resource'),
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
            'Business identifiers assigned to this communication request by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan or proposal that is fulfilled in whole or in part by this request.'
          )
          .optional(),
        replaces: z
          .array(Reference)
          .describe(
            'Completed or terminated request(s) whose function is taken by this new request.'
          )
          .optional(),
        groupIdentifier: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'The type of message to be sent such as alert, notification, reminder, instruction, etc.'
          )
          .optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        medium: z
          .array(CodeableConcept)
          .describe(
            'A channel that was used for this communication (e.g. email, fax).'
          )
          .optional(),
        subject: Reference.optional(),
        about: z
          .array(Reference)
          .describe(
            'Other resources that pertain to this communication request and to which this communication request should be associated.'
          )
          .optional(),
        encounter: Reference.optional(),
        payload: z
          .array(CommunicationRequestPayload)
          .describe(
            'Text, attachment(s), or resource(s) to be communicated to the recipient.'
          )
          .optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The time when this communication is to occur.')
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        requester: Reference.optional(),
        recipient: z
          .array(Reference)
          .describe(
            'The entity (e.g. person, organization, clinical information system, device, group, or care team) which is the intended target of the communication.'
          )
          .optional(),
        sender: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Describes why the request is being made in coded or textual form.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies this request.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the request by the requester, sender, recipient, subject or other participants.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A request to convey information; e.g. the CDS system proposes that an alert be sent to a responsible provider, the CDS system proposes that the public health agency be notified about a reportable condition.'
      )
  )
)
export const CommunicationRequest =
  ZCommunicationRequest as unknown as ICommunicationRequest

Object.defineProperty(CommunicationRequest, 'typeName', {
  get: () => 'CommunicationRequest',
  enumerable: true,
  configurable: true,
})
