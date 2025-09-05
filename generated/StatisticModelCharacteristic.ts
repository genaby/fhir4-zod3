import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { StatisticVariable, type TStatisticVariable } from './StatisticVariable'

export type TStatisticModelCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  value?: TQuantity
  variable?: Array<TStatisticVariable>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStatisticModelCharacteristic
  extends z.ZodType<TStatisticModelCharacteristic> {
  get typeName(): 'StatisticModelCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStatisticModelCharacteristic = z.lazy(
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
        code: CodeableConcept,
        value: Quantity.optional(),
        variable: z
          .array(StatisticVariable)
          .describe('A variable adjusted for in the adjusted analysis.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A fact or piece of data from a  study of a large quantity of numerical data.  A mathematical or quantified characteristic of a group of observations.'
      )
  )
)
export const StatisticModelCharacteristic =
  ZStatisticModelCharacteristic as unknown as IStatisticModelCharacteristic

Object.defineProperty(StatisticModelCharacteristic, 'typeName', {
  get: () => 'StatisticModelCharacteristic',
  enumerable: true,
  configurable: true,
})
