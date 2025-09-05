import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Money, type TMoney } from './Money'

export type TInvoicePriceComponent = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  code?: TCodeableConcept
  factor?: number
  _factor?: TElement
  amount?: TMoney
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInvoicePriceComponent
  extends z.ZodType<TInvoicePriceComponent> {
  get typeName(): 'InvoicePriceComponent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInvoicePriceComponent = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        code: CodeableConcept.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        amount: Money.optional(),
      })
      .passthrough()
      .describe(
        'Invoice containing collected ChargeItems from an Account with calculated individual and total price for Billing purpose.'
      )
  )
)
export const InvoicePriceComponent =
  ZInvoicePriceComponent as unknown as IInvoicePriceComponent

Object.defineProperty(InvoicePriceComponent, 'typeName', {
  get: () => 'InvoicePriceComponent',
  enumerable: true,
  configurable: true,
})
