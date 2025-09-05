import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import {
  CapabilityStatementInteraction,
  type TCapabilityStatementInteraction,
} from './CapabilityStatementInteraction'
import {
  CapabilityStatementSearchParam,
  type TCapabilityStatementSearchParam,
} from './CapabilityStatementSearchParam'
import {
  CapabilityStatementOperation,
  type TCapabilityStatementOperation,
} from './CapabilityStatementOperation'

export type TCapabilityStatementResource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  profile?: TCanonical
  supportedProfile?: Array<TCanonical>
  documentation?: string
  _documentation?: TElement
  interaction?: Array<TCapabilityStatementInteraction>
  versioning?: TCode
  _versioning?: TElement
  readHistory?: boolean
  _readHistory?: TElement
  updateCreate?: boolean
  _updateCreate?: TElement
  conditionalCreate?: boolean
  _conditionalCreate?: TElement
  conditionalRead?: TCode
  _conditionalRead?: TElement
  conditionalUpdate?: boolean
  _conditionalUpdate?: TElement
  conditionalDelete?: TCode
  _conditionalDelete?: TElement
  referencePolicy?: Array<TCode>
  _referencePolicy?: Array<TElement>
  searchInclude?: Array<string>
  _searchInclude?: Array<TElement>
  searchRevInclude?: Array<string>
  _searchRevInclude?: Array<TElement>
  searchParam?: Array<TCapabilityStatementSearchParam>
  operation?: Array<TCapabilityStatementOperation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICapabilityStatementResource
  extends z.ZodType<TCapabilityStatementResource> {
  get typeName(): 'CapabilityStatementResource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCapabilityStatementResource = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        type: Code.optional(),
        _type: Element.optional(),
        profile: Canonical.optional(),
        supportedProfile: z
          .array(Canonical)
          .describe(
            'A list of profiles that represent different use cases supported by the system. For a server, "supported by the system" means the system hosts/produces a set of resources that are conformant to a particular profile, and allows clients that use its services to search using this profile and to find appropriate data. For a client, it means the system will search by this profile and process data according to the guidance implicit in the profile. See further discussion in [Using Profiles](profiling.html#profile-uses).'
          )
          .optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        interaction: z
          .array(CapabilityStatementInteraction)
          .describe('Identifies a restful operation supported by the solution.')
          .optional(),
        versioning: Code.optional(),
        _versioning: Element.optional(),
        readHistory: z.boolean().optional(),
        _readHistory: Element.optional(),
        updateCreate: z.boolean().optional(),
        _updateCreate: Element.optional(),
        conditionalCreate: z.boolean().optional(),
        _conditionalCreate: Element.optional(),
        conditionalRead: Code.optional(),
        _conditionalRead: Element.optional(),
        conditionalUpdate: z.boolean().optional(),
        _conditionalUpdate: Element.optional(),
        conditionalDelete: Code.optional(),
        _conditionalDelete: Element.optional(),
        referencePolicy: z
          .array(Code)
          .describe('A set of flags that defines how references are supported.')
          .optional(),
        _referencePolicy: z
          .array(Element)
          .describe('Extensions for referencePolicy')
          .optional(),
        searchInclude: z
          .array(z.string())
          .describe('A list of _include values supported by the server.')
          .optional(),
        _searchInclude: z
          .array(Element)
          .describe('Extensions for searchInclude')
          .optional(),
        searchRevInclude: z
          .array(z.string())
          .describe(
            'A list of _revinclude (reverse include) values supported by the server.'
          )
          .optional(),
        _searchRevInclude: z
          .array(Element)
          .describe('Extensions for searchRevInclude')
          .optional(),
        searchParam: z
          .array(CapabilityStatementSearchParam)
          .describe(
            'Search parameters for implementations to support and/or make use of - either references to ones defined in the specification, or additional ones defined for/by the implementation.'
          )
          .optional(),
        operation: z
          .array(CapabilityStatementOperation)
          .describe(
            'Definition of an operation or a named query together with its parameters and their meaning and type. Consult the definition of the operation for details about how to invoke the operation, and the parameters.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A Capability Statement documents a set of capabilities (behaviors) of a FHIR Server for a particular version of FHIR that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const CapabilityStatementResource =
  ZCapabilityStatementResource as unknown as ICapabilityStatementResource

Object.defineProperty(CapabilityStatementResource, 'typeName', {
  get: () => 'CapabilityStatementResource',
  enumerable: true,
  configurable: true,
})
