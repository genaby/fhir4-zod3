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
import { ClaimRelated, type TClaimRelated } from './ClaimRelated'
import { ClaimPayee, type TClaimPayee } from './ClaimPayee'
import { ClaimCareTeam, type TClaimCareTeam } from './ClaimCareTeam'
import {
  ClaimSupportingInfo,
  type TClaimSupportingInfo,
} from './ClaimSupportingInfo'
import { ClaimDiagnosis, type TClaimDiagnosis } from './ClaimDiagnosis'
import { ClaimProcedure, type TClaimProcedure } from './ClaimProcedure'
import { ClaimInsurance, type TClaimInsurance } from './ClaimInsurance'
import { ClaimAccident, type TClaimAccident } from './ClaimAccident'
import { ClaimItem, type TClaimItem } from './ClaimItem'
import { Money, type TMoney } from './Money'

export type TClaim = {
  resourceType: 'Claim'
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
  insurer?: TReference
  provider: TReference
  priority: TCodeableConcept
  fundsReserve?: TCodeableConcept
  related?: Array<TClaimRelated>
  prescription?: TReference
  originalPrescription?: TReference
  payee?: TClaimPayee
  referral?: TReference
  facility?: TReference
  careTeam?: Array<TClaimCareTeam>
  supportingInfo?: Array<TClaimSupportingInfo>
  diagnosis?: Array<TClaimDiagnosis>
  procedure?: Array<TClaimProcedure>
  insurance: Array<TClaimInsurance>
  accident?: TClaimAccident
  item?: Array<TClaimItem>
  total?: TMoney
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaim extends z.ZodType<TClaim> {
  get typeName(): 'Claim'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaim = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Claim').describe('This is a Claim resource'),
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
          .describe('A unique identifier assigned to this claim.')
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
        insurer: Reference.optional(),
        provider: Reference,
        priority: CodeableConcept,
        fundsReserve: CodeableConcept.optional(),
        related: z
          .array(ClaimRelated)
          .describe(
            'Other claims which are related to this claim such as prior submissions or claims for related services or for the same event.'
          )
          .optional(),
        prescription: Reference.optional(),
        originalPrescription: Reference.optional(),
        payee: ClaimPayee.optional(),
        referral: Reference.optional(),
        facility: Reference.optional(),
        careTeam: z
          .array(ClaimCareTeam)
          .describe(
            'The members of the team who provided the products and services.'
          )
          .optional(),
        supportingInfo: z
          .array(ClaimSupportingInfo)
          .describe(
            'Additional information codes regarding exceptions, special considerations, the condition, situation, prior or concurrent issues.'
          )
          .optional(),
        diagnosis: z
          .array(ClaimDiagnosis)
          .describe('Information about diagnoses relevant to the claim items.')
          .optional(),
        procedure: z
          .array(ClaimProcedure)
          .describe(
            'Procedures performed on the patient relevant to the billing items with the claim.'
          )
          .optional(),
        insurance: z
          .array(ClaimInsurance)
          .describe(
            'Financial instruments for reimbursement for the health care products and services specified on the claim.'
          ),
        accident: ClaimAccident.optional(),
        item: z
          .array(ClaimItem)
          .describe(
            "A claim line. Either a simple  product or service or a 'group' of details which can each be a simple items or groups of sub-details."
          )
          .optional(),
        total: Money.optional(),
      })
      .passthrough()
      .describe(
        'A provider issued list of professional services and products which have been provided, or are to be provided, to a patient which is sent to an insurer for reimbursement.'
      )
  )
)
export const Claim = ZClaim as unknown as IClaim

Object.defineProperty(Claim, 'typeName', {
  get: () => 'Claim',
  enumerable: true,
  configurable: true,
})
