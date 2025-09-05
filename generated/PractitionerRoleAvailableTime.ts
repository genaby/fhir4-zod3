import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Time, type TTime } from './Time'

export type TPractitionerRoleAvailableTime = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  daysOfWeek?: Array<TCode>
  _daysOfWeek?: Array<TElement>
  allDay?: boolean
  _allDay?: TElement
  availableStartTime?: TTime
  _availableStartTime?: TElement
  availableEndTime?: TTime
  _availableEndTime?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPractitionerRoleAvailableTime
  extends z.ZodType<TPractitionerRoleAvailableTime> {
  get typeName(): 'PractitionerRoleAvailableTime'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPractitionerRoleAvailableTime = z.lazy(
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
        availableStartTime: Time.optional(),
        _availableStartTime: Element.optional(),
        availableEndTime: Time.optional(),
        _availableEndTime: Element.optional(),
      })
      .passthrough()
      .describe(
        'A specific set of Roles/Locations/specialties/services that a practitioner may perform at an organization for a period of time.'
      )
  )
)
export const PractitionerRoleAvailableTime =
  ZPractitionerRoleAvailableTime as unknown as IPractitionerRoleAvailableTime

Object.defineProperty(PractitionerRoleAvailableTime, 'typeName', {
  get: () => 'PractitionerRoleAvailableTime',
  enumerable: true,
  configurable: true,
})
