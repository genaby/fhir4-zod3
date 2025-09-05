import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { DateTime, type TDateTime } from './DateTime'
import { Element, type TElement } from './Element'
import { TimingRepeat, type TTimingRepeat } from './TimingRepeat'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TTiming = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  event?: Array<TDateTime>
  _event?: Array<TElement>
  repeat?: TTimingRepeat
  code?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITiming extends z.ZodType<TTiming> {
  get typeName(): 'Timing'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTiming = z.lazy(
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
        event: z
          .array(DateTime)
          .describe('Identifies specific times when the event occurs.')
          .optional(),
        _event: z.array(Element).describe('Extensions for event').optional(),
        repeat: TimingRepeat.optional(),
        code: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'Specifies an event that may occur multiple times. Timing schedules are used to record when things are planned, expected or requested to occur. The most common usage is in dosage instructions for medications. They are also used when planning care of various kinds, and may be used for reporting the schedule to which past regular activities were carried out.'
      )
  )
)
export const Timing = ZTiming as unknown as ITiming

Object.defineProperty(Timing, 'typeName', {
  get: () => 'Timing',
  enumerable: true,
  configurable: true,
})
