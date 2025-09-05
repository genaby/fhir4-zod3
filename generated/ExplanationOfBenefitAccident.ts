import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Date, type TDate } from './Date'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Address, type TAddress } from './Address'
import { Reference, type TReference } from './Reference'

export type TExplanationOfBenefitAccident = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  date?: TDate
  _date?: TElement
  type?: TCodeableConcept
  locationAddress?: TAddress
  locationReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitAccident
  extends z.ZodType<TExplanationOfBenefitAccident> {
  get typeName(): 'ExplanationOfBenefitAccident'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitAccident = z.lazy(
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
        date: Date.optional(),
        _date: Element.optional(),
        type: CodeableConcept.optional(),
        locationAddress: Address.optional(),
        locationReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitAccident =
  ZExplanationOfBenefitAccident as unknown as IExplanationOfBenefitAccident

Object.defineProperty(ExplanationOfBenefitAccident, 'typeName', {
  get: () => 'ExplanationOfBenefitAccident',
  enumerable: true,
  configurable: true,
})
