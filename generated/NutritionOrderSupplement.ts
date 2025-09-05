import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Timing, type TTiming } from './Timing'
import { Quantity, type TQuantity } from './Quantity'

export type TNutritionOrderSupplement = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  productName?: string
  _productName?: TElement
  schedule?: Array<TTiming>
  quantity?: TQuantity
  instruction?: string
  _instruction?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionOrderSupplement
  extends z.ZodType<TNutritionOrderSupplement> {
  get typeName(): 'NutritionOrderSupplement'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionOrderSupplement = z.lazy(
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
        type: CodeableConcept.optional(),
        productName: z.string().optional(),
        _productName: Element.optional(),
        schedule: z
          .array(Timing)
          .describe(
            'The time period and frequency at which the supplement(s) should be given.  The supplement should be given for the combination of all schedules if more than one schedule is present.'
          )
          .optional(),
        quantity: Quantity.optional(),
        instruction: z.string().optional(),
        _instruction: Element.optional(),
      })
      .passthrough()
      .describe(
        'A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident.'
      )
  )
)
export const NutritionOrderSupplement =
  ZNutritionOrderSupplement as unknown as INutritionOrderSupplement

Object.defineProperty(NutritionOrderSupplement, 'typeName', {
  get: () => 'NutritionOrderSupplement',
  enumerable: true,
  configurable: true,
})
