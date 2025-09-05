import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TChargeItemPerformer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  function?: TCodeableConcept
  actor: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IChargeItemPerformer extends z.ZodType<TChargeItemPerformer> {
  get typeName(): 'ChargeItemPerformer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZChargeItemPerformer = z.lazy(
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
        function: CodeableConcept.optional(),
        actor: Reference,
      })
      .passthrough()
      .describe(
        'The resource ChargeItem describes the provision of healthcare provider products for a certain patient, therefore referring not only to the product, but containing in addition details of the provision, like date, time, amounts and participating organizations and persons. Main Usage of the ChargeItem is to enable the billing process and internal cost allocation.'
      )
  )
)
export const ChargeItemPerformer =
  ZChargeItemPerformer as unknown as IChargeItemPerformer

Object.defineProperty(ChargeItemPerformer, 'typeName', {
  get: () => 'ChargeItemPerformer',
  enumerable: true,
  configurable: true,
})
