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
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'
import { Dosage, type TDosage } from './Dosage'

export type TMedicationStatement = {
  resourceType: 'MedicationStatement'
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
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: Array<TCodeableConcept>
  category?: TCodeableConcept
  medicationCodeableConcept?: TCodeableConcept
  medicationReference?: TReference
  subject: TReference
  context?: TReference
  effectiveDateTime?: string
  _effectiveDateTime?: TElement
  effectivePeriod?: TPeriod
  dateAsserted?: TDateTime
  _dateAsserted?: TElement
  informationSource?: TReference
  derivedFrom?: Array<TReference>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
  dosage?: Array<TDosage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationStatement extends z.ZodType<TMedicationStatement> {
  get typeName(): 'MedicationStatement'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationStatement = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicationStatement')
          .describe('This is a MedicationStatement resource'),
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
            'Identifiers associated with this Medication Statement that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate. They are business identifiers assigned to this resource by the performer or other systems and remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan, proposal or order that is fulfilled in whole or in part by this event.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger event of which this particular event is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: z
          .array(CodeableConcept)
          .describe(
            'Captures the reason for the current state of the MedicationStatement.'
          )
          .optional(),
        category: CodeableConcept.optional(),
        medicationCodeableConcept: CodeableConcept.optional(),
        medicationReference: Reference.optional(),
        subject: Reference,
        context: Reference.optional(),
        effectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The interval of time during which it is being asserted that the patient is/was/will be taking the medication (or was not taking, when the MedicationStatement.taken element is No).'
          )
          .optional(),
        _effectiveDateTime: Element.optional(),
        effectivePeriod: Period.optional(),
        dateAsserted: DateTime.optional(),
        _dateAsserted: Element.optional(),
        informationSource: Reference.optional(),
        derivedFrom: z
          .array(Reference)
          .describe(
            'Allows linking the MedicationStatement to the underlying MedicationRequest, or to other information that supports or is used to derive the MedicationStatement.'
          )
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('A reason for why the medication is being/was taken.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Condition or observation that supports why the medication is being/was taken.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Provides extra information about the medication statement that is not conveyed by the other attributes.'
          )
          .optional(),
        dosage: z
          .array(Dosage)
          .describe(
            'Indicates how the medication is/was or should be taken by the patient.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        "A record of a medication that is being consumed by a patient.   A MedicationStatement may indicate that the patient may be taking the medication now or has taken the medication in the past or will be taking the medication in the future.  The source of this information can be the patient, significant other (such as a family member or spouse), or a clinician.  A common scenario where this information is captured is during the history taking process during a patient visit or stay.   The medication information may come from sources such as the patient's memory, from a prescription bottle,  or from a list of medications the patient, clinician or other party maintains. \n\nThe primary difference between a medication statement and a medication administration is that the medication administration has complete administration information and is based on actual administration information from the person who administered the medication.  A medication statement is often, if not always, less specific.  There is no required date/time when the medication was administered, in fact we only know that a source has reported the patient is taking this medication, where details such as time, quantity, or rate or even medication product may be incomplete or missing or less precise.  As stated earlier, the medication statement information may come from the patient's memory, from a prescription bottle or from a list of medications the patient, clinician or other party maintains.  Medication administration is more formal and is not missing detailed information."
      )
  )
)
export const MedicationStatement =
  ZMedicationStatement as unknown as IMedicationStatement

Object.defineProperty(MedicationStatement, 'typeName', {
  get: () => 'MedicationStatement',
  enumerable: true,
  configurable: true,
})
