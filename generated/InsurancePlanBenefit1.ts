import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { InsurancePlanCost, type TInsurancePlanCost } from './InsurancePlanCost'

export type TInsurancePlanBenefit1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  cost?: Array<TInsurancePlanCost>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanBenefit1
  extends z.ZodType<TInsurancePlanBenefit1> {
  get typeName(): 'InsurancePlanBenefit1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanBenefit1 = z.lazy(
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
        cost: z
          .array(InsurancePlanCost)
          .describe('List of the costs associated with a specific benefit.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanBenefit1 =
  ZInsurancePlanBenefit1 as unknown as IInsurancePlanBenefit1

Object.defineProperty(InsurancePlanBenefit1, 'typeName', {
  get: () => 'InsurancePlanBenefit1',
  enumerable: true,
  configurable: true,
})
