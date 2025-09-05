import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { HumanName, type THumanName } from './HumanName'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Address, type TAddress } from './Address'

export type TInsurancePlanContact = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  purpose?: TCodeableConcept
  name?: THumanName
  telecom?: Array<TContactPoint>
  address?: TAddress
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanContact
  extends z.ZodType<TInsurancePlanContact> {
  get typeName(): 'InsurancePlanContact'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanContact = z.lazy(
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
        purpose: CodeableConcept.optional(),
        name: HumanName.optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A contact detail (e.g. a telephone number or an email address) by which the party may be contacted.'
          )
          .optional(),
        address: Address.optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanContact =
  ZInsurancePlanContact as unknown as IInsurancePlanContact

Object.defineProperty(InsurancePlanContact, 'typeName', {
  get: () => 'InsurancePlanContact',
  enumerable: true,
  configurable: true,
})
