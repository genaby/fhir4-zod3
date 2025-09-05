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
  DeviceDefinitionUdiDeviceIdentifier,
  type TDeviceDefinitionUdiDeviceIdentifier,
} from './DeviceDefinitionUdiDeviceIdentifier'
import { Reference, type TReference } from './Reference'
import {
  DeviceDefinitionDeviceName,
  type TDeviceDefinitionDeviceName,
} from './DeviceDefinitionDeviceName'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  DeviceDefinitionSpecialization,
  type TDeviceDefinitionSpecialization,
} from './DeviceDefinitionSpecialization'
import { ProductShelfLife, type TProductShelfLife } from './ProductShelfLife'
import {
  ProdCharacteristic,
  type TProdCharacteristic,
} from './ProdCharacteristic'
import {
  DeviceDefinitionCapability,
  type TDeviceDefinitionCapability,
} from './DeviceDefinitionCapability'
import {
  DeviceDefinitionProperty,
  type TDeviceDefinitionProperty,
} from './DeviceDefinitionProperty'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Annotation, type TAnnotation } from './Annotation'
import { Quantity, type TQuantity } from './Quantity'
import {
  DeviceDefinitionMaterial,
  type TDeviceDefinitionMaterial,
} from './DeviceDefinitionMaterial'

export type TDeviceDefinition = {
  resourceType: 'DeviceDefinition'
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
  udiDeviceIdentifier?: Array<TDeviceDefinitionUdiDeviceIdentifier>
  manufacturerString?: string
  _manufacturerString?: TElement
  manufacturerReference?: TReference
  deviceName?: Array<TDeviceDefinitionDeviceName>
  modelNumber?: string
  _modelNumber?: TElement
  type?: TCodeableConcept
  specialization?: Array<TDeviceDefinitionSpecialization>
  version?: Array<string>
  _version?: Array<TElement>
  safety?: Array<TCodeableConcept>
  shelfLifeStorage?: Array<TProductShelfLife>
  physicalCharacteristics?: TProdCharacteristic
  languageCode?: Array<TCodeableConcept>
  capability?: Array<TDeviceDefinitionCapability>
  property?: Array<TDeviceDefinitionProperty>
  owner?: TReference
  contact?: Array<TContactPoint>
  url?: TUri
  _url?: TElement
  onlineInformation?: TUri
  _onlineInformation?: TElement
  note?: Array<TAnnotation>
  quantity?: TQuantity
  parentDevice?: TReference
  material?: Array<TDeviceDefinitionMaterial>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceDefinition extends z.ZodType<TDeviceDefinition> {
  get typeName(): 'DeviceDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DeviceDefinition')
          .describe('This is a DeviceDefinition resource'),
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
            'Unique instance identifiers assigned to a device by the software, manufacturers, other organizations or owners. For example: handle ID.'
          )
          .optional(),
        udiDeviceIdentifier: z
          .array(DeviceDefinitionUdiDeviceIdentifier)
          .describe(
            'Unique device identifier (UDI) assigned to device label or package.  Note that the Device may include multiple udiCarriers as it either may include just the udiCarrier for the jurisdiction it is sold, or for multiple jurisdictions it could have been sold.'
          )
          .optional(),
        manufacturerString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('A name of the manufacturer.')
          .optional(),
        _manufacturerString: Element.optional(),
        manufacturerReference: Reference.optional(),
        deviceName: z
          .array(DeviceDefinitionDeviceName)
          .describe('A name given to the device to identify it.')
          .optional(),
        modelNumber: z.string().optional(),
        _modelNumber: Element.optional(),
        type: CodeableConcept.optional(),
        specialization: z
          .array(DeviceDefinitionSpecialization)
          .describe(
            'The capabilities supported on a  device, the standards to which the device conforms for a particular purpose, and used for the communication.'
          )
          .optional(),
        version: z
          .array(z.string())
          .describe(
            'The available versions of the device, e.g., software versions.'
          )
          .optional(),
        _version: z
          .array(Element)
          .describe('Extensions for version')
          .optional(),
        safety: z
          .array(CodeableConcept)
          .describe('Safety characteristics of the device.')
          .optional(),
        shelfLifeStorage: z
          .array(ProductShelfLife)
          .describe('Shelf Life and storage information.')
          .optional(),
        physicalCharacteristics: ProdCharacteristic.optional(),
        languageCode: z
          .array(CodeableConcept)
          .describe(
            'Language code for the human-readable text strings produced by the device (all supported).'
          )
          .optional(),
        capability: z
          .array(DeviceDefinitionCapability)
          .describe('Device capabilities.')
          .optional(),
        property: z
          .array(DeviceDefinitionProperty)
          .describe(
            'The actual configuration settings of a device as it actually operates, e.g., regulation status, time properties.'
          )
          .optional(),
        owner: Reference.optional(),
        contact: z
          .array(ContactPoint)
          .describe(
            'Contact details for an organization or a particular human that is responsible for the device.'
          )
          .optional(),
        url: Uri.optional(),
        _url: Element.optional(),
        onlineInformation: Uri.optional(),
        _onlineInformation: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Descriptive information, usage information or implantation information that is not captured in an existing element.'
          )
          .optional(),
        quantity: Quantity.optional(),
        parentDevice: Reference.optional(),
        material: z
          .array(DeviceDefinitionMaterial)
          .describe(
            'A substance used to create the material(s) of which the device is made.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The characteristics, operational status and capabilities of a medical-related component of a medical device.'
      )
  )
)
export const DeviceDefinition =
  ZDeviceDefinition as unknown as IDeviceDefinition

Object.defineProperty(DeviceDefinition, 'typeName', {
  get: () => 'DeviceDefinition',
  enumerable: true,
  configurable: true,
})
