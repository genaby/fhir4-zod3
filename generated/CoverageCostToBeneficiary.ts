import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { CoverageException, type TCoverageException } from './CoverageException'

export type TCoverageCostToBeneficiary = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  valueQuantity?: TQuantity
  valueMoney?: TMoney
  exception?: Array<TCoverageException>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICoverageCostToBeneficiary
  extends z.ZodType<TCoverageCostToBeneficiary> {
  get typeName(): 'CoverageCostToBeneficiary'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCoverageCostToBeneficiary = z.lazy(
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
        valueQuantity: Quantity.optional(),
        valueMoney: Money.optional(),
        exception: z
          .array(CoverageException)
          .describe(
            'A suite of codes indicating exceptions or reductions to patient costs and their effective periods.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Financial instrument which may be used to reimburse or pay for health care products and services. Includes both insurance and self-payment.'
      )
  )
)
export const CoverageCostToBeneficiary =
  ZCoverageCostToBeneficiary as unknown as ICoverageCostToBeneficiary

Object.defineProperty(CoverageCostToBeneficiary, 'typeName', {
  get: () => 'CoverageCostToBeneficiary',
  enumerable: true,
  configurable: true,
})
