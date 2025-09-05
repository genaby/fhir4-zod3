import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Timing, type TTiming } from './Timing'
import {
  NutritionOrderNutrient,
  type TNutritionOrderNutrient,
} from './NutritionOrderNutrient'
import {
  NutritionOrderTexture,
  type TNutritionOrderTexture,
} from './NutritionOrderTexture'
import { Element, type TElement } from './Element'

export type TNutritionOrderOralDiet = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: Array<TCodeableConcept>
  schedule?: Array<TTiming>
  nutrient?: Array<TNutritionOrderNutrient>
  texture?: Array<TNutritionOrderTexture>
  fluidConsistencyType?: Array<TCodeableConcept>
  instruction?: string
  _instruction?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionOrderOralDiet
  extends z.ZodType<TNutritionOrderOralDiet> {
  get typeName(): 'NutritionOrderOralDiet'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionOrderOralDiet = z.lazy(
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
        type: z
          .array(CodeableConcept)
          .describe(
            'The kind of diet or dietary restriction such as fiber restricted diet or diabetic diet.'
          )
          .optional(),
        schedule: z
          .array(Timing)
          .describe(
            'The time period and frequency at which the diet should be given.  The diet should be given for the combination of all schedules if more than one schedule is present.'
          )
          .optional(),
        nutrient: z
          .array(NutritionOrderNutrient)
          .describe(
            'Class that defines the quantity and type of nutrient modifications (for example carbohydrate, fiber or sodium) required for the oral diet.'
          )
          .optional(),
        texture: z
          .array(NutritionOrderTexture)
          .describe(
            'Class that describes any texture modifications required for the patient to safely consume various types of solid foods.'
          )
          .optional(),
        fluidConsistencyType: z
          .array(CodeableConcept)
          .describe(
            'The required consistency (e.g. honey-thick, nectar-thick, thin, thickened.) of liquids or fluids served to the patient.'
          )
          .optional(),
        instruction: z.string().optional(),
        _instruction: Element.optional(),
      })
      .passthrough()
      .describe(
        'A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident.'
      )
  )
)
export const NutritionOrderOralDiet =
  ZNutritionOrderOralDiet as unknown as INutritionOrderOralDiet

Object.defineProperty(NutritionOrderOralDiet, 'typeName', {
  get: () => 'NutritionOrderOralDiet',
  enumerable: true,
  configurable: true,
})
