import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TExplanationOfBenefitInsurance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  focal?: boolean
  _focal?: TElement
  coverage: TReference
  preAuthRef?: Array<string>
  _preAuthRef?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitInsurance
  extends z.ZodType<TExplanationOfBenefitInsurance> {
  get typeName(): 'ExplanationOfBenefitInsurance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitInsurance = z.lazy(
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
        preAuthRef: z
          .array(z.string())
          .describe(
            'Reference numbers previously provided by the insurer to the provider to be quoted on subsequent claims containing services or products related to the prior authorization.'
          )
          .optional(),
        _preAuthRef: z
          .array(Element)
          .describe('Extensions for preAuthRef')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitInsurance =
  ZExplanationOfBenefitInsurance as unknown as IExplanationOfBenefitInsurance

Object.defineProperty(ExplanationOfBenefitInsurance, 'typeName', {
  get: () => 'ExplanationOfBenefitInsurance',
  enumerable: true,
  configurable: true,
})
