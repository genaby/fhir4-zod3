import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Canonical, type TCanonical } from './Canonical'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  SearchParameterComponent,
  type TSearchParameterComponent,
} from './SearchParameterComponent'

export type TSearchParameter = {
  resourceType: 'SearchParameter'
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
  derivedFrom?: TCanonical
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
  code?: TCode
  _code?: TElement
  base?: Array<TCode>
  _base?: Array<TElement>
  type?: TCode
  _type?: TElement
  expression?: string
  _expression?: TElement
  xpath?: string
  _xpath?: TElement
  xpathUsage?: TCode
  _xpathUsage?: TElement
  target?: Array<TCode>
  _target?: Array<TElement>
  multipleOr?: boolean
  _multipleOr?: TElement
  multipleAnd?: boolean
  _multipleAnd?: TElement
  comparator?: Array<TCode>
  _comparator?: Array<TElement>
  modifier?: Array<TCode>
  _modifier?: Array<TElement>
  chain?: Array<string>
  _chain?: Array<TElement>
  component?: Array<TSearchParameterComponent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISearchParameter extends z.ZodType<TSearchParameter> {
  get typeName(): 'SearchParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSearchParameter = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('SearchParameter')
          .describe('This is a SearchParameter resource'),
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
        derivedFrom: Canonical.optional(),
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate search parameter instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the search parameter is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        base: z
          .array(Code)
          .describe(
            'The base resource type(s) that this search parameter can be used against.'
          )
          .optional(),
        _base: z.array(Element).describe('Extensions for base').optional(),
        type: Code.optional(),
        _type: Element.optional(),
        expression: z.string().optional(),
        _expression: Element.optional(),
        xpath: z.string().optional(),
        _xpath: Element.optional(),
        xpathUsage: Code.optional(),
        _xpathUsage: Element.optional(),
        target: z
          .array(Code)
          .describe('Types of resource (if a resource is referenced).')
          .optional(),
        _target: z.array(Element).describe('Extensions for target').optional(),
        multipleOr: z.boolean().optional(),
        _multipleOr: Element.optional(),
        multipleAnd: z.boolean().optional(),
        _multipleAnd: Element.optional(),
        comparator: z
          .array(Code)
          .describe('Comparators supported for the search parameter.')
          .optional(),
        _comparator: z
          .array(Element)
          .describe('Extensions for comparator')
          .optional(),
        modifier: z
          .array(Code)
          .describe('A modifier supported for the search parameter.')
          .optional(),
        _modifier: z
          .array(Element)
          .describe('Extensions for modifier')
          .optional(),
        chain: z
          .array(z.string())
          .describe(
            'Contains the names of any search parameters which may be chained to the containing search parameter. Chained parameters may be added to search parameters of type reference and specify that resources will only be returned if they contain a reference to a resource which matches the chained parameter value. Values for this field should be drawn from SearchParameter.code for a parameter on the target resource type.'
          )
          .optional(),
        _chain: z.array(Element).describe('Extensions for chain').optional(),
        component: z
          .array(SearchParameterComponent)
          .describe('Used to define the parts of a composite search parameter.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A search parameter that defines a named search item that can be used to search/filter on a resource.'
      )
  )
)
export const SearchParameter = ZSearchParameter as unknown as ISearchParameter

Object.defineProperty(SearchParameter, 'typeName', {
  get: () => 'SearchParameter',
  enumerable: true,
  configurable: true,
})
