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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Attachment, type TAttachment } from './Attachment'
import { PatientContact, type TPatientContact } from './PatientContact'
import {
  PatientCommunication,
  type TPatientCommunication,
} from './PatientCommunication'
import { Reference, type TReference } from './Reference'
import { PatientLink, type TPatientLink } from './PatientLink'

export type TPatient = {
  resourceType: 'Patient'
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
  gender?: TCode
  _gender?: TElement
  birthDate?: TDate
  _birthDate?: TElement
  deceasedBoolean?: boolean
  _deceasedBoolean?: TElement
  deceasedDateTime?: string
  _deceasedDateTime?: TElement
  address?: Array<TAddress>
  maritalStatus?: TCodeableConcept
  multipleBirthBoolean?: boolean
  _multipleBirthBoolean?: TElement
  multipleBirthInteger?: number
  _multipleBirthInteger?: TElement
  photo?: Array<TAttachment>
  contact?: Array<TPatientContact>
  communication?: Array<TPatientCommunication>
  generalPractitioner?: Array<TReference>
  managingOrganization?: TReference
  link?: Array<TPatientLink>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPatient extends z.ZodType<TPatient> {
  get typeName(): 'Patient'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPatient = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Patient')
          .describe('This is a Patient resource'),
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
          .describe('An identifier for this patient.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        name: z
          .array(HumanName)
          .describe('A name associated with the individual.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A contact detail (e.g. a telephone number or an email address) by which the individual may be contacted.'
          )
          .optional(),
        gender: Code.optional(),
        _gender: Element.optional(),
        birthDate: Date.optional(),
        _birthDate: Element.optional(),
        deceasedBoolean: z
          .boolean()
          .describe('Indicates if the individual is deceased or not.')
          .optional(),
        _deceasedBoolean: Element.optional(),
        deceasedDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('Indicates if the individual is deceased or not.')
          .optional(),
        _deceasedDateTime: Element.optional(),
        address: z
          .array(Address)
          .describe('An address for the individual.')
          .optional(),
        maritalStatus: CodeableConcept.optional(),
        multipleBirthBoolean: z
          .boolean()
          .describe(
            'Indicates whether the patient is part of a multiple (boolean) or indicates the actual birth order (integer).'
          )
          .optional(),
        _multipleBirthBoolean: Element.optional(),
        multipleBirthInteger: z
          .number()
          .describe(
            'Indicates whether the patient is part of a multiple (boolean) or indicates the actual birth order (integer).'
          )
          .optional(),
        _multipleBirthInteger: Element.optional(),
        photo: z.array(Attachment).describe('Image of the patient.').optional(),
        contact: z
          .array(PatientContact)
          .describe(
            'A contact party (e.g. guardian, partner, friend) for the patient.'
          )
          .optional(),
        communication: z
          .array(PatientCommunication)
          .describe(
            'A language which may be used to communicate with the patient about his or her health.'
          )
          .optional(),
        generalPractitioner: z
          .array(Reference)
          .describe("Patient's nominated care provider.")
          .optional(),
        managingOrganization: Reference.optional(),
        link: z
          .array(PatientLink)
          .describe(
            'Link to another patient resource that concerns the same actual patient.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Demographics and other administrative information about an individual or animal receiving care or other health-related services.'
      )
  )
)
export const Patient = ZPatient as unknown as IPatient

Object.defineProperty(Patient, 'typeName', {
  get: () => 'Patient',
  enumerable: true,
  configurable: true,
})
