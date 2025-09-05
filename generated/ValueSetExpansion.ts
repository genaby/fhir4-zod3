import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'
import { ValueSetParameter, type TValueSetParameter } from './ValueSetParameter'
import { ValueSetContains, type TValueSetContains } from './ValueSetContains'

export type TValueSetExpansion = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TUri
  _identifier?: TElement
  timestamp?: TDateTime
  _timestamp?: TElement
  total?: number
  _total?: TElement
  offset?: number
  _offset?: TElement
  parameter?: Array<TValueSetParameter>
  contains?: Array<TValueSetContains>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetExpansion extends z.ZodType<TValueSetExpansion> {
  get typeName(): 'ValueSetExpansion'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetExpansion = z.lazy(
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
        identifier: Uri.optional(),
        _identifier: Element.optional(),
        timestamp: DateTime.optional(),
        _timestamp: Element.optional(),
        total: z.number().int().optional(),
        _total: Element.optional(),
        offset: z.number().int().optional(),
        _offset: Element.optional(),
        parameter: z
          .array(ValueSetParameter)
          .describe(
            'A parameter that controlled the expansion process. These parameters may be used by users of expanded value sets to check whether the expansion is suitable for a particular purpose, or to pick the correct expansion.'
          )
          .optional(),
        contains: z
          .array(ValueSetContains)
          .describe('The codes that are contained in the value set expansion.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetExpansion =
  ZValueSetExpansion as unknown as IValueSetExpansion

Object.defineProperty(ValueSetExpansion, 'typeName', {
  get: () => 'ValueSetExpansion',
  enumerable: true,
  configurable: true,
})
