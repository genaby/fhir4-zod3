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
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Coding, type TCoding } from './Coding'
import {
  MessageDefinitionFocus,
  type TMessageDefinitionFocus,
} from './MessageDefinitionFocus'
import {
  MessageDefinitionAllowedResponse,
  type TMessageDefinitionAllowedResponse,
} from './MessageDefinitionAllowedResponse'

export type TMessageDefinition = {
  resourceType: 'MessageDefinition'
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
  url?: TUri
  _url?: TElement
  identifier?: Array<TIdentifier>
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  replaces?: Array<TCanonical>
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  description?: string
  _description?: TElement
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  purpose?: string
  _purpose?: TElement
  copyright?: string
  _copyright?: TElement
  base?: TCanonical
  parent?: Array<TCanonical>
  eventCoding?: TCoding
  eventUri?: string
  _eventUri?: TElement
  category?: TCode
  _category?: TElement
  focus?: Array<TMessageDefinitionFocus>
  responseRequired?: TCode
  _responseRequired?: TElement
  allowedResponse?: Array<TMessageDefinitionAllowedResponse>
  graph?: Array<TCanonical>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMessageDefinition extends z.ZodType<TMessageDefinition> {
  get typeName(): 'MessageDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMessageDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MessageDefinition')
          .describe('This is a MessageDefinition resource'),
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
        url: Uri.optional(),
        _url: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this message definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        replaces: z
          .array(Canonical)
          .describe(
            'A MessageDefinition that is superseded by this definition.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        experimental: z.boolean().optional(),
        _experimental: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        publisher: z.string().optional(),
        _publisher: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the publisher.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate message definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the message definition is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        base: Canonical.optional(),
        parent: z
          .array(Canonical)
          .describe(
            'Identifies a protocol or workflow that this MessageDefinition represents a step in.'
          )
          .optional(),
        eventCoding: Coding.optional(),
        eventUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe('Event code or link to the EventDefinition.')
          .optional(),
        _eventUri: Element.optional(),
        category: Code.optional(),
        _category: Element.optional(),
        focus: z
          .array(MessageDefinitionFocus)
          .describe(
            'Identifies the resource (or resources) that are being addressed by the event.  For example, the Encounter for an admit message or two Account records for a merge.'
          )
          .optional(),
        responseRequired: Code.optional(),
        _responseRequired: Element.optional(),
        allowedResponse: z
          .array(MessageDefinitionAllowedResponse)
          .describe(
            'Indicates what types of messages may be sent as an application-level response to this message.'
          )
          .optional(),
        graph: z
          .array(Canonical)
          .describe(
            'Canonical reference to a GraphDefinition. If a URL is provided, it is the canonical reference to a [GraphDefinition](graphdefinition.html) that it controls what resources are to be added to the bundle when building the document. The GraphDefinition can also specify profiles that apply to the various resources.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Defines the characteristics of a message that can be shared between systems, including the type of event that initiates the message, the content to be transmitted and what response(s), if any, are permitted.'
      )
  )
)
export const MessageDefinition =
  ZMessageDefinition as unknown as IMessageDefinition

Object.defineProperty(MessageDefinition, 'typeName', {
  get: () => 'MessageDefinition',
  enumerable: true,
  configurable: true,
})
