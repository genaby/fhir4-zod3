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
  CoverageEligibilityRequestSupportingInfo,
  type TCoverageEligibilityRequestSupportingInfo,
} from './CoverageEligibilityRequestSupportingInfo'
import {
  CoverageEligibilityRequestInsurance,
  type TCoverageEligibilityRequestInsurance,
} from './CoverageEligibilityRequestInsurance'
import {
  CoverageEligibilityRequestItem,
  type TCoverageEligibilityRequestItem,
} from './CoverageEligibilityRequestItem'

export type TCoverageEligibilityRequest = {
  resourceType: 'CoverageEligibilityRequest'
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
  priority?: TCodeableConcept
  purpose?: Array<TCode>
  _purpose?: Array<TElement>
  patient: TReference
  servicedDate?: string
  _servicedDate?: TElement
  servicedPeriod?: TPeriod
  created?: TDateTime
  _created?: TElement
  enterer?: TReference
  provider?: TReference
  insurer: TReference
  facility?: TReference
  supportingInfo?: Array<TCoverageEligibilityRequestSupportingInfo>
  insurance?: Array<TCoverageEligibilityRequestInsurance>
  item?: Array<TCoverageEligibilityRequestItem>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageEligibilityRequest
  extends z.ZodType<TCoverageEligibilityRequest> {
  get typeName(): 'CoverageEligibilityRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageEligibilityRequest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CoverageEligibilityRequest')
          .describe('This is a CoverageEligibilityRequest resource'),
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
            'A unique identifier assigned to this coverage eligiblity request.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        priority: CodeableConcept.optional(),
        purpose: z
          .array(Code)
          .describe(
            "Code to specify whether requesting: prior authorization requirements for some service categories or billing codes; benefits for coverages specified or discovered; discovery and return of coverages for the patient; and/or validation that the specified coverage is in-force at the date/period specified or 'now' if not specified."
          )
          .optional(),
        _purpose: z
          .array(Element)
          .describe('Extensions for purpose')
          .optional(),
        patient: Reference,
        servicedDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The date or dates when the enclosed suite of services were performed or completed.'
          )
          .optional(),
        _servicedDate: Element.optional(),
        servicedPeriod: Period.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        enterer: Reference.optional(),
        provider: Reference.optional(),
        insurer: Reference,
        facility: Reference.optional(),
        supportingInfo: z
          .array(CoverageEligibilityRequestSupportingInfo)
          .describe(
            'Additional information codes regarding exceptions, special considerations, the condition, situation, prior or concurrent issues.'
          )
          .optional(),
        insurance: z
          .array(CoverageEligibilityRequestInsurance)
          .describe(
            'Financial instruments for reimbursement for the health care products and services.'
          )
          .optional(),
        item: z
          .array(CoverageEligibilityRequestItem)
          .describe(
            'Service categories or billable services for which benefit details and/or an authorization prior to service delivery may be required by the payor.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The CoverageEligibilityRequest provides patient and insurance coverage information to an insurer for them to respond, in the form of an CoverageEligibilityResponse, with information regarding whether the stated coverage is valid and in-force and optionally to provide the insurance details of the policy.'
      )
  )
)
export const CoverageEligibilityRequest =
  ZCoverageEligibilityRequest as unknown as ICoverageEligibilityRequest

Object.defineProperty(CoverageEligibilityRequest, 'typeName', {
  get: () => 'CoverageEligibilityRequest',
  enumerable: true,
  configurable: true,
})
