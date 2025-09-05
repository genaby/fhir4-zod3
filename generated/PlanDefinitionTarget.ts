import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Duration, type TDuration } from './Duration'

export type TPlanDefinitionTarget = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  measure?: TCodeableConcept
  detailQuantity?: TQuantity
  detailRange?: TRange
  detailCodeableConcept?: TCodeableConcept
  due?: TDuration
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPlanDefinitionTarget
  extends z.ZodType<TPlanDefinitionTarget> {
  get typeName(): 'PlanDefinitionTarget'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPlanDefinitionTarget = z.lazy(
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
        measure: CodeableConcept.optional(),
        detailQuantity: Quantity.optional(),
        detailRange: Range.optional(),
        detailCodeableConcept: CodeableConcept.optional(),
        due: Duration.optional(),
      })
      .passthrough()
      .describe(
        'This resource allows for the definition of various types of plans as a sharable, consumable, and executable artifact. The resource is general enough to support the description of a broad range of clinical and non-clinical artifacts such as clinical decision support rules, order sets, protocols, and drug quality specifications.'
      )
  )
)
export const PlanDefinitionTarget =
  ZPlanDefinitionTarget as unknown as IPlanDefinitionTarget

Object.defineProperty(PlanDefinitionTarget, 'typeName', {
  get: () => 'PlanDefinitionTarget',
  enumerable: true,
  configurable: true,
})
