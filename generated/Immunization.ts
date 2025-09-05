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
import { Date, type TDate } from './Date'
import { Quantity, type TQuantity } from './Quantity'
import {
  ImmunizationPerformer,
  type TImmunizationPerformer,
} from './ImmunizationPerformer'
import { Annotation, type TAnnotation } from './Annotation'
import {
  ImmunizationEducation,
  type TImmunizationEducation,
} from './ImmunizationEducation'
import {
  ImmunizationReaction,
  type TImmunizationReaction,
} from './ImmunizationReaction'
import {
  ImmunizationProtocolApplied,
  type TImmunizationProtocolApplied,
} from './ImmunizationProtocolApplied'

export type TImmunization = {
  resourceType: 'Immunization'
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
  vaccineCode: TCodeableConcept
  patient: TReference
  encounter?: TReference
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrenceString?: string
  _occurrenceString?: TElement
  recorded?: TDateTime
  _recorded?: TElement
  primarySource?: boolean
  _primarySource?: TElement
  reportOrigin?: TCodeableConcept
  location?: TReference
  manufacturer?: TReference
  lotNumber?: string
  _lotNumber?: TElement
  expirationDate?: TDate
  _expirationDate?: TElement
  site?: TCodeableConcept
  route?: TCodeableConcept
  doseQuantity?: TQuantity
  performer?: Array<TImmunizationPerformer>
  note?: Array<TAnnotation>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  isSubpotent?: boolean
  _isSubpotent?: TElement
  subpotentReason?: Array<TCodeableConcept>
  education?: Array<TImmunizationEducation>
  programEligibility?: Array<TCodeableConcept>
  fundingSource?: TCodeableConcept
  reaction?: Array<TImmunizationReaction>
  protocolApplied?: Array<TImmunizationProtocolApplied>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImmunization extends z.ZodType<TImmunization> {
  get typeName(): 'Immunization'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImmunization = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Immunization')
          .describe('This is a Immunization resource'),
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
          .describe('A unique identifier assigned to this immunization record.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        vaccineCode: CodeableConcept,
        patient: Reference,
        encounter: Reference.optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('Date vaccine administered or was to be administered.')
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrenceString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Date vaccine administered or was to be administered.')
          .optional(),
        _occurrenceString: Element.optional(),
        recorded: DateTime.optional(),
        _recorded: Element.optional(),
        primarySource: z.boolean().optional(),
        _primarySource: Element.optional(),
        reportOrigin: CodeableConcept.optional(),
        location: Reference.optional(),
        manufacturer: Reference.optional(),
        lotNumber: z.string().optional(),
        _lotNumber: Element.optional(),
        expirationDate: Date.optional(),
        _expirationDate: Element.optional(),
        site: CodeableConcept.optional(),
        route: CodeableConcept.optional(),
        doseQuantity: Quantity.optional(),
        performer: z
          .array(ImmunizationPerformer)
          .describe('Indicates who performed the immunization event.')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Extra information about the immunization that is not conveyed by the other attributes.'
          )
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('Reasons why the vaccine was administered.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Condition, Observation or DiagnosticReport that supports why the immunization was administered.'
          )
          .optional(),
        isSubpotent: z.boolean().optional(),
        _isSubpotent: Element.optional(),
        subpotentReason: z
          .array(CodeableConcept)
          .describe('Reason why a dose is considered to be subpotent.')
          .optional(),
        education: z
          .array(ImmunizationEducation)
          .describe(
            'Educational material presented to the patient (or guardian) at the time of vaccine administration.'
          )
          .optional(),
        programEligibility: z
          .array(CodeableConcept)
          .describe("Indicates a patient's eligibility for a funding program.")
          .optional(),
        fundingSource: CodeableConcept.optional(),
        reaction: z
          .array(ImmunizationReaction)
          .describe(
            'Categorical data indicating that an adverse event is associated in time to an immunization.'
          )
          .optional(),
        protocolApplied: z
          .array(ImmunizationProtocolApplied)
          .describe(
            'The protocol (set of recommendations) being followed by the provider who administered the dose.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes the event of a patient being administered a vaccine or a record of an immunization as reported by a patient, a clinician or another party.'
      )
  )
)
export const Immunization = ZImmunization as unknown as IImmunization

Object.defineProperty(Immunization, 'typeName', {
  get: () => 'Immunization',
  enumerable: true,
  configurable: true,
})
