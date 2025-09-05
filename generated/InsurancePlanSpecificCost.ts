import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  InsurancePlanBenefit1,
  type TInsurancePlanBenefit1,
} from './InsurancePlanBenefit1'

export type TInsurancePlanSpecificCost = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category: TCodeableConcept
  benefit?: Array<TInsurancePlanBenefit1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanSpecificCost
  extends z.ZodType<TInsurancePlanSpecificCost> {
  get typeName(): 'InsurancePlanSpecificCost'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanSpecificCost = z.lazy(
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
        category: CodeableConcept,
        benefit: z
          .array(InsurancePlanBenefit1)
          .describe(
            'List of the specific benefits under this category of benefit.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanSpecificCost =
  ZInsurancePlanSpecificCost as unknown as IInsurancePlanSpecificCost

Object.defineProperty(InsurancePlanSpecificCost, 'typeName', {
  get: () => 'InsurancePlanSpecificCost',
  enumerable: true,
  configurable: true,
})
