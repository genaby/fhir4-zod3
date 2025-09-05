import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  InsurancePlanGeneralCost,
  type TInsurancePlanGeneralCost,
} from './InsurancePlanGeneralCost'
import {
  InsurancePlanSpecificCost,
  type TInsurancePlanSpecificCost,
} from './InsurancePlanSpecificCost'

export type TInsurancePlanPlan = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  type?: TCodeableConcept
  coverageArea?: Array<TReference>
  network?: Array<TReference>
  generalCost?: Array<TInsurancePlanGeneralCost>
  specificCost?: Array<TInsurancePlanSpecificCost>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanPlan extends z.ZodType<TInsurancePlanPlan> {
  get typeName(): 'InsurancePlanPlan'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanPlan = z.lazy(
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
        identifier: z
          .array(Identifier)
          .describe(
            'Business identifiers assigned to this health insurance plan which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        type: CodeableConcept.optional(),
        coverageArea: z
          .array(Reference)
          .describe(
            "The geographic region in which a health insurance plan's benefits apply."
          )
          .optional(),
        network: z
          .array(Reference)
          .describe(
            'Reference to the network that providing the type of coverage.'
          )
          .optional(),
        generalCost: z
          .array(InsurancePlanGeneralCost)
          .describe('Overall costs associated with the plan.')
          .optional(),
        specificCost: z
          .array(InsurancePlanSpecificCost)
          .describe(
            'Costs associated with the coverage provided by the product.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanPlan =
  ZInsurancePlanPlan as unknown as IInsurancePlanPlan

Object.defineProperty(InsurancePlanPlan, 'typeName', {
  get: () => 'InsurancePlanPlan',
  enumerable: true,
  configurable: true,
})
