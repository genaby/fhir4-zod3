import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import {
  NutritionOrderAdministration,
  type TNutritionOrderAdministration,
} from './NutritionOrderAdministration'

export type TNutritionOrderEnteralFormula = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  baseFormulaType?: TCodeableConcept
  baseFormulaProductName?: string
  _baseFormulaProductName?: TElement
  additiveType?: TCodeableConcept
  additiveProductName?: string
  _additiveProductName?: TElement
  caloricDensity?: TQuantity
  routeofAdministration?: TCodeableConcept
  administration?: Array<TNutritionOrderAdministration>
  maxVolumeToDeliver?: TQuantity
  administrationInstruction?: string
  _administrationInstruction?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionOrderEnteralFormula
  extends z.ZodType<TNutritionOrderEnteralFormula> {
  get typeName(): 'NutritionOrderEnteralFormula'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionOrderEnteralFormula = z.lazy(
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
        baseFormulaType: CodeableConcept.optional(),
        baseFormulaProductName: z.string().optional(),
        _baseFormulaProductName: Element.optional(),
        additiveType: CodeableConcept.optional(),
        additiveProductName: z.string().optional(),
        _additiveProductName: Element.optional(),
        caloricDensity: Quantity.optional(),
        routeofAdministration: CodeableConcept.optional(),
        administration: z
          .array(NutritionOrderAdministration)
          .describe(
            'Formula administration instructions as structured data.  This repeating structure allows for changing the administration rate or volume over time for both bolus and continuous feeding.  An example of this would be an instruction to increase the rate of continuous feeding every 2 hours.'
          )
          .optional(),
        maxVolumeToDeliver: Quantity.optional(),
        administrationInstruction: z.string().optional(),
        _administrationInstruction: Element.optional(),
      })
      .passthrough()
      .describe(
        'A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident.'
      )
  )
)
export const NutritionOrderEnteralFormula =
  ZNutritionOrderEnteralFormula as unknown as INutritionOrderEnteralFormula

Object.defineProperty(NutritionOrderEnteralFormula, 'typeName', {
  get: () => 'NutritionOrderEnteralFormula',
  enumerable: true,
  configurable: true,
})
