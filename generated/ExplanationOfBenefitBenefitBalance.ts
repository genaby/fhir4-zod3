import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import {
  ExplanationOfBenefitFinancial,
  type TExplanationOfBenefitFinancial,
} from './ExplanationOfBenefitFinancial'

export type TExplanationOfBenefitBenefitBalance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category: TCodeableConcept
  excluded?: boolean
  _excluded?: TElement
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  network?: TCodeableConcept
  unit?: TCodeableConcept
  term?: TCodeableConcept
  financial?: Array<TExplanationOfBenefitFinancial>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitBenefitBalance
  extends z.ZodType<TExplanationOfBenefitBenefitBalance> {
  get typeName(): 'ExplanationOfBenefitBenefitBalance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitBenefitBalance = z.lazy(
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
        excluded: z.boolean().optional(),
        _excluded: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        network: CodeableConcept.optional(),
        unit: CodeableConcept.optional(),
        term: CodeableConcept.optional(),
        financial: z
          .array(ExplanationOfBenefitFinancial)
          .describe('Benefits Used to date.')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitBenefitBalance =
  ZExplanationOfBenefitBenefitBalance as unknown as IExplanationOfBenefitBenefitBalance

Object.defineProperty(ExplanationOfBenefitBenefitBalance, 'typeName', {
  get: () => 'ExplanationOfBenefitBenefitBalance',
  enumerable: true,
  configurable: true,
})
