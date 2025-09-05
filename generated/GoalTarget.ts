import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Element, type TElement } from './Element'
import { Ratio, type TRatio } from './Ratio'
import { Duration, type TDuration } from './Duration'

export type TGoalTarget = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  measure?: TCodeableConcept
  detailQuantity?: TQuantity
  detailRange?: TRange
  detailCodeableConcept?: TCodeableConcept
  detailString?: string
  _detailString?: TElement
  detailBoolean?: boolean
  _detailBoolean?: TElement
  detailInteger?: number
  _detailInteger?: TElement
  detailRatio?: TRatio
  dueDate?: string
  _dueDate?: TElement
  dueDuration?: TDuration
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGoalTarget extends z.ZodType<TGoalTarget> {
  get typeName(): 'GoalTarget'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGoalTarget = z.lazy(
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
        measure: CodeableConcept.optional(),
        detailQuantity: Quantity.optional(),
        detailRange: Range.optional(),
        detailCodeableConcept: CodeableConcept.optional(),
        detailString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The target value of the focus to be achieved to signify the fulfillment of the goal, e.g. 150 pounds, 7.0%. Either the high or low or both values of the range can be specified. When a low value is missing, it indicates that the goal is achieved at any focus value at or below the high value. Similarly, if the high value is missing, it indicates that the goal is achieved at any focus value at or above the low value.'
          )
          .optional(),
        _detailString: Element.optional(),
        detailBoolean: z
          .boolean()
          .describe(
            'The target value of the focus to be achieved to signify the fulfillment of the goal, e.g. 150 pounds, 7.0%. Either the high or low or both values of the range can be specified. When a low value is missing, it indicates that the goal is achieved at any focus value at or below the high value. Similarly, if the high value is missing, it indicates that the goal is achieved at any focus value at or above the low value.'
          )
          .optional(),
        _detailBoolean: Element.optional(),
        detailInteger: z
          .number()
          .describe(
            'The target value of the focus to be achieved to signify the fulfillment of the goal, e.g. 150 pounds, 7.0%. Either the high or low or both values of the range can be specified. When a low value is missing, it indicates that the goal is achieved at any focus value at or below the high value. Similarly, if the high value is missing, it indicates that the goal is achieved at any focus value at or above the low value.'
          )
          .optional(),
        _detailInteger: Element.optional(),
        detailRatio: Ratio.optional(),
        dueDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Indicates either the date or the duration after start by which the goal should be met.'
          )
          .optional(),
        _dueDate: Element.optional(),
        dueDuration: Duration.optional(),
      })
      .passthrough()
      .describe(
        'Describes the intended objective(s) for a patient, group or organization care, for example, weight loss, restoring an activity of daily living, obtaining herd immunity via immunization, meeting a process improvement objective, etc.'
      )
  )
)
export const GoalTarget = ZGoalTarget as unknown as IGoalTarget

Object.defineProperty(GoalTarget, 'typeName', {
  get: () => 'GoalTarget',
  enumerable: true,
  configurable: true,
})
