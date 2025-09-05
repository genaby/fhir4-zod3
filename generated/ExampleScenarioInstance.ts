import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import {
  ExampleScenarioVersion,
  type TExampleScenarioVersion,
} from './ExampleScenarioVersion'
import {
  ExampleScenarioContainedInstance,
  type TExampleScenarioContainedInstance,
} from './ExampleScenarioContainedInstance'

export type TExampleScenarioInstance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  resourceId?: string
  _resourceId?: TElement
  resourceType?: TCode
  _resourceType?: TElement
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  version?: Array<TExampleScenarioVersion>
  containedInstance?: Array<TExampleScenarioContainedInstance>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExampleScenarioInstance
  extends z.ZodType<TExampleScenarioInstance> {
  get typeName(): 'ExampleScenarioInstance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExampleScenarioInstance = z.lazy(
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
        resourceId: z.string().optional(),
        _resourceId: Element.optional(),
        resourceType: Code.optional(),
        _resourceType: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        version: z
          .array(ExampleScenarioVersion)
          .describe('A specific version of the resource.')
          .optional(),
        containedInstance: z
          .array(ExampleScenarioContainedInstance)
          .describe(
            'Resources contained in the instance (e.g. the observations contained in a bundle).'
          )
          .optional(),
      })
      .passthrough()
      .describe('Example of workflow instance.')
  )
)
export const ExampleScenarioInstance =
  ZExampleScenarioInstance as unknown as IExampleScenarioInstance

Object.defineProperty(ExampleScenarioInstance, 'typeName', {
  get: () => 'ExampleScenarioInstance',
  enumerable: true,
  configurable: true,
})
