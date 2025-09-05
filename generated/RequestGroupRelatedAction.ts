import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Duration, type TDuration } from './Duration'
import { Range, type TRange } from './Range'

export type TRequestGroupRelatedAction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  actionId?: TId
  _actionId?: TElement
  relationship?: TCode
  _relationship?: TElement
  offsetDuration?: TDuration
  offsetRange?: TRange
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRequestGroupRelatedAction
  extends z.ZodType<TRequestGroupRelatedAction> {
  get typeName(): 'RequestGroupRelatedAction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRequestGroupRelatedAction = z.lazy(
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
        actionId: Id.optional(),
        _actionId: Element.optional(),
        relationship: Code.optional(),
        _relationship: Element.optional(),
        offsetDuration: Duration.optional(),
        offsetRange: Range.optional(),
      })
      .passthrough()
      .describe(
        'A group of related requests that can be used to capture intended activities that have inter-dependencies such as "give this medication after that one".'
      )
  )
)
export const RequestGroupRelatedAction =
  ZRequestGroupRelatedAction as unknown as IRequestGroupRelatedAction

Object.defineProperty(RequestGroupRelatedAction, 'typeName', {
  get: () => 'RequestGroupRelatedAction',
  enumerable: true,
  configurable: true,
})
