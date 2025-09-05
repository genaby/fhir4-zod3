import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Coding, type TCoding } from './Coding'
import {
  StructureDefinitionMapping,
  type TStructureDefinitionMapping,
} from './StructureDefinitionMapping'
import {
  StructureDefinitionContext,
  type TStructureDefinitionContext,
} from './StructureDefinitionContext'
import { Canonical, type TCanonical } from './Canonical'
import {
  StructureDefinitionSnapshot,
  type TStructureDefinitionSnapshot,
} from './StructureDefinitionSnapshot'
import {
  StructureDefinitionDifferential,
  type TStructureDefinitionDifferential,
} from './StructureDefinitionDifferential'

export type TStructureDefinition = {
  resourceType: 'StructureDefinition'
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
  keyword?: Array<TCoding>
  fhirVersion?: TCode
  _fhirVersion?: TElement
  mapping?: Array<TStructureDefinitionMapping>
  kind?: TCode
  _kind?: TElement
  abstract?: boolean
  _abstract?: TElement
  context?: Array<TStructureDefinitionContext>
  contextInvariant?: Array<string>
  _contextInvariant?: Array<TElement>
  type?: TUri
  _type?: TElement
  baseDefinition?: TCanonical
  derivation?: TCode
  _derivation?: TElement
  snapshot?: TStructureDefinitionSnapshot
  differential?: TStructureDefinitionDifferential
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStructureDefinition extends z.ZodType<TStructureDefinition> {
  get typeName(): 'StructureDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStructureDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('StructureDefinition')
          .describe('This is a StructureDefinition resource'),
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
            'A formal identifier that is used to identify this structure definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate structure definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the structure definition is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        keyword: z
          .array(Coding)
          .describe(
            'A set of key words or terms from external terminologies that may be used to assist with indexing and searching of templates nby describing the use of this structure definition, or the content it describes.'
          )
          .optional(),
        fhirVersion: Code.optional(),
        _fhirVersion: Element.optional(),
        mapping: z
          .array(StructureDefinitionMapping)
          .describe('An external specification that the content is mapped to.')
          .optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
        abstract: z.boolean().optional(),
        _abstract: Element.optional(),
        context: z
          .array(StructureDefinitionContext)
          .describe(
            'Identifies the types of resource or data type elements to which the extension can be applied.'
          )
          .optional(),
        contextInvariant: z
          .array(z.string())
          .describe(
            'A set of rules as FHIRPath Invariants about when the extension can be used (e.g. co-occurrence variants for the extension). All the rules must be true.'
          )
          .optional(),
        _contextInvariant: z
          .array(Element)
          .describe('Extensions for contextInvariant')
          .optional(),
        type: Uri.optional(),
        _type: Element.optional(),
        baseDefinition: Canonical.optional(),
        derivation: Code.optional(),
        _derivation: Element.optional(),
        snapshot: StructureDefinitionSnapshot.optional(),
        differential: StructureDefinitionDifferential.optional(),
      })
      .passthrough()
      .describe(
        'A definition of a FHIR structure. This resource is used to describe the underlying resources, data types defined in FHIR, and also for describing extensions and constraints on resources and data types.'
      )
  )
)
export const StructureDefinition =
  ZStructureDefinition as unknown as IStructureDefinition

Object.defineProperty(StructureDefinition, 'typeName', {
  get: () => 'StructureDefinition',
  enumerable: true,
  configurable: true,
})
