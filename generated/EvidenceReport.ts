import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Annotation, type TAnnotation } from './Annotation'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import {
  EvidenceReportSubject,
  type TEvidenceReportSubject,
} from './EvidenceReportSubject'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import {
  EvidenceReportRelatesTo,
  type TEvidenceReportRelatesTo,
} from './EvidenceReportRelatesTo'
import {
  EvidenceReportSection,
  type TEvidenceReportSection,
} from './EvidenceReportSection'

export type TEvidenceReport = {
  resourceType: 'EvidenceReport'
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
  status?: TCode
  _status?: TElement
  useContext?: Array<TUsageContext>
  identifier?: Array<TIdentifier>
  relatedIdentifier?: Array<TIdentifier>
  citeAsReference?: TReference
  citeAsMarkdown?: string
  _citeAsMarkdown?: TElement
  type?: TCodeableConcept
  note?: Array<TAnnotation>
  relatedArtifact?: Array<TRelatedArtifact>
  subject: TEvidenceReportSubject
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  author?: Array<TContactDetail>
  editor?: Array<TContactDetail>
  reviewer?: Array<TContactDetail>
  endorser?: Array<TContactDetail>
  relatesTo?: Array<TEvidenceReportRelatesTo>
  section?: Array<TEvidenceReportSection>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceReport extends z.ZodType<TEvidenceReport> {
  get typeName(): 'EvidenceReport'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceReport = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('EvidenceReport')
          .describe('This is a EvidenceReport resource'),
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
        status: Code.optional(),
        _status: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate evidence report instances.'
          )
          .optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this EvidenceReport when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        relatedIdentifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify things closely related to this EvidenceReport.'
          )
          .optional(),
        citeAsReference: Reference.optional(),
        citeAsMarkdown: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Citation Resource or display of suggested citation for this report.'
          )
          .optional(),
        _citeAsMarkdown: Element.optional(),
        type: CodeableConcept.optional(),
        note: z
          .array(Annotation)
          .describe('Used for footnotes and annotations.')
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe(
            'Link, description or reference to artifact associated with the report.'
          )
          .optional(),
        subject: EvidenceReportSubject,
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
        relatesTo: z
          .array(EvidenceReportRelatesTo)
          .describe(
            'Relationships that this composition has with other compositions or documents that already exist.'
          )
          .optional(),
        section: z
          .array(EvidenceReportSection)
          .describe('The root of the sections that make up the composition.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceReport Resource is a specialized container for a collection of resources and codable concepts, adapted to support compositions of Evidence, EvidenceVariable, and Citation resources and related concepts.'
      )
  )
)
export const EvidenceReport = ZEvidenceReport as unknown as IEvidenceReport

Object.defineProperty(EvidenceReport, 'typeName', {
  get: () => 'EvidenceReport',
  enumerable: true,
  configurable: true,
})
