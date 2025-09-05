import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Money, type TMoney } from './Money'

export type TInsurancePlanGeneralCost = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  groupSize?: number
  _groupSize?: TElement
  cost?: TMoney
  comment?: string
  _comment?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlanGeneralCost
  extends z.ZodType<TInsurancePlanGeneralCost> {
  get typeName(): 'InsurancePlanGeneralCost'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlanGeneralCost = z.lazy(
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
        type: CodeableConcept.optional(),
        groupSize: z.number().positive().optional(),
        _groupSize: Element.optional(),
        cost: Money.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlanGeneralCost =
  ZInsurancePlanGeneralCost as unknown as IInsurancePlanGeneralCost

Object.defineProperty(InsurancePlanGeneralCost, 'typeName', {
  get: () => 'InsurancePlanGeneralCost',
  enumerable: true,
  configurable: true,
})
