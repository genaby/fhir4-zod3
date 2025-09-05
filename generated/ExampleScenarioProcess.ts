import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import {
  ExampleScenarioStep,
  type TExampleScenarioStep,
} from './ExampleScenarioStep'

export type TExampleScenarioProcess = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  title?: string
  _title?: TElement
  description?: string
  _description?: TElement
  preConditions?: string
  _preConditions?: TElement
  postConditions?: string
  _postConditions?: TElement
  step?: Array<TExampleScenarioStep>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExampleScenarioProcess
  extends z.ZodType<TExampleScenarioProcess> {
  get typeName(): 'ExampleScenarioProcess'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExampleScenarioProcess = z.lazy(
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
        title: z.string().optional(),
        _title: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        preConditions: z.string().optional(),
        _preConditions: Element.optional(),
        postConditions: z.string().optional(),
        _postConditions: Element.optional(),
        step: z
          .array(ExampleScenarioStep)
          .describe('Each step of the process.')
          .optional(),
      })
      .passthrough()
      .describe('Example of workflow instance.')
  )
)
export const ExampleScenarioProcess =
  ZExampleScenarioProcess as unknown as IExampleScenarioProcess

Object.defineProperty(ExampleScenarioProcess, 'typeName', {
  get: () => 'ExampleScenarioProcess',
  enumerable: true,
  configurable: true,
})
