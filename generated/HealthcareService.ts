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
import { Attachment, type TAttachment } from './Attachment'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import {
  HealthcareServiceEligibility,
  type THealthcareServiceEligibility,
} from './HealthcareServiceEligibility'
import {
  HealthcareServiceAvailableTime,
  type THealthcareServiceAvailableTime,
} from './HealthcareServiceAvailableTime'
import {
  HealthcareServiceNotAvailable,
  type THealthcareServiceNotAvailable,
} from './HealthcareServiceNotAvailable'

export type THealthcareService = {
  resourceType: 'HealthcareService'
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
  active?: boolean
  _active?: TElement
  providedBy?: TReference
  category?: Array<TCodeableConcept>
  type?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  location?: Array<TReference>
  name?: string
  _name?: TElement
  comment?: string
  _comment?: TElement
  extraDetails?: string
  _extraDetails?: TElement
  photo?: TAttachment
  telecom?: Array<TContactPoint>
  coverageArea?: Array<TReference>
  serviceProvisionCode?: Array<TCodeableConcept>
  eligibility?: Array<THealthcareServiceEligibility>
  program?: Array<TCodeableConcept>
  characteristic?: Array<TCodeableConcept>
  communication?: Array<TCodeableConcept>
  referralMethod?: Array<TCodeableConcept>
  appointmentRequired?: boolean
  _appointmentRequired?: TElement
  availableTime?: Array<THealthcareServiceAvailableTime>
  notAvailable?: Array<THealthcareServiceNotAvailable>
  availabilityExceptions?: string
  _availabilityExceptions?: TElement
  endpoint?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IHealthcareService extends z.ZodType<THealthcareService> {
  get typeName(): 'HealthcareService'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZHealthcareService = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('HealthcareService')
          .describe('This is a HealthcareService resource'),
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
          .describe('External identifiers for this item.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        providedBy: Reference.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Identifies the broad category of service being performed or delivered.'
          )
          .optional(),
        type: z
          .array(CodeableConcept)
          .describe(
            'The specific type of service that may be delivered or performed.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe(
            'Collection of specialties handled by the service site. This is more of a medical term.'
          )
          .optional(),
        location: z
          .array(Reference)
          .describe(
            'The location(s) where this healthcare service may be provided.'
          )
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
        extraDetails: z.string().optional(),
        _extraDetails: Element.optional(),
        photo: Attachment.optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'List of contacts related to this specific healthcare service.'
          )
          .optional(),
        coverageArea: z
          .array(Reference)
          .describe(
            'The location(s) that this service is available to (not where the service is provided).'
          )
          .optional(),
        serviceProvisionCode: z
          .array(CodeableConcept)
          .describe(
            'The code(s) that detail the conditions under which the healthcare service is available/offered.'
          )
          .optional(),
        eligibility: z
          .array(HealthcareServiceEligibility)
          .describe(
            'Does this service have specific eligibility requirements that need to be met in order to use the service?'
          )
          .optional(),
        program: z
          .array(CodeableConcept)
          .describe('Programs that this service is applicable to.')
          .optional(),
        characteristic: z
          .array(CodeableConcept)
          .describe('Collection of characteristics (attributes).')
          .optional(),
        communication: z
          .array(CodeableConcept)
          .describe(
            'Some services are specifically made available in multiple languages, this property permits a directory to declare the languages this is offered in. Typically this is only provided where a service operates in communities with mixed languages used.'
          )
          .optional(),
        referralMethod: z
          .array(CodeableConcept)
          .describe(
            'Ways that the service accepts referrals, if this is not provided then it is implied that no referral is required.'
          )
          .optional(),
        appointmentRequired: z.boolean().optional(),
        _appointmentRequired: Element.optional(),
        availableTime: z
          .array(HealthcareServiceAvailableTime)
          .describe('A collection of times that the Service Site is available.')
          .optional(),
        notAvailable: z
          .array(HealthcareServiceNotAvailable)
          .describe(
            'The HealthcareService is not available during this period of time due to the provided reason.'
          )
          .optional(),
        availabilityExceptions: z.string().optional(),
        _availabilityExceptions: Element.optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'Technical endpoints providing access to services operated for the specific healthcare services defined at this resource.'
          )
          .optional(),
      })
      .passthrough()
      .describe('The details of a healthcare service available at a location.')
  )
)
export const HealthcareService =
  ZHealthcareService as unknown as IHealthcareService

Object.defineProperty(HealthcareService, 'typeName', {
  get: () => 'HealthcareService',
  enumerable: true,
  configurable: true,
})
