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
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Canonical, type TCanonical } from './Canonical'
import {
  OperationDefinitionParameter,
  type TOperationDefinitionParameter,
} from './OperationDefinitionParameter'
import {
  OperationDefinitionOverload,
  type TOperationDefinitionOverload,
} from './OperationDefinitionOverload'

export type TOperationDefinition = {
  resourceType: 'OperationDefinition'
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
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  status?: TCode
  _status?: TElement
  kind?: TCode
  _kind?: TElement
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
  affectsState?: boolean
  _affectsState?: TElement
  code?: TCode
  _code?: TElement
  comment?: string
  _comment?: TElement
  base?: TCanonical
  resource?: Array<TCode>
  _resource?: Array<TElement>
  system?: boolean
  _system?: TElement
  type?: boolean
  _type?: TElement
  instance?: boolean
  _instance?: TElement
  inputProfile?: TCanonical
  outputProfile?: TCanonical
  parameter?: Array<TOperationDefinitionParameter>
  overload?: Array<TOperationDefinitionOverload>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationDefinition extends z.ZodType<TOperationDefinition> {
  get typeName(): 'OperationDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('OperationDefinition')
          .describe('This is a OperationDefinition resource'),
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
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate operation definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the operation definition is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        affectsState: z.boolean().optional(),
        _affectsState: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
        base: Canonical.optional(),
        resource: z
          .array(Code)
          .describe('The types on which this operation can be executed.')
          .optional(),
        _resource: z
          .array(Element)
          .describe('Extensions for resource')
          .optional(),
        system: z.boolean().optional(),
        _system: Element.optional(),
        type: z.boolean().optional(),
        _type: Element.optional(),
        instance: z.boolean().optional(),
        _instance: Element.optional(),
        inputProfile: Canonical.optional(),
        outputProfile: Canonical.optional(),
        parameter: z
          .array(OperationDefinitionParameter)
          .describe('The parameters for the operation/query.')
          .optional(),
        overload: z
          .array(OperationDefinitionOverload)
          .describe(
            'Defines an appropriate combination of parameters to use when invoking this operation, to help code generators when generating overloaded parameter sets for this operation.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A formal computable definition of an operation (on the RESTful interface) or a named query (using the search interaction).'
      )
  )
)
export const OperationDefinition =
  ZOperationDefinition as unknown as IOperationDefinition

Object.defineProperty(OperationDefinition, 'typeName', {
  get: () => 'OperationDefinition',
  enumerable: true,
  configurable: true,
})
