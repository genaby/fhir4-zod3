import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Address, type TAddress } from './Address'
import { Reference, type TReference } from './Reference'
import {
  OrganizationContact,
  type TOrganizationContact,
} from './OrganizationContact'

export type TOrganization = {
  resourceType: 'Organization'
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
  type?: Array<TCodeableConcept>
  name?: string
  _name?: TElement
  alias?: Array<string>
  _alias?: Array<TElement>
  telecom?: Array<TContactPoint>
  address?: Array<TAddress>
  partOf?: TReference
  contact?: Array<TOrganizationContact>
  endpoint?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOrganization extends z.ZodType<TOrganization> {
  get typeName(): 'Organization'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOrganization = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Organization')
          .describe('This is a Organization resource'),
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
            'Identifier for the organization that is used to identify the organization across multiple disparate systems.'
          )
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        type: z
          .array(CodeableConcept)
          .describe('The kind(s) of organization that this is.')
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        alias: z
          .array(z.string())
          .describe(
            'A list of alternate names that the organization is known as, or was known as in the past.'
          )
          .optional(),
        _alias: z.array(Element).describe('Extensions for alias').optional(),
        telecom: z
          .array(ContactPoint)
          .describe('A contact detail for the organization.')
          .optional(),
        address: z
          .array(Address)
          .describe('An address for the organization.')
          .optional(),
        partOf: Reference.optional(),
        contact: z
          .array(OrganizationContact)
          .describe('Contact for the organization for a certain purpose.')
          .optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'Technical endpoints providing access to services operated for the organization.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A formally or informally recognized grouping of people or organizations formed for the purpose of achieving some form of collective action.  Includes companies, institutions, corporations, departments, community groups, healthcare practice groups, payer/insurer, etc.'
      )
  )
)
export const Organization = ZOrganization as unknown as IOrganization

Object.defineProperty(Organization, 'typeName', {
  get: () => 'Organization',
  enumerable: true,
  configurable: true,
})
