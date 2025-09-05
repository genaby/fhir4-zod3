import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'

export type TAppointmentParticipant = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: Array<TCodeableConcept>
  actor?: TReference
  required?: TCode
  _required?: TElement
  status?: TCode
  _status?: TElement
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAppointmentParticipant
  extends z.ZodType<TAppointmentParticipant> {
  get typeName(): 'AppointmentParticipant'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAppointmentParticipant = z.lazy(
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
        type: z
          .array(CodeableConcept)
          .describe('Role of participant in the appointment.')
          .optional(),
        actor: Reference.optional(),
        required: Code.optional(),
        _required: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        'A booking of a healthcare event among patient(s), practitioner(s), related person(s) and/or device(s) for a specific date/time. This may result in one or more Encounter(s).'
      )
  )
)
export const AppointmentParticipant =
  ZAppointmentParticipant as unknown as IAppointmentParticipant

Object.defineProperty(AppointmentParticipant, 'typeName', {
  get: () => 'AppointmentParticipant',
  enumerable: true,
  configurable: true,
})
