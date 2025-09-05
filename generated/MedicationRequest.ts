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
import { DateTime, type TDateTime } from './DateTime'
import { Canonical, type TCanonical } from './Canonical'
import { Annotation, type TAnnotation } from './Annotation'
import { Dosage, type TDosage } from './Dosage'
import {
  MedicationRequestDispenseRequest,
  type TMedicationRequestDispenseRequest,
} from './MedicationRequestDispenseRequest'
import {
  MedicationRequestSubstitution,
  type TMedicationRequestSubstitution,
} from './MedicationRequestSubstitution'

export type TMedicationRequest = {
  resourceType: 'MedicationRequest'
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
  status?: TCode
  _status?: TElement
  statusReason?: TCodeableConcept
  intent?: TCode
  _intent?: TElement
  category?: Array<TCodeableConcept>
  priority?: TCode
  _priority?: TElement
  doNotPerform?: boolean
  _doNotPerform?: TElement
  reportedBoolean?: boolean
  _reportedBoolean?: TElement
  reportedReference?: TReference
  medicationCodeableConcept?: TCodeableConcept
  medicationReference?: TReference
  subject: TReference
  encounter?: TReference
  supportingInformation?: Array<TReference>
  authoredOn?: TDateTime
  _authoredOn?: TElement
  requester?: TReference
  performer?: TReference
  performerType?: TCodeableConcept
  recorder?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  instantiatesCanonical?: Array<TCanonical>
  _instantiatesCanonical?: Array<TElement>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  groupIdentifier?: TIdentifier
  courseOfTherapyType?: TCodeableConcept
  insurance?: Array<TReference>
  note?: Array<TAnnotation>
  dosageInstruction?: Array<TDosage>
  dispenseRequest?: TMedicationRequestDispenseRequest
  substitution?: TMedicationRequestSubstitution
  priorPrescription?: TReference
  detectedIssue?: Array<TReference>
  eventHistory?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationRequest extends z.ZodType<TMedicationRequest> {
  get typeName(): 'MedicationRequest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationRequest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicationRequest')
          .describe('This is a MedicationRequest resource'),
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
            'Identifiers associated with this medication request that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate. They are business identifiers assigned to this resource by the performer or other systems and remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Indicates the type of medication request (for example, where the medication is expected to be consumed or administered (i.e. inpatient or outpatient)).'
          )
          .optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        reportedBoolean: z
          .boolean()
          .describe(
            "Indicates if this record was captured as a secondary 'reported' record rather than as an original primary source-of-truth record.  It may also indicate the source of the report."
          )
          .optional(),
        _reportedBoolean: Element.optional(),
        reportedReference: Reference.optional(),
        medicationCodeableConcept: CodeableConcept.optional(),
        medicationReference: Reference.optional(),
        subject: Reference,
        encounter: Reference.optional(),
        supportingInformation: z
          .array(Reference)
          .describe(
            'Include additional information (for example, patient height and weight) that supports the ordering of the medication.'
          )
          .optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        requester: Reference.optional(),
        performer: Reference.optional(),
        performerType: CodeableConcept.optional(),
        recorder: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'The reason or the indication for ordering or not ordering the medication.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Condition or observation that supports why the medication was ordered.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a protocol, guideline, orderset, or other definition that is adhered to in whole or in part by this MedicationRequest.'
          )
          .optional(),
        _instantiatesCanonical: z
          .array(Element)
          .describe('Extensions for instantiatesCanonical')
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this MedicationRequest.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan or request that is fulfilled in whole or in part by this medication request.'
          )
          .optional(),
        groupIdentifier: Identifier.optional(),
        courseOfTherapyType: CodeableConcept.optional(),
        insurance: z
          .array(Reference)
          .describe(
            'Insurance plans, coverage extensions, pre-authorizations and/or pre-determinations that may be required for delivering the requested service.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Extra information about the prescription that could not be conveyed by the other attributes.'
          )
          .optional(),
        dosageInstruction: z
          .array(Dosage)
          .describe(
            'Indicates how the medication is to be used by the patient.'
          )
          .optional(),
        dispenseRequest: MedicationRequestDispenseRequest.optional(),
        substitution: MedicationRequestSubstitution.optional(),
        priorPrescription: Reference.optional(),
        detectedIssue: z
          .array(Reference)
          .describe(
            'Indicates an actual or potential clinical issue with or between one or more active or proposed clinical actions for a patient; e.g. Drug-drug interaction, duplicate therapy, dosage alert etc.'
          )
          .optional(),
        eventHistory: z
          .array(Reference)
          .describe(
            'Links to Provenance records for past versions of this resource or fulfilling request or event resources that identify key state transitions or updates that are likely to be relevant to a user looking at the current version of the resource.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An order or request for both supply of the medication and the instructions for administration of the medication to a patient. The resource is called "MedicationRequest" rather than "MedicationPrescription" or "MedicationOrder" to generalize the use across inpatient and outpatient settings, including care plans, etc., and to harmonize with workflow patterns.'
      )
  )
)
export const MedicationRequest =
  ZMedicationRequest as unknown as IMedicationRequest

Object.defineProperty(MedicationRequest, 'typeName', {
  get: () => 'MedicationRequest',
  enumerable: true,
  configurable: true,
})
