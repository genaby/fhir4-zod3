import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'

export type TContactPoint = {
  id?: string
  extension?: Array<TExtension>
  system?: 'phone' | 'fax' | 'email' | 'pager' | 'url' | 'sms' | 'other'
  _system?: TElement
  value?: string
  _value?: TElement
  use?: 'home' | 'work' | 'temp' | 'old' | 'mobile'
  _use?: TElement
  rank?: number
  _rank?: TElement
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContactPoint extends z.ZodType<TContactPoint> {
  get typeName(): 'ContactPoint'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContactPoint = z.lazy(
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
        system: z
          .enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other'])
          .describe(
            'Telecommunications form for contact point - what communications system is required to make use of the contact.'
          )
          .optional(),
        _system: Element.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
        use: z
          .enum(['home', 'work', 'temp', 'old', 'mobile'])
          .describe('Identifies the purpose for the contact point.')
          .optional(),
        _use: Element.optional(),
        rank: z.number().positive().optional(),
        _rank: Element.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'Details for all kinds of technology mediated contact points for a person or organization, including telephone, email, etc.'
      )
  )
)
export const ContactPoint = ZContactPoint as unknown as IContactPoint

Object.defineProperty(ContactPoint, 'typeName', {
  get: () => 'ContactPoint',
  enumerable: true,
  configurable: true,
})
