import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TLinkageItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  resource: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ILinkageItem extends z.ZodType<TLinkageItem> {
  get typeName(): 'LinkageItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZLinkageItem = z.lazy(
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
        resource: Reference,
      })
      .passthrough()
      .describe(
        'Identifies two or more records (resource instances) that refer to the same real-world "occurrence".'
      )
  )
)
export const LinkageItem = ZLinkageItem as unknown as ILinkageItem

Object.defineProperty(LinkageItem, 'typeName', {
  get: () => 'LinkageItem',
  enumerable: true,
  configurable: true,
})
