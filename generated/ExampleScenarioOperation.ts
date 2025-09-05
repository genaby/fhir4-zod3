import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import {
  ExampleScenarioContainedInstance,
  type TExampleScenarioContainedInstance,
} from './ExampleScenarioContainedInstance'

export type TExampleScenarioOperation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  number?: string
  _number?: TElement
  type?: string
  _type?: TElement
  name?: string
  _name?: TElement
  initiator?: string
  _initiator?: TElement
  receiver?: string
  _receiver?: TElement
  description?: string
  _description?: TElement
  initiatorActive?: boolean
  _initiatorActive?: TElement
  receiverActive?: boolean
  _receiverActive?: TElement
  request?: TExampleScenarioContainedInstance
  response?: TExampleScenarioContainedInstance
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExampleScenarioOperation
  extends z.ZodType<TExampleScenarioOperation> {
  get typeName(): 'ExampleScenarioOperation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExampleScenarioOperation = z.lazy(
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
        number: z.string().optional(),
        _number: Element.optional(),
        type: z.string().optional(),
        _type: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        initiator: z.string().optional(),
        _initiator: Element.optional(),
        receiver: z.string().optional(),
        _receiver: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        initiatorActive: z.boolean().optional(),
        _initiatorActive: Element.optional(),
        receiverActive: z.boolean().optional(),
        _receiverActive: Element.optional(),
        request: ExampleScenarioContainedInstance.optional(),
        response: ExampleScenarioContainedInstance.optional(),
      })
      .passthrough()
      .describe('Example of workflow instance.')
  )
)
export const ExampleScenarioOperation =
  ZExampleScenarioOperation as unknown as IExampleScenarioOperation

Object.defineProperty(ExampleScenarioOperation, 'typeName', {
  get: () => 'ExampleScenarioOperation',
  enumerable: true,
  configurable: true,
})
