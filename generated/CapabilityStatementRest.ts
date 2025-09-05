import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import {
  CapabilityStatementSecurity,
  type TCapabilityStatementSecurity,
} from './CapabilityStatementSecurity'
import {
  CapabilityStatementResource,
  type TCapabilityStatementResource,
} from './CapabilityStatementResource'
import {
  CapabilityStatementInteraction1,
  type TCapabilityStatementInteraction1,
} from './CapabilityStatementInteraction1'
import {
  CapabilityStatementSearchParam,
  type TCapabilityStatementSearchParam,
} from './CapabilityStatementSearchParam'
import {
  CapabilityStatementOperation,
  type TCapabilityStatementOperation,
} from './CapabilityStatementOperation'
import { Canonical, type TCanonical } from './Canonical'

export type TCapabilityStatementRest = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  mode?: TCode
  _mode?: TElement
  documentation?: string
  _documentation?: TElement
  security?: TCapabilityStatementSecurity
  resource?: Array<TCapabilityStatementResource>
  interaction?: Array<TCapabilityStatementInteraction1>
  searchParam?: Array<TCapabilityStatementSearchParam>
  operation?: Array<TCapabilityStatementOperation>
  compartment?: Array<TCanonical>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICapabilityStatementRest
  extends z.ZodType<TCapabilityStatementRest> {
  get typeName(): 'CapabilityStatementRest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCapabilityStatementRest = z.lazy(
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
        mode: Code.optional(),
        _mode: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        security: CapabilityStatementSecurity.optional(),
        resource: z
          .array(CapabilityStatementResource)
          .describe(
            'A specification of the restful capabilities of the solution for a specific resource type.'
          )
          .optional(),
        interaction: z
          .array(CapabilityStatementInteraction1)
          .describe(
            'A specification of restful operations supported by the system.'
          )
          .optional(),
        searchParam: z
          .array(CapabilityStatementSearchParam)
          .describe(
            'Search parameters that are supported for searching all resources for implementations to support and/or make use of - either references to ones defined in the specification, or additional ones defined for/by the implementation.'
          )
          .optional(),
        operation: z
          .array(CapabilityStatementOperation)
          .describe(
            'Definition of an operation or a named query together with its parameters and their meaning and type.'
          )
          .optional(),
        compartment: z
          .array(Canonical)
          .describe(
            'An absolute URI which is a reference to the definition of a compartment that the system supports. The reference is to a CompartmentDefinition resource by its canonical URL .'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A Capability Statement documents a set of capabilities (behaviors) of a FHIR Server for a particular version of FHIR that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const CapabilityStatementRest =
  ZCapabilityStatementRest as unknown as ICapabilityStatementRest

Object.defineProperty(CapabilityStatementRest, 'typeName', {
  get: () => 'CapabilityStatementRest',
  enumerable: true,
  configurable: true,
})
