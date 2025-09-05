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
import { Timing, type TTiming } from './Timing'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Annotation, type TAnnotation } from './Annotation'

export type TDeviceUseStatement = {
  resourceType: 'DeviceUseStatement'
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
  basedOn?: Array<TReference>
  status?: TCode
  _status?: TElement
  subject: TReference
  derivedFrom?: Array<TReference>
  timingTiming?: TTiming
  timingPeriod?: TPeriod
  timingDateTime?: string
  _timingDateTime?: TElement
  recordedOn?: TDateTime
  _recordedOn?: TElement
  source?: TReference
  device: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  bodySite?: TCodeableConcept
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceUseStatement extends z.ZodType<TDeviceUseStatement> {
  get typeName(): 'DeviceUseStatement'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceUseStatement = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DeviceUseStatement')
          .describe('This is a DeviceUseStatement resource'),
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
          .describe('An external identifier for this statement such as an IRI.')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan, proposal or order that is fulfilled in whole or in part by this DeviceUseStatement.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        subject: Reference,
        derivedFrom: z
          .array(Reference)
          .describe(
            'Allows linking the DeviceUseStatement to the underlying Request, or to other information that supports or is used to derive the DeviceUseStatement.'
          )
          .optional(),
        timingTiming: Timing.optional(),
        timingPeriod: Period.optional(),
        timingDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('How often the device was used.')
          .optional(),
        _timingDateTime: Element.optional(),
        recordedOn: DateTime.optional(),
        _recordedOn: Element.optional(),
        source: Reference.optional(),
        device: Reference,
        reasonCode: z
          .array(CodeableConcept)
          .describe('Reason or justification for the use of the device.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies this DeviceUseStatement.'
          )
          .optional(),
        bodySite: CodeableConcept.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Details about the device statement that were not represented at all or sufficiently in one of the attributes provided in a class. These may include for example a comment, an instruction, or a note associated with the statement.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of a device being used by a patient where the record is the result of a report from the patient or another clinician.'
      )
  )
)
export const DeviceUseStatement =
  ZDeviceUseStatement as unknown as IDeviceUseStatement

Object.defineProperty(DeviceUseStatement, 'typeName', {
  get: () => 'DeviceUseStatement',
  enumerable: true,
  configurable: true,
})
