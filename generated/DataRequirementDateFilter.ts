import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'
import { Duration, type TDuration } from './Duration'

export type TDataRequirementDateFilter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  path?: string
  _path?: TElement
  searchParam?: string
  _searchParam?: TElement
  valueDateTime?: string
  _valueDateTime?: TElement
  valuePeriod?: TPeriod
  valueDuration?: TDuration
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDataRequirementDateFilter
  extends z.ZodType<TDataRequirementDateFilter> {
  get typeName(): 'DataRequirementDateFilter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDataRequirementDateFilter = z.lazy(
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
        valueDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The value of the filter. If period is specified, the filter will return only those data items that fall within the bounds determined by the Period, inclusive of the period boundaries. If dateTime is specified, the filter will return only those data items that are equal to the specified dateTime. If a Duration is specified, the filter will return only those data items that fall within Duration before now.'
          )
          .optional(),
        _valueDateTime: Element.optional(),
        valuePeriod: Period.optional(),
        valueDuration: Duration.optional(),
      })
      .passthrough()
      .describe(
        'Describes a required data item for evaluation in terms of the type of data, and optional code or date-based filters of the data.'
      )
  )
)
export const DataRequirementDateFilter =
  ZDataRequirementDateFilter as unknown as IDataRequirementDateFilter

Object.defineProperty(DataRequirementDateFilter, 'typeName', {
  get: () => 'DataRequirementDateFilter',
  enumerable: true,
  configurable: true,
})
