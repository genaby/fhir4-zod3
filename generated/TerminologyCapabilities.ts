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
import {
  TerminologyCapabilitiesSoftware,
  type TTerminologyCapabilitiesSoftware,
} from './TerminologyCapabilitiesSoftware'
import {
  TerminologyCapabilitiesImplementation,
  type TTerminologyCapabilitiesImplementation,
} from './TerminologyCapabilitiesImplementation'
import {
  TerminologyCapabilitiesCodeSystem,
  type TTerminologyCapabilitiesCodeSystem,
} from './TerminologyCapabilitiesCodeSystem'
import {
  TerminologyCapabilitiesExpansion,
  type TTerminologyCapabilitiesExpansion,
} from './TerminologyCapabilitiesExpansion'
import {
  TerminologyCapabilitiesValidateCode,
  type TTerminologyCapabilitiesValidateCode,
} from './TerminologyCapabilitiesValidateCode'
import {
  TerminologyCapabilitiesTranslation,
  type TTerminologyCapabilitiesTranslation,
} from './TerminologyCapabilitiesTranslation'
import {
  TerminologyCapabilitiesClosure,
  type TTerminologyCapabilitiesClosure,
} from './TerminologyCapabilitiesClosure'

export type TTerminologyCapabilities = {
  resourceType: 'TerminologyCapabilities'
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
  software?: TTerminologyCapabilitiesSoftware
  implementation?: TTerminologyCapabilitiesImplementation
  lockedDate?: boolean
  _lockedDate?: TElement
  codeSystem?: Array<TTerminologyCapabilitiesCodeSystem>
  expansion?: TTerminologyCapabilitiesExpansion
  codeSearch?: TCode
  _codeSearch?: TElement
  validateCode?: TTerminologyCapabilitiesValidateCode
  translation?: TTerminologyCapabilitiesTranslation
  closure?: TTerminologyCapabilitiesClosure
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITerminologyCapabilities
  extends z.ZodType<TTerminologyCapabilities> {
  get typeName(): 'TerminologyCapabilities'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTerminologyCapabilities = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('TerminologyCapabilities')
          .describe('This is a TerminologyCapabilities resource'),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate terminology capabilities instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the terminology capabilities is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
        software: TerminologyCapabilitiesSoftware.optional(),
        implementation: TerminologyCapabilitiesImplementation.optional(),
        lockedDate: z.boolean().optional(),
        _lockedDate: Element.optional(),
        codeSystem: z
          .array(TerminologyCapabilitiesCodeSystem)
          .describe(
            'Identifies a code system that is supported by the server. If there is a no code system URL, then this declares the general assumptions a client can make about support for any CodeSystem resource.'
          )
          .optional(),
        expansion: TerminologyCapabilitiesExpansion.optional(),
        codeSearch: Code.optional(),
        _codeSearch: Element.optional(),
        validateCode: TerminologyCapabilitiesValidateCode.optional(),
        translation: TerminologyCapabilitiesTranslation.optional(),
        closure: TerminologyCapabilitiesClosure.optional(),
      })
      .passthrough()
      .describe(
        'A TerminologyCapabilities resource documents a set of capabilities (behaviors) of a FHIR Terminology Server that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const TerminologyCapabilities =
  ZTerminologyCapabilities as unknown as ITerminologyCapabilities

Object.defineProperty(TerminologyCapabilities, 'typeName', {
  get: () => 'TerminologyCapabilities',
  enumerable: true,
  configurable: true,
})
