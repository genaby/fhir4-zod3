import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Ratio, type TRatio } from './Ratio'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  IngredientReferenceStrength,
  type TIngredientReferenceStrength,
} from './IngredientReferenceStrength'

export type TIngredientStrength = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  presentation?: TRatio
  presentationHighLimit?: TRatio
  presentationText?: string
  _presentationText?: TElement
  concentration?: TRatio
  concentrationHighLimit?: TRatio
  concentrationText?: string
  _concentrationText?: TElement
  measurementPoint?: string
  _measurementPoint?: TElement
  country?: Array<TCodeableConcept>
  referenceStrength?: Array<TIngredientReferenceStrength>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IIngredientStrength extends z.ZodType<TIngredientStrength> {
  get typeName(): 'IngredientStrength'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZIngredientStrength = z.lazy(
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
        presentation: Ratio.optional(),
        presentationHighLimit: Ratio.optional(),
        presentationText: z.string().optional(),
        _presentationText: Element.optional(),
        concentration: Ratio.optional(),
        concentrationHighLimit: Ratio.optional(),
        concentrationText: z.string().optional(),
        _concentrationText: Element.optional(),
        measurementPoint: z.string().optional(),
        _measurementPoint: Element.optional(),
        country: z
          .array(CodeableConcept)
          .describe(
            'The country or countries for which the strength range applies.'
          )
          .optional(),
        referenceStrength: z
          .array(IngredientReferenceStrength)
          .describe('Strength expressed in terms of a reference substance.')
          .optional(),
      })
      .passthrough()
      .describe(
        'An ingredient of a manufactured item or pharmaceutical product.'
      )
  )
)
export const IngredientStrength =
  ZIngredientStrength as unknown as IIngredientStrength

Object.defineProperty(IngredientStrength, 'typeName', {
  get: () => 'IngredientStrength',
  enumerable: true,
  configurable: true,
})
