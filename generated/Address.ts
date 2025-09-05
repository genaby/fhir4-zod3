import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'

export type TAddress = {
  id?: string
  extension?: Array<TExtension>
  use?: 'home' | 'work' | 'temp' | 'old' | 'billing'
  _use?: TElement
  type?: 'postal' | 'physical' | 'both'
  _type?: TElement
  text?: string
  _text?: TElement
  line?: Array<string>
  _line?: Array<TElement>
  city?: string
  _city?: TElement
  district?: string
  _district?: TElement
  state?: string
  _state?: TElement
  postalCode?: string
  _postalCode?: TElement
  country?: string
  _country?: TElement
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAddress extends z.ZodType<TAddress> {
  get typeName(): 'Address'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAddress = z.lazy(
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
        use: z
          .enum(['home', 'work', 'temp', 'old', 'billing'])
          .describe('The purpose of this address.')
          .optional(),
        _use: Element.optional(),
        type: z
          .enum(['postal', 'physical', 'both'])
          .describe(
            'Distinguishes between physical addresses (those you can visit) and mailing addresses (e.g. PO Boxes and care-of addresses). Most addresses are both.'
          )
          .optional(),
        _type: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        line: z
          .array(z.string())
          .describe(
            'This component contains the house number, apartment number, street name, street direction,  P.O. Box number, delivery hints, and similar address information.'
          )
          .optional(),
        _line: z.array(Element).describe('Extensions for line').optional(),
        city: z.string().optional(),
        _city: Element.optional(),
        district: z.string().optional(),
        _district: Element.optional(),
        state: z.string().optional(),
        _state: Element.optional(),
        postalCode: z.string().optional(),
        _postalCode: Element.optional(),
        country: z.string().optional(),
        _country: Element.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'An address expressed using postal conventions (as opposed to GPS or other location definition formats).  This data type may be used to convey addresses for use in delivering mail as well as for visiting locations which might not be valid for mail delivery.  There are a variety of postal address formats defined around the world.'
      )
  )
)
export const Address = ZAddress as unknown as IAddress

Object.defineProperty(Address, 'typeName', {
  get: () => 'Address',
  enumerable: true,
  configurable: true,
})
