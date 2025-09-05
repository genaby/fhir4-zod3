import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Quantity, type TQuantity } from './Quantity'
import { Element, type TElement } from './Element'

export type TPackagedProductDefinitionContainedItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  item?: Array<TCodeableReference>
  amountQuantity?: TQuantity
  amountInteger?: number
  _amountInteger?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPackagedProductDefinitionContainedItem
  extends z.ZodType<TPackagedProductDefinitionContainedItem> {
  get typeName(): 'PackagedProductDefinitionContainedItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPackagedProductDefinitionContainedItem = z.lazy(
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
        item: z
          .array(CodeableReference)
          .describe(
            'The actual item(s) of medication, as manufactured, or a device (typically, but not necessarily, a co-packaged one), or other medically related item (such as food, biologicals, raw materials, medical fluids, gases etc.), as contained in the package. This also allows another packaged product to be included, which is solely for the case where a package of other entire packages is wanted - such as a wholesale or distribution pack.'
          )
          .optional(),
        amountQuantity: Quantity.optional(),
        amountInteger: z
          .number()
          .describe('The number of this type of item within this packaging.')
          .optional(),
        _amountInteger: Element.optional(),
      })
      .passthrough()
      .describe('A medically related item or items, in a container or package.')
  )
)
export const PackagedProductDefinitionContainedItem =
  ZPackagedProductDefinitionContainedItem as unknown as IPackagedProductDefinitionContainedItem

Object.defineProperty(PackagedProductDefinitionContainedItem, 'typeName', {
  get: () => 'PackagedProductDefinitionContainedItem',
  enumerable: true,
  configurable: true,
})
