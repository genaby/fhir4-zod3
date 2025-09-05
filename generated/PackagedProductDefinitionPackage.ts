import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { ProductShelfLife, type TProductShelfLife } from './ProductShelfLife'
import { Reference, type TReference } from './Reference'
import {
  PackagedProductDefinitionProperty,
  type TPackagedProductDefinitionProperty,
} from './PackagedProductDefinitionProperty'
import {
  PackagedProductDefinitionContainedItem,
  type TPackagedProductDefinitionContainedItem,
} from './PackagedProductDefinitionContainedItem'

export type TPackagedProductDefinitionPackage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  type?: TCodeableConcept
  quantity?: number
  _quantity?: TElement
  material?: Array<TCodeableConcept>
  alternateMaterial?: Array<TCodeableConcept>
  shelfLifeStorage?: Array<TProductShelfLife>
  manufacturer?: Array<TReference>
  property?: Array<TPackagedProductDefinitionProperty>
  containedItem?: Array<TPackagedProductDefinitionContainedItem>
  package?: Array<TPackagedProductDefinitionPackage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPackagedProductDefinitionPackage
  extends z.ZodType<TPackagedProductDefinitionPackage> {
  get typeName(): 'PackagedProductDefinitionPackage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPackagedProductDefinitionPackage = z.lazy(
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
        identifier: z
          .array(Identifier)
          .describe('Including possibly Data Carrier Identifier.')
          .optional(),
        type: CodeableConcept.optional(),
        quantity: z.number().int().optional(),
        _quantity: Element.optional(),
        material: z
          .array(CodeableConcept)
          .describe('Material type of the package item.')
          .optional(),
        alternateMaterial: z
          .array(CodeableConcept)
          .describe('A possible alternate material for the packaging.')
          .optional(),
        shelfLifeStorage: z
          .array(ProductShelfLife)
          .describe('Shelf Life and storage information.')
          .optional(),
        manufacturer: z
          .array(Reference)
          .describe(
            'Manufacturer of this package Item. When there are multiple it means these are all possible manufacturers.'
          )
          .optional(),
        property: z
          .array(PackagedProductDefinitionProperty)
          .describe('General characteristics of this item.')
          .optional(),
        containedItem: z
          .array(PackagedProductDefinitionContainedItem)
          .describe('The item(s) within the packaging.')
          .optional(),
        package: z
          .array(PackagedProductDefinitionPackage)
          .describe('Allows containers within containers.')
          .optional(),
      })
      .passthrough()
      .describe('A medically related item or items, in a container or package.')
  )
)
export const PackagedProductDefinitionPackage =
  ZPackagedProductDefinitionPackage as unknown as IPackagedProductDefinitionPackage

Object.defineProperty(PackagedProductDefinitionPackage, 'typeName', {
  get: () => 'PackagedProductDefinitionPackage',
  enumerable: true,
  configurable: true,
})
