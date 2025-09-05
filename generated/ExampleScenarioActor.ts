import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'

export type TExampleScenarioActor = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  actorId?: string
  _actorId?: TElement
  type?: TCode
  _type?: TElement
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExampleScenarioActor
  extends z.ZodType<TExampleScenarioActor> {
  get typeName(): 'ExampleScenarioActor'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExampleScenarioActor = z.lazy(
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
        actorId: z.string().optional(),
        _actorId: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
      })
      .passthrough()
      .describe('Example of workflow instance.')
  )
)
export const ExampleScenarioActor =
  ZExampleScenarioActor as unknown as IExampleScenarioActor

Object.defineProperty(ExampleScenarioActor, 'typeName', {
  get: () => 'ExampleScenarioActor',
  enumerable: true,
  configurable: true,
})
