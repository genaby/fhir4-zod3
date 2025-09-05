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
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import {
  ExplanationOfBenefitRelated,
  type TExplanationOfBenefitRelated,
} from './ExplanationOfBenefitRelated'
import {
  ExplanationOfBenefitPayee,
  type TExplanationOfBenefitPayee,
} from './ExplanationOfBenefitPayee'
import {
  ExplanationOfBenefitCareTeam,
  type TExplanationOfBenefitCareTeam,
} from './ExplanationOfBenefitCareTeam'
import {
  ExplanationOfBenefitSupportingInfo,
  type TExplanationOfBenefitSupportingInfo,
} from './ExplanationOfBenefitSupportingInfo'
import {
  ExplanationOfBenefitDiagnosis,
  type TExplanationOfBenefitDiagnosis,
} from './ExplanationOfBenefitDiagnosis'
import {
  ExplanationOfBenefitProcedure,
  type TExplanationOfBenefitProcedure,
} from './ExplanationOfBenefitProcedure'
import {
  ExplanationOfBenefitInsurance,
  type TExplanationOfBenefitInsurance,
} from './ExplanationOfBenefitInsurance'
import {
  ExplanationOfBenefitAccident,
  type TExplanationOfBenefitAccident,
} from './ExplanationOfBenefitAccident'
import {
  ExplanationOfBenefitItem,
  type TExplanationOfBenefitItem,
} from './ExplanationOfBenefitItem'
import {
  ExplanationOfBenefitAddItem,
  type TExplanationOfBenefitAddItem,
} from './ExplanationOfBenefitAddItem'
import {
  ExplanationOfBenefitAdjudication,
  type TExplanationOfBenefitAdjudication,
} from './ExplanationOfBenefitAdjudication'
import {
  ExplanationOfBenefitTotal,
  type TExplanationOfBenefitTotal,
} from './ExplanationOfBenefitTotal'
import {
  ExplanationOfBenefitPayment,
  type TExplanationOfBenefitPayment,
} from './ExplanationOfBenefitPayment'
import { Attachment, type TAttachment } from './Attachment'
import {
  ExplanationOfBenefitProcessNote,
  type TExplanationOfBenefitProcessNote,
} from './ExplanationOfBenefitProcessNote'
import {
  ExplanationOfBenefitBenefitBalance,
  type TExplanationOfBenefitBenefitBalance,
} from './ExplanationOfBenefitBenefitBalance'

export type TExplanationOfBenefit = {
  resourceType: 'ExplanationOfBenefit'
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
  type: TCodeableConcept
  subType?: TCodeableConcept
  use?: TCode
  _use?: TElement
  patient: TReference
  billablePeriod?: TPeriod
  created?: TDateTime
  _created?: TElement
  enterer?: TReference
  insurer: TReference
  provider: TReference
  priority?: TCodeableConcept
  fundsReserveRequested?: TCodeableConcept
  fundsReserve?: TCodeableConcept
  related?: Array<TExplanationOfBenefitRelated>
  prescription?: TReference
  originalPrescription?: TReference
  payee?: TExplanationOfBenefitPayee
  referral?: TReference
  facility?: TReference
  claim?: TReference
  claimResponse?: TReference
  outcome?: TCode
  _outcome?: TElement
  disposition?: string
  _disposition?: TElement
  preAuthRef?: Array<string>
  _preAuthRef?: Array<TElement>
  preAuthRefPeriod?: Array<TPeriod>
  careTeam?: Array<TExplanationOfBenefitCareTeam>
  supportingInfo?: Array<TExplanationOfBenefitSupportingInfo>
  diagnosis?: Array<TExplanationOfBenefitDiagnosis>
  procedure?: Array<TExplanationOfBenefitProcedure>
  precedence?: number
  _precedence?: TElement
  insurance: Array<TExplanationOfBenefitInsurance>
  accident?: TExplanationOfBenefitAccident
  item?: Array<TExplanationOfBenefitItem>
  addItem?: Array<TExplanationOfBenefitAddItem>
  adjudication?: Array<TExplanationOfBenefitAdjudication>
  total?: Array<TExplanationOfBenefitTotal>
  payment?: TExplanationOfBenefitPayment
  formCode?: TCodeableConcept
  form?: TAttachment
  processNote?: Array<TExplanationOfBenefitProcessNote>
  benefitPeriod?: TPeriod
  benefitBalance?: Array<TExplanationOfBenefitBenefitBalance>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExplanationOfBenefit
  extends z.ZodType<TExplanationOfBenefit> {
  get typeName(): 'ExplanationOfBenefit'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExplanationOfBenefit = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ExplanationOfBenefit')
          .describe('This is a ExplanationOfBenefit resource'),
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
            'A unique identifier assigned to this explanation of benefit.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept,
        subType: CodeableConcept.optional(),
        use: Code.optional(),
        _use: Element.optional(),
        patient: Reference,
        billablePeriod: Period.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        enterer: Reference.optional(),
        insurer: Reference,
        provider: Reference,
        priority: CodeableConcept.optional(),
        fundsReserveRequested: CodeableConcept.optional(),
        fundsReserve: CodeableConcept.optional(),
        related: z
          .array(ExplanationOfBenefitRelated)
          .describe(
            'Other claims which are related to this claim such as prior submissions or claims for related services or for the same event.'
          )
          .optional(),
        prescription: Reference.optional(),
        originalPrescription: Reference.optional(),
        payee: ExplanationOfBenefitPayee.optional(),
        referral: Reference.optional(),
        facility: Reference.optional(),
        claim: Reference.optional(),
        claimResponse: Reference.optional(),
        outcome: Code.optional(),
        _outcome: Element.optional(),
        disposition: z.string().optional(),
        _disposition: Element.optional(),
        preAuthRef: z
          .array(z.string())
          .describe(
            'Reference from the Insurer which is used in later communications which refers to this adjudication.'
          )
          .optional(),
        _preAuthRef: z
          .array(Element)
          .describe('Extensions for preAuthRef')
          .optional(),
        preAuthRefPeriod: z
          .array(Period)
          .describe(
            'The timeframe during which the supplied preauthorization reference may be quoted on claims to obtain the adjudication as provided.'
          )
          .optional(),
        careTeam: z
          .array(ExplanationOfBenefitCareTeam)
          .describe(
            'The members of the team who provided the products and services.'
          )
          .optional(),
        supportingInfo: z
          .array(ExplanationOfBenefitSupportingInfo)
          .describe(
            'Additional information codes regarding exceptions, special considerations, the condition, situation, prior or concurrent issues.'
          )
          .optional(),
        diagnosis: z
          .array(ExplanationOfBenefitDiagnosis)
          .describe('Information about diagnoses relevant to the claim items.')
          .optional(),
        procedure: z
          .array(ExplanationOfBenefitProcedure)
          .describe(
            'Procedures performed on the patient relevant to the billing items with the claim.'
          )
          .optional(),
        precedence: z.number().positive().optional(),
        _precedence: Element.optional(),
        insurance: z
          .array(ExplanationOfBenefitInsurance)
          .describe(
            'Financial instruments for reimbursement for the health care products and services specified on the claim.'
          ),
        accident: ExplanationOfBenefitAccident.optional(),
        item: z
          .array(ExplanationOfBenefitItem)
          .describe(
            "A claim line. Either a simple (a product or service) or a 'group' of details which can also be a simple items or groups of sub-details."
          )
          .optional(),
        addItem: z
          .array(ExplanationOfBenefitAddItem)
          .describe(
            'The first-tier service adjudications for payor added product or service lines.'
          )
          .optional(),
        adjudication: z
          .array(ExplanationOfBenefitAdjudication)
          .describe(
            'The adjudication results which are presented at the header level rather than at the line-item or add-item levels.'
          )
          .optional(),
        total: z
          .array(ExplanationOfBenefitTotal)
          .describe('Categorized monetary totals for the adjudication.')
          .optional(),
        payment: ExplanationOfBenefitPayment.optional(),
        formCode: CodeableConcept.optional(),
        form: Attachment.optional(),
        processNote: z
          .array(ExplanationOfBenefitProcessNote)
          .describe(
            'A note that describes or explains adjudication results in a human readable form.'
          )
          .optional(),
        benefitPeriod: Period.optional(),
        benefitBalance: z
          .array(ExplanationOfBenefitBenefitBalance)
          .describe('Balance by Benefit Category.')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides: the claim details; adjudication details from the processing of a Claim; and optionally account balance information, for informing the subscriber of the benefits provided.'
      )
  )
)
export const ExplanationOfBenefit =
  ZExplanationOfBenefit as unknown as IExplanationOfBenefit

Object.defineProperty(ExplanationOfBenefit, 'typeName', {
  get: () => 'ExplanationOfBenefit',
  enumerable: true,
  configurable: true,
})
