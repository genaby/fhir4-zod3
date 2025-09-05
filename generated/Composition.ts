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
  CompositionAttester,
  type TCompositionAttester,
} from './CompositionAttester'
import {
  CompositionRelatesTo,
  type TCompositionRelatesTo,
} from './CompositionRelatesTo'
import { CompositionEvent, type TCompositionEvent } from './CompositionEvent'
import {
  CompositionSection,
  type TCompositionSection,
} from './CompositionSection'

export type TComposition = {
  resourceType: 'Composition'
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
  identifier?: TIdentifier
  status?: TCode
  _status?: TElement
  type: TCodeableConcept
  category?: Array<TCodeableConcept>
  subject?: TReference
  encounter?: TReference
  date?: TDateTime
  _date?: TElement
  author: Array<TReference>
  title?: string
  _title?: TElement
  confidentiality?: TCode
  _confidentiality?: TElement
  attester?: Array<TCompositionAttester>
  custodian?: TReference
  relatesTo?: Array<TCompositionRelatesTo>
  event?: Array<TCompositionEvent>
  section?: Array<TCompositionSection>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IComposition extends z.ZodType<TComposition> {
  get typeName(): 'Composition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZComposition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Composition')
          .describe('This is a Composition resource'),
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
        identifier: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept,
        category: z
          .array(CodeableConcept)
          .describe(
            'A categorization for the type of the composition - helps for indexing and searching. This may be implied by or derived from the code specified in the Composition Type.'
          )
          .optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        author: z
          .array(Reference)
          .describe(
            'Identifies who is responsible for the information in the composition, not necessarily who typed it in.'
          ),
        title: z.string().optional(),
        _title: Element.optional(),
        confidentiality: Code.optional(),
        _confidentiality: Element.optional(),
        attester: z
          .array(CompositionAttester)
          .describe(
            'A participant who has attested to the accuracy of the composition/document.'
          )
          .optional(),
        custodian: Reference.optional(),
        relatesTo: z
          .array(CompositionRelatesTo)
          .describe(
            'Relationships that this composition has with other compositions or documents that already exist.'
          )
          .optional(),
        event: z
          .array(CompositionEvent)
          .describe(
            'The clinical service, such as a colonoscopy or an appendectomy, being documented.'
          )
          .optional(),
        section: z
          .array(CompositionSection)
          .describe('The root of the sections that make up the composition.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A set of healthcare-related information that is assembled together into a single logical package that provides a single coherent statement of meaning, establishes its own context and that has clinical attestation with regard to who is making the statement. A Composition defines the structure and narrative content necessary for a document. However, a Composition alone does not constitute a document. Rather, the Composition must be the first entry in a Bundle where Bundle.type=document, and any other resources referenced from Composition must be included as subsequent entries in the Bundle (for example Patient, Practitioner, Encounter, etc.).'
      )
  )
)
export const Composition = ZComposition as unknown as IComposition

Object.defineProperty(Composition, 'typeName', {
  get: () => 'Composition',
  enumerable: true,
  configurable: true,
})
