import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { ContactPoint, type TContactPoint } from './ContactPoint'

export type TContactDetail = {
  id?: string
  extension?: Array<TExtension>
  name?: string
  _name?: TElement
  telecom?: Array<TContactPoint>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContactDetail extends z.ZodType<TContactDetail> {
  get typeName(): 'ContactDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContactDetail = z.lazy(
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
        name: z.string().optional(),
        _name: Element.optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'The contact details for the individual (if a name was provided) or the organization.'
          )
          .optional(),
      })
      .passthrough()
      .describe('Specifies contact information for a person or organization.')
  )
)
export const ContactDetail = ZContactDetail as unknown as IContactDetail

Object.defineProperty(ContactDetail, 'typeName', {
  get: () => 'ContactDetail',
  enumerable: true,
  configurable: true,
})
