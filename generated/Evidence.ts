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
import { DateTime, type TDateTime } from './DateTime'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Date, type TDate } from './Date'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Annotation, type TAnnotation } from './Annotation'
import {
  EvidenceVariableDefinition,
  type TEvidenceVariableDefinition,
} from './EvidenceVariableDefinition'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Statistic, type TStatistic } from './Statistic'
import {
  OrderedDistribution,
  type TOrderedDistribution,
} from './OrderedDistribution'
import { EvidenceCertainty, type TEvidenceCertainty } from './EvidenceCertainty'

export type TEvidence = {
  resourceType: 'Evidence'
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
  url?: TUri
  _url?: TElement
  identifier?: Array<TIdentifier>
  version?: string
  _version?: TElement
  title?: string
  _title?: TElement
  citeAsReference?: TReference
  citeAsMarkdown?: string
  _citeAsMarkdown?: TElement
  status?: TCode
  _status?: TElement
  date?: TDateTime
  _date?: TElement
  useContext?: Array<TUsageContext>
  approvalDate?: TDate
  _approvalDate?: TElement
  lastReviewDate?: TDate
  _lastReviewDate?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  author?: Array<TContactDetail>
  editor?: Array<TContactDetail>
  reviewer?: Array<TContactDetail>
  endorser?: Array<TContactDetail>
  relatedArtifact?: Array<TRelatedArtifact>
  description?: string
  _description?: TElement
  assertion?: string
  _assertion?: TElement
  note?: Array<TAnnotation>
  variableDefinition: Array<TEvidenceVariableDefinition>
  synthesisType?: TCodeableConcept
  studyType?: TCodeableConcept
  statistic?: Array<TStatistic>
  distribution?: Array<TOrderedDistribution>
  certainty?: Array<TEvidenceCertainty>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidence extends z.ZodType<TEvidence> {
  get typeName(): 'Evidence'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidence = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Evidence')
          .describe('This is a Evidence resource'),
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
        url: Uri.optional(),
        _url: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this summary when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        citeAsReference: Reference.optional(),
        citeAsMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Citation Resource or display of suggested citation for this evidence.'
          )
          .optional(),
        _citeAsMarkdown: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate evidence instances.'
          )
          .optional(),
        approvalDate: Date.optional(),
        _approvalDate: Element.optional(),
        lastReviewDate: Date.optional(),
        _lastReviewDate: Element.optional(),
        publisher: z.string().optional(),
        _publisher: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the publisher.'
          )
          .optional(),
        author: z
          .array(ContactDetail)
          .describe(
            'An individiual, organization, or device primarily involved in the creation and maintenance of the content.'
          )
          .optional(),
        editor: z
          .array(ContactDetail)
          .describe(
            'An individiual, organization, or device primarily responsible for internal coherence of the content.'
          )
          .optional(),
        reviewer: z
          .array(ContactDetail)
          .describe(
            'An individiual, organization, or device primarily responsible for review of some aspect of the content.'
          )
          .optional(),
        endorser: z
          .array(ContactDetail)
          .describe(
            'An individiual, organization, or device responsible for officially endorsing the content for use in some setting.'
          )
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe('Link or citation to artifact associated with the summary.')
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        assertion: z.string().optional(),
        _assertion: Element.optional(),
        note: z
          .array(Annotation)
          .describe('Footnotes and/or explanatory notes.')
          .optional(),
        variableDefinition: z
          .array(EvidenceVariableDefinition)
          .describe(
            'Evidence variable such as population, exposure, or outcome.'
          ),
        synthesisType: CodeableConcept.optional(),
        studyType: CodeableConcept.optional(),
        statistic: z
          .array(Statistic)
          .describe('Values and parameters for a single statistic.')
          .optional(),
        distribution: z
          .array(OrderedDistribution)
          .describe('An ordered group of statistics.')
          .optional(),
        certainty: z
          .array(EvidenceCertainty)
          .describe(
            'Assessment of certainty, confidence in the estimates, or quality of the evidence.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The Evidence Resource provides a machine-interpretable expression of an evidence concept including the evidence variables (eg population, exposures/interventions, comparators, outcomes, measured variables, confounding variables), the statistics, and the certainty of this evidence.'
      )
  )
)
export const Evidence = ZEvidence as unknown as IEvidence

Object.defineProperty(Evidence, 'typeName', {
  get: () => 'Evidence',
  enumerable: true,
  configurable: true,
})
