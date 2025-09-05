import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  InvoicePriceComponent,
  type TInvoicePriceComponent,
} from './InvoicePriceComponent'

export type TInvoiceLineItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  chargeItemReference?: TReference
  chargeItemCodeableConcept?: TCodeableConcept
  priceComponent?: Array<TInvoicePriceComponent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInvoiceLineItem extends z.ZodType<TInvoiceLineItem> {
  get typeName(): 'InvoiceLineItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInvoiceLineItem = z.lazy(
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
        chargeItemReference: Reference.optional(),
        chargeItemCodeableConcept: CodeableConcept.optional(),
        priceComponent: z
          .array(InvoicePriceComponent)
          .describe(
            'The price for a ChargeItem may be calculated as a base price with surcharges/deductions that apply in certain conditions. A ChargeItemDefinition resource that defines the prices, factors and conditions that apply to a billing code is currently under development. The priceComponent element can be used to offer transparency to the recipient of the Invoice as to how the prices have been calculated.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Invoice containing collected ChargeItems from an Account with calculated individual and total price for Billing purpose.'
      )
  )
)
export const InvoiceLineItem = ZInvoiceLineItem as unknown as IInvoiceLineItem

Object.defineProperty(InvoiceLineItem, 'typeName', {
  get: () => 'InvoiceLineItem',
  enumerable: true,
  configurable: true,
})
