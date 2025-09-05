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
import { DateTime, type TDateTime } from './DateTime'
import {
  CommunicationPayload,
  type TCommunicationPayload,
} from './CommunicationPayload'
import { Annotation, type TAnnotation } from './Annotation'

export type TCommunication = {
  resourceType: 'Communication'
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
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  partOf?: Array<TReference>
  inResponseTo?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  category?: Array<TCodeableConcept>
  priority?: TCode
  _priority?: TElement
  medium?: Array<TCodeableConcept>
  subject?: TReference
  topic?: TCodeableConcept
  about?: Array<TReference>
  encounter?: TReference
  sent?: TDateTime
  _sent?: TElement
  received?: TDateTime
  _received?: TElement
  recipient?: Array<TReference>
  sender?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  payload?: Array<TCommunicationPayload>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICommunication extends z.ZodType<TCommunication> {
  get typeName(): 'Communication'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCommunication = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Communication')
          .describe('This is a Communication resource'),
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
            'Business identifiers assigned to this communication by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this Communication.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this Communication.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'An order, proposal or plan fulfilled in whole or in part by this Communication.'
          )
          .optional(),
        partOf: z.array(Reference).describe('Part of this action.').optional(),
        inResponseTo: z
          .array(Reference)
          .describe(
            'Prior communication that this communication is in response to.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'The type of message conveyed such as alert, notification, reminder, instruction, etc.'
          )
          .optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        medium: z
          .array(CodeableConcept)
          .describe(
            'A channel that was used for this communication (e.g. email, fax).'
          )
          .optional(),
        subject: Reference.optional(),
        topic: CodeableConcept.optional(),
        about: z
          .array(Reference)
          .describe(
            'Other resources that pertain to this communication and to which this communication should be associated.'
          )
          .optional(),
        encounter: Reference.optional(),
        sent: DateTime.optional(),
        _sent: Element.optional(),
        received: DateTime.optional(),
        _received: Element.optional(),
        recipient: z
          .array(Reference)
          .describe(
            'The entity (e.g. person, organization, clinical information system, care team or device) which was the target of the communication. If receipts need to be tracked by an individual, a separate resource instance will need to be created for each recipient.  Multiple recipient communications are intended where either receipts are not tracked (e.g. a mass mail-out) or a receipt is captured in aggregate (all emails confirmed received by a particular time).'
          )
          .optional(),
        sender: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('The reason or justification for the communication.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies this communication.'
          )
          .optional(),
        payload: z
          .array(CommunicationPayload)
          .describe(
            'Text, attachment(s), or resource(s) that was communicated to the recipient.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Additional notes or commentary about the communication by the sender, receiver or other interested parties.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An occurrence of information being transmitted; e.g. an alert that was sent to a responsible provider, a public health agency that was notified about a reportable condition.'
      )
  )
)
export const Communication = ZCommunication as unknown as ICommunication

Object.defineProperty(Communication, 'typeName', {
  get: () => 'Communication',
  enumerable: true,
  configurable: true,
})
