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
import { Id, type TId } from './Id'
import {
  ImplementationGuideDependsOn,
  type TImplementationGuideDependsOn,
} from './ImplementationGuideDependsOn'
import {
  ImplementationGuideGlobal,
  type TImplementationGuideGlobal,
} from './ImplementationGuideGlobal'
import {
  ImplementationGuideDefinition,
  type TImplementationGuideDefinition,
} from './ImplementationGuideDefinition'
import {
  ImplementationGuideManifest,
  type TImplementationGuideManifest,
} from './ImplementationGuideManifest'

export type TImplementationGuide = {
  resourceType: 'ImplementationGuide'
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
  copyright?: string
  _copyright?: TElement
  packageId?: TId
  _packageId?: TElement
  license?: TCode
  _license?: TElement
  fhirVersion?: Array<TCode>
  _fhirVersion?: Array<TElement>
  dependsOn?: Array<TImplementationGuideDependsOn>
  global?: Array<TImplementationGuideGlobal>
  definition?: TImplementationGuideDefinition
  manifest?: TImplementationGuideManifest
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuide extends z.ZodType<TImplementationGuide> {
  get typeName(): 'ImplementationGuide'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuide = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ImplementationGuide')
          .describe('This is a ImplementationGuide resource'),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate implementation guide instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the implementation guide is intended to be used.'
          )
          .optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        packageId: Id.optional(),
        _packageId: Element.optional(),
        license: Code.optional(),
        _license: Element.optional(),
        fhirVersion: z
          .array(Code)
          .describe(
            'The version(s) of the FHIR specification that this ImplementationGuide targets - e.g. describes how to use. The value of this element is the formal version of the specification, without the revision number, e.g. [publication].[major].[minor], which is 4.1.0. for this version.'
          )
          .optional(),
        _fhirVersion: z
          .array(Element)
          .describe('Extensions for fhirVersion')
          .optional(),
        dependsOn: z
          .array(ImplementationGuideDependsOn)
          .describe(
            'Another implementation guide that this implementation depends on. Typically, an implementation guide uses value sets, profiles etc.defined in other implementation guides.'
          )
          .optional(),
        global: z
          .array(ImplementationGuideGlobal)
          .describe(
            'A set of profiles that all resources covered by this implementation guide must conform to.'
          )
          .optional(),
        definition: ImplementationGuideDefinition.optional(),
        manifest: ImplementationGuideManifest.optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuide =
  ZImplementationGuide as unknown as IImplementationGuide

Object.defineProperty(ImplementationGuide, 'typeName', {
  get: () => 'ImplementationGuide',
  enumerable: true,
  configurable: true,
})
