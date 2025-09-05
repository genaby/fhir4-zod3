import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import { Ratio, type TRatio } from './Ratio'

export type TMedicationIngredient = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  itemCodeableConcept?: TCodeableConcept
  itemReference?: TReference
  isActive?: boolean
  _isActive?: TElement
  strength?: TRatio
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationIngredient
  extends z.ZodType<TMedicationIngredient> {
  get typeName(): 'MedicationIngredient'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationIngredient = z.lazy(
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
        itemCodeableConcept: CodeableConcept.optional(),
        itemReference: Reference.optional(),
        isActive: z.boolean().optional(),
        _isActive: Element.optional(),
        strength: Ratio.optional(),
      })
      .passthrough()
      .describe(
        'This resource is primarily used for the identification and definition of a medication for the purposes of prescribing, dispensing, and administering a medication as well as for making statements about medication use.'
      )
  )
)
export const MedicationIngredient =
  ZMedicationIngredient as unknown as IMedicationIngredient

Object.defineProperty(MedicationIngredient, 'typeName', {
  get: () => 'MedicationIngredient',
  enumerable: true,
  configurable: true,
})
