import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'

export type TTaskRestriction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  repetitions?: number
  _repetitions?: TElement
  period?: TPeriod
  recipient?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITaskRestriction extends z.ZodType<TTaskRestriction> {
  get typeName(): 'TaskRestriction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTaskRestriction = z.lazy(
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
        repetitions: z.number().positive().optional(),
        _repetitions: Element.optional(),
        period: Period.optional(),
        recipient: z
          .array(Reference)
          .describe(
            'For requests that are targeted to more than on potential recipient/target, for whom is fulfillment sought?'
          )
          .optional(),
      })
      .passthrough()
      .describe('A task to be performed.')
  )
)
export const TaskRestriction = ZTaskRestriction as unknown as ITaskRestriction

Object.defineProperty(TaskRestriction, 'typeName', {
  get: () => 'TaskRestriction',
  enumerable: true,
  configurable: true,
})
