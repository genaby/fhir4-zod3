import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  DeviceRequestParameter,
  type TDeviceRequestParameter,
} from './DeviceRequestParameter'
import { Period, type TPeriod } from './Period'
import { Timing, type TTiming } from './Timing'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'

export type TDeviceRequest = {
  resourceType: 'DeviceRequest'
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
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  priorRequest?: Array<TReference>
  groupIdentifier?: TIdentifier
  status?: TCode
  _status?: TElement
  intent?: TCode
  _intent?: TElement
  priority?: TCode
  _priority?: TElement
  codeReference?: TReference
  codeCodeableConcept?: TCodeableConcept
  parameter?: Array<TDeviceRequestParameter>
  subject: TReference
  encounter?: TReference
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  occurrenceTiming?: TTiming
  authoredOn?: TDateTime
  _authoredOn?: TElement
  requester?: TReference
  performerType?: TCodeableConcept
  performer?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  insurance?: Array<TReference>
  supportingInfo?: Array<TReference>
  note?: Array<TAnnotation>
  relevantHistory?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDeviceRequest extends z.ZodType<TDeviceRequest> {
  get typeName(): 'DeviceRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDeviceRequest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DeviceRequest')
          .describe('This is a DeviceRequest resource'),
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
            'Identifiers assigned to this order by the orderer or by the receiver.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this DeviceRequest.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this DeviceRequest.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe('Plan/proposal/order fulfilled by this request.')
          .optional(),
        priorRequest: z
          .array(Reference)
          .describe(
            'The request takes the place of the referenced completed or terminated request(s).'
          )
          .optional(),
        groupIdentifier: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        codeReference: Reference.optional(),
        codeCodeableConcept: CodeableConcept.optional(),
        parameter: z
          .array(DeviceRequestParameter)
          .describe(
            'Specific parameters for the ordered item.  For example, the prism value for lenses.'
          )
          .optional(),
        subject: Reference,
        encounter: Reference.optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The timing schedule for the use of the device. The Schedule data type allows many different expressions, for example. "Every 8 hours"; "Three times a day"; "1/2 an hour before breakfast for 10 days from 23-Dec 2011:"; "15 Oct 2013, 17 Oct 2013 and 1 Nov 2013".'
          )
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        occurrenceTiming: Timing.optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        requester: Reference.optional(),
        performerType: CodeableConcept.optional(),
        performer: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('Reason or justification for the use of this device.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe('Reason or justification for the use of this device.')
          .optional(),
        insurance: z
          .array(Reference)
          .describe(
            'Insurance plans, coverage extensions, pre-authorizations and/or pre-determinations that may be required for delivering the requested service.'
          )
          .optional(),
        supportingInfo: z
          .array(Reference)
          .describe(
            "Additional clinical information about the patient that may influence the request fulfilment.  For example, this may include where on the subject's body the device will be used (i.e. the target site)."
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Details about this request that were not represented at all or sufficiently in one of the attributes provided in a class. These may include for example a comment, an instruction, or a note associated with the statement.'
          )
          .optional(),
        relevantHistory: z
          .array(Reference)
          .describe('Key events in the history of the request.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Represents a request for a patient to employ a medical device. The device may be an implantable device, or an external assistive device, such as a walker.'
      )
  )
)
export const DeviceRequest = ZDeviceRequest as unknown as IDeviceRequest

Object.defineProperty(DeviceRequest, 'typeName', {
  get: () => 'DeviceRequest',
  enumerable: true,
  configurable: true,
})
