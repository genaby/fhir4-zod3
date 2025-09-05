import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Date, type TDate } from './Date'
import { Element, type TElement } from './Element'
import { ValueSetInclude, type TValueSetInclude } from './ValueSetInclude'

export type TValueSetCompose = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  lockedDate?: TDate
  _lockedDate?: TElement
  inactive?: boolean
  _inactive?: TElement
  include: Array<TValueSetInclude>
  exclude?: Array<TValueSetInclude>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetCompose extends z.ZodType<TValueSetCompose> {
  get typeName(): 'ValueSetCompose'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetCompose = z.lazy(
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
        lockedDate: Date.optional(),
        _lockedDate: Element.optional(),
        inactive: z.boolean().optional(),
        _inactive: Element.optional(),
        include: z
          .array(ValueSetInclude)
          .describe(
            'Include one or more codes from a code system or other value set(s).'
          ),
        exclude: z
          .array(ValueSetInclude)
          .describe(
            'Exclude one or more codes from the value set based on code system filters and/or other value sets.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetCompose = ZValueSetCompose as unknown as IValueSetCompose

Object.defineProperty(ValueSetCompose, 'typeName', {
  get: () => 'ValueSetCompose',
  enumerable: true,
  configurable: true,
})
