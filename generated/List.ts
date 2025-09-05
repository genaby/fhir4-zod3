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
import { Annotation, type TAnnotation } from './Annotation'
import { ListEntry, type TListEntry } from './ListEntry'

export type TList = {
  resourceType: 'List'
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
  mode?: TCode
  _mode?: TElement
  title?: string
  _title?: TElement
  code?: TCodeableConcept
  subject?: TReference
  encounter?: TReference
  date?: TDateTime
  _date?: TElement
  source?: TReference
  orderedBy?: TCodeableConcept
  note?: Array<TAnnotation>
  entry?: Array<TListEntry>
  emptyReason?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IList extends z.ZodType<TList> {
  get typeName(): 'List'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZList = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('List').describe('This is a List resource'),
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
            'Identifier for the List assigned for business purposes outside the context of FHIR.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        mode: Code.optional(),
        _mode: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        code: CodeableConcept.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        source: Reference.optional(),
        orderedBy: CodeableConcept.optional(),
        note: z
          .array(Annotation)
          .describe('Comments that apply to the overall list.')
          .optional(),
        entry: z.array(ListEntry).describe('Entries in this list.').optional(),
        emptyReason: CodeableConcept.optional(),
      })
      .passthrough()
      .describe('A list is a curated collection of resources.')
  )
)
export const List = ZList as unknown as IList

Object.defineProperty(List, 'typeName', {
  get: () => 'List',
  enumerable: true,
  configurable: true,
})
