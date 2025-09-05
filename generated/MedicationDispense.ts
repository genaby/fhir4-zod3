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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  MedicationDispensePerformer,
  type TMedicationDispensePerformer,
} from './MedicationDispensePerformer'
import { Quantity, type TQuantity } from './Quantity'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'
import { Dosage, type TDosage } from './Dosage'
import {
  MedicationDispenseSubstitution,
  type TMedicationDispenseSubstitution,
} from './MedicationDispenseSubstitution'

export type TMedicationDispense = {
  resourceType: 'MedicationDispense'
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
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReasonCodeableConcept?: TCodeableConcept
  statusReasonReference?: TReference
  category?: TCodeableConcept
  medicationCodeableConcept?: TCodeableConcept
  medicationReference?: TReference
  subject?: TReference
  context?: TReference
  supportingInformation?: Array<TReference>
  performer?: Array<TMedicationDispensePerformer>
  location?: TReference
  authorizingPrescription?: Array<TReference>
  type?: TCodeableConcept
  quantity?: TQuantity
  daysSupply?: TQuantity
  whenPrepared?: TDateTime
  _whenPrepared?: TElement
  whenHandedOver?: TDateTime
  _whenHandedOver?: TElement
  destination?: TReference
  receiver?: Array<TReference>
  note?: Array<TAnnotation>
  dosageInstruction?: Array<TDosage>
  substitution?: TMedicationDispenseSubstitution
  detectedIssue?: Array<TReference>
  eventHistory?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationDispense extends z.ZodType<TMedicationDispense> {
  get typeName(): 'MedicationDispense'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationDispense = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicationDispense')
          .describe('This is a MedicationDispense resource'),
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
            'Identifiers associated with this Medication Dispense that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate. They are business identifiers assigned to this resource by the performer or other systems and remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe('The procedure that trigger the dispense.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReasonCodeableConcept: CodeableConcept.optional(),
        statusReasonReference: Reference.optional(),
        category: CodeableConcept.optional(),
        medicationCodeableConcept: CodeableConcept.optional(),
        medicationReference: Reference.optional(),
        subject: Reference.optional(),
        context: Reference.optional(),
        supportingInformation: z
          .array(Reference)
          .describe(
            'Additional information that supports the medication being dispensed.'
          )
          .optional(),
        performer: z
          .array(MedicationDispensePerformer)
          .describe('Indicates who or what performed the event.')
          .optional(),
        location: Reference.optional(),
        authorizingPrescription: z
          .array(Reference)
          .describe(
            'Indicates the medication order that is being dispensed against.'
          )
          .optional(),
        type: CodeableConcept.optional(),
        quantity: Quantity.optional(),
        daysSupply: Quantity.optional(),
        whenPrepared: DateTime.optional(),
        _whenPrepared: Element.optional(),
        whenHandedOver: DateTime.optional(),
        _whenHandedOver: Element.optional(),
        destination: Reference.optional(),
        receiver: z
          .array(Reference)
          .describe(
            'Identifies the person who picked up the medication.  This will usually be a patient or their caregiver, but some cases exist where it can be a healthcare professional.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Extra information about the dispense that could not be conveyed in the other attributes.'
          )
          .optional(),
        dosageInstruction: z
          .array(Dosage)
          .describe(
            'Indicates how the medication is to be used by the patient.'
          )
          .optional(),
        substitution: MedicationDispenseSubstitution.optional(),
        detectedIssue: z
          .array(Reference)
          .describe(
            'Indicates an actual or potential clinical issue with or between one or more active or proposed clinical actions for a patient; e.g. drug-drug interaction, duplicate therapy, dosage alert etc.'
          )
          .optional(),
        eventHistory: z
          .array(Reference)
          .describe(
            'A summary of the events of interest that have occurred, such as when the dispense was verified.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Indicates that a medication product is to be or has been dispensed for a named person/patient.  This includes a description of the medication product (supply) provided and the instructions for administering the medication.  The medication dispense is the result of a pharmacy system responding to a medication order.'
      )
  )
)
export const MedicationDispense =
  ZMedicationDispense as unknown as IMedicationDispense

Object.defineProperty(MedicationDispense, 'typeName', {
  get: () => 'MedicationDispense',
  enumerable: true,
  configurable: true,
})
