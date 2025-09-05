import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Date, type TDate } from './Date'
import { Period, type TPeriod } from './Period'
import { CitationSummary, type TCitationSummary } from './CitationSummary'
import {
  CitationVariantCitation,
  type TCitationVariantCitation,
} from './CitationVariantCitation'
import {
  CitationArticleTitle,
  type TCitationArticleTitle,
} from './CitationArticleTitle'
import {
  CitationWebLocation,
  type TCitationWebLocation,
} from './CitationWebLocation'
import { CitationAbstract, type TCitationAbstract } from './CitationAbstract'
import {
  CitationContributorship,
  type TCitationContributorship,
} from './CitationContributorship'
import {
  CitationPublicationForm,
  type TCitationPublicationForm,
} from './CitationPublicationForm'
import {
  CitationKeywordList,
  type TCitationKeywordList,
} from './CitationKeywordList'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Annotation, type TAnnotation } from './Annotation'
import { CitationMedline, type TCitationMedline } from './CitationMedline'

export type TCitation = {
  resourceType: 'Citation'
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
  relatedIdentifier?: Array<TIdentifier>
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  description?: string
  _description?: TElement
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  purpose?: string
  _purpose?: TElement
  approvalDate?: TDate
  _approvalDate?: TElement
  lastReviewDate?: TDate
  _lastReviewDate?: TElement
  effectivePeriod?: TPeriod
  summary?: Array<TCitationSummary>
  dateCited?: TDateTime
  _dateCited?: TElement
  variantCitation?: TCitationVariantCitation
  articleTitle?: Array<TCitationArticleTitle>
  webLocation?: Array<TCitationWebLocation>
  abstract?: Array<TCitationAbstract>
  contributorship?: TCitationContributorship
  publicationForm?: Array<TCitationPublicationForm>
  classifier?: Array<TCodeableConcept>
  keywordList?: Array<TCitationKeywordList>
  relatedArtifact?: Array<TRelatedArtifact>
  note?: Array<TAnnotation>
  medline?: TCitationMedline
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitation extends z.ZodType<TCitation> {
  get typeName(): 'Citation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Citation')
          .describe('This is a Citation resource'),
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
            'A formal identifier that is used to identify this citation when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        relatedIdentifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify things closely related to this citation.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        experimental: z.boolean().optional(),
        _experimental: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        publisher: z.string().optional(),
        _publisher: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the publisher.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate citation instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the citation is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        approvalDate: Date.optional(),
        _approvalDate: Element.optional(),
        lastReviewDate: Date.optional(),
        _lastReviewDate: Element.optional(),
        effectivePeriod: Period.optional(),
        summary: z
          .array(CitationSummary)
          .describe('A human-readable display of the citation.')
          .optional(),
        dateCited: DateTime.optional(),
        _dateCited: Element.optional(),
        variantCitation: CitationVariantCitation.optional(),
        articleTitle: z
          .array(CitationArticleTitle)
          .describe('The name of the article.')
          .optional(),
        webLocation: z
          .array(CitationWebLocation)
          .describe('Used for any URL for the article cited.')
          .optional(),
        abstract: z
          .array(CitationAbstract)
          .describe('Publisher-provided summary of the article.')
          .optional(),
        contributorship: CitationContributorship.optional(),
        publicationForm: z
          .array(CitationPublicationForm)
          .describe(
            'If multiple, used to represent alternative forms of the article that are not separate citations.'
          )
          .optional(),
        classifier: z
          .array(CodeableConcept)
          .describe(
            'Used for many classifiers including PublicationType, CitationSubset, MeshHeading, Chemical.'
          )
          .optional(),
        keywordList: z
          .array(CitationKeywordList)
          .describe(
            'A list of words classified as keywords for specific use in search functions.'
          )
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe(
            'Link or citation to artifact associated with the referenced material.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Used for general notes and annotations not coded elsewhere.'
          )
          .optional(),
        medline: CitationMedline.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const Citation = ZCitation as unknown as ICitation

Object.defineProperty(Citation, 'typeName', {
  get: () => 'Citation',
  enumerable: true,
  configurable: true,
})
