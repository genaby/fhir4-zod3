import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import {
  CoverageEligibilityResponseBenefit,
  type TCoverageEligibilityResponseBenefit,
} from './CoverageEligibilityResponseBenefit'
import { Uri, type TUri } from './Uri'

export type TCoverageEligibilityResponseItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category?: TCodeableConcept
  productOrService?: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  provider?: TReference
  excluded?: boolean
  _excluded?: TElement
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  network?: TCodeableConcept
  unit?: TCodeableConcept
  term?: TCodeableConcept
  benefit?: Array<TCoverageEligibilityResponseBenefit>
  authorizationRequired?: boolean
  _authorizationRequired?: TElement
  authorizationSupporting?: Array<TCodeableConcept>
  authorizationUrl?: TUri
  _authorizationUrl?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageEligibilityResponseItem
  extends z.ZodType<TCoverageEligibilityResponseItem> {
  get typeName(): 'CoverageEligibilityResponseItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageEligibilityResponseItem = z.lazy(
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
        category: CodeableConcept.optional(),
        productOrService: CodeableConcept.optional(),
        modifier: z
          .array(CodeableConcept)
          .describe(
            'Item typification or modifiers codes to convey additional context for the product or service.'
          )
          .optional(),
        provider: Reference.optional(),
        excluded: z.boolean().optional(),
        _excluded: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        network: CodeableConcept.optional(),
        unit: CodeableConcept.optional(),
        term: CodeableConcept.optional(),
        benefit: z
          .array(CoverageEligibilityResponseBenefit)
          .describe('Benefits used to date.')
          .optional(),
        authorizationRequired: z.boolean().optional(),
        _authorizationRequired: Element.optional(),
        authorizationSupporting: z
          .array(CodeableConcept)
          .describe(
            'Codes or comments regarding information or actions associated with the preauthorization.'
          )
          .optional(),
        authorizationUrl: Uri.optional(),
        _authorizationUrl: Element.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides eligibility and plan details from the processing of an CoverageEligibilityRequest resource.'
      )
  )
)
export const CoverageEligibilityResponseItem =
  ZCoverageEligibilityResponseItem as unknown as ICoverageEligibilityResponseItem

Object.defineProperty(CoverageEligibilityResponseItem, 'typeName', {
  get: () => 'CoverageEligibilityResponseItem',
  enumerable: true,
  configurable: true,
})
