import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import {
  MessageHeaderDestination,
  type TMessageHeaderDestination,
} from './MessageHeaderDestination'
import { Reference, type TReference } from './Reference'
import {
  MessageHeaderSource,
  type TMessageHeaderSource,
} from './MessageHeaderSource'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  MessageHeaderResponse,
  type TMessageHeaderResponse,
} from './MessageHeaderResponse'
import { Canonical, type TCanonical } from './Canonical'

export type TMessageHeader = {
  resourceType: 'MessageHeader'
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
  eventCoding?: TCoding
  eventUri?: string
  _eventUri?: TElement
  destination?: Array<TMessageHeaderDestination>
  sender?: TReference
  enterer?: TReference
  author?: TReference
  source: TMessageHeaderSource
  responsible?: TReference
  reason?: TCodeableConcept
  response?: TMessageHeaderResponse
  focus?: Array<TReference>
  definition?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMessageHeader extends z.ZodType<TMessageHeader> {
  get typeName(): 'MessageHeader'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMessageHeader = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MessageHeader')
          .describe('This is a MessageHeader resource'),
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
        eventCoding: Coding.optional(),
        eventUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'Code that identifies the event this message represents and connects it with its definition. Events defined as part of the FHIR specification have the system value "http://terminology.hl7.org/CodeSystem/message-events".  Alternatively uri to the EventDefinition.'
          )
          .optional(),
        _eventUri: Element.optional(),
        destination: z
          .array(MessageHeaderDestination)
          .describe(
            'The destination application which the message is intended for.'
          )
          .optional(),
        sender: Reference.optional(),
        enterer: Reference.optional(),
        author: Reference.optional(),
        source: MessageHeaderSource,
        responsible: Reference.optional(),
        reason: CodeableConcept.optional(),
        response: MessageHeaderResponse.optional(),
        focus: z
          .array(Reference)
          .describe(
            'The actual data of the message - a reference to the root/focus class of the event.'
          )
          .optional(),
        definition: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'The header for a message exchange that is either requesting or responding to an action.  The reference(s) that are the subject of the action as well as other information related to the action are typically transmitted in a bundle in which the MessageHeader resource instance is the first resource in the bundle.'
      )
  )
)
export const MessageHeader = ZMessageHeader as unknown as IMessageHeader

Object.defineProperty(MessageHeader, 'typeName', {
  get: () => 'MessageHeader',
  enumerable: true,
  configurable: true,
})
