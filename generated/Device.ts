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
import { DeviceUdiCarrier, type TDeviceUdiCarrier } from './DeviceUdiCarrier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { DeviceDeviceName, type TDeviceDeviceName } from './DeviceDeviceName'
import {
  DeviceSpecialization,
  type TDeviceSpecialization,
} from './DeviceSpecialization'
import { DeviceVersion, type TDeviceVersion } from './DeviceVersion'
import { DeviceProperty, type TDeviceProperty } from './DeviceProperty'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Annotation, type TAnnotation } from './Annotation'

export type TDevice = {
  resourceType: 'Device'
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
  definition?: TReference
  udiCarrier?: Array<TDeviceUdiCarrier>
  status?: TCode
  _status?: TElement
  statusReason?: Array<TCodeableConcept>
  distinctIdentifier?: string
  _distinctIdentifier?: TElement
  manufacturer?: string
  _manufacturer?: TElement
  manufactureDate?: TDateTime
  _manufactureDate?: TElement
  expirationDate?: TDateTime
  _expirationDate?: TElement
  lotNumber?: string
  _lotNumber?: TElement
  serialNumber?: string
  _serialNumber?: TElement
  deviceName?: Array<TDeviceDeviceName>
  modelNumber?: string
  _modelNumber?: TElement
  partNumber?: string
  _partNumber?: TElement
  type?: TCodeableConcept
  specialization?: Array<TDeviceSpecialization>
  version?: Array<TDeviceVersion>
  property?: Array<TDeviceProperty>
  patient?: TReference
  owner?: TReference
  contact?: Array<TContactPoint>
  location?: TReference
  url?: TUri
  _url?: TElement
  note?: Array<TAnnotation>
  safety?: Array<TCodeableConcept>
  parent?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDevice extends z.ZodType<TDevice> {
  get typeName(): 'Device'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDevice = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Device').describe('This is a Device resource'),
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
            'Unique instance identifiers assigned to a device by manufacturers other organizations or owners.'
          )
          .optional(),
        definition: Reference.optional(),
        udiCarrier: z
          .array(DeviceUdiCarrier)
          .describe(
            'Unique device identifier (UDI) assigned to device label or package.  Note that the Device may include multiple udiCarriers as it either may include just the udiCarrier for the jurisdiction it is sold, or for multiple jurisdictions it could have been sold.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: z
          .array(CodeableConcept)
          .describe('Reason for the dtatus of the Device availability.')
          .optional(),
        distinctIdentifier: z.string().optional(),
        _distinctIdentifier: Element.optional(),
        manufacturer: z.string().optional(),
        _manufacturer: Element.optional(),
        manufactureDate: DateTime.optional(),
        _manufactureDate: Element.optional(),
        expirationDate: DateTime.optional(),
        _expirationDate: Element.optional(),
        lotNumber: z.string().optional(),
        _lotNumber: Element.optional(),
        serialNumber: z.string().optional(),
        _serialNumber: Element.optional(),
        deviceName: z
          .array(DeviceDeviceName)
          .describe(
            "This represents the manufacturer's name of the device as provided by the device, from a UDI label, or by a person describing the Device.  This typically would be used when a person provides the name(s) or when the device represents one of the names available from DeviceDefinition."
          )
          .optional(),
        modelNumber: z.string().optional(),
        _modelNumber: Element.optional(),
        partNumber: z.string().optional(),
        _partNumber: Element.optional(),
        type: CodeableConcept.optional(),
        specialization: z
          .array(DeviceSpecialization)
          .describe(
            'The capabilities supported on a  device, the standards to which the device conforms for a particular purpose, and used for the communication.'
          )
          .optional(),
        version: z
          .array(DeviceVersion)
          .describe(
            'The actual design of the device or software version running on the device.'
          )
          .optional(),
        property: z
          .array(DeviceProperty)
          .describe(
            'The actual configuration settings of a device as it actually operates, e.g., regulation status, time properties.'
          )
          .optional(),
        patient: Reference.optional(),
        owner: Reference.optional(),
        contact: z
          .array(ContactPoint)
          .describe(
            'Contact details for an organization or a particular human that is responsible for the device.'
          )
          .optional(),
        location: Reference.optional(),
        url: Uri.optional(),
        _url: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Descriptive information, usage information or implantation information that is not captured in an existing element.'
          )
          .optional(),
        safety: z
          .array(CodeableConcept)
          .describe(
            'Provides additional safety characteristics about a medical device.  For example devices containing latex.'
          )
          .optional(),
        parent: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A type of a manufactured item that is used in the provision of healthcare without being substantially changed through that activity. The device may be a medical or non-medical device.'
      )
  )
)
export const Device = ZDevice as unknown as IDevice

Object.defineProperty(Device, 'typeName', {
  get: () => 'Device',
  enumerable: true,
  configurable: true,
})
