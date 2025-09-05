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
import { Instant, type TInstant } from './Instant'
import {
  DocumentReferenceRelatesTo,
  type TDocumentReferenceRelatesTo,
} from './DocumentReferenceRelatesTo'
import {
  DocumentReferenceContent,
  type TDocumentReferenceContent,
} from './DocumentReferenceContent'
import {
  DocumentReferenceContext,
  type TDocumentReferenceContext,
} from './DocumentReferenceContext'

export type TDocumentReference = {
  resourceType: 'DocumentReference'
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
  masterIdentifier?: TIdentifier
  identifier?: Array<TIdentifier>
  status?: TCode
  _status?: TElement
  docStatus?: TCode
  _docStatus?: TElement
  type?: TCodeableConcept
  category?: Array<TCodeableConcept>
  subject?: TReference
  date?: TInstant
  _date?: TElement
  author?: Array<TReference>
  authenticator?: TReference
  custodian?: TReference
  relatesTo?: Array<TDocumentReferenceRelatesTo>
  description?: string
  _description?: TElement
  securityLabel?: Array<TCodeableConcept>
  content: Array<TDocumentReferenceContent>
  context?: TDocumentReferenceContext
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDocumentReference extends z.ZodType<TDocumentReference> {
  get typeName(): 'DocumentReference'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDocumentReference = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DocumentReference')
          .describe('This is a DocumentReference resource'),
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
        masterIdentifier: Identifier.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'Other identifiers associated with the document, including version independent identifiers.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        docStatus: Code.optional(),
        _docStatus: Element.optional(),
        type: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'A categorization for the type of document referenced - helps for indexing and searching. This may be implied by or derived from the code specified in the DocumentReference.type.'
          )
          .optional(),
        subject: Reference.optional(),
        date: Instant.optional(),
        _date: Element.optional(),
        author: z
          .array(Reference)
          .describe(
            'Identifies who is responsible for adding the information to the document.'
          )
          .optional(),
        authenticator: Reference.optional(),
        custodian: Reference.optional(),
        relatesTo: z
          .array(DocumentReferenceRelatesTo)
          .describe(
            'Relationships that this document has with other document references that already exist.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        securityLabel: z
          .array(CodeableConcept)
          .describe(
            'A set of Security-Tag codes specifying the level of privacy/security of the Document. Note that DocumentReference.meta.security contains the security labels of the "reference" to the document, while DocumentReference.securityLabel contains a snapshot of the security labels on the document the reference refers to.'
          )
          .optional(),
        content: z
          .array(DocumentReferenceContent)
          .describe(
            'The document and format referenced. There may be multiple content element repetitions, each with a different format.'
          ),
        context: DocumentReferenceContext.optional(),
      })
      .passthrough()
      .describe(
        'A reference to a document of any kind for any purpose. Provides metadata about the document so that the document can be discovered and managed. The scope of a document is any seralized object with a mime-type, so includes formal patient centric documents (CDA), cliical notes, scanned paper, and non-patient specific documents like policy text.'
      )
  )
)
export const DocumentReference =
  ZDocumentReference as unknown as IDocumentReference

Object.defineProperty(DocumentReference, 'typeName', {
  get: () => 'DocumentReference',
  enumerable: true,
  configurable: true,
})
