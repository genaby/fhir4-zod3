import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { Reference, type TReference } from './Reference'

export type TClaimSubDetail = {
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
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimSubDetail extends z.ZodType<TClaimSubDetail> {
  get typeName(): 'ClaimSubDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimSubDetail = z.lazy(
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
      })
      .passthrough()
      .describe(
        'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.'
      )
  )
)
export const ClaimSubDetail = ZClaimSubDetail as unknown as IClaimSubDetail

Object.defineProperty(ClaimSubDetail, 'typeName', {
  get: () => 'ClaimSubDetail',
  enumerable: true,
  configurable: true,
})
