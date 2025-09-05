import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { HumanName, type THumanName } from './HumanName'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Address, type TAddress } from './Address'

export type TOrganizationContact = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  purpose?: TCodeableConcept
  name?: THumanName
  telecom?: Array<TContactPoint>
  address?: TAddress
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOrganizationContact extends z.ZodType<TOrganizationContact> {
  get typeName(): 'OrganizationContact'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOrganizationContact = z.lazy(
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
        'A formally or informally recognized grouping of people or organizations formed for the purpose of achieving some form of collective action.  Includes companies, institutions, corporations, departments, community groups, healthcare practice groups, payer/insurer, etc.'
      )
  )
)
export const OrganizationContact =
  ZOrganizationContact as unknown as IOrganizationContact

Object.defineProperty(OrganizationContact, 'typeName', {
  get: () => 'OrganizationContact',
  enumerable: true,
  configurable: true,
})
