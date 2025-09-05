import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Time, type TTime } from './Time'

export type TLocationHoursOfOperation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  daysOfWeek?: Array<TCode>
  _daysOfWeek?: Array<TElement>
  allDay?: boolean
  _allDay?: TElement
  openingTime?: TTime
  _openingTime?: TElement
  closingTime?: TTime
  _closingTime?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ILocationHoursOfOperation
  extends z.ZodType<TLocationHoursOfOperation> {
  get typeName(): 'LocationHoursOfOperation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZLocationHoursOfOperation = z.lazy(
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
        daysOfWeek: z
          .array(Code)
          .describe(
            'Indicates which days of the week are available between the start and end Times.'
          )
          .optional(),
        _daysOfWeek: z
          .array(Element)
          .describe('Extensions for daysOfWeek')
          .optional(),
        allDay: z.boolean().optional(),
        _allDay: Element.optional(),
        openingTime: Time.optional(),
        _openingTime: Element.optional(),
        closingTime: Time.optional(),
        _closingTime: Element.optional(),
      })
      .passthrough()
      .describe(
        'Details and position information for a physical place where services are provided and resources and participants may be stored, found, contained, or accommodated.'
      )
  )
)
export const LocationHoursOfOperation =
  ZLocationHoursOfOperation as unknown as ILocationHoursOfOperation

Object.defineProperty(LocationHoursOfOperation, 'typeName', {
  get: () => 'LocationHoursOfOperation',
  enumerable: true,
  configurable: true,
})
