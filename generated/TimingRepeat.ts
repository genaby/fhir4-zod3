import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Duration, type TDuration } from './Duration'
import { Range, type TRange } from './Range'
import { Period, type TPeriod } from './Period'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Time, type TTime } from './Time'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TTimingRepeat = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  boundsDuration?: TDuration
  boundsRange?: TRange
  boundsPeriod?: TPeriod
  count?: number
  _count?: TElement
  countMax?: number
  _countMax?: TElement
  duration?: number
  _duration?: TElement
  durationMax?: number
  _durationMax?: TElement
  durationUnit?: 's' | 'min' | 'h' | 'd' | 'wk' | 'mo' | 'a'
  _durationUnit?: TElement
  frequency?: number
  _frequency?: TElement
  frequencyMax?: number
  _frequencyMax?: TElement
  period?: number
  _period?: TElement
  periodMax?: number
  _periodMax?: TElement
  periodUnit?: 's' | 'min' | 'h' | 'd' | 'wk' | 'mo' | 'a'
  _periodUnit?: TElement
  dayOfWeek?: Array<TCode>
  _dayOfWeek?: Array<TElement>
  timeOfDay?: Array<TTime>
  _timeOfDay?: Array<TElement>
  when?: Array<
    | 'MORN'
    | 'MORN.early'
    | 'MORN.late'
    | 'NOON'
    | 'AFT'
    | 'AFT.early'
    | 'AFT.late'
    | 'EVE'
    | 'EVE.early'
    | 'EVE.late'
    | 'NIGHT'
    | 'PHS'
    | 'HS'
    | 'WAKE'
    | 'C'
    | 'CM'
    | 'CD'
    | 'CV'
    | 'AC'
    | 'ACM'
    | 'ACD'
    | 'ACV'
    | 'PC'
    | 'PCM'
    | 'PCD'
    | 'PCV'
  >
  _when?: Array<TElement>
  offset?: TUnsignedInt
  _offset?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITimingRepeat extends z.ZodType<TTimingRepeat> {
  get typeName(): 'TimingRepeat'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTimingRepeat = z.lazy(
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
        boundsDuration: Duration.optional(),
        boundsRange: Range.optional(),
        boundsPeriod: Period.optional(),
        count: z.number().positive().optional(),
        _count: Element.optional(),
        countMax: z.number().positive().optional(),
        _countMax: Element.optional(),
        duration: z.number().optional(),
        _duration: Element.optional(),
        durationMax: z.number().optional(),
        _durationMax: Element.optional(),
        durationUnit: z
          .enum(['s', 'min', 'h', 'd', 'wk', 'mo', 'a'])
          .describe('The units of time for the duration, in UCUM units.')
          .optional(),
        _durationUnit: Element.optional(),
        frequency: z.number().positive().optional(),
        _frequency: Element.optional(),
        frequencyMax: z.number().positive().optional(),
        _frequencyMax: Element.optional(),
        period: z.number().optional(),
        _period: Element.optional(),
        periodMax: z.number().optional(),
        _periodMax: Element.optional(),
        periodUnit: z
          .enum(['s', 'min', 'h', 'd', 'wk', 'mo', 'a'])
          .describe('The units of time for the period in UCUM units.')
          .optional(),
        _periodUnit: Element.optional(),
        dayOfWeek: z
          .array(Code)
          .describe(
            'If one or more days of week is provided, then the action happens only on the specified day(s).'
          )
          .optional(),
        _dayOfWeek: z
          .array(Element)
          .describe('Extensions for dayOfWeek')
          .optional(),
        timeOfDay: z
          .array(Time)
          .describe('Specified time of day for action to take place.')
          .optional(),
        _timeOfDay: z
          .array(Element)
          .describe('Extensions for timeOfDay')
          .optional(),
        when: z
          .array(
            z.enum([
              'MORN',
              'MORN.early',
              'MORN.late',
              'NOON',
              'AFT',
              'AFT.early',
              'AFT.late',
              'EVE',
              'EVE.early',
              'EVE.late',
              'NIGHT',
              'PHS',
              'HS',
              'WAKE',
              'C',
              'CM',
              'CD',
              'CV',
              'AC',
              'ACM',
              'ACD',
              'ACV',
              'PC',
              'PCM',
              'PCD',
              'PCV',
            ])
          )
          .describe(
            'An approximate time period during the day, potentially linked to an event of daily living that indicates when the action should occur.'
          )
          .optional(),
        _when: z.array(Element).describe('Extensions for when').optional(),
        offset: UnsignedInt.optional(),
        _offset: Element.optional(),
      })
      .passthrough()
      .describe(
        'Specifies an event that may occur multiple times. Timing schedules are used to record when things are planned, expected or requested to occur. The most common usage is in dosage instructions for medications. They are also used when planning care of various kinds, and may be used for reporting the schedule to which past regular activities were carried out.'
      )
  )
)
export const TimingRepeat = ZTimingRepeat as unknown as ITimingRepeat

Object.defineProperty(TimingRepeat, 'typeName', {
  get: () => 'TimingRepeat',
  enumerable: true,
  configurable: true,
})
