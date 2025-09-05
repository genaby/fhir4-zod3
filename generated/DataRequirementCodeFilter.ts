import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'
import { Coding, type TCoding } from './Coding'

export type TDataRequirementCodeFilter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  path?: string
  _path?: TElement
  searchParam?: string
  _searchParam?: TElement
  valueSet?: TCanonical
  code?: Array<TCoding>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDataRequirementCodeFilter
  extends z.ZodType<TDataRequirementCodeFilter> {
  get typeName(): 'DataRequirementCodeFilter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDataRequirementCodeFilter = z.lazy(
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
        path: z.string().optional(),
        _path: Element.optional(),
        searchParam: z.string().optional(),
        _searchParam: Element.optional(),
        valueSet: Canonical.optional(),
        code: z
          .array(Coding)
          .describe(
            'The codes for the code filter. If values are given, the filter will return only those data items for which the code-valued attribute specified by the path has a value that is one of the specified codes. If codes are specified in addition to a value set, the filter returns items matching a code in the value set or one of the specified codes.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes a required data item for evaluation in terms of the type of data, and optional code or date-based filters of the data.'
      )
  )
)
export const DataRequirementCodeFilter =
  ZDataRequirementCodeFilter as unknown as IDataRequirementCodeFilter

Object.defineProperty(DataRequirementCodeFilter, 'typeName', {
  get: () => 'DataRequirementCodeFilter',
  enumerable: true,
  configurable: true,
})
