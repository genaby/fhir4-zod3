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
import { Annotation, type TAnnotation } from './Annotation'
import { UsageContext, type TUsageContext } from './UsageContext'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import {
  EvidenceVariableCharacteristic,
  type TEvidenceVariableCharacteristic,
} from './EvidenceVariableCharacteristic'
import {
  EvidenceVariableCategory,
  type TEvidenceVariableCategory,
} from './EvidenceVariableCategory'

export type TEvidenceVariable = {
  resourceType: 'EvidenceVariable'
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
  date?: TDateTime
  _date?: TElement
  description?: string
  _description?: TElement
  note?: Array<TAnnotation>
  useContext?: Array<TUsageContext>
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  author?: Array<TContactDetail>
  editor?: Array<TContactDetail>
  reviewer?: Array<TContactDetail>
  endorser?: Array<TContactDetail>
  relatedArtifact?: Array<TRelatedArtifact>
  actual?: boolean
  _actual?: TElement
  characteristicCombination?: TCode
  _characteristicCombination?: TElement
  characteristic?: Array<TEvidenceVariableCharacteristic>
  handling?: TCode
  _handling?: TElement
  category?: Array<TEvidenceVariableCategory>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceVariable extends z.ZodType<TEvidenceVariable> {
  get typeName(): 'EvidenceVariable'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceVariable = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('EvidenceVariable')
          .describe('This is a EvidenceVariable resource'),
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
            'A formal identifier that is used to identify this evidence variable when it is represented in other formats, or referenced in a specification, model, design or an instance.'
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
        date: DateTime.optional(),
        _date: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'A human-readable string to clarify or explain concepts about the resource.'
          )
          .optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate evidence variable instances.'
          )
          .optional(),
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
        actual: z.boolean().optional(),
        _actual: Element.optional(),
        characteristicCombination: Code.optional(),
        _characteristicCombination: Element.optional(),
        characteristic: z
          .array(EvidenceVariableCharacteristic)
          .describe(
            'A characteristic that defines the members of the evidence element. Multiple characteristics are applied with "and" semantics.'
          )
          .optional(),
        handling: Code.optional(),
        _handling: Element.optional(),
        category: z
          .array(EvidenceVariableCategory)
          .describe(
            'A grouping (or set of values) described along with other groupings to specify the set of groupings allowed for the variable.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceVariable resource describes an element that knowledge (Evidence) is about.'
      )
  )
)
export const EvidenceVariable =
  ZEvidenceVariable as unknown as IEvidenceVariable

Object.defineProperty(EvidenceVariable, 'typeName', {
  get: () => 'EvidenceVariable',
  enumerable: true,
  configurable: true,
})
