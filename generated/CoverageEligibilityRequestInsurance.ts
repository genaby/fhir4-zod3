import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TCoverageEligibilityRequestInsurance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  focal?: boolean
  _focal?: TElement
  coverage: TReference
  businessArrangement?: string
  _businessArrangement?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageEligibilityRequestInsurance
  extends z.ZodType<TCoverageEligibilityRequestInsurance> {
  get typeName(): 'CoverageEligibilityRequestInsurance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageEligibilityRequestInsurance = z.lazy(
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
        focal: z.boolean().optional(),
        _focal: Element.optional(),
        coverage: Reference,
        businessArrangement: z.string().optional(),
        _businessArrangement: Element.optional(),
      })
      .passthrough()
      .describe(
        'The CoverageEligibilityRequest provides patient and insurance coverage information to an insurer for them to respond, in the form of an CoverageEligibilityResponse, with information regarding whether the stated coverage is valid and in-force and optionally to provide the insurance details of the policy.'
      )
  )
)
export const CoverageEligibilityRequestInsurance =
  ZCoverageEligibilityRequestInsurance as unknown as ICoverageEligibilityRequestInsurance

Object.defineProperty(CoverageEligibilityRequestInsurance, 'typeName', {
  get: () => 'CoverageEligibilityRequestInsurance',
  enumerable: true,
  configurable: true,
})
