import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  NutritionOrderOralDiet,
  type TNutritionOrderOralDiet,
} from './NutritionOrderOralDiet'
import {
  NutritionOrderSupplement,
  type TNutritionOrderSupplement,
} from './NutritionOrderSupplement'
import {
  NutritionOrderEnteralFormula,
  type TNutritionOrderEnteralFormula,
} from './NutritionOrderEnteralFormula'
import { Annotation, type TAnnotation } from './Annotation'

export type TNutritionOrder = {
  resourceType: 'NutritionOrder'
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
  identifier?: Array<TIdentifier>
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  instantiates?: Array<TUri>
  _instantiates?: Array<TElement>
  status?: TCode
  _status?: TElement
  intent?: TCode
  _intent?: TElement
  patient: TReference
  encounter?: TReference
  dateTime?: TDateTime
  _dateTime?: TElement
  orderer?: TReference
  allergyIntolerance?: Array<TReference>
  foodPreferenceModifier?: Array<TCodeableConcept>
  excludeFoodModifier?: Array<TCodeableConcept>
  oralDiet?: TNutritionOrderOralDiet
  supplement?: Array<TNutritionOrderSupplement>
  enteralFormula?: TNutritionOrderEnteralFormula
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INutritionOrder extends z.ZodType<TNutritionOrder> {
  get typeName(): 'NutritionOrder'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNutritionOrder = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('NutritionOrder')
          .describe('This is a NutritionOrder resource'),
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
        identifier: z
          .array(Identifier)
          .describe(
            'Identifiers assigned to this order by the order sender or by the order receiver.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this NutritionOrder.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this NutritionOrder.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        instantiates: z
          .array(Uri)
          .describe(
            'The URL pointing to a protocol, guideline, orderset or other definition that is adhered to in whole or in part by this NutritionOrder.'
          )
          .optional(),
        _instantiates: z
          .array(Element)
          .describe('Extensions for instantiates')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        patient: Reference,
        encounter: Reference.optional(),
        dateTime: DateTime.optional(),
        _dateTime: Element.optional(),
        orderer: Reference.optional(),
        allergyIntolerance: z
          .array(Reference)
          .describe(
            'A link to a record of allergies or intolerances  which should be included in the nutrition order.'
          )
          .optional(),
        foodPreferenceModifier: z
          .array(CodeableConcept)
          .describe(
            'This modifier is used to convey order-specific modifiers about the type of food that should be given. These can be derived from patient allergies, intolerances, or preferences such as Halal, Vegan or Kosher. This modifier applies to the entire nutrition order inclusive of the oral diet, nutritional supplements and enteral formula feedings.'
          )
          .optional(),
        excludeFoodModifier: z
          .array(CodeableConcept)
          .describe(
            'This modifier is used to convey Order-specific modifier about the type of oral food or oral fluids that should not be given. These can be derived from patient allergies, intolerances, or preferences such as No Red Meat, No Soy or No Wheat or  Gluten-Free.  While it should not be necessary to repeat allergy or intolerance information captured in the referenced AllergyIntolerance resource in the excludeFoodModifier, this element may be used to convey additional specificity related to foods that should be eliminated from the patient’s diet for any reason.  This modifier applies to the entire nutrition order inclusive of the oral diet, nutritional supplements and enteral formula feedings.'
          )
          .optional(),
        oralDiet: NutritionOrderOralDiet.optional(),
        supplement: z
          .array(NutritionOrderSupplement)
          .describe(
            "Oral nutritional products given in order to add further nutritional value to the patient's diet."
          )
          .optional(),
        enteralFormula: NutritionOrderEnteralFormula.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the {{title}} by the requester, performer, subject or other participants.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A request to supply a diet, formula feeding (enteral) or oral nutritional supplement to a patient/resident.'
      )
  )
)
export const NutritionOrder = ZNutritionOrder as unknown as INutritionOrder

Object.defineProperty(NutritionOrder, 'typeName', {
  get: () => 'NutritionOrder',
  enumerable: true,
  configurable: true,
})
