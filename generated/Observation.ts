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
import { Timing, type TTiming } from './Timing'
import { Instant, type TInstant } from './Instant'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Ratio, type TRatio } from './Ratio'
import { SampledData, type TSampledData } from './SampledData'
import { Annotation, type TAnnotation } from './Annotation'
import {
  ObservationReferenceRange,
  type TObservationReferenceRange,
} from './ObservationReferenceRange'
import {
  ObservationComponent,
  type TObservationComponent,
} from './ObservationComponent'

export type TObservation = {
  resourceType: 'Observation'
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
  category?: Array<TCodeableConcept>
  code: TCodeableConcept
  subject?: TReference
  focus?: Array<TReference>
  encounter?: TReference
  effectiveDateTime?: string
  _effectiveDateTime?: TElement
  effectivePeriod?: TPeriod
  effectiveTiming?: TTiming
  effectiveInstant?: string
  _effectiveInstant?: TElement
  issued?: TInstant
  _issued?: TElement
  performer?: Array<TReference>
  valueQuantity?: TQuantity
  valueCodeableConcept?: TCodeableConcept
  valueString?: string
  _valueString?: TElement
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueInteger?: number
  _valueInteger?: TElement
  valueRange?: TRange
  valueRatio?: TRatio
  valueSampledData?: TSampledData
  valueTime?: string
  _valueTime?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valuePeriod?: TPeriod
  dataAbsentReason?: TCodeableConcept
  interpretation?: Array<TCodeableConcept>
  note?: Array<TAnnotation>
  bodySite?: TCodeableConcept
  method?: TCodeableConcept
  specimen?: TReference
  device?: TReference
  referenceRange?: Array<TObservationReferenceRange>
  hasMember?: Array<TReference>
  derivedFrom?: Array<TReference>
  component?: Array<TObservationComponent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IObservation extends z.ZodType<TObservation> {
  get typeName(): 'Observation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZObservation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Observation')
          .describe('This is a Observation resource'),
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
          .describe('A unique identifier assigned to this observation.')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan, proposal or order that is fulfilled in whole or in part by this event.  For example, a MedicationRequest may require a patient to have laboratory test performed before  it is dispensed.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger event of which this particular Observation is a component or step.  For example,  an observation as part of a procedure.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'A code that classifies the general type of observation being made.'
          )
          .optional(),
        code: CodeableConcept,
        subject: Reference.optional(),
        focus: z
          .array(Reference)
          .describe(
            "The actual focus of an observation when it is not the patient of record representing something or someone associated with the patient such as a spouse, parent, fetus, or donor. For example, fetus observations in a mother's record.  The focus of an observation could also be an existing condition,  an intervention, the subject's diet,  another observation of the subject,  or a body structure such as tumor or implanted device.   An example use case would be using the Observation resource to capture whether the mother is trained to change her child's tracheostomy tube. In this example, the child is the patient of record and the mother is the focus."
          )
          .optional(),
        encounter: Reference.optional(),
        effectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The time or time-period the observed value is asserted as being true. For biological subjects - e.g. human patients - this is usually called the "physiologically relevant time". This is usually either the time of the procedure or of specimen collection, but very often the source of the date/time is not known, only the date/time itself.'
          )
          .optional(),
        _effectiveDateTime: Element.optional(),
        effectivePeriod: Period.optional(),
        effectiveTiming: Timing.optional(),
        effectiveInstant: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$'
            )
          )
          .describe(
            'The time or time-period the observed value is asserted as being true. For biological subjects - e.g. human patients - this is usually called the "physiologically relevant time". This is usually either the time of the procedure or of specimen collection, but very often the source of the date/time is not known, only the date/time itself.'
          )
          .optional(),
        _effectiveInstant: Element.optional(),
        issued: Instant.optional(),
        _issued: Element.optional(),
        performer: z
          .array(Reference)
          .describe(
            'Who was responsible for asserting the observed value as "true".'
          )
          .optional(),
        valueQuantity: Quantity.optional(),
        valueCodeableConcept: CodeableConcept.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueString: Element.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueInteger: z
          .number()
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueInteger: Element.optional(),
        valueRange: Range.optional(),
        valueRatio: Ratio.optional(),
        valueSampledData: SampledData.optional(),
        valueTime: z
          .string()
          .regex(
            new RegExp(
              '^([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?$'
            )
          )
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueTime: Element.optional(),
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The information determined as a result of making the observation, if the information has a simple value.'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valuePeriod: Period.optional(),
        dataAbsentReason: CodeableConcept.optional(),
        interpretation: z
          .array(CodeableConcept)
          .describe(
            'A categorical assessment of an observation value.  For example, high, low, normal.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe('Comments about the observation or the results.')
          .optional(),
        bodySite: CodeableConcept.optional(),
        method: CodeableConcept.optional(),
        specimen: Reference.optional(),
        device: Reference.optional(),
        referenceRange: z
          .array(ObservationReferenceRange)
          .describe(
            'Guidance on how to interpret the value by comparison to a normal or recommended range.  Multiple reference ranges are interpreted as an "OR".   In other words, to represent two distinct target populations, two `referenceRange` elements would be used.'
          )
          .optional(),
        hasMember: z
          .array(Reference)
          .describe(
            'This observation is a group observation (e.g. a battery, a panel of tests, a set of vital sign measurements) that includes the target as a member of the group.'
          )
          .optional(),
        derivedFrom: z
          .array(Reference)
          .describe(
            'The target resource that represents a measurement from which this observation value is derived. For example, a calculated anion gap or a fetal measurement based on an ultrasound image.'
          )
          .optional(),
        component: z
          .array(ObservationComponent)
          .describe(
            'Some observations have multiple component observations.  These component observations are expressed as separate code value pairs that share the same attributes.  Examples include systolic and diastolic component observations for blood pressure measurement and multiple component observations for genetics observations.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Measurements and simple assertions made about a patient, device or other subject.'
      )
  )
)
export const Observation = ZObservation as unknown as IObservation

Object.defineProperty(Observation, 'typeName', {
  get: () => 'Observation',
  enumerable: true,
  configurable: true,
})
