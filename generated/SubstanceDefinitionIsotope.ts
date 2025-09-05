import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import {
  SubstanceDefinitionMolecularWeight,
  type TSubstanceDefinitionMolecularWeight,
} from './SubstanceDefinitionMolecularWeight'

export type TSubstanceDefinitionIsotope = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  name?: TCodeableConcept
  substitution?: TCodeableConcept
  halfLife?: TQuantity
  molecularWeight?: TSubstanceDefinitionMolecularWeight
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionIsotope
  extends z.ZodType<TSubstanceDefinitionIsotope> {
  get typeName(): 'SubstanceDefinitionIsotope'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionIsotope = z.lazy(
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
        identifier: Identifier.optional(),
        name: CodeableConcept.optional(),
        substitution: CodeableConcept.optional(),
        halfLife: Quantity.optional(),
        molecularWeight: SubstanceDefinitionMolecularWeight.optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinitionIsotope =
  ZSubstanceDefinitionIsotope as unknown as ISubstanceDefinitionIsotope

Object.defineProperty(SubstanceDefinitionIsotope, 'typeName', {
  get: () => 'SubstanceDefinitionIsotope',
  enumerable: true,
  configurable: true,
})
