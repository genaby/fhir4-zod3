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
import { Age, type TAge } from './Age'
import { Period, type TPeriod } from './Period'
import { Range, type TRange } from './Range'
import { DateTime, type TDateTime } from './DateTime'
import { ConditionStage, type TConditionStage } from './ConditionStage'
import { ConditionEvidence, type TConditionEvidence } from './ConditionEvidence'
import { Annotation, type TAnnotation } from './Annotation'

export type TCondition = {
  resourceType: 'Condition'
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
  clinicalStatus?: TCodeableConcept
  verificationStatus?: TCodeableConcept
  category?: Array<TCodeableConcept>
  severity?: TCodeableConcept
  code?: TCodeableConcept
  bodySite?: Array<TCodeableConcept>
  subject: TReference
  encounter?: TReference
  onsetDateTime?: string
  _onsetDateTime?: TElement
  onsetAge?: TAge
  onsetPeriod?: TPeriod
  onsetRange?: TRange
  onsetString?: string
  _onsetString?: TElement
  abatementDateTime?: string
  _abatementDateTime?: TElement
  abatementAge?: TAge
  abatementPeriod?: TPeriod
  abatementRange?: TRange
  abatementString?: string
  _abatementString?: TElement
  recordedDate?: TDateTime
  _recordedDate?: TElement
  recorder?: TReference
  asserter?: TReference
  stage?: Array<TConditionStage>
  evidence?: Array<TConditionEvidence>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICondition extends z.ZodType<TCondition> {
  get typeName(): 'Condition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCondition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Condition')
          .describe('This is a Condition resource'),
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
            'Business identifiers assigned to this condition by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        clinicalStatus: CodeableConcept.optional(),
        verificationStatus: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe('A category assigned to the condition.')
          .optional(),
        severity: CodeableConcept.optional(),
        code: CodeableConcept.optional(),
        bodySite: z
          .array(CodeableConcept)
          .describe(
            'The anatomical location where this condition manifests itself.'
          )
          .optional(),
        subject: Reference,
        encounter: Reference.optional(),
        onsetDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Estimated or actual date or date-time  the condition began, in the opinion of the clinician.'
          )
          .optional(),
        _onsetDateTime: Element.optional(),
        onsetAge: Age.optional(),
        onsetPeriod: Period.optional(),
        onsetRange: Range.optional(),
        onsetString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Estimated or actual date or date-time  the condition began, in the opinion of the clinician.'
          )
          .optional(),
        _onsetString: Element.optional(),
        abatementDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The date or estimated date that the condition resolved or went into remission. This is called "abatement" because of the many overloaded connotations associated with "remission" or "resolution" - Conditions are never really resolved, but they can abate.'
          )
          .optional(),
        _abatementDateTime: Element.optional(),
        abatementAge: Age.optional(),
        abatementPeriod: Period.optional(),
        abatementRange: Range.optional(),
        abatementString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The date or estimated date that the condition resolved or went into remission. This is called "abatement" because of the many overloaded connotations associated with "remission" or "resolution" - Conditions are never really resolved, but they can abate.'
          )
          .optional(),
        _abatementString: Element.optional(),
        recordedDate: DateTime.optional(),
        _recordedDate: Element.optional(),
        recorder: Reference.optional(),
        asserter: Reference.optional(),
        stage: z
          .array(ConditionStage)
          .describe(
            'Clinical stage or grade of a condition. May include formal severity assessments.'
          )
          .optional(),
        evidence: z
          .array(ConditionEvidence)
          .describe(
            "Supporting evidence / manifestations that are the basis of the Condition's verification status, such as evidence that confirmed or refuted the condition."
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Additional information about the Condition. This is a general notes/comments entry  for description of the Condition, its diagnosis and prognosis.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern.'
      )
  )
)
export const Condition = ZCondition as unknown as ICondition

Object.defineProperty(Condition, 'typeName', {
  get: () => 'Condition',
  enumerable: true,
  configurable: true,
})
