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
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'
import {
  InsurancePlanContact,
  type TInsurancePlanContact,
} from './InsurancePlanContact'
import {
  InsurancePlanCoverage,
  type TInsurancePlanCoverage,
} from './InsurancePlanCoverage'
import { InsurancePlanPlan, type TInsurancePlanPlan } from './InsurancePlanPlan'

export type TInsurancePlan = {
  resourceType: 'InsurancePlan'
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
  type?: Array<TCodeableConcept>
  name?: string
  _name?: TElement
  alias?: Array<string>
  _alias?: Array<TElement>
  period?: TPeriod
  ownedBy?: TReference
  administeredBy?: TReference
  coverageArea?: Array<TReference>
  contact?: Array<TInsurancePlanContact>
  endpoint?: Array<TReference>
  network?: Array<TReference>
  coverage?: Array<TInsurancePlanCoverage>
  plan?: Array<TInsurancePlanPlan>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IInsurancePlan extends z.ZodType<TInsurancePlan> {
  get typeName(): 'InsurancePlan'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZInsurancePlan = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('InsurancePlan')
          .describe('This is a InsurancePlan resource'),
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
            'Business identifiers assigned to this health insurance product which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: z
          .array(CodeableConcept)
          .describe('The kind of health insurance product.')
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        alias: z
          .array(z.string())
          .describe(
            'A list of alternate names that the product is known as, or was known as in the past.'
          )
          .optional(),
        _alias: z.array(Element).describe('Extensions for alias').optional(),
        period: Period.optional(),
        ownedBy: Reference.optional(),
        administeredBy: Reference.optional(),
        coverageArea: z
          .array(Reference)
          .describe(
            "The geographic region in which a health insurance product's benefits apply."
          )
          .optional(),
        contact: z
          .array(InsurancePlanContact)
          .describe(
            'The contact for the health insurance product for a certain purpose.'
          )
          .optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'The technical endpoints providing access to services operated for the health insurance product.'
          )
          .optional(),
        network: z
          .array(Reference)
          .describe(
            'Reference to the network included in the health insurance product.'
          )
          .optional(),
        coverage: z
          .array(InsurancePlanCoverage)
          .describe(
            'Details about the coverage offered by the insurance product.'
          )
          .optional(),
        plan: z
          .array(InsurancePlanPlan)
          .describe('Details about an insurance plan.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Details of a Health Insurance product/plan provided by an organization.'
      )
  )
)
export const InsurancePlan = ZInsurancePlan as unknown as IInsurancePlan

Object.defineProperty(InsurancePlan, 'typeName', {
  get: () => 'InsurancePlan',
  enumerable: true,
  configurable: true,
})
