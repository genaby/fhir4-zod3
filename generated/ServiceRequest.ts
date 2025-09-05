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
import { Quantity, type TQuantity } from './Quantity'
import { Ratio, type TRatio } from './Ratio'
import { Range, type TRange } from './Range'
import { Period, type TPeriod } from './Period'
import { Timing, type TTiming } from './Timing'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'

export type TServiceRequest = {
  resourceType: 'ServiceRequest'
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
  replaces?: Array<TReference>
  requisition?: TIdentifier
  status?: TCode
  _status?: TElement
  intent?: TCode
  _intent?: TElement
  category?: Array<TCodeableConcept>
  priority?: TCode
  _priority?: TElement
  doNotPerform?: boolean
  _doNotPerform?: TElement
  code?: TCodeableConcept
  orderDetail?: Array<TCodeableConcept>
  quantityQuantity?: TQuantity
  quantityRatio?: TRatio
  quantityRange?: TRange
  subject: TReference
  encounter?: TReference
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  occurrenceTiming?: TTiming
  asNeededBoolean?: boolean
  _asNeededBoolean?: TElement
  asNeededCodeableConcept?: TCodeableConcept
  authoredOn?: TDateTime
  _authoredOn?: TElement
  requester?: TReference
  performerType?: TCodeableConcept
  performer?: Array<TReference>
  locationCode?: Array<TCodeableConcept>
  locationReference?: Array<TReference>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  insurance?: Array<TReference>
  supportingInfo?: Array<TReference>
  specimen?: Array<TReference>
  bodySite?: Array<TCodeableConcept>
  note?: Array<TAnnotation>
  patientInstruction?: string
  _patientInstruction?: TElement
  relevantHistory?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IServiceRequest extends z.ZodType<TServiceRequest> {
  get typeName(): 'ServiceRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZServiceRequest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ServiceRequest')
          .describe('This is a ServiceRequest resource'),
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
            'Identifiers assigned to this order instance by the orderer and/or the receiver and/or order fulfiller.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this ServiceRequest.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this ServiceRequest.'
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
        replaces: z
          .array(Reference)
          .describe(
            'The request takes the place of the referenced completed or terminated request(s).'
          )
          .optional(),
        requisition: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'A code that classifies the service for searching, sorting and display purposes (e.g. "Surgical Procedure").'
          )
          .optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        code: CodeableConcept.optional(),
        orderDetail: z
          .array(CodeableConcept)
          .describe(
            'Additional details and instructions about the how the services are to be delivered.   For example, and order for a urinary catheter may have an order detail for an external or indwelling catheter, or an order for a bandage may require additional instructions specifying how the bandage should be applied.'
          )
          .optional(),
        quantityQuantity: Quantity.optional(),
        quantityRatio: Ratio.optional(),
        quantityRange: Range.optional(),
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
            'The date/time at which the requested service should occur.'
          )
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        occurrenceTiming: Timing.optional(),
        asNeededBoolean: z
          .boolean()
          .describe(
            'If a CodeableConcept is present, it indicates the pre-condition for performing the service.  For example "pain", "on flare-up", etc.'
          )
          .optional(),
        _asNeededBoolean: Element.optional(),
        asNeededCodeableConcept: CodeableConcept.optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        requester: Reference.optional(),
        performerType: CodeableConcept.optional(),
        performer: z
          .array(Reference)
          .describe(
            'The desired performer for doing the requested service.  For example, the surgeon, dermatopathologist, endoscopist, etc.'
          )
          .optional(),
        locationCode: z
          .array(CodeableConcept)
          .describe(
            'The preferred location(s) where the procedure should actually happen in coded or free text form. E.g. at home or nursing day care center.'
          )
          .optional(),
        locationReference: z
          .array(Reference)
          .describe(
            'A reference to the the preferred location(s) where the procedure should actually happen. E.g. at home or nursing day care center.'
          )
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'An explanation or justification for why this service is being requested in coded or textual form.   This is often for billing purposes.  May relate to the resources referred to in `supportingInfo`.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource that provides a justification for why this service is being requested.   May relate to the resources referred to in `supportingInfo`.'
          )
          .optional(),
        insurance: z
          .array(Reference)
          .describe(
            'Insurance plans, coverage extensions, pre-authorizations and/or pre-determinations that may be needed for delivering the requested service.'
          )
          .optional(),
        supportingInfo: z
          .array(Reference)
          .describe(
            'Additional clinical information about the patient or specimen that may influence the services or their interpretations.     This information includes diagnosis, clinical findings and other observations.  In laboratory ordering these are typically referred to as "ask at order entry questions (AOEs)".  This includes observations explicitly requested by the producer (filler) to provide context or supporting information needed to complete the order. For example,  reporting the amount of inspired oxygen for blood gas measurements.'
          )
          .optional(),
        specimen: z
          .array(Reference)
          .describe(
            'One or more specimens that the laboratory procedure will use.'
          )
          .optional(),
        bodySite: z
          .array(CodeableConcept)
          .describe(
            'Anatomic location where the procedure should be performed. This is the target site.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Any other notes and comments made about the service request. For example, internal billing notes.'
          )
          .optional(),
        patientInstruction: z.string().optional(),
        _patientInstruction: Element.optional(),
        relevantHistory: z
          .array(Reference)
          .describe('Key events in the history of the request.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of a request for service such as diagnostic investigations, treatments, or operations to be performed.'
      )
  )
)
export const ServiceRequest = ZServiceRequest as unknown as IServiceRequest

Object.defineProperty(ServiceRequest, 'typeName', {
  get: () => 'ServiceRequest',
  enumerable: true,
  configurable: true,
})
