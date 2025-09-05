import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Range, type TRange } from './Range'
import { Quantity, type TQuantity } from './Quantity'
import { Ratio, type TRatio } from './Ratio'

export type TDosageDoseAndRate = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  doseRange?: TRange
  doseQuantity?: TQuantity
  rateRatio?: TRatio
  rateRange?: TRange
  rateQuantity?: TQuantity
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDosageDoseAndRate extends z.ZodType<TDosageDoseAndRate> {
  get typeName(): 'DosageDoseAndRate'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDosageDoseAndRate = z.lazy(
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
        type: CodeableConcept.optional(),
        doseRange: Range.optional(),
        doseQuantity: Quantity.optional(),
        rateRatio: Ratio.optional(),
        rateRange: Range.optional(),
        rateQuantity: Quantity.optional(),
      })
      .passthrough()
      .describe(
        'Indicates how the medication is/was taken or should be taken by the patient.'
      )
  )
)
export const DosageDoseAndRate =
  ZDosageDoseAndRate as unknown as IDosageDoseAndRate

Object.defineProperty(DosageDoseAndRate, 'typeName', {
  get: () => 'DosageDoseAndRate',
  enumerable: true,
  configurable: true,
})
