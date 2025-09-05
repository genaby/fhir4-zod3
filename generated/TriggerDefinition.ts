import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Timing, type TTiming } from './Timing'
import { Reference, type TReference } from './Reference'
import { DataRequirement, type TDataRequirement } from './DataRequirement'
import { Expression, type TExpression } from './Expression'

export type TTriggerDefinition = {
  id?: string
  extension?: Array<TExtension>
  type?:
    | 'named-event'
    | 'periodic'
    | 'data-changed'
    | 'data-added'
    | 'data-modified'
    | 'data-removed'
    | 'data-accessed'
    | 'data-access-ended'
  _type?: TElement
  name?: string
  _name?: TElement
  timingTiming?: TTiming
  timingReference?: TReference
  timingDate?: string
  _timingDate?: TElement
  timingDateTime?: string
  _timingDateTime?: TElement
  data?: Array<TDataRequirement>
  condition?: TExpression
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITriggerDefinition extends z.ZodType<TTriggerDefinition> {
  get typeName(): 'TriggerDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTriggerDefinition = z.lazy(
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
        type: z
          .enum([
            'named-event',
            'periodic',
            'data-changed',
            'data-added',
            'data-modified',
            'data-removed',
            'data-accessed',
            'data-access-ended',
          ])
          .describe('The type of triggering event.')
          .optional(),
        _type: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        timingTiming: Timing.optional(),
        timingReference: Reference.optional(),
        timingDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe('The timing of the event (if this is a periodic trigger).')
          .optional(),
        _timingDate: Element.optional(),
        timingDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The timing of the event (if this is a periodic trigger).')
          .optional(),
        _timingDateTime: Element.optional(),
        data: z
          .array(DataRequirement)
          .describe(
            'The triggering data of the event (if this is a data trigger). If more than one data is requirement is specified, then all the data requirements must be true.'
          )
          .optional(),
        condition: Expression.optional(),
      })
      .passthrough()
      .describe(
        'A description of a triggering event. Triggering events can be named events, data events, or periodic, as determined by the type element.'
      )
  )
)
export const TriggerDefinition =
  ZTriggerDefinition as unknown as ITriggerDefinition

Object.defineProperty(TriggerDefinition, 'typeName', {
  get: () => 'TriggerDefinition',
  enumerable: true,
  configurable: true,
})
