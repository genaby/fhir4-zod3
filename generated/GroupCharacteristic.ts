import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'

export type TGroupCharacteristic = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  valueCodeableConcept?: TCodeableConcept
  valueBoolean?: boolean
  _valueBoolean?: TElement
  valueQuantity?: TQuantity
  valueRange?: TRange
  valueReference?: TReference
  exclude?: boolean
  _exclude?: TElement
  period?: TPeriod
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGroupCharacteristic extends z.ZodType<TGroupCharacteristic> {
  get typeName(): 'GroupCharacteristic'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGroupCharacteristic = z.lazy(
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
        valueCodeableConcept: CodeableConcept.optional(),
        valueBoolean: z
          .boolean()
          .describe(
            "The value of the trait that holds (or does not hold - see 'exclude') for members of the group."
          )
          .optional(),
        _valueBoolean: Element.optional(),
        valueQuantity: Quantity.optional(),
        valueRange: Range.optional(),
        valueReference: Reference.optional(),
        exclude: z.boolean().optional(),
        _exclude: Element.optional(),
        period: Period.optional(),
      })
      .passthrough()
      .describe(
        "Represents a defined collection of entities that may be discussed or acted upon collectively but which are not expected to act collectively, and are not formally or legally recognized; i.e. a collection of entities that isn't an Organization."
      )
  )
)
export const GroupCharacteristic =
  ZGroupCharacteristic as unknown as IGroupCharacteristic

Object.defineProperty(GroupCharacteristic, 'typeName', {
  get: () => 'GroupCharacteristic',
  enumerable: true,
  configurable: true,
})
