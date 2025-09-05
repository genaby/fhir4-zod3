import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { UsageContext, type TUsageContext } from './UsageContext'
import {
  NamingSystemUniqueId,
  type TNamingSystemUniqueId,
} from './NamingSystemUniqueId'

export type TNamingSystem = {
  resourceType: 'NamingSystem'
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
  name?: string
  _name?: TElement
  status?: TCode
  _status?: TElement
  kind?: TCode
  _kind?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  responsible?: string
  _responsible?: TElement
  type?: TCodeableConcept
  description?: string
  _description?: TElement
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  usage?: string
  _usage?: TElement
  uniqueId: Array<TNamingSystemUniqueId>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INamingSystem extends z.ZodType<TNamingSystem> {
  get typeName(): 'NamingSystem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNamingSystem = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('NamingSystem')
          .describe('This is a NamingSystem resource'),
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
        name: z.string().optional(),
        _name: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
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
        responsible: z.string().optional(),
        _responsible: Element.optional(),
        type: CodeableConcept.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate naming system instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the naming system is intended to be used.'
          )
          .optional(),
        usage: z.string().optional(),
        _usage: Element.optional(),
        uniqueId: z
          .array(NamingSystemUniqueId)
          .describe(
            'Indicates how the system may be identified when referenced in electronic exchange.'
          ),
      })
      .passthrough()
      .describe(
        'A curated namespace that issues unique symbols within that namespace for the identification of concepts, people, devices, etc.  Represents a "System" used within the Identifier and Coding data types.'
      )
  )
)
export const NamingSystem = ZNamingSystem as unknown as INamingSystem

Object.defineProperty(NamingSystem, 'typeName', {
  get: () => 'NamingSystem',
  enumerable: true,
  configurable: true,
})
