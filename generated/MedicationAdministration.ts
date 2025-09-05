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
import {
  MedicationAdministrationPerformer,
  type TMedicationAdministrationPerformer,
} from './MedicationAdministrationPerformer'
import { Annotation, type TAnnotation } from './Annotation'
import {
  MedicationAdministrationDosage,
  type TMedicationAdministrationDosage,
} from './MedicationAdministrationDosage'

export type TMedicationAdministration = {
  resourceType: 'MedicationAdministration'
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
  instantiates?: Array<TUri>
  _instantiates?: Array<TElement>
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  statusReason?: Array<TCodeableConcept>
  category?: TCodeableConcept
  medicationCodeableConcept?: TCodeableConcept
  medicationReference?: TReference
  subject: TReference
  context?: TReference
  supportingInformation?: Array<TReference>
  effectiveDateTime?: string
  _effectiveDateTime?: TElement
  effectivePeriod?: TPeriod
  performer?: Array<TMedicationAdministrationPerformer>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  request?: TReference
  device?: Array<TReference>
  note?: Array<TAnnotation>
  dosage?: TMedicationAdministrationDosage
  eventHistory?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationAdministration
  extends z.ZodType<TMedicationAdministration> {
  get typeName(): 'MedicationAdministration'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationAdministration = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicationAdministration')
          .describe('This is a MedicationAdministration resource'),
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
            'Identifiers associated with this Medication Administration that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate. They are business identifiers assigned to this resource by the performer or other systems and remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        instantiates: z
          .array(Uri)
          .describe(
            'A protocol, guideline, orderset, or other definition that was adhered to in whole or in part by this event.'
          )
          .optional(),
        _instantiates: z
          .array(Element)
          .describe('Extensions for instantiates')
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
            'A code indicating why the administration was not performed.'
          )
          .optional(),
        category: CodeableConcept.optional(),
        medicationCodeableConcept: CodeableConcept.optional(),
        medicationReference: Reference.optional(),
        subject: Reference,
        context: Reference.optional(),
        supportingInformation: z
          .array(Reference)
          .describe(
            'Additional information (for example, patient height and weight) that supports the administration of the medication.'
          )
          .optional(),
        effectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            "A specific date/time or interval of time during which the administration took place (or did not take place, when the 'notGiven' attribute is true). For many administrations, such as swallowing a tablet the use of dateTime is more appropriate."
          )
          .optional(),
        _effectiveDateTime: Element.optional(),
        effectivePeriod: Period.optional(),
        performer: z
          .array(MedicationAdministrationPerformer)
          .describe(
            'Indicates who or what performed the medication administration and how they were involved.'
          )
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('A code indicating why the medication was given.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Condition or observation that supports why the medication was administered.'
          )
          .optional(),
        request: Reference.optional(),
        device: z
          .array(Reference)
          .describe(
            'The device used in administering the medication to the patient.  For example, a particular infusion pump.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Extra information about the medication administration that is not conveyed by the other attributes.'
          )
          .optional(),
        dosage: MedicationAdministrationDosage.optional(),
        eventHistory: z
          .array(Reference)
          .describe(
            'A summary of the events of interest that have occurred, such as when the administration was verified.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes the event of a patient consuming or otherwise being administered a medication.  This may be as simple as swallowing a tablet or it may be a long running infusion.  Related resources tie this event to the authorizing prescription, and the specific encounter between patient and health care practitioner.'
      )
  )
)
export const MedicationAdministration =
  ZMedicationAdministration as unknown as IMedicationAdministration

Object.defineProperty(MedicationAdministration, 'typeName', {
  get: () => 'MedicationAdministration',
  enumerable: true,
  configurable: true,
})
