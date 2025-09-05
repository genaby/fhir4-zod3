import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Coding, type TCoding } from './Coding'
import { Reference, type TReference } from './Reference'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Period, type TPeriod } from './Period'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TEndpoint = {
  resourceType: 'Endpoint'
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
  connectionType: TCoding
  name?: string
  _name?: TElement
  managingOrganization?: TReference
  contact?: Array<TContactPoint>
  period?: TPeriod
  payloadType: Array<TCodeableConcept>
  payloadMimeType?: Array<TCode>
  _payloadMimeType?: Array<TElement>
  address?: string
  _address?: TElement
  header?: Array<string>
  _header?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEndpoint extends z.ZodType<TEndpoint> {
  get typeName(): 'Endpoint'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEndpoint = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Endpoint')
          .describe('This is a Endpoint resource'),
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
            'Identifier for the organization that is used to identify the endpoint across multiple disparate systems.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        connectionType: Coding,
        name: z.string().optional(),
        _name: Element.optional(),
        managingOrganization: Reference.optional(),
        contact: z
          .array(ContactPoint)
          .describe(
            'Contact details for a human to contact about the subscription. The primary use of this for system administrator troubleshooting.'
          )
          .optional(),
        period: Period.optional(),
        payloadType: z
          .array(CodeableConcept)
          .describe(
            'The payload type describes the acceptable content that can be communicated on the endpoint.'
          ),
        payloadMimeType: z
          .array(Code)
          .describe(
            'The mime type to send the payload in - e.g. application/fhir+xml, application/fhir+json. If the mime type is not specified, then the sender could send any content (including no content depending on the connectionType).'
          )
          .optional(),
        _payloadMimeType: z
          .array(Element)
          .describe('Extensions for payloadMimeType')
          .optional(),
        address: z.string().url().optional(),
        _address: Element.optional(),
        header: z
          .array(z.string())
          .describe(
            'Additional headers / information to send as part of the notification.'
          )
          .optional(),
        _header: z.array(Element).describe('Extensions for header').optional(),
      })
      .passthrough()
      .describe(
        'The technical details of an endpoint that can be used for electronic services, such as for web services providing XDS.b or a REST endpoint for another FHIR server. This may include any security context information.'
      )
  )
)
export const Endpoint = ZEndpoint as unknown as IEndpoint

Object.defineProperty(Endpoint, 'typeName', {
  get: () => 'Endpoint',
  enumerable: true,
  configurable: true,
})
