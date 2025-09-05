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

export type TOrganizationAffiliation = {
  resourceType: 'OrganizationAffiliation'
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
  organization?: TReference
  participatingOrganization?: TReference
  network?: Array<TReference>
  code?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  location?: Array<TReference>
  healthcareService?: Array<TReference>
  telecom?: Array<TContactPoint>
  endpoint?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOrganizationAffiliation
  extends z.ZodType<TOrganizationAffiliation> {
  get typeName(): 'OrganizationAffiliation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOrganizationAffiliation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('OrganizationAffiliation')
          .describe('This is a OrganizationAffiliation resource'),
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
          .describe('Business identifiers that are specific to this role.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        period: Period.optional(),
        organization: Reference.optional(),
        participatingOrganization: Reference.optional(),
        network: z
          .array(Reference)
          .describe(
            "Health insurance provider network in which the participatingOrganization provides the role's services (if defined) at the indicated locations (if defined)."
          )
          .optional(),
        code: z
          .array(CodeableConcept)
          .describe(
            'Definition of the role the participatingOrganization plays in the association.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe(
            'Specific specialty of the participatingOrganization in the context of the role.'
          )
          .optional(),
        location: z
          .array(Reference)
          .describe('The location(s) at which the role occurs.')
          .optional(),
        healthcareService: z
          .array(Reference)
          .describe('Healthcare services provided through the role.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'Contact details at the participatingOrganization relevant to this Affiliation.'
          )
          .optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'Technical endpoints providing access to services operated for this role.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Defines an affiliation/assotiation/relationship between 2 distinct oganizations, that is not a part-of relationship/sub-division relationship.'
      )
  )
)
export const OrganizationAffiliation =
  ZOrganizationAffiliation as unknown as IOrganizationAffiliation

Object.defineProperty(OrganizationAffiliation, 'typeName', {
  get: () => 'OrganizationAffiliation',
  enumerable: true,
  configurable: true,
})
