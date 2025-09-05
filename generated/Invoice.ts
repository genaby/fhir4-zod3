import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import {
  InvoiceParticipant,
  type TInvoiceParticipant,
} from './InvoiceParticipant'
import { InvoiceLineItem, type TInvoiceLineItem } from './InvoiceLineItem'
import {
  InvoicePriceComponent,
  type TInvoicePriceComponent,
} from './InvoicePriceComponent'
import { Money, type TMoney } from './Money'
import { Annotation, type TAnnotation } from './Annotation'

export type TInvoice = {
  resourceType: 'Invoice'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  status?: TCode
  _status?: TElement
  cancelledReason?: string
  _cancelledReason?: TElement
  type?: TCodeableConcept
  subject?: TReference
  recipient?: TReference
  date?: TDateTime
  _date?: TElement
  participant?: Array<TInvoiceParticipant>
  issuer?: TReference
  account?: TReference
  lineItem?: Array<TInvoiceLineItem>
  totalPriceComponent?: Array<TInvoicePriceComponent>
  totalNet?: TMoney
  totalGross?: TMoney
  paymentTerms?: string
  _paymentTerms?: TElement
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInvoice extends z.ZodType<TInvoice> {
  get typeName(): 'Invoice'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInvoice = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Invoice')
          .describe('This is a Invoice resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'Identifier of this Invoice, often used for reference in correspondence about this invoice or for tracking of payments.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        cancelledReason: z.string().optional(),
        _cancelledReason: Element.optional(),
        type: CodeableConcept.optional(),
        subject: Reference.optional(),
        recipient: Reference.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        participant: z
          .array(InvoiceParticipant)
          .describe(
            'Indicates who or what performed or participated in the charged service.'
          )
          .optional(),
        issuer: Reference.optional(),
        account: Reference.optional(),
        lineItem: z
          .array(InvoiceLineItem)
          .describe(
            'Each line item represents one charge for goods and services rendered. Details such as date, code and amount are found in the referenced ChargeItem resource.'
          )
          .optional(),
        totalPriceComponent: z
          .array(InvoicePriceComponent)
          .describe(
            'The total amount for the Invoice may be calculated as the sum of the line items with surcharges/deductions that apply in certain conditions.  The priceComponent element can be used to offer transparency to the recipient of the Invoice of how the total price was calculated.'
          )
          .optional(),
        totalNet: Money.optional(),
        totalGross: Money.optional(),
        paymentTerms: z.string().optional(),
        _paymentTerms: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the invoice by the issuer, subject, or other participants.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Invoice containing collected ChargeItems from an Account with calculated individual and total price for Billing purpose.'
      )
  )
)
export const Invoice = ZInvoice as unknown as IInvoice

Object.defineProperty(Invoice, 'typeName', {
  get: () => 'Invoice',
  enumerable: true,
  configurable: true,
})
