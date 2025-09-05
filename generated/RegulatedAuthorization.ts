import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Period, type TPeriod } from './Period'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import {
  RegulatedAuthorizationRelatedDate,
  type TRegulatedAuthorizationRelatedDate,
} from './RegulatedAuthorizationRelatedDate'
import {
  RegulatedAuthorizationCase,
  type TRegulatedAuthorizationCase,
} from './RegulatedAuthorizationCase'

export type TRegulatedAuthorization = {
  resourceType: 'RegulatedAuthorization'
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
  subject?: TReference
  type?: TCodeableConcept
  description?: string
  _description?: TElement
  region?: Array<TCodeableConcept>
  status?: TCodeableConcept
  statusDate?: TDateTime
  _statusDate?: TElement
  validityPeriod?: TPeriod
  indication?: TCodeableReference
  intendedUse?: TCodeableConcept
  basis?: Array<TCodeableConcept>
  relatedDate?: Array<TRegulatedAuthorizationRelatedDate>
  jurisdictionalAuthorization?: Array<TReference>
  holder?: TReference
  regulator?: TReference
  case?: TRegulatedAuthorizationCase
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRegulatedAuthorization
  extends z.ZodType<TRegulatedAuthorization> {
  get typeName(): 'RegulatedAuthorization'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRegulatedAuthorization = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('RegulatedAuthorization')
          .describe('This is a RegulatedAuthorization resource'),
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
            'Business identifier for the authorization, typically assigned by the authorizing body.'
          )
          .optional(),
        subject: Reference.optional(),
        type: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        region: z
          .array(CodeableConcept)
          .describe(
            'The territory (e.g., country, jurisdiction etc.) in which the authorization has been granted.'
          )
          .optional(),
        status: CodeableConcept.optional(),
        statusDate: DateTime.optional(),
        _statusDate: Element.optional(),
        validityPeriod: Period.optional(),
        indication: CodeableReference.optional(),
        intendedUse: CodeableConcept.optional(),
        basis: z
          .array(CodeableConcept)
          .describe(
            'The legal or regulatory framework against which this authorization is granted, or other reasons for it.'
          )
          .optional(),
        relatedDate: z
          .array(RegulatedAuthorizationRelatedDate)
          .describe(
            'Other dates associated with the authorization. It is common for an authorization to have renewal dates, initial time limited phases and so on.'
          )
          .optional(),
        jurisdictionalAuthorization: z
          .array(Reference)
          .describe('Authorization in areas within a country.')
          .optional(),
        holder: Reference.optional(),
        regulator: Reference.optional(),
        case: RegulatedAuthorizationCase.optional(),
      })
      .passthrough()
      .describe(
        'Regulatory approval, clearance or licencing related to a regulated product, treatment, facility or activity that is cited in a guidance, regulation, rule or legislative act. An example is Market Authorization relating to a Medicinal Product.'
      )
  )
)
export const RegulatedAuthorization =
  ZRegulatedAuthorization as unknown as IRegulatedAuthorization

Object.defineProperty(RegulatedAuthorization, 'typeName', {
  get: () => 'RegulatedAuthorization',
  enumerable: true,
  configurable: true,
})
