import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Code, type TCode } from './Code'

export type TQuantity = {
  id?: string
  extension?: Array<TExtension>
  value?: number
  _value?: TElement
  comparator?: '<' | '<=' | '>=' | '>'
  _comparator?: TElement
  unit?: string
  _unit?: TElement
  system?: TUri
  _system?: TElement
  code?: TCode
  _code?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IQuantity extends z.ZodType<TQuantity> {
  get typeName(): 'Quantity'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZQuantity = z.lazy(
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
        comparator: z
          .enum(['<', '<=', '>=', '>'])
          .describe(
            'How the value should be understood and represented - whether the actual value is greater or less than the stated value due to measurement issues; e.g. if the comparator is "<" , then the real value is < stated value.'
          )
          .optional(),
        _comparator: Element.optional(),
        unit: z.string().optional(),
        _unit: Element.optional(),
        system: Uri.optional(),
        _system: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
      })
      .passthrough()
      .describe(
        'A measured amount (or an amount that can potentially be measured). Note that measured amounts include amounts that are not precisely quantified, including amounts involving arbitrary units and floating currencies.'
      )
  )
)
export const Quantity = ZQuantity as unknown as IQuantity

Object.defineProperty(Quantity, 'typeName', {
  get: () => 'Quantity',
  enumerable: true,
  configurable: true,
})
