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
import { Date, type TDate } from './Date'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'
import {
  ChargeItemDefinitionApplicability,
  type TChargeItemDefinitionApplicability,
} from './ChargeItemDefinitionApplicability'
import {
  ChargeItemDefinitionPropertyGroup,
  type TChargeItemDefinitionPropertyGroup,
} from './ChargeItemDefinitionPropertyGroup'

export type TChargeItemDefinition = {
  resourceType: 'ChargeItemDefinition'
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
  title?: string
  _title?: TElement
  derivedFromUri?: Array<TUri>
  _derivedFromUri?: Array<TElement>
  partOf?: Array<TCanonical>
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
  copyright?: string
  _copyright?: TElement
  approvalDate?: TDate
  _approvalDate?: TElement
  lastReviewDate?: TDate
  _lastReviewDate?: TElement
  effectivePeriod?: TPeriod
  code?: TCodeableConcept
  instance?: Array<TReference>
  applicability?: Array<TChargeItemDefinitionApplicability>
  propertyGroup?: Array<TChargeItemDefinitionPropertyGroup>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IChargeItemDefinition
  extends z.ZodType<TChargeItemDefinition> {
  get typeName(): 'ChargeItemDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZChargeItemDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ChargeItemDefinition')
          .describe('This is a ChargeItemDefinition resource'),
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
            'A formal identifier that is used to identify this charge item definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        derivedFromUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally-defined charge item definition that is adhered to in whole or in part by this definition.'
          )
          .optional(),
        _derivedFromUri: z
          .array(Element)
          .describe('Extensions for derivedFromUri')
          .optional(),
        partOf: z
          .array(Canonical)
          .describe(
            'A larger definition of which this particular definition is a component or step.'
          )
          .optional(),
        replaces: z
          .array(Canonical)
          .describe(
            'As new versions of a protocol or guideline are defined, allows identification of what versions are replaced by a new instance.'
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate charge item definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the charge item definition is intended to be used.'
          )
          .optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        approvalDate: Date.optional(),
        _approvalDate: Element.optional(),
        lastReviewDate: Date.optional(),
        _lastReviewDate: Element.optional(),
        effectivePeriod: Period.optional(),
        code: CodeableConcept.optional(),
        instance: z
          .array(Reference)
          .describe(
            'The defined billing details in this resource pertain to the given product instance(s).'
          )
          .optional(),
        applicability: z
          .array(ChargeItemDefinitionApplicability)
          .describe(
            'Expressions that describe applicability criteria for the billing code.'
          )
          .optional(),
        propertyGroup: z
          .array(ChargeItemDefinitionPropertyGroup)
          .describe(
            'Group of properties which are applicable under the same conditions. If no applicability rules are established for the group, then all properties always apply.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The ChargeItemDefinition resource provides the properties that apply to the (billing) codes necessary to calculate costs and prices. The properties may differ largely depending on type and realm, therefore this resource gives only a rough structure and requires profiling for each type of billing code system.'
      )
  )
)
export const ChargeItemDefinition =
  ZChargeItemDefinition as unknown as IChargeItemDefinition

Object.defineProperty(ChargeItemDefinition, 'typeName', {
  get: () => 'ChargeItemDefinition',
  enumerable: true,
  configurable: true,
})
