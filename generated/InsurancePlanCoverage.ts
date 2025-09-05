import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  InsurancePlanBenefit,
  type TInsurancePlanBenefit,
} from './InsurancePlanBenefit'

export type TInsurancePlanCoverage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  network?: Array<TReference>
  benefit: Array<TInsurancePlanBenefit>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanCoverage
  extends z.ZodType<TInsurancePlanCoverage> {
  get typeName(): 'InsurancePlanCoverage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanCoverage = z.lazy(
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
        type: CodeableConcept,
        network: z
          .array(Reference)
          .describe(
            'Reference to the network that providing the type of coverage.'
          )
          .optional(),
        benefit: z
          .array(InsurancePlanBenefit)
          .describe('Specific benefits under this type of coverage.'),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanCoverage =
  ZInsurancePlanCoverage as unknown as IInsurancePlanCoverage

Object.defineProperty(InsurancePlanCoverage, 'typeName', {
  get: () => 'InsurancePlanCoverage',
  enumerable: true,
  configurable: true,
})
