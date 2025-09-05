import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import {
  NutritionProductNutrient,
  type TNutritionProductNutrient,
} from './NutritionProductNutrient'
import {
  NutritionProductIngredient,
  type TNutritionProductIngredient,
} from './NutritionProductIngredient'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import {
  NutritionProductProductCharacteristic,
  type TNutritionProductProductCharacteristic,
} from './NutritionProductProductCharacteristic'
import {
  NutritionProductInstance,
  type TNutritionProductInstance,
} from './NutritionProductInstance'
import { Annotation, type TAnnotation } from './Annotation'

export type TNutritionProduct = {
  resourceType: 'NutritionProduct'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  status?: TCode
  _status?: TElement
  category?: Array<TCodeableConcept>
  code?: TCodeableConcept
  manufacturer?: Array<TReference>
  nutrient?: Array<TNutritionProductNutrient>
  ingredient?: Array<TNutritionProductIngredient>
  knownAllergen?: Array<TCodeableReference>
  productCharacteristic?: Array<TNutritionProductProductCharacteristic>
  instance?: TNutritionProductInstance
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionProduct extends z.ZodType<TNutritionProduct> {
  get typeName(): 'NutritionProduct'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionProduct = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('NutritionProduct')
          .describe('This is a NutritionProduct resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Nutrition products can have different classifications - according to its nutritional properties, preparation methods, etc.'
          )
          .optional(),
        code: CodeableConcept.optional(),
        manufacturer: z
          .array(Reference)
          .describe(
            'The organisation (manufacturer, representative or legal authorisation holder) that is responsible for the device.'
          )
          .optional(),
        nutrient: z
          .array(NutritionProductNutrient)
          .describe(
            "The product's nutritional information expressed by the nutrients."
          )
          .optional(),
        ingredient: z
          .array(NutritionProductIngredient)
          .describe('Ingredients contained in this product.')
          .optional(),
        knownAllergen: z
          .array(CodeableReference)
          .describe(
            'Allergens that are known or suspected to be a part of this nutrition product.'
          )
          .optional(),
        productCharacteristic: z
          .array(NutritionProductProductCharacteristic)
          .describe(
            'Specifies descriptive properties of the nutrition product.'
          )
          .optional(),
        instance: NutritionProductInstance.optional(),
        note: z
          .array(Annotation)
          .describe('Comments made about the product.')
          .optional(),
      })
      .passthrough()
      .describe('A food or fluid product that is consumed by patients.')
  )
)
export const NutritionProduct =
  ZNutritionProduct as unknown as INutritionProduct

Object.defineProperty(NutritionProduct, 'typeName', {
  get: () => 'NutritionProduct',
  enumerable: true,
  configurable: true,
})
