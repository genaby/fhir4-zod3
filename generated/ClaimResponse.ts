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
import { Period, type TPeriod } from './Period'
import { ClaimResponseItem, type TClaimResponseItem } from './ClaimResponseItem'
import {
  ClaimResponseAddItem,
  type TClaimResponseAddItem,
} from './ClaimResponseAddItem'
import {
  ClaimResponseAdjudication,
  type TClaimResponseAdjudication,
} from './ClaimResponseAdjudication'
import {
  ClaimResponseTotal,
  type TClaimResponseTotal,
} from './ClaimResponseTotal'
import {
  ClaimResponsePayment,
  type TClaimResponsePayment,
} from './ClaimResponsePayment'
import { Attachment, type TAttachment } from './Attachment'
import {
  ClaimResponseProcessNote,
  type TClaimResponseProcessNote,
} from './ClaimResponseProcessNote'
import {
  ClaimResponseInsurance,
  type TClaimResponseInsurance,
} from './ClaimResponseInsurance'
import {
  ClaimResponseError,
  type TClaimResponseError,
} from './ClaimResponseError'

export type TClaimResponse = {
  resourceType: 'ClaimResponse'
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
  created?: TDateTime
  _created?: TElement
  insurer: TReference
  requestor?: TReference
  request?: TReference
  outcome?: TCode
  _outcome?: TElement
  disposition?: string
  _disposition?: TElement
  preAuthRef?: string
  _preAuthRef?: TElement
  preAuthPeriod?: TPeriod
  payeeType?: TCodeableConcept
  item?: Array<TClaimResponseItem>
  addItem?: Array<TClaimResponseAddItem>
  adjudication?: Array<TClaimResponseAdjudication>
  total?: Array<TClaimResponseTotal>
  payment?: TClaimResponsePayment
  fundsReserve?: TCodeableConcept
  formCode?: TCodeableConcept
  form?: TAttachment
  processNote?: Array<TClaimResponseProcessNote>
  communicationRequest?: Array<TReference>
  insurance?: Array<TClaimResponseInsurance>
  error?: Array<TClaimResponseError>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimResponse extends z.ZodType<TClaimResponse> {
  get typeName(): 'ClaimResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimResponse = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ClaimResponse')
          .describe('This is a ClaimResponse resource'),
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
          .describe('A unique identifier assigned to this claim response.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept,
        subType: CodeableConcept.optional(),
        use: Code.optional(),
        _use: Element.optional(),
        patient: Reference,
        created: DateTime.optional(),
        _created: Element.optional(),
        insurer: Reference,
        requestor: Reference.optional(),
        request: Reference.optional(),
        outcome: Code.optional(),
        _outcome: Element.optional(),
        disposition: z.string().optional(),
        _disposition: Element.optional(),
        preAuthRef: z.string().optional(),
        _preAuthRef: Element.optional(),
        preAuthPeriod: Period.optional(),
        payeeType: CodeableConcept.optional(),
        item: z
          .array(ClaimResponseItem)
          .describe(
            "A claim line. Either a simple (a product or service) or a 'group' of details which can also be a simple items or groups of sub-details."
          )
          .optional(),
        addItem: z
          .array(ClaimResponseAddItem)
          .describe(
            'The first-tier service adjudications for payor added product or service lines.'
          )
          .optional(),
        adjudication: z
          .array(ClaimResponseAdjudication)
          .describe(
            'The adjudication results which are presented at the header level rather than at the line-item or add-item levels.'
          )
          .optional(),
        total: z
          .array(ClaimResponseTotal)
          .describe('Categorized monetary totals for the adjudication.')
          .optional(),
        payment: ClaimResponsePayment.optional(),
        fundsReserve: CodeableConcept.optional(),
        formCode: CodeableConcept.optional(),
        form: Attachment.optional(),
        processNote: z
          .array(ClaimResponseProcessNote)
          .describe(
            'A note that describes or explains adjudication results in a human readable form.'
          )
          .optional(),
        communicationRequest: z
          .array(Reference)
          .describe(
            'Request for additional supporting or authorizing information.'
          )
          .optional(),
        insurance: z
          .array(ClaimResponseInsurance)
          .describe(
            'Financial instruments for reimbursement for the health care products and services specified on the claim.'
          )
          .optional(),
        error: z
          .array(ClaimResponseError)
          .describe(
            'Errors encountered during the processing of the adjudication.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides the adjudication details from the processing of a Claim resource.'
      )
  )
)
export const ClaimResponse = ZClaimResponse as unknown as IClaimResponse

Object.defineProperty(ClaimResponse, 'typeName', {
  get: () => 'ClaimResponse',
  enumerable: true,
  configurable: true,
})
