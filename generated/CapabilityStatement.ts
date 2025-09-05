import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Canonical, type TCanonical } from './Canonical'
import {
  CapabilityStatementSoftware,
  type TCapabilityStatementSoftware,
} from './CapabilityStatementSoftware'
import {
  CapabilityStatementImplementation,
  type TCapabilityStatementImplementation,
} from './CapabilityStatementImplementation'
import {
  CapabilityStatementRest,
  type TCapabilityStatementRest,
} from './CapabilityStatementRest'
import {
  CapabilityStatementMessaging,
  type TCapabilityStatementMessaging,
} from './CapabilityStatementMessaging'
import {
  CapabilityStatementDocument,
  type TCapabilityStatementDocument,
} from './CapabilityStatementDocument'

export type TCapabilityStatement = {
  resourceType: 'CapabilityStatement'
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
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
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
  kind?: TCode
  _kind?: TElement
  instantiates?: Array<TCanonical>
  imports?: Array<TCanonical>
  software?: TCapabilityStatementSoftware
  implementation?: TCapabilityStatementImplementation
  fhirVersion?: TCode
  _fhirVersion?: TElement
  format?: Array<TCode>
  _format?: Array<TElement>
  patchFormat?: Array<TCode>
  _patchFormat?: Array<TElement>
  implementationGuide?: Array<TCanonical>
  rest?: Array<TCapabilityStatementRest>
  messaging?: Array<TCapabilityStatementMessaging>
  document?: Array<TCapabilityStatementDocument>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICapabilityStatement extends z.ZodType<TCapabilityStatement> {
  get typeName(): 'CapabilityStatement'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCapabilityStatement = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CapabilityStatement')
          .describe('This is a CapabilityStatement resource'),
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
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate capability statement instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the capability statement is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
        instantiates: z
          .array(Canonical)
          .describe(
            'Reference to a canonical URL of another CapabilityStatement that this software implements. This capability statement is a published API description that corresponds to a business service. The server may actually implement a subset of the capability statement it claims to implement, so the capability statement must specify the full capability details.'
          )
          .optional(),
        imports: z
          .array(Canonical)
          .describe(
            'Reference to a canonical URL of another CapabilityStatement that this software adds to. The capability statement automatically includes everything in the other statement, and it is not duplicated, though the server may repeat the same resources, interactions and operations to add additional details to them.'
          )
          .optional(),
        software: CapabilityStatementSoftware.optional(),
        implementation: CapabilityStatementImplementation.optional(),
        fhirVersion: Code.optional(),
        _fhirVersion: Element.optional(),
        format: z
          .array(Code)
          .describe(
            'A list of the formats supported by this implementation using their content types.'
          )
          .optional(),
        _format: z.array(Element).describe('Extensions for format').optional(),
        patchFormat: z
          .array(Code)
          .describe(
            'A list of the patch formats supported by this implementation using their content types.'
          )
          .optional(),
        _patchFormat: z
          .array(Element)
          .describe('Extensions for patchFormat')
          .optional(),
        implementationGuide: z
          .array(Canonical)
          .describe(
            'A list of implementation guides that the server does (or should) support in their entirety.'
          )
          .optional(),
        rest: z
          .array(CapabilityStatementRest)
          .describe(
            'A definition of the restful capabilities of the solution, if any.'
          )
          .optional(),
        messaging: z
          .array(CapabilityStatementMessaging)
          .describe(
            'A description of the messaging capabilities of the solution.'
          )
          .optional(),
        document: z
          .array(CapabilityStatementDocument)
          .describe('A document definition.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A Capability Statement documents a set of capabilities (behaviors) of a FHIR Server for a particular version of FHIR that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const CapabilityStatement =
  ZCapabilityStatement as unknown as ICapabilityStatement

Object.defineProperty(CapabilityStatement, 'typeName', {
  get: () => 'CapabilityStatement',
  enumerable: true,
  configurable: true,
})
