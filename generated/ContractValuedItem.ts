import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Identifier, type TIdentifier } from './Identifier'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TContractValuedItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  entityCodeableConcept?: TCodeableConcept
  entityReference?: TReference
  identifier?: TIdentifier
  effectiveTime?: TDateTime
  _effectiveTime?: TElement
  quantity?: TQuantity
  unitPrice?: TMoney
  factor?: number
  _factor?: TElement
  points?: number
  _points?: TElement
  net?: TMoney
  payment?: string
  _payment?: TElement
  paymentDate?: TDateTime
  _paymentDate?: TElement
  responsible?: TReference
  recipient?: TReference
  linkId?: Array<string>
  _linkId?: Array<TElement>
  securityLabelNumber?: Array<TUnsignedInt>
  _securityLabelNumber?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractValuedItem extends z.ZodType<TContractValuedItem> {
  get typeName(): 'ContractValuedItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractValuedItem = z.lazy(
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
        entityCodeableConcept: CodeableConcept.optional(),
        entityReference: Reference.optional(),
        identifier: Identifier.optional(),
        effectiveTime: DateTime.optional(),
        _effectiveTime: Element.optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        points: z.number().optional(),
        _points: Element.optional(),
        net: Money.optional(),
        payment: z.string().optional(),
        _payment: Element.optional(),
        paymentDate: DateTime.optional(),
        _paymentDate: Element.optional(),
        responsible: Reference.optional(),
        recipient: Reference.optional(),
        linkId: z
          .array(z.string())
          .describe(
            'Id  of the clause or question text related to the context of this valuedItem in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _linkId: z.array(Element).describe('Extensions for linkId').optional(),
        securityLabelNumber: z
          .array(UnsignedInt)
          .describe(
            'A set of security labels that define which terms are controlled by this condition.'
          )
          .optional(),
        _securityLabelNumber: z
          .array(Element)
          .describe('Extensions for securityLabelNumber')
          .optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractValuedItem =
  ZContractValuedItem as unknown as IContractValuedItem

Object.defineProperty(ContractValuedItem, 'typeName', {
  get: () => 'ContractValuedItem',
  enumerable: true,
  configurable: true,
})
