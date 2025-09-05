import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Address, type TAddress } from './Address'
import { Reference, type TReference } from './Reference'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import {
  ExplanationOfBenefitAdjudication,
  type TExplanationOfBenefitAdjudication,
} from './ExplanationOfBenefitAdjudication'
import {
  ExplanationOfBenefitDetail,
  type TExplanationOfBenefitDetail,
} from './ExplanationOfBenefitDetail'

export type TExplanationOfBenefitItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  careTeamSequence?: Array<number>
  _careTeamSequence?: Array<TElement>
  diagnosisSequence?: Array<number>
  _diagnosisSequence?: Array<TElement>
  procedureSequence?: Array<number>
  _procedureSequence?: Array<TElement>
  informationSequence?: Array<number>
  _informationSequence?: Array<TElement>
  revenue?: TCodeableConcept
  category?: TCodeableConcept
  productOrService: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  programCode?: Array<TCodeableConcept>
  servicedDate?: string
  _servicedDate?: TElement
  servicedPeriod?: TPeriod
  locationCodeableConcept?: TCodeableConcept
  locationAddress?: TAddress
  locationReference?: TReference
  quantity?: TQuantity
  unitPrice?: TMoney
  factor?: number
  _factor?: TElement
  net?: TMoney
  udi?: Array<TReference>
  bodySite?: TCodeableConcept
  subSite?: Array<TCodeableConcept>
  encounter?: Array<TReference>
  noteNumber?: Array<number>
  _noteNumber?: Array<TElement>
  adjudication?: Array<TExplanationOfBenefitAdjudication>
  detail?: Array<TExplanationOfBenefitDetail>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefitItem
  extends z.ZodType<TExplanationOfBenefitItem> {
  get typeName(): 'ExplanationOfBenefitItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefitItem = z.lazy(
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
        careTeamSequence: z
          .array(z.number().positive())
          .describe('Care team members related to this service or product.')
          .optional(),
        _careTeamSequence: z
          .array(Element)
          .describe('Extensions for careTeamSequence')
          .optional(),
        diagnosisSequence: z
          .array(z.number().positive())
          .describe('Diagnoses applicable for this service or product.')
          .optional(),
        _diagnosisSequence: z
          .array(Element)
          .describe('Extensions for diagnosisSequence')
          .optional(),
        procedureSequence: z
          .array(z.number().positive())
          .describe('Procedures applicable for this service or product.')
          .optional(),
        _procedureSequence: z
          .array(Element)
          .describe('Extensions for procedureSequence')
          .optional(),
        informationSequence: z
          .array(z.number().positive())
          .describe(
            'Exceptions, special conditions and supporting information applicable for this service or product.'
          )
          .optional(),
        _informationSequence: z
          .array(Element)
          .describe('Extensions for informationSequence')
          .optional(),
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
        servicedDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The date or dates when the service or product was supplied, performed or completed.'
          )
          .optional(),
        _servicedDate: Element.optional(),
        servicedPeriod: Period.optional(),
        locationCodeableConcept: CodeableConcept.optional(),
        locationAddress: Address.optional(),
        locationReference: Reference.optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        net: Money.optional(),
        udi: z
          .array(Reference)
          .describe('Unique Device Identifiers associated with this line item.')
          .optional(),
        bodySite: CodeableConcept.optional(),
        subSite: z
          .array(CodeableConcept)
          .describe(
            'A region or surface of the bodySite, e.g. limb region or tooth surface(s).'
          )
          .optional(),
        encounter: z
          .array(Reference)
          .describe(
            'A billed item may include goods or services provided in multiple encounters.'
          )
          .optional(),
        noteNumber: z
          .array(z.number().positive())
          .describe(
            'The numbers associated with notes below which apply to the adjudication of this item.'
          )
          .optional(),
        _noteNumber: z
          .array(Element)
          .describe('Extensions for noteNumber')
          .optional(),
        adjudication: z
          .array(ExplanationOfBenefitAdjudication)
          .describe(
            'If this item is a group then the values here are a summary of the adjudication of the detail items. If this item is a simple product or service then this is the result of the adjudication of this item.'
          )
          .optional(),
        detail: z
          .array(ExplanationOfBenefitDetail)
          .describe('Second-tier of goods and services.')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefitItem =
  ZExplanationOfBenefitItem as unknown as IExplanationOfBenefitItem

Object.defineProperty(ExplanationOfBenefitItem, 'typeName', {
  get: () => 'ExplanationOfBenefitItem',
  enumerable: true,
  configurable: true,
})
