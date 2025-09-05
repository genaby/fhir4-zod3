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
import { CoverageClass, type TCoverageClass } from './CoverageClass'
import {
  CoverageCostToBeneficiary,
  type TCoverageCostToBeneficiary,
} from './CoverageCostToBeneficiary'

export type TCoverage = {
  resourceType: 'Coverage'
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
  type?: TCodeableConcept
  policyHolder?: TReference
  subscriber?: TReference
  subscriberId?: string
  _subscriberId?: TElement
  beneficiary: TReference
  dependent?: string
  _dependent?: TElement
  relationship?: TCodeableConcept
  period?: TPeriod
  payor: Array<TReference>
  class?: Array<TCoverageClass>
  order?: number
  _order?: TElement
  network?: string
  _network?: TElement
  costToBeneficiary?: Array<TCoverageCostToBeneficiary>
  subrogation?: boolean
  _subrogation?: TElement
  contract?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverage extends z.ZodType<TCoverage> {
  get typeName(): 'Coverage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverage = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Coverage')
          .describe('This is a Coverage resource'),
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
          .describe('A unique identifier assigned to this coverage.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept.optional(),
        policyHolder: Reference.optional(),
        subscriber: Reference.optional(),
        subscriberId: z.string().optional(),
        _subscriberId: Element.optional(),
        beneficiary: Reference,
        dependent: z.string().optional(),
        _dependent: Element.optional(),
        relationship: CodeableConcept.optional(),
        period: Period.optional(),
        payor: z
          .array(Reference)
          .describe(
            'The program or plan underwriter or payor including both insurance and non-insurance agreements, such as patient-pay agreements.'
          ),
        class: z
          .array(CoverageClass)
          .describe('A suite of underwriter specific classifiers.')
          .optional(),
        order: z.number().positive().optional(),
        _order: Element.optional(),
        network: z.string().optional(),
        _network: Element.optional(),
        costToBeneficiary: z
          .array(CoverageCostToBeneficiary)
          .describe(
            'A suite of codes indicating the cost category and associated amount which have been detailed in the policy and may have been  included on the health card.'
          )
          .optional(),
        subrogation: z.boolean().optional(),
        _subrogation: Element.optional(),
        contract: z
          .array(Reference)
          .describe('The policy(s) which constitute this insurance coverage.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Financial instrument which may be used to reimburse or pay for health care products and services. Includes both insurance and self-payment.'
      )
  )
)
export const Coverage = ZCoverage as unknown as ICoverage

Object.defineProperty(Coverage, 'typeName', {
  get: () => 'Coverage',
  enumerable: true,
  configurable: true,
})
