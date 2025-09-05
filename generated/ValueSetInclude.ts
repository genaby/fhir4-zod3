import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { ValueSetConcept, type TValueSetConcept } from './ValueSetConcept'
import { ValueSetFilter, type TValueSetFilter } from './ValueSetFilter'
import { Canonical, type TCanonical } from './Canonical'

export type TValueSetInclude = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  system?: TUri
  _system?: TElement
  version?: string
  _version?: TElement
  concept?: Array<TValueSetConcept>
  filter?: Array<TValueSetFilter>
  valueSet?: Array<TCanonical>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IValueSetInclude extends z.ZodType<TValueSetInclude> {
  get typeName(): 'ValueSetInclude'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZValueSetInclude = z.lazy(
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
        version: z.string().optional(),
        _version: Element.optional(),
        concept: z
          .array(ValueSetConcept)
          .describe('Specifies a concept to be included or excluded.')
          .optional(),
        filter: z
          .array(ValueSetFilter)
          .describe(
            'Select concepts by specify a matching criterion based on the properties (including relationships) defined by the system, or on filters defined by the system. If multiple filters are specified, they SHALL all be true.'
          )
          .optional(),
        valueSet: z
          .array(Canonical)
          .describe(
            'Selects the concepts found in this value set (based on its value set definition). This is an absolute URI that is a reference to ValueSet.url.  If multiple value sets are specified this includes the union of the contents of all of the referenced value sets.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A ValueSet resource instance specifies a set of codes drawn from one or more code systems, intended for use in a particular context. Value sets link between [CodeSystem](codesystem.html) definitions and their use in [coded elements](terminologies.html).'
      )
  )
)
export const ValueSetInclude = ZValueSetInclude as unknown as IValueSetInclude

Object.defineProperty(ValueSetInclude, 'typeName', {
  get: () => 'ValueSetInclude',
  enumerable: true,
  configurable: true,
})
