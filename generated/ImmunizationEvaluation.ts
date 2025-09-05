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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TImmunizationEvaluation = {
  resourceType: 'ImmunizationEvaluation'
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
  patient: TReference
  date?: TDateTime
  _date?: TElement
  authority?: TReference
  targetDisease: TCodeableConcept
  immunizationEvent: TReference
  doseStatus: TCodeableConcept
  doseStatusReason?: Array<TCodeableConcept>
  description?: string
  _description?: TElement
  series?: string
  _series?: TElement
  doseNumberPositiveInt?: number
  _doseNumberPositiveInt?: TElement
  doseNumberString?: string
  _doseNumberString?: TElement
  seriesDosesPositiveInt?: number
  _seriesDosesPositiveInt?: TElement
  seriesDosesString?: string
  _seriesDosesString?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImmunizationEvaluation
  extends z.ZodType<TImmunizationEvaluation> {
  get typeName(): 'ImmunizationEvaluation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunizationEvaluation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ImmunizationEvaluation')
          .describe('This is a ImmunizationEvaluation resource'),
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
            'A unique identifier assigned to this immunization evaluation record.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        patient: Reference,
        date: DateTime.optional(),
        _date: Element.optional(),
        authority: Reference.optional(),
        targetDisease: CodeableConcept,
        immunizationEvent: Reference,
        doseStatus: CodeableConcept,
        doseStatusReason: z
          .array(CodeableConcept)
          .describe(
            'Provides an explanation as to why the vaccine administration event is valid or not relative to the published recommendations.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        series: z.string().optional(),
        _series: Element.optional(),
        doseNumberPositiveInt: z
          .number()
          .describe('Nominal position in a series.')
          .optional(),
        _doseNumberPositiveInt: Element.optional(),
        doseNumberString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Nominal position in a series.')
          .optional(),
        _doseNumberString: Element.optional(),
        seriesDosesPositiveInt: z
          .number()
          .describe('The recommended number of doses to achieve immunity.')
          .optional(),
        _seriesDosesPositiveInt: Element.optional(),
        seriesDosesString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The recommended number of doses to achieve immunity.')
          .optional(),
        _seriesDosesString: Element.optional(),
      })
      .passthrough()
      .describe(
        'Describes a comparison of an immunization event against published recommendations to determine if the administration is "valid" in relation to those  recommendations.'
      )
  )
)
export const ImmunizationEvaluation =
  ZImmunizationEvaluation as unknown as IImmunizationEvaluation

Object.defineProperty(ImmunizationEvaluation, 'typeName', {
  get: () => 'ImmunizationEvaluation',
  enumerable: true,
  configurable: true,
})
