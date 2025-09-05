import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { Reference, type TReference } from './Reference'
import { ClaimSubDetail, type TClaimSubDetail } from './ClaimSubDetail'

export type TClaimDetail = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  revenue?: TCodeableConcept
  category?: TCodeableConcept
  productOrService: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  programCode?: Array<TCodeableConcept>
  quantity?: TQuantity
  unitPrice?: TMoney
  factor?: number
  _factor?: TElement
  net?: TMoney
  udi?: Array<TReference>
  subDetail?: Array<TClaimSubDetail>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimDetail extends z.ZodType<TClaimDetail> {
  get typeName(): 'ClaimDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimDetail = z.lazy(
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
        sequence: z.number().positive().optional(),
        _sequence: Element.optional(),
        revenue: CodeableConcept.optional(),
        category: CodeableConcept.optional(),
        productOrService: CodeableConcept,
        modifier: z
          .array(CodeableConcept)
          .describe(
            'Item typification or modifiers codes to convey additional context for the product or service.'
          )
          .optional(),
        programCode: z
          .array(CodeableConcept)
          .describe('Identifies the program under which this may be recovered.')
          .optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        net: Money.optional(),
        udi: z
          .array(Reference)
          .describe('Unique Device Identifiers associated with this line item.')
          .optional(),
        subDetail: z
          .array(ClaimSubDetail)
          .describe(
            "A claim detail line. Either a simple (a product or service) or a 'group' of sub-details which are simple items."
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.'
      )
  )
)
export const ClaimDetail = ZClaimDetail as unknown as IClaimDetail

Object.defineProperty(ClaimDetail, 'typeName', {
  get: () => 'ClaimDetail',
  enumerable: true,
  configurable: true,
})
