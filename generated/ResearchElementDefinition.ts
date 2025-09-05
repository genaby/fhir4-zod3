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
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Date, type TDate } from './Date'
import { Period, type TPeriod } from './Period'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Canonical, type TCanonical } from './Canonical'
import {
  ResearchElementDefinitionCharacteristic,
  type TResearchElementDefinitionCharacteristic,
} from './ResearchElementDefinitionCharacteristic'

export type TResearchElementDefinition = {
  resourceType: 'ResearchElementDefinition'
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
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  shortTitle?: string
  _shortTitle?: TElement
  subtitle?: string
  _subtitle?: TElement
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  subjectCodeableConcept?: TCodeableConcept
  subjectReference?: TReference
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  description?: string
  _description?: TElement
  comment?: Array<string>
  _comment?: Array<TElement>
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  purpose?: string
  _purpose?: TElement
  usage?: string
  _usage?: TElement
  copyright?: string
  _copyright?: TElement
  approvalDate?: TDate
  _approvalDate?: TElement
  lastReviewDate?: TDate
  _lastReviewDate?: TElement
  effectivePeriod?: TPeriod
  topic?: Array<TCodeableConcept>
  author?: Array<TContactDetail>
  editor?: Array<TContactDetail>
  reviewer?: Array<TContactDetail>
  endorser?: Array<TContactDetail>
  relatedArtifact?: Array<TRelatedArtifact>
  library?: Array<TCanonical>
  type?: TCode
  _type?: TElement
  variableType?: TCode
  _variableType?: TElement
  characteristic: Array<TResearchElementDefinitionCharacteristic>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IResearchElementDefinition
  extends z.ZodType<TResearchElementDefinition> {
  get typeName(): 'ResearchElementDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZResearchElementDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ResearchElementDefinition')
          .describe('This is a ResearchElementDefinition resource'),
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
            'A formal identifier that is used to identify this research element definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        shortTitle: z.string().optional(),
        _shortTitle: Element.optional(),
        subtitle: z.string().optional(),
        _subtitle: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        experimental: z.boolean().optional(),
        _experimental: Element.optional(),
        subjectCodeableConcept: CodeableConcept.optional(),
        subjectReference: Reference.optional(),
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
        comment: z
          .array(z.string())
          .describe(
            'A human-readable string to clarify or explain concepts about the resource.'
          )
          .optional(),
        _comment: z
          .array(Element)
          .describe('Extensions for comment')
          .optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate research element definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the research element definition is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        usage: z.string().optional(),
        _usage: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        approvalDate: Date.optional(),
        _approvalDate: Element.optional(),
        lastReviewDate: Date.optional(),
        _lastReviewDate: Element.optional(),
        effectivePeriod: Period.optional(),
        topic: z
          .array(CodeableConcept)
          .describe(
            'Descriptive topics related to the content of the ResearchElementDefinition. Topics provide a high-level categorization grouping types of ResearchElementDefinitions that can be useful for filtering and searching.'
          )
          .optional(),
        author: z
          .array(ContactDetail)
          .describe(
            'An individiual or organization primarily involved in the creation and maintenance of the content.'
          )
          .optional(),
        editor: z
          .array(ContactDetail)
          .describe(
            'An individual or organization primarily responsible for internal coherence of the content.'
          )
          .optional(),
        reviewer: z
          .array(ContactDetail)
          .describe(
            'An individual or organization primarily responsible for review of some aspect of the content.'
          )
          .optional(),
        endorser: z
          .array(ContactDetail)
          .describe(
            'An individual or organization responsible for officially endorsing the content for use in some setting.'
          )
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe(
            'Related artifacts such as additional documentation, justification, or bibliographic references.'
          )
          .optional(),
        library: z
          .array(Canonical)
          .describe(
            'A reference to a Library resource containing the formal logic used by the ResearchElementDefinition.'
          )
          .optional(),
        type: Code.optional(),
        _type: Element.optional(),
        variableType: Code.optional(),
        _variableType: Element.optional(),
        characteristic: z
          .array(ResearchElementDefinitionCharacteristic)
          .describe(
            'A characteristic that defines the members of the research element. Multiple characteristics are applied with "and" semantics.'
          ),
      })
      .passthrough()
      .describe(
        'The ResearchElementDefinition resource describes a "PICO" element that knowledge (evidence, assertion, recommendation) is about.'
      )
  )
)
export const ResearchElementDefinition =
  ZResearchElementDefinition as unknown as IResearchElementDefinition

Object.defineProperty(ResearchElementDefinition, 'typeName', {
  get: () => 'ResearchElementDefinition',
  enumerable: true,
  configurable: true,
})
