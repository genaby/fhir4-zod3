import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { HumanName, type THumanName } from './HumanName'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Date, type TDate } from './Date'
import { Address, type TAddress } from './Address'
import { Attachment, type TAttachment } from './Attachment'
import { Reference, type TReference } from './Reference'
import { PersonLink, type TPersonLink } from './PersonLink'

export type TPerson = {
  resourceType: 'Person'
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
  name?: Array<THumanName>
  telecom?: Array<TContactPoint>
  gender?: TCode
  _gender?: TElement
  birthDate?: TDate
  _birthDate?: TElement
  address?: Array<TAddress>
  photo?: TAttachment
  managingOrganization?: TReference
  active?: boolean
  _active?: TElement
  link?: Array<TPersonLink>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPerson extends z.ZodType<TPerson> {
  get typeName(): 'Person'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPerson = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Person').describe('This is a Person resource'),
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
          .describe('Identifier for a person within a particular scope.')
          .optional(),
        name: z
          .array(HumanName)
          .describe('A name associated with the person.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A contact detail for the person, e.g. a telephone number or an email address.'
          )
          .optional(),
        gender: Code.optional(),
        _gender: Element.optional(),
        birthDate: Date.optional(),
        _birthDate: Element.optional(),
        address: z
          .array(Address)
          .describe('One or more addresses for the person.')
          .optional(),
        photo: Attachment.optional(),
        managingOrganization: Reference.optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        link: z
          .array(PersonLink)
          .describe('Link to a resource that concerns the same actual person.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Demographics and administrative information about a person independent of a specific health-related context.'
      )
  )
)
export const Person = ZPerson as unknown as IPerson

Object.defineProperty(Person, 'typeName', {
  get: () => 'Person',
  enumerable: true,
  configurable: true,
})
