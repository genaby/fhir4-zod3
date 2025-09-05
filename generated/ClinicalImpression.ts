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
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import {
  ClinicalImpressionInvestigation,
  type TClinicalImpressionInvestigation,
} from './ClinicalImpressionInvestigation'
import {
  ClinicalImpressionFinding,
  type TClinicalImpressionFinding,
} from './ClinicalImpressionFinding'
import { Annotation, type TAnnotation } from './Annotation'

export type TClinicalImpression = {
  resourceType: 'ClinicalImpression'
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
  code?: TCodeableConcept
  description?: string
  _description?: TElement
  subject: TReference
  encounter?: TReference
  effectiveDateTime?: string
  _effectiveDateTime?: TElement
  effectivePeriod?: TPeriod
  date?: TDateTime
  _date?: TElement
  assessor?: TReference
  previous?: TReference
  problem?: Array<TReference>
  investigation?: Array<TClinicalImpressionInvestigation>
  protocol?: Array<TUri>
  _protocol?: Array<TElement>
  summary?: string
  _summary?: TElement
  finding?: Array<TClinicalImpressionFinding>
  prognosisCodeableConcept?: Array<TCodeableConcept>
  prognosisReference?: Array<TReference>
  supportingInfo?: Array<TReference>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClinicalImpression extends z.ZodType<TClinicalImpression> {
  get typeName(): 'ClinicalImpression'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClinicalImpression = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ClinicalImpression')
          .describe('This is a ClinicalImpression resource'),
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
            'Business identifiers assigned to this clinical impression by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        statusReason: CodeableConcept.optional(),
        code: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        subject: Reference,
        encounter: Reference.optional(),
        effectiveDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The point in time or period over which the subject was assessed.'
          )
          .optional(),
        _effectiveDateTime: Element.optional(),
        effectivePeriod: Period.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        assessor: Reference.optional(),
        previous: Reference.optional(),
        problem: z
          .array(Reference)
          .describe('A list of the relevant problems/conditions for a patient.')
          .optional(),
        investigation: z
          .array(ClinicalImpressionInvestigation)
          .describe(
            'One or more sets of investigations (signs, symptoms, etc.). The actual grouping of investigations varies greatly depending on the type and context of the assessment. These investigations may include data generated during the assessment process, or data previously generated and recorded that is pertinent to the outcomes.'
          )
          .optional(),
        protocol: z
          .array(Uri)
          .describe(
            'Reference to a specific published clinical protocol that was followed during this assessment, and/or that provides evidence in support of the diagnosis.'
          )
          .optional(),
        _protocol: z
          .array(Element)
          .describe('Extensions for protocol')
          .optional(),
        summary: z.string().optional(),
        _summary: Element.optional(),
        finding: z
          .array(ClinicalImpressionFinding)
          .describe(
            'Specific findings or diagnoses that were considered likely or relevant to ongoing treatment.'
          )
          .optional(),
        prognosisCodeableConcept: z
          .array(CodeableConcept)
          .describe('Estimate of likely outcome.')
          .optional(),
        prognosisReference: z
          .array(Reference)
          .describe('RiskAssessment expressing likely outcome.')
          .optional(),
        supportingInfo: z
          .array(Reference)
          .describe('Information supporting the clinical impression.')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Commentary about the impression, typically recorded after the impression itself was made, though supplemental notes by the original author could also appear.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of a clinical assessment performed to determine what problem(s) may affect the patient and before planning the treatments or management strategies that are best to manage a patient\'s condition. Assessments are often 1:1 with a clinical consultation / encounter,  but this varies greatly depending on the clinical workflow. This resource is called "ClinicalImpression" rather than "ClinicalAssessment" to avoid confusion with the recording of assessment tools such as Apgar score.'
      )
  )
)
export const ClinicalImpression =
  ZClinicalImpression as unknown as IClinicalImpression

Object.defineProperty(ClinicalImpression, 'typeName', {
  get: () => 'ClinicalImpression',
  enumerable: true,
  configurable: true,
})
