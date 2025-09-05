import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  ContractSecurityLabel,
  type TContractSecurityLabel,
} from './ContractSecurityLabel'
import { ContractOffer, type TContractOffer } from './ContractOffer'
import { ContractAsset, type TContractAsset } from './ContractAsset'
import { ContractAction, type TContractAction } from './ContractAction'

export type TContractTerm = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  issued?: TDateTime
  _issued?: TElement
  applies?: TPeriod
  topicCodeableConcept?: TCodeableConcept
  topicReference?: TReference
  type?: TCodeableConcept
  subType?: TCodeableConcept
  text?: string
  _text?: TElement
  securityLabel?: Array<TContractSecurityLabel>
  offer: TContractOffer
  asset?: Array<TContractAsset>
  action?: Array<TContractAction>
  group?: Array<TContractTerm>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractTerm extends z.ZodType<TContractTerm> {
  get typeName(): 'ContractTerm'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractTerm = z.lazy(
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
        issued: DateTime.optional(),
        _issued: Element.optional(),
        applies: Period.optional(),
        topicCodeableConcept: CodeableConcept.optional(),
        topicReference: Reference.optional(),
        type: CodeableConcept.optional(),
        subType: CodeableConcept.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        securityLabel: z
          .array(ContractSecurityLabel)
          .describe(
            'Security labels that protect the handling of information about the term and its elements, which may be specifically identified..'
          )
          .optional(),
        offer: ContractOffer,
        asset: z
          .array(ContractAsset)
          .describe('Contract Term Asset List.')
          .optional(),
        action: z
          .array(ContractAction)
          .describe(
            'An actor taking a role in an activity for which it can be assigned some degree of responsibility for the activity taking place.'
          )
          .optional(),
        group: z
          .array(ContractTerm)
          .describe('Nested group of Contract Provisions.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractTerm = ZContractTerm as unknown as IContractTerm

Object.defineProperty(ContractTerm, 'typeName', {
  get: () => 'ContractTerm',
  enumerable: true,
  configurable: true,
})
