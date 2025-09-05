import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { Element, type TElement } from './Element'
import {
  ExplanationOfBenefitAdjudication,
  type TExplanationOfBenefitAdjudication,
} from './ExplanationOfBenefitAdjudication'
import {
  ExplanationOfBenefitSubDetail1,
  type TExplanationOfBenefitSubDetail1,
} from './ExplanationOfBenefitSubDetail1'

export type TExplanationOfBenefitDetail1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  productOrService: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  quantity?: TQuantity
  unitPrice?: TMoney
  factor?: number
  _factor?: TElement
  net?: TMoney
  noteNumber?: Array<number>
  _noteNumber?: Array<TElement>
  adjudication?: Array<TExplanationOfBenefitAdjudication>
  subDetail?: Array<TExplanationOfBenefitSubDetail1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitDetail1
  extends z.ZodType<TExplanationOfBenefitDetail1> {
  get typeName(): 'ExplanationOfBenefitDetail1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitDetail1 = z.lazy(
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
        productOrService: CodeableConcept,
        modifier: z
          .array(CodeableConcept)
          .describe(
            'Item typification or modifiers codes to convey additional context for the product or service.'
          )
          .optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        net: Money.optional(),
        noteNumber: z
          .array(z.number().positive())
          .describe(
            'The numbers associated with notes below which apply to the adjudication of this item.'
          )
          .optional(),
        _noteNumber: z
          .array(Element)
          .describe('Extensions for noteNumber')
          .optional(),
        adjudication: z
          .array(ExplanationOfBenefitAdjudication)
          .describe('The adjudication results.')
          .optional(),
        subDetail: z
          .array(ExplanationOfBenefitSubDetail1)
          .describe(
            'The third-tier service adjudications for payor added services.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitDetail1 =
  ZExplanationOfBenefitDetail1 as unknown as IExplanationOfBenefitDetail1

Object.defineProperty(ExplanationOfBenefitDetail1, 'typeName', {
  get: () => 'ExplanationOfBenefitDetail1',
  enumerable: true,
  configurable: true,
})
