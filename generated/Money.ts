import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'

export type TMoney = {
  id?: string
  extension?: Array<TExtension>
  value?: number
  _value?: TElement
  currency?: TCode
  _currency?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMoney extends z.ZodType<TMoney> {
  get typeName(): 'Money'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMoney = z.lazy(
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
        value: z.number().optional(),
        _value: Element.optional(),
        currency: Code.optional(),
        _currency: Element.optional(),
      })
      .passthrough()
      .describe('An amount of economic utility in some recognized currency.')
  )
)
export const Money = ZMoney as unknown as IMoney

Object.defineProperty(Money, 'typeName', {
  get: () => 'Money',
  enumerable: true,
  configurable: true,
})
