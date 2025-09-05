import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import {
  EpisodeOfCareStatusHistory,
  type TEpisodeOfCareStatusHistory,
} from './EpisodeOfCareStatusHistory'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  EpisodeOfCareDiagnosis,
  type TEpisodeOfCareDiagnosis,
} from './EpisodeOfCareDiagnosis'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'

export type TEpisodeOfCare = {
  resourceType: 'EpisodeOfCare'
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
  statusHistory?: Array<TEpisodeOfCareStatusHistory>
  type?: Array<TCodeableConcept>
  diagnosis?: Array<TEpisodeOfCareDiagnosis>
  patient: TReference
  managingOrganization?: TReference
  period?: TPeriod
  referralRequest?: Array<TReference>
  careManager?: TReference
  team?: Array<TReference>
  account?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEpisodeOfCare extends z.ZodType<TEpisodeOfCare> {
  get typeName(): 'EpisodeOfCare'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEpisodeOfCare = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('EpisodeOfCare')
          .describe('This is a EpisodeOfCare resource'),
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
            'The EpisodeOfCare may be known by different identifiers for different contexts of use, such as when an external agency is tracking the Episode for funding purposes.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusHistory: z
          .array(EpisodeOfCareStatusHistory)
          .describe(
            'The history of statuses that the EpisodeOfCare has been through (without requiring processing the history of the resource).'
          )
          .optional(),
        type: z
          .array(CodeableConcept)
          .describe(
            'A classification of the type of episode of care; e.g. specialist referral, disease management, type of funded care.'
          )
          .optional(),
        diagnosis: z
          .array(EpisodeOfCareDiagnosis)
          .describe('The list of diagnosis relevant to this episode of care.')
          .optional(),
        patient: Reference,
        managingOrganization: Reference.optional(),
        period: Period.optional(),
        referralRequest: z
          .array(Reference)
          .describe(
            'Referral Request(s) that are fulfilled by this EpisodeOfCare, incoming referrals.'
          )
          .optional(),
        careManager: Reference.optional(),
        team: z
          .array(Reference)
          .describe(
            'The list of practitioners that may be facilitating this episode of care for specific purposes.'
          )
          .optional(),
        account: z
          .array(Reference)
          .describe(
            'The set of accounts that may be used for billing for this EpisodeOfCare.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An association between a patient and an organization / healthcare provider(s) during which time encounters may occur. The managing organization assumes a level of responsibility for the patient during this time.'
      )
  )
)
export const EpisodeOfCare = ZEpisodeOfCare as unknown as IEpisodeOfCare

Object.defineProperty(EpisodeOfCare, 'typeName', {
  get: () => 'EpisodeOfCare',
  enumerable: true,
  configurable: true,
})
