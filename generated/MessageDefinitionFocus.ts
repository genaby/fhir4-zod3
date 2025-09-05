import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TMessageDefinitionFocus = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  profile?: TCanonical
  min?: TUnsignedInt
  _min?: TElement
  max?: string
  _max?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMessageDefinitionFocus
  extends z.ZodType<TMessageDefinitionFocus> {
  get typeName(): 'MessageDefinitionFocus'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMessageDefinitionFocus = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        profile: Canonical.optional(),
        min: UnsignedInt.optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
      })
      .passthrough()
      .describe(
        'Defines the characteristics of a message that can be shared between systems, including the type of event that initiates the message, the content to be transmitted and what response(s), if any, are permitted.'
      )
  )
)
export const MessageDefinitionFocus =
  ZMessageDefinitionFocus as unknown as IMessageDefinitionFocus

Object.defineProperty(MessageDefinitionFocus, 'typeName', {
  get: () => 'MessageDefinitionFocus',
  enumerable: true,
  configurable: true,
})
