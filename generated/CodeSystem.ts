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
import { Canonical, type TCanonical } from './Canonical'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { CodeSystemFilter, type TCodeSystemFilter } from './CodeSystemFilter'
import {
  CodeSystemProperty,
  type TCodeSystemProperty,
} from './CodeSystemProperty'
import { CodeSystemConcept, type TCodeSystemConcept } from './CodeSystemConcept'

export type TCodeSystem = {
  resourceType: 'CodeSystem'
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
  caseSensitive?: boolean
  _caseSensitive?: TElement
  valueSet?: TCanonical
  hierarchyMeaning?: TCode
  _hierarchyMeaning?: TElement
  compositional?: boolean
  _compositional?: TElement
  versionNeeded?: boolean
  _versionNeeded?: TElement
  content?: TCode
  _content?: TElement
  supplements?: TCanonical
  count?: TUnsignedInt
  _count?: TElement
  filter?: Array<TCodeSystemFilter>
  property?: Array<TCodeSystemProperty>
  concept?: Array<TCodeSystemConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeSystem extends z.ZodType<TCodeSystem> {
  get typeName(): 'CodeSystem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeSystem = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CodeSystem')
          .describe('This is a CodeSystem resource'),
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
            'A formal identifier that is used to identify this code system when it is represented in other formats, or referenced in a specification, model, design or an instance.'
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate code system instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the code system is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        caseSensitive: z.boolean().optional(),
        _caseSensitive: Element.optional(),
        valueSet: Canonical.optional(),
        hierarchyMeaning: Code.optional(),
        _hierarchyMeaning: Element.optional(),
        compositional: z.boolean().optional(),
        _compositional: Element.optional(),
        versionNeeded: z.boolean().optional(),
        _versionNeeded: Element.optional(),
        content: Code.optional(),
        _content: Element.optional(),
        supplements: Canonical.optional(),
        count: UnsignedInt.optional(),
        _count: Element.optional(),
        filter: z
          .array(CodeSystemFilter)
          .describe(
            'A filter that can be used in a value set compose statement when selecting concepts using a filter.'
          )
          .optional(),
        property: z
          .array(CodeSystemProperty)
          .describe(
            'A property defines an additional slot through which additional information can be provided about a concept.'
          )
          .optional(),
        concept: z
          .array(CodeSystemConcept)
          .describe(
            'Concepts that are in the code system. The concept definitions are inherently hierarchical, but the definitions must be consulted to determine what the meanings of the hierarchical relationships are.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The CodeSystem resource is used to declare the existence of and describe a code system or code system supplement and its key properties, and optionally define a part or all of its content.'
      )
  )
)
export const CodeSystem = ZCodeSystem as unknown as ICodeSystem

Object.defineProperty(CodeSystem, 'typeName', {
  get: () => 'CodeSystem',
  enumerable: true,
  configurable: true,
})
