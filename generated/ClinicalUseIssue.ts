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
import {
  ClinicalUseIssueContraindication,
  type TClinicalUseIssueContraindication,
} from './ClinicalUseIssueContraindication'
import {
  ClinicalUseIssueIndication,
  type TClinicalUseIssueIndication,
} from './ClinicalUseIssueIndication'
import {
  ClinicalUseIssueInteraction,
  type TClinicalUseIssueInteraction,
} from './ClinicalUseIssueInteraction'
import { Population, type TPopulation } from './Population'
import {
  ClinicalUseIssueUndesirableEffect,
  type TClinicalUseIssueUndesirableEffect,
} from './ClinicalUseIssueUndesirableEffect'

export type TClinicalUseIssue = {
  resourceType: 'ClinicalUseIssue'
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
  type?: TCode
  _type?: TElement
  category?: TCodeableConcept
  subject?: Array<TReference>
  status?: TCodeableConcept
  description?: string
  _description?: TElement
  contraindication?: TClinicalUseIssueContraindication
  indication?: TClinicalUseIssueIndication
  interaction?: TClinicalUseIssueInteraction
  population?: Array<TPopulation>
  undesirableEffect?: TClinicalUseIssueUndesirableEffect
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClinicalUseIssue extends z.ZodType<TClinicalUseIssue> {
  get typeName(): 'ClinicalUseIssue'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClinicalUseIssue = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ClinicalUseIssue')
          .describe('This is a ClinicalUseIssue resource'),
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
          .describe('Business identifier for this issue.')
          .optional(),
        type: Code.optional(),
        _type: Element.optional(),
        category: CodeableConcept.optional(),
        subject: z
          .array(Reference)
          .describe(
            'The medication or procedure for which this is an indication.'
          )
          .optional(),
        status: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        contraindication: ClinicalUseIssueContraindication.optional(),
        indication: ClinicalUseIssueIndication.optional(),
        interaction: ClinicalUseIssueInteraction.optional(),
        population: z
          .array(Population)
          .describe('The population group to which this applies.')
          .optional(),
        undesirableEffect: ClinicalUseIssueUndesirableEffect.optional(),
      })
      .passthrough()
      .describe(
        'A single issue - either an indication, contraindication, interaction or an undesirable effect for a medicinal product, medication, device or procedure.'
      )
  )
)
export const ClinicalUseIssue =
  ZClinicalUseIssue as unknown as IClinicalUseIssue

Object.defineProperty(ClinicalUseIssue, 'typeName', {
  get: () => 'ClinicalUseIssue',
  enumerable: true,
  configurable: true,
})
