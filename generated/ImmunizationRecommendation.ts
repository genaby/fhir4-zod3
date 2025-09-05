import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import {
  ImmunizationRecommendationRecommendation,
  type TImmunizationRecommendationRecommendation,
} from './ImmunizationRecommendationRecommendation'

export type TImmunizationRecommendation = {
  resourceType: 'ImmunizationRecommendation'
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
  patient: TReference
  date?: TDateTime
  _date?: TElement
  authority?: TReference
  recommendation: Array<TImmunizationRecommendationRecommendation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImmunizationRecommendation
  extends z.ZodType<TImmunizationRecommendation> {
  get typeName(): 'ImmunizationRecommendation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunizationRecommendation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ImmunizationRecommendation')
          .describe('This is a ImmunizationRecommendation resource'),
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
            'A unique identifier assigned to this particular recommendation record.'
          )
          .optional(),
        patient: Reference,
        date: DateTime.optional(),
        _date: Element.optional(),
        authority: Reference.optional(),
        recommendation: z
          .array(ImmunizationRecommendationRecommendation)
          .describe('Vaccine administration recommendations.'),
      })
      .passthrough()
      .describe(
        "A patient's point-in-time set of recommendations (i.e. forecasting) according to a published schedule with optional supporting justification."
      )
  )
)
export const ImmunizationRecommendation =
  ZImmunizationRecommendation as unknown as IImmunizationRecommendation

Object.defineProperty(ImmunizationRecommendation, 'typeName', {
  get: () => 'ImmunizationRecommendation',
  enumerable: true,
  configurable: true,
})
