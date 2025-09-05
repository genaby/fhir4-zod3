import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'

export type TValueSetFilter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  property?: TCode
  _property?: TElement
  op?: TCode
  _op?: TElement
  value?: string
  _value?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetFilter extends z.ZodType<TValueSetFilter> {
  get typeName(): 'ValueSetFilter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetFilter = z.lazy(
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
        property: Code.optional(),
        _property: Element.optional(),
        op: Code.optional(),
        _op: Element.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetFilter = ZValueSetFilter as unknown as IValueSetFilter

Object.defineProperty(ValueSetFilter, 'typeName', {
  get: () => 'ValueSetFilter',
  enumerable: true,
  configurable: true,
})
