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
import { Address, type TAddress } from './Address'
import { Date, type TDate } from './Date'
import { Attachment, type TAttachment } from './Attachment'
import {
  PractitionerQualification,
  type TPractitionerQualification,
} from './PractitionerQualification'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TPractitioner = {
  resourceType: 'Practitioner'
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
  name?: Array<THumanName>
  telecom?: Array<TContactPoint>
  address?: Array<TAddress>
  gender?: TCode
  _gender?: TElement
  birthDate?: TDate
  _birthDate?: TElement
  photo?: Array<TAttachment>
  qualification?: Array<TPractitionerQualification>
  communication?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPractitioner extends z.ZodType<TPractitioner> {
  get typeName(): 'Practitioner'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPractitioner = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Practitioner')
          .describe('This is a Practitioner resource'),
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
          .describe('An identifier that applies to this person in this role.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        name: z
          .array(HumanName)
          .describe('The name(s) associated with the practitioner.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A contact detail for the practitioner, e.g. a telephone number or an email address.'
          )
          .optional(),
        address: z
          .array(Address)
          .describe(
            'Address(es) of the practitioner that are not role specific (typically home address). \rWork addresses are not typically entered in this property as they are usually role dependent.'
          )
          .optional(),
        gender: Code.optional(),
        _gender: Element.optional(),
        birthDate: Date.optional(),
        _birthDate: Element.optional(),
        photo: z.array(Attachment).describe('Image of the person.').optional(),
        qualification: z
          .array(PractitionerQualification)
          .describe(
            'The official certifications, training, and licenses that authorize or otherwise pertain to the provision of care by the practitioner.  For example, a medical license issued by a medical board authorizing the practitioner to practice medicine within a certian locality.'
          )
          .optional(),
        communication: z
          .array(CodeableConcept)
          .describe(
            'A language the practitioner can use in patient communication.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A person who is directly or indirectly involved in the provisioning of healthcare.'
      )
  )
)
export const Practitioner = ZPractitioner as unknown as IPractitioner

Object.defineProperty(Practitioner, 'typeName', {
  get: () => 'Practitioner',
  enumerable: true,
  configurable: true,
})
