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
import {
  DocumentManifestRelated,
  type TDocumentManifestRelated,
} from './DocumentManifestRelated'

export type TDocumentManifest = {
  resourceType: 'DocumentManifest'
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
  type?: TCodeableConcept
  subject?: TReference
  created?: TDateTime
  _created?: TElement
  author?: Array<TReference>
  recipient?: Array<TReference>
  source?: TUri
  _source?: TElement
  description?: string
  _description?: TElement
  content: Array<TReference>
  related?: Array<TDocumentManifestRelated>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDocumentManifest extends z.ZodType<TDocumentManifest> {
  get typeName(): 'DocumentManifest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDocumentManifest = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('DocumentManifest')
          .describe('This is a DocumentManifest resource'),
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
            'Other identifiers associated with the document manifest, including version independent  identifiers.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept.optional(),
        subject: Reference.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        author: z
          .array(Reference)
          .describe(
            'Identifies who is the author of the manifest. Manifest author is not necessarly the author of the references included.'
          )
          .optional(),
        recipient: z
          .array(Reference)
          .describe(
            'A patient, practitioner, or organization for which this set of documents is intended.'
          )
          .optional(),
        source: Uri.optional(),
        _source: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        content: z
          .array(Reference)
          .describe(
            'The list of Resources that consist of the parts of this manifest.'
          ),
        related: z
          .array(DocumentManifestRelated)
          .describe(
            'Related identifiers or resources associated with the DocumentManifest.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A collection of documents compiled for a purpose together with metadata that applies to the collection.'
      )
  )
)
export const DocumentManifest =
  ZDocumentManifest as unknown as IDocumentManifest

Object.defineProperty(DocumentManifest, 'typeName', {
  get: () => 'DocumentManifest',
  enumerable: true,
  configurable: true,
})
