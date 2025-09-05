import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Element, type TElement } from './Element'

export type TDeviceRequestParameter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCodeableConcept
  valueCodeableConcept?: TCodeableConcept
  valueQuantity?: TQuantity
  valueRange?: TRange
  valueBoolean?: boolean
  _valueBoolean?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceRequestParameter
  extends z.ZodType<TDeviceRequestParameter> {
  get typeName(): 'DeviceRequestParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceRequestParameter = z.lazy(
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
        code: CodeableConcept.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueQuantity: Quantity.optional(),
        valueRange: Range.optional(),
        valueBoolean: z
          .boolean()
          .describe('The value of the device detail.')
          .optional(),
        _valueBoolean: Element.optional(),
      })
      .passthrough()
      .describe(
        'Represents a request for a patient to employ a medical device. The device may be an implantable device, or an external assistive device, such as a walker.'
      )
  )
)
export const DeviceRequestParameter =
  ZDeviceRequestParameter as unknown as IDeviceRequestParameter

Object.defineProperty(DeviceRequestParameter, 'typeName', {
  get: () => 'DeviceRequestParameter',
  enumerable: true,
  configurable: true,
})
