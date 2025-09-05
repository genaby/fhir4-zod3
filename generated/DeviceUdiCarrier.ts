import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Code, type TCode } from './Code'

export type TDeviceUdiCarrier = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  deviceIdentifier?: string
  _deviceIdentifier?: TElement
  issuer?: TUri
  _issuer?: TElement
  jurisdiction?: TUri
  _jurisdiction?: TElement
  carrierAIDC?: string
  _carrierAIDC?: TElement
  carrierHRF?: string
  _carrierHRF?: TElement
  entryType?: TCode
  _entryType?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceUdiCarrier extends z.ZodType<TDeviceUdiCarrier> {
  get typeName(): 'DeviceUdiCarrier'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceUdiCarrier = z.lazy(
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
        deviceIdentifier: z.string().optional(),
        _deviceIdentifier: Element.optional(),
        issuer: Uri.optional(),
        _issuer: Element.optional(),
        jurisdiction: Uri.optional(),
        _jurisdiction: Element.optional(),
        carrierAIDC: z
          .string()
          .base64()
          .describe('base64 encoded bytes')
          .optional(),
        _carrierAIDC: Element.optional(),
        carrierHRF: z.string().optional(),
        _carrierHRF: Element.optional(),
        entryType: Code.optional(),
        _entryType: Element.optional(),
      })
      .passthrough()
      .describe(
        'A type of a manufactured item that is used in the provision of healthcare without being substantially changed through that activity. The device may be a medical or non-medical device.'
      )
  )
)
export const DeviceUdiCarrier =
  ZDeviceUdiCarrier as unknown as IDeviceUdiCarrier

Object.defineProperty(DeviceUdiCarrier, 'typeName', {
  get: () => 'DeviceUdiCarrier',
  enumerable: true,
  configurable: true,
})
