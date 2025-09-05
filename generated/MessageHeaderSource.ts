import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { ContactPoint, type TContactPoint } from './ContactPoint'

export type TMessageHeaderSource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  software?: string
  _software?: TElement
  version?: string
  _version?: TElement
  contact?: TContactPoint
  endpoint?: string
  _endpoint?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMessageHeaderSource extends z.ZodType<TMessageHeaderSource> {
  get typeName(): 'MessageHeaderSource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMessageHeaderSource = z.lazy(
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
        name: z.string().optional(),
        _name: Element.optional(),
        software: z.string().optional(),
        _software: Element.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        contact: ContactPoint.optional(),
        endpoint: z.string().url().optional(),
        _endpoint: Element.optional(),
      })
      .passthrough()
      .describe(
        'The header for a message exchange that is either requesting or responding to an action.  The reference(s) that are the subject of the action as well as other information related to the action are typically transmitted in a bundle in which the MessageHeader resource instance is the first resource in the bundle.'
      )
  )
)
export const MessageHeaderSource =
  ZMessageHeaderSource as unknown as IMessageHeaderSource

Object.defineProperty(MessageHeaderSource, 'typeName', {
  get: () => 'MessageHeaderSource',
  enumerable: true,
  configurable: true,
})
