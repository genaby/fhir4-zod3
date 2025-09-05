import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import {
  CoverageEligibilityRequestDiagnosis,
  type TCoverageEligibilityRequestDiagnosis,
} from './CoverageEligibilityRequestDiagnosis'

export type TCoverageEligibilityRequestItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  supportingInfoSequence?: Array<number>
  _supportingInfoSequence?: Array<TElement>
  category?: TCodeableConcept
  productOrService?: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  provider?: TReference
  quantity?: TQuantity
  unitPrice?: TMoney
  facility?: TReference
  diagnosis?: Array<TCoverageEligibilityRequestDiagnosis>
  detail?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageEligibilityRequestItem
  extends z.ZodType<TCoverageEligibilityRequestItem> {
  get typeName(): 'CoverageEligibilityRequestItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageEligibilityRequestItem = z.lazy(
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
        supportingInfoSequence: z
          .array(z.number().positive())
          .describe(
            'Exceptions, special conditions and supporting information applicable for this service or product line.'
          )
          .optional(),
        _supportingInfoSequence: z
          .array(Element)
          .describe('Extensions for supportingInfoSequence')
          .optional(),
        category: CodeableConcept.optional(),
        productOrService: CodeableConcept.optional(),
        modifier: z
          .array(CodeableConcept)
          .describe(
            'Item typification or modifiers codes to convey additional context for the product or service.'
          )
          .optional(),
        provider: Reference.optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        facility: Reference.optional(),
        diagnosis: z
          .array(CoverageEligibilityRequestDiagnosis)
          .describe('Patient diagnosis for which care is sought.')
          .optional(),
        detail: z
          .array(Reference)
          .describe(
            'The plan/proposal/order describing the proposed service in detail.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The CoverageEligibilityRequest provides patient and insurance coverage information to an insurer for them to respond, in the form of an CoverageEligibilityResponse, with information regarding whether the stated coverage is valid and in-force and optionally to provide the insurance details of the policy.'
      )
  )
)
export const CoverageEligibilityRequestItem =
  ZCoverageEligibilityRequestItem as unknown as ICoverageEligibilityRequestItem

Object.defineProperty(CoverageEligibilityRequestItem, 'typeName', {
  get: () => 'CoverageEligibilityRequestItem',
  enumerable: true,
  configurable: true,
})
