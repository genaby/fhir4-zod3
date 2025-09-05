import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  ImplementationGuideGrouping,
  type TImplementationGuideGrouping,
} from './ImplementationGuideGrouping'
import {
  ImplementationGuideResource,
  type TImplementationGuideResource,
} from './ImplementationGuideResource'
import {
  ImplementationGuidePage,
  type TImplementationGuidePage,
} from './ImplementationGuidePage'
import {
  ImplementationGuideParameter,
  type TImplementationGuideParameter,
} from './ImplementationGuideParameter'
import {
  ImplementationGuideTemplate,
  type TImplementationGuideTemplate,
} from './ImplementationGuideTemplate'

export type TImplementationGuideDefinition = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  grouping?: Array<TImplementationGuideGrouping>
  resource: Array<TImplementationGuideResource>
  page?: TImplementationGuidePage
  parameter?: Array<TImplementationGuideParameter>
  template?: Array<TImplementationGuideTemplate>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuideDefinition
  extends z.ZodType<TImplementationGuideDefinition> {
  get typeName(): 'ImplementationGuideDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuideDefinition = z.lazy(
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
        grouping: z
          .array(ImplementationGuideGrouping)
          .describe(
            'A logical group of resources. Logical groups can be used when building pages.'
          )
          .optional(),
        resource: z
          .array(ImplementationGuideResource)
          .describe(
            'A resource that is part of the implementation guide. Conformance resources (value set, structure definition, capability statements etc.) are obvious candidates for inclusion, but any kind of resource can be included as an example resource.'
          ),
        page: ImplementationGuidePage.optional(),
        parameter: z
          .array(ImplementationGuideParameter)
          .describe('Defines how IG is built by tools.')
          .optional(),
        template: z
          .array(ImplementationGuideTemplate)
          .describe('A template for building resources.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuideDefinition =
  ZImplementationGuideDefinition as unknown as IImplementationGuideDefinition

Object.defineProperty(ImplementationGuideDefinition, 'typeName', {
  get: () => 'ImplementationGuideDefinition',
  enumerable: true,
  configurable: true,
})
