import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { ContractParty, type TContractParty } from './ContractParty'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ContractAnswer, type TContractAnswer } from './ContractAnswer'
import { Element, type TElement } from './Element'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TContractOffer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  party?: Array<TContractParty>
  topic?: TReference
  type?: TCodeableConcept
  decision?: TCodeableConcept
  decisionMode?: Array<TCodeableConcept>
  answer?: Array<TContractAnswer>
  text?: string
  _text?: TElement
  linkId?: Array<string>
  _linkId?: Array<TElement>
  securityLabelNumber?: Array<TUnsignedInt>
  _securityLabelNumber?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractOffer extends z.ZodType<TContractOffer> {
  get typeName(): 'ContractOffer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractOffer = z.lazy(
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
        identifier: z
          .array(Identifier)
          .describe('Unique identifier for this particular Contract Provision.')
          .optional(),
        party: z.array(ContractParty).describe('Offer Recipient.').optional(),
        topic: Reference.optional(),
        type: CodeableConcept.optional(),
        decision: CodeableConcept.optional(),
        decisionMode: z
          .array(CodeableConcept)
          .describe('How the decision about a Contract was conveyed.')
          .optional(),
        answer: z
          .array(ContractAnswer)
          .describe('Response to offer text.')
          .optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        linkId: z
          .array(z.string())
          .describe(
            'The id of the clause or question text of the offer in the referenced questionnaire/response.'
          )
          .optional(),
        _linkId: z.array(Element).describe('Extensions for linkId').optional(),
        securityLabelNumber: z
          .array(UnsignedInt)
          .describe('Security labels that protects the offer.')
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
export const ContractOffer = ZContractOffer as unknown as IContractOffer

Object.defineProperty(ContractOffer, 'typeName', {
  get: () => 'ContractOffer',
  enumerable: true,
  configurable: true,
})
