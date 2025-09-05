import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'
import { Range, type TRange } from './Range'
import { Ratio, type TRatio } from './Ratio'
import { SampledData, type TSampledData } from './SampledData'
import { Period, type TPeriod } from './Period'
import {
  ObservationReferenceRange,
  type TObservationReferenceRange,
} from './ObservationReferenceRange'

export type TObservationComponent = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  valueQuantity?: TQuantity
  valueCodeableConcept?: TCodeableConcept
  valueString?: string
  _valueString?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueRange?: TRange
  valueRatio?: TRatio
  valueSampledData?: TSampledData
  valueTime?: string
  _valueTime?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valuePeriod?: TPeriod
  dataAbsentReason?: TCodeableConcept
  interpretation?: Array<TCodeableConcept>
  referenceRange?: Array<TObservationReferenceRange>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IObservationComponent
  extends z.ZodType<TObservationComponent> {
  get typeName(): 'ObservationComponent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZObservationComponent = z.lazy(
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
        code: CodeableConcept,
        valueQuantity: Quantity.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueInteger: Element.optional(),
        valueRange: Range.optional(),
        valueRatio: Ratio.optional(),
        valueSampledData: SampledData.optional(),
        valueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valuePeriod: Period.optional(),
        dataAbsentReason: CodeableConcept.optional(),
        interpretation: z
          .array(CodeableConcept)
          .describe(
            'A categorical assessment of an observation value.  For example, high, low, normal.'
          )
          .optional(),
        referenceRange: z
          .array(ObservationReferenceRange)
          .describe(
            'Guidance on how to interpret the value by comparison to a normal or recommended range.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Measurements and simple assertions made about a patient, device or other subject.'
      )
  )
)
export const ObservationComponent =
  ZObservationComponent as unknown as IObservationComponent

Object.defineProperty(ObservationComponent, 'typeName', {
  get: () => 'ObservationComponent',
  enumerable: true,
  configurable: true,
})
