import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Money, type TMoney } from './Money'

export type TCoverageEligibilityResponseBenefit = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type: TCodeableConcept
  allowedUnsignedInt?: number
  _allowedUnsignedInt?: TElement
  allowedString?: string
  _allowedString?: TElement
  allowedMoney?: TMoney
  usedUnsignedInt?: number
  _usedUnsignedInt?: TElement
  usedString?: string
  _usedString?: TElement
  usedMoney?: TMoney
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageEligibilityResponseBenefit
  extends z.ZodType<TCoverageEligibilityResponseBenefit> {
  get typeName(): 'CoverageEligibilityResponseBenefit'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageEligibilityResponseBenefit = z.lazy(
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
        allowedUnsignedInt: z
          .number()
          .describe(
            'The quantity of the benefit which is permitted under the coverage.'
          )
          .optional(),
        _allowedUnsignedInt: Element.optional(),
        allowedString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The quantity of the benefit which is permitted under the coverage.'
          )
          .optional(),
        _allowedString: Element.optional(),
        allowedMoney: Money.optional(),
        usedUnsignedInt: z
          .number()
          .describe(
            'The quantity of the benefit which have been consumed to date.'
          )
          .optional(),
        _usedUnsignedInt: Element.optional(),
        usedString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The quantity of the benefit which have been consumed to date.'
          )
          .optional(),
        _usedString: Element.optional(),
        usedMoney: Money.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides eligibility and plan details from the processing of an CoverageEligibilityRequest resource.'
      )
  )
)
export const CoverageEligibilityResponseBenefit =
  ZCoverageEligibilityResponseBenefit as unknown as ICoverageEligibilityResponseBenefit

Object.defineProperty(CoverageEligibilityResponseBenefit, 'typeName', {
  get: () => 'CoverageEligibilityResponseBenefit',
  enumerable: true,
  configurable: true,
})
