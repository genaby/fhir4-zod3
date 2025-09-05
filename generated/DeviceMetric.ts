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
import { Timing, type TTiming } from './Timing'
import {
  DeviceMetricCalibration,
  type TDeviceMetricCalibration,
} from './DeviceMetricCalibration'

export type TDeviceMetric = {
  resourceType: 'DeviceMetric'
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
  type: TCodeableConcept
  unit?: TCodeableConcept
  source?: TReference
  parent?: TReference
  operationalStatus?: TCode
  _operationalStatus?: TElement
  color?: TCode
  _color?: TElement
  category?: TCode
  _category?: TElement
  measurementPeriod?: TTiming
  calibration?: Array<TDeviceMetricCalibration>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceMetric extends z.ZodType<TDeviceMetric> {
  get typeName(): 'DeviceMetric'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceMetric = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DeviceMetric')
          .describe('This is a DeviceMetric resource'),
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
            'Unique instance identifiers assigned to a device by the device or gateway software, manufacturers, other organizations or owners. For example: handle ID.'
          )
          .optional(),
        type: CodeableConcept,
        unit: CodeableConcept.optional(),
        source: Reference.optional(),
        parent: Reference.optional(),
        operationalStatus: Code.optional(),
        _operationalStatus: Element.optional(),
        color: Code.optional(),
        _color: Element.optional(),
        category: Code.optional(),
        _category: Element.optional(),
        measurementPeriod: Timing.optional(),
        calibration: z
          .array(DeviceMetricCalibration)
          .describe(
            'Describes the calibrations that have been performed or that are required to be performed.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes a measurement, calculation or setting capability of a medical device.'
      )
  )
)
export const DeviceMetric = ZDeviceMetric as unknown as IDeviceMetric

Object.defineProperty(DeviceMetric, 'typeName', {
  get: () => 'DeviceMetric',
  enumerable: true,
  configurable: true,
})
