import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  AdministrableProductDefinitionWithdrawalPeriod,
  type TAdministrableProductDefinitionWithdrawalPeriod,
} from './AdministrableProductDefinitionWithdrawalPeriod'

export type TAdministrableProductDefinitionTargetSpecies = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code: TCodeableConcept
  withdrawalPeriod?: Array<TAdministrableProductDefinitionWithdrawalPeriod>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAdministrableProductDefinitionTargetSpecies
  extends z.ZodType<TAdministrableProductDefinitionTargetSpecies> {
  get typeName(): 'AdministrableProductDefinitionTargetSpecies'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAdministrableProductDefinitionTargetSpecies = z.lazy(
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
        code: CodeableConcept,
        withdrawalPeriod: z
          .array(AdministrableProductDefinitionWithdrawalPeriod)
          .describe(
            'A species specific time during which consumption of animal product is not appropriate.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A medicinal product in the final form which is suitable for administering to a patient (after any mixing of multiple components, dissolution etc. has been performed).'
      )
  )
)
export const AdministrableProductDefinitionTargetSpecies =
  ZAdministrableProductDefinitionTargetSpecies as unknown as IAdministrableProductDefinitionTargetSpecies

Object.defineProperty(AdministrableProductDefinitionTargetSpecies, 'typeName', {
  get: () => 'AdministrableProductDefinitionTargetSpecies',
  enumerable: true,
  configurable: true,
})
