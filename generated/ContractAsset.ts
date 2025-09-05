import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Coding, type TCoding } from './Coding'
import { ContractContext, type TContractContext } from './ContractContext'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'
import { ContractAnswer, type TContractAnswer } from './ContractAnswer'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import {
  ContractValuedItem,
  type TContractValuedItem,
} from './ContractValuedItem'

export type TContractAsset = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  scope?: TCodeableConcept
  type?: Array<TCodeableConcept>
  typeReference?: Array<TReference>
  subtype?: Array<TCodeableConcept>
  relationship?: TCoding
  context?: Array<TContractContext>
  condition?: string
  _condition?: TElement
  periodType?: Array<TCodeableConcept>
  period?: Array<TPeriod>
  usePeriod?: Array<TPeriod>
  text?: string
  _text?: TElement
  linkId?: Array<string>
  _linkId?: Array<TElement>
  answer?: Array<TContractAnswer>
  securityLabelNumber?: Array<TUnsignedInt>
  _securityLabelNumber?: Array<TElement>
  valuedItem?: Array<TContractValuedItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractAsset extends z.ZodType<TContractAsset> {
  get typeName(): 'ContractAsset'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractAsset = z.lazy(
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
        scope: CodeableConcept.optional(),
        type: z
          .array(CodeableConcept)
          .describe('Target entity type about which the term may be concerned.')
          .optional(),
        typeReference: z
          .array(Reference)
          .describe('Associated entities.')
          .optional(),
        subtype: z
          .array(CodeableConcept)
          .describe('May be a subtype or part of an offered asset.')
          .optional(),
        relationship: Coding.optional(),
        context: z
          .array(ContractContext)
          .describe('Circumstance of the asset.')
          .optional(),
        condition: z.string().optional(),
        _condition: Element.optional(),
        periodType: z
          .array(CodeableConcept)
          .describe('Type of Asset availability for use or ownership.')
          .optional(),
        period: z
          .array(Period)
          .describe('Asset relevant contractual time period.')
          .optional(),
        usePeriod: z
          .array(Period)
          .describe('Time period of asset use.')
          .optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        linkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text about the asset in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _linkId: z.array(Element).describe('Extensions for linkId').optional(),
        answer: z
          .array(ContractAnswer)
          .describe('Response to assets.')
          .optional(),
        securityLabelNumber: z
          .array(UnsignedInt)
          .describe('Security labels that protects the asset.')
          .optional(),
        _securityLabelNumber: z
          .array(Element)
          .describe('Extensions for securityLabelNumber')
          .optional(),
        valuedItem: z
          .array(ContractValuedItem)
          .describe('Contract Valued Item List.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractAsset = ZContractAsset as unknown as IContractAsset

Object.defineProperty(ContractAsset, 'typeName', {
  get: () => 'ContractAsset',
  enumerable: true,
  configurable: true,
})
