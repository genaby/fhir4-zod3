import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { HumanName, type THumanName } from './HumanName'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Address, type TAddress } from './Address'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'

export type TPatientContact = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  relationship?: Array<TCodeableConcept>
  name?: THumanName
  telecom?: Array<TContactPoint>
  address?: TAddress
  gender?: TCode
  _gender?: TElement
  organization?: TReference
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPatientContact extends z.ZodType<TPatientContact> {
  get typeName(): 'PatientContact'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPatientContact = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        relationship: z
          .array(CodeableConcept)
          .describe(
            'The nature of the relationship between the patient and the contact person.'
          )
          .optional(),
        name: HumanName.optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A contact detail for the person, e.g. a telephone number or an email address.'
          )
          .optional(),
        address: Address.optional(),
        gender: Code.optional(),
        _gender: Element.optional(),
        organization: Reference.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'Demographics and other administrative information about an individual or animal receiving care or other health-related services.'
      )
  )
)
export const PatientContact = ZPatientContact as unknown as IPatientContact

Object.defineProperty(PatientContact, 'typeName', {
  get: () => 'PatientContact',
  enumerable: true,
  configurable: true,
})
