import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { Reference, type TReference } from './Reference'
import { Date, type TDate } from './Date'
import { Money, type TMoney } from './Money'
import {
  PaymentReconciliationDetail,
  type TPaymentReconciliationDetail,
} from './PaymentReconciliationDetail'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  PaymentReconciliationProcessNote,
  type TPaymentReconciliationProcessNote,
} from './PaymentReconciliationProcessNote'

export type TPaymentReconciliation = {
  resourceType: 'PaymentReconciliation'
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
  period?: TPeriod
  created?: TDateTime
  _created?: TElement
  paymentIssuer?: TReference
  request?: TReference
  requestor?: TReference
  outcome?: TCode
  _outcome?: TElement
  disposition?: string
  _disposition?: TElement
  paymentDate?: TDate
  _paymentDate?: TElement
  paymentAmount: TMoney
  paymentIdentifier?: TIdentifier
  detail?: Array<TPaymentReconciliationDetail>
  formCode?: TCodeableConcept
  processNote?: Array<TPaymentReconciliationProcessNote>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPaymentReconciliation
  extends z.ZodType<TPaymentReconciliation> {
  get typeName(): 'PaymentReconciliation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPaymentReconciliation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('PaymentReconciliation')
          .describe('This is a PaymentReconciliation resource'),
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
            'A unique identifier assigned to this payment reconciliation.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        period: Period.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        paymentIssuer: Reference.optional(),
        request: Reference.optional(),
        requestor: Reference.optional(),
        outcome: Code.optional(),
        _outcome: Element.optional(),
        disposition: z.string().optional(),
        _disposition: Element.optional(),
        paymentDate: Date.optional(),
        _paymentDate: Element.optional(),
        paymentAmount: Money,
        paymentIdentifier: Identifier.optional(),
        detail: z
          .array(PaymentReconciliationDetail)
          .describe(
            'Distribution of the payment amount for a previously acknowledged payable.'
          )
          .optional(),
        formCode: CodeableConcept.optional(),
        processNote: z
          .array(PaymentReconciliationProcessNote)
          .describe(
            'A note that describes or explains the processing in a human readable form.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides the details including amount of a payment and allocates the payment items being paid.'
      )
  )
)
export const PaymentReconciliation =
  ZPaymentReconciliation as unknown as IPaymentReconciliation

Object.defineProperty(PaymentReconciliation, 'typeName', {
  get: () => 'PaymentReconciliation',
  enumerable: true,
  configurable: true,
})
