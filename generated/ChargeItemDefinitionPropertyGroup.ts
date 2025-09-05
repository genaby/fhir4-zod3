import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  ChargeItemDefinitionApplicability,
  type TChargeItemDefinitionApplicability,
} from './ChargeItemDefinitionApplicability'
import {
  ChargeItemDefinitionPriceComponent,
  type TChargeItemDefinitionPriceComponent,
} from './ChargeItemDefinitionPriceComponent'

export type TChargeItemDefinitionPropertyGroup = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  applicability?: Array<TChargeItemDefinitionApplicability>
  priceComponent?: Array<TChargeItemDefinitionPriceComponent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IChargeItemDefinitionPropertyGroup
  extends z.ZodType<TChargeItemDefinitionPropertyGroup> {
  get typeName(): 'ChargeItemDefinitionPropertyGroup'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZChargeItemDefinitionPropertyGroup = z.lazy(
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
        applicability: z
          .array(ChargeItemDefinitionApplicability)
          .describe(
            'Expressions that describe applicability criteria for the priceComponent.'
          )
          .optional(),
        priceComponent: z
          .array(ChargeItemDefinitionPriceComponent)
          .describe(
            'The price for a ChargeItem may be calculated as a base price with surcharges/deductions that apply in certain conditions. A ChargeItemDefinition resource that defines the prices, factors and conditions that apply to a billing code is currently under development. The priceComponent element can be used to offer transparency to the recipient of the Invoice of how the prices have been calculated.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The ChargeItemDefinition resource provides the properties that apply to the (billing) codes necessary to calculate costs and prices. The properties may differ largely depending on type and realm, therefore this resource gives only a rough structure and requires profiling for each type of billing code system.'
      )
  )
)
export const ChargeItemDefinitionPropertyGroup =
  ZChargeItemDefinitionPropertyGroup as unknown as IChargeItemDefinitionPropertyGroup

Object.defineProperty(ChargeItemDefinitionPropertyGroup, 'typeName', {
  get: () => 'ChargeItemDefinitionPropertyGroup',
  enumerable: true,
  configurable: true,
})
