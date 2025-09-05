import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import {
  ValueSetDesignation,
  type TValueSetDesignation,
} from './ValueSetDesignation'

export type TValueSetContains = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  system?: TUri
  _system?: TElement
  abstract?: boolean
  _abstract?: TElement
  inactive?: boolean
  _inactive?: TElement
  version?: string
  _version?: TElement
  code?: TCode
  _code?: TElement
  display?: string
  _display?: TElement
  designation?: Array<TValueSetDesignation>
  contains?: Array<TValueSetContains>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetContains extends z.ZodType<TValueSetContains> {
  get typeName(): 'ValueSetContains'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetContains = z.lazy(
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
        system: Uri.optional(),
        _system: Element.optional(),
        abstract: z.boolean().optional(),
        _abstract: Element.optional(),
        inactive: z.boolean().optional(),
        _inactive: Element.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        designation: z
          .array(ValueSetDesignation)
          .describe(
            'Additional representations for this item - other languages, aliases, specialized purposes, used for particular purposes, etc. These are relevant when the conditions of the expansion do not fix to a single correct representation.'
          )
          .optional(),
        contains: z
          .array(ValueSetContains)
          .describe(
            'Other codes and entries contained under this entry in the hierarchy.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetContains =
  ZValueSetContains as unknown as IValueSetContains

Object.defineProperty(ValueSetContains, 'typeName', {
  get: () => 'ValueSetContains',
  enumerable: true,
  configurable: true,
})
