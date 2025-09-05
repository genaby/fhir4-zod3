import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Quantity, type TQuantity } from './Quantity'
import { Identifier, type TIdentifier } from './Identifier'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'

export type TNutritionProductInstance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  quantity?: TQuantity
  identifier?: Array<TIdentifier>
  lotNumber?: string
  _lotNumber?: TElement
  expiry?: TDateTime
  _expiry?: TElement
  useBy?: TDateTime
  _useBy?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionProductInstance
  extends z.ZodType<TNutritionProductInstance> {
  get typeName(): 'NutritionProductInstance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionProductInstance = z.lazy(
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
        quantity: Quantity.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'The identifier for the physical instance, typically a serial number.'
          )
          .optional(),
        lotNumber: z.string().optional(),
        _lotNumber: Element.optional(),
        expiry: DateTime.optional(),
        _expiry: Element.optional(),
        useBy: DateTime.optional(),
        _useBy: Element.optional(),
      })
      .passthrough()
      .describe('A food or fluid product that is consumed by patients.')
  )
)
export const NutritionProductInstance =
  ZNutritionProductInstance as unknown as INutritionProductInstance

Object.defineProperty(NutritionProductInstance, 'typeName', {
  get: () => 'NutritionProductInstance',
  enumerable: true,
  configurable: true,
})
