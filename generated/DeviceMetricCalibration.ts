import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Instant, type TInstant } from './Instant'

export type TDeviceMetricCalibration = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  state?: TCode
  _state?: TElement
  time?: TInstant
  _time?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceMetricCalibration
  extends z.ZodType<TDeviceMetricCalibration> {
  get typeName(): 'DeviceMetricCalibration'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceMetricCalibration = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        state: Code.optional(),
        _state: Element.optional(),
        time: Instant.optional(),
        _time: Element.optional(),
      })
      .passthrough()
      .describe(
        'Describes a measurement, calculation or setting capability of a medical device.'
      )
  )
)
export const DeviceMetricCalibration =
  ZDeviceMetricCalibration as unknown as IDeviceMetricCalibration

Object.defineProperty(DeviceMetricCalibration, 'typeName', {
  get: () => 'DeviceMetricCalibration',
  enumerable: true,
  configurable: true,
})
