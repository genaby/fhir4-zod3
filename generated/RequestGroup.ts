import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'
import {
  RequestGroupAction,
  type TRequestGroupAction,
} from './RequestGroupAction'

export type TRequestGroup = {
  resourceType: 'RequestGroup'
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
  instantiatesCanonical?: Array<TCanonical>
  _instantiatesCanonical?: Array<TElement>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  replaces?: Array<TReference>
  groupIdentifier?: TIdentifier
  status?: TCode
  _status?: TElement
  intent?: TCode
  _intent?: TElement
  priority?: TCode
  _priority?: TElement
  code?: TCodeableConcept
  subject?: TReference
  encounter?: TReference
  authoredOn?: TDateTime
  _authoredOn?: TElement
  author?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
  action?: Array<TRequestGroupAction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRequestGroup extends z.ZodType<TRequestGroup> {
  get typeName(): 'RequestGroup'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRequestGroup = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('RequestGroup')
          .describe('This is a RequestGroup resource'),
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
            'Allows a service to provide a unique, business identifier for the request.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'A canonical URL referencing a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this request.'
          )
          .optional(),
        _instantiatesCanonical: z
          .array(Element)
          .describe('Extensions for instantiatesCanonical')
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'A URL referencing an externally defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this request.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan, proposal or order that is fulfilled in whole or in part by this request.'
          )
          .optional(),
        replaces: z
          .array(Reference)
          .describe(
            'Completed or terminated request(s) whose function is taken by this new request.'
          )
          .optional(),
        groupIdentifier: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        code: CodeableConcept.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        authoredOn: DateTime.optional(),
        _authoredOn: Element.optional(),
        author: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Describes the reason for the request group in coded or textual form.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies this request group.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Provides a mechanism to communicate additional information about the response.'
          )
          .optional(),
        action: z
          .array(RequestGroupAction)
          .describe(
            'The actions, if any, produced by the evaluation of the artifact.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A group of related requests that can be used to capture intended activities that have inter-dependencies such as "give this medication after that one".'
      )
  )
)
export const RequestGroup = ZRequestGroup as unknown as IRequestGroup

Object.defineProperty(RequestGroup, 'typeName', {
  get: () => 'RequestGroup',
  enumerable: true,
  configurable: true,
})
