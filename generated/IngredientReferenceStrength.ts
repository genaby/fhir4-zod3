import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Ratio, type TRatio } from './Ratio'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TIngredientReferenceStrength = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  substance?: TCodeableReference
  strength: TRatio
  strengthHighLimit?: TRatio
  measurementPoint?: string
  _measurementPoint?: TElement
  country?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IIngredientReferenceStrength
  extends z.ZodType<TIngredientReferenceStrength> {
  get typeName(): 'IngredientReferenceStrength'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZIngredientReferenceStrength = z.lazy(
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
        substance: CodeableReference.optional(),
        strength: Ratio,
        strengthHighLimit: Ratio.optional(),
        measurementPoint: z.string().optional(),
        _measurementPoint: Element.optional(),
        country: z
          .array(CodeableConcept)
          .describe(
            'The country or countries for which the strength range applies.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'An ingredient of a manufactured item or pharmaceutical product.'
      )
  )
)
export const IngredientReferenceStrength =
  ZIngredientReferenceStrength as unknown as IIngredientReferenceStrength

Object.defineProperty(IngredientReferenceStrength, 'typeName', {
  get: () => 'IngredientReferenceStrength',
  enumerable: true,
  configurable: true,
})
