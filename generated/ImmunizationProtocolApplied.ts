import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TImmunizationProtocolApplied = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  series?: string
  _series?: TElement
  authority?: TReference
  targetDisease?: Array<TCodeableConcept>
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
export interface IImmunizationProtocolApplied
  extends z.ZodType<TImmunizationProtocolApplied> {
  get typeName(): 'ImmunizationProtocolApplied'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunizationProtocolApplied = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        series: z.string().optional(),
        _series: Element.optional(),
        authority: Reference.optional(),
        targetDisease: z
          .array(CodeableConcept)
          .describe(
            'The vaccine preventable disease the dose is being administered against.'
          )
          .optional(),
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
        'Describes the event of a patient being administered a vaccine or a record of an immunization as reported by a patient, a clinician or another party.'
      )
  )
)
export const ImmunizationProtocolApplied =
  ZImmunizationProtocolApplied as unknown as IImmunizationProtocolApplied

Object.defineProperty(ImmunizationProtocolApplied, 'typeName', {
  get: () => 'ImmunizationProtocolApplied',
  enumerable: true,
  configurable: true,
})
