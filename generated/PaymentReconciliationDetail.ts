import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Date, type TDate } from './Date'
import { Element, type TElement } from './Element'
import { Money, type TMoney } from './Money'

export type TPaymentReconciliationDetail = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  predecessor?: TIdentifier
  type: TCodeableConcept
  request?: TReference
  submitter?: TReference
  response?: TReference
  date?: TDate
  _date?: TElement
  responsible?: TReference
  payee?: TReference
  amount?: TMoney
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPaymentReconciliationDetail
  extends z.ZodType<TPaymentReconciliationDetail> {
  get typeName(): 'PaymentReconciliationDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPaymentReconciliationDetail = z.lazy(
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
        identifier: Identifier.optional(),
        predecessor: Identifier.optional(),
        type: CodeableConcept,
        request: Reference.optional(),
        submitter: Reference.optional(),
        response: Reference.optional(),
        date: Date.optional(),
        _date: Element.optional(),
        responsible: Reference.optional(),
        payee: Reference.optional(),
        amount: Money.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides the details including amount of a payment and allocates the payment items being paid.'
      )
  )
)
export const PaymentReconciliationDetail =
  ZPaymentReconciliationDetail as unknown as IPaymentReconciliationDetail

Object.defineProperty(PaymentReconciliationDetail, 'typeName', {
  get: () => 'PaymentReconciliationDetail',
  enumerable: true,
  configurable: true,
})
