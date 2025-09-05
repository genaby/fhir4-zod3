import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import {
  PractitionerRoleAvailableTime,
  type TPractitionerRoleAvailableTime,
} from './PractitionerRoleAvailableTime'
import {
  PractitionerRoleNotAvailable,
  type TPractitionerRoleNotAvailable,
} from './PractitionerRoleNotAvailable'

export type TPractitionerRole = {
  resourceType: 'PractitionerRole'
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
  period?: TPeriod
  practitioner?: TReference
  organization?: TReference
  code?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  location?: Array<TReference>
  healthcareService?: Array<TReference>
  telecom?: Array<TContactPoint>
  availableTime?: Array<TPractitionerRoleAvailableTime>
  notAvailable?: Array<TPractitionerRoleNotAvailable>
  availabilityExceptions?: string
  _availabilityExceptions?: TElement
  endpoint?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPractitionerRole extends z.ZodType<TPractitionerRole> {
  get typeName(): 'PractitionerRole'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPractitionerRole = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('PractitionerRole')
          .describe('This is a PractitionerRole resource'),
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
            'Business Identifiers that are specific to a role/location.'
          )
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        period: Period.optional(),
        practitioner: Reference.optional(),
        organization: Reference.optional(),
        code: z
          .array(CodeableConcept)
          .describe(
            'Roles which this practitioner is authorized to perform for the organization.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe('Specific specialty of the practitioner.')
          .optional(),
        location: z
          .array(Reference)
          .describe('The location(s) at which this practitioner provides care.')
          .optional(),
        healthcareService: z
          .array(Reference)
          .describe(
            "The list of healthcare services that this worker provides for this role's Organization/Location(s)."
          )
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'Contact details that are specific to the role/location/service.'
          )
          .optional(),
        availableTime: z
          .array(PractitionerRoleAvailableTime)
          .describe(
            'A collection of times the practitioner is available or performing this role at the location and/or healthcareservice.'
          )
          .optional(),
        notAvailable: z
          .array(PractitionerRoleNotAvailable)
          .describe(
            'The practitioner is not available or performing this role during this period of time due to the provided reason.'
          )
          .optional(),
        availabilityExceptions: z.string().optional(),
        _availabilityExceptions: Element.optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'Technical endpoints providing access to services operated for the practitioner with this role.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A specific set of Roles/Locations/specialties/services that a practitioner may perform at an organization for a period of time.'
      )
  )
)
export const PractitionerRole =
  ZPractitionerRole as unknown as IPractitionerRole

Object.defineProperty(PractitionerRole, 'typeName', {
  get: () => 'PractitionerRole',
  enumerable: true,
  configurable: true,
})
