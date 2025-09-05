import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'

export type TSubscriptionChannel = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  endpoint?: string
  _endpoint?: TElement
  payload?: TCode
  _payload?: TElement
  header?: Array<string>
  _header?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubscriptionChannel extends z.ZodType<TSubscriptionChannel> {
  get typeName(): 'SubscriptionChannel'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubscriptionChannel = z.lazy(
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
        endpoint: z.string().url().optional(),
        _endpoint: Element.optional(),
        payload: Code.optional(),
        _payload: Element.optional(),
        header: z
          .array(z.string())
          .describe(
            'Additional headers / information to send as part of the notification.'
          )
          .optional(),
        _header: z.array(Element).describe('Extensions for header').optional(),
      })
      .passthrough()
      .describe(
        'The subscription resource is used to define a push-based subscription from a server to another system. Once a subscription is registered with the server, the server checks every resource that is created or updated, and if the resource matches the given criteria, it sends a message on the defined "channel" so that another system can take an appropriate action.'
      )
  )
)
export const SubscriptionChannel =
  ZSubscriptionChannel as unknown as ISubscriptionChannel

Object.defineProperty(SubscriptionChannel, 'typeName', {
  get: () => 'SubscriptionChannel',
  enumerable: true,
  configurable: true,
})
