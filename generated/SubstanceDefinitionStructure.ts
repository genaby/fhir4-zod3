import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import {
  SubstanceDefinitionIsotope,
  type TSubstanceDefinitionIsotope,
} from './SubstanceDefinitionIsotope'
import {
  SubstanceDefinitionMolecularWeight,
  type TSubstanceDefinitionMolecularWeight,
} from './SubstanceDefinitionMolecularWeight'
import { Reference, type TReference } from './Reference'
import {
  SubstanceDefinitionRepresentation,
  type TSubstanceDefinitionRepresentation,
} from './SubstanceDefinitionRepresentation'

export type TSubstanceDefinitionStructure = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  stereochemistry?: TCodeableConcept
  opticalActivity?: TCodeableConcept
  molecularFormula?: string
  _molecularFormula?: TElement
  molecularFormulaByMoiety?: string
  _molecularFormulaByMoiety?: TElement
  isotope?: Array<TSubstanceDefinitionIsotope>
  molecularWeight?: TSubstanceDefinitionMolecularWeight
  technique?: Array<TCodeableConcept>
  sourceDocument?: Array<TReference>
  representation?: Array<TSubstanceDefinitionRepresentation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionStructure
  extends z.ZodType<TSubstanceDefinitionStructure> {
  get typeName(): 'SubstanceDefinitionStructure'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionStructure = z.lazy(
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
        stereochemistry: CodeableConcept.optional(),
        opticalActivity: CodeableConcept.optional(),
        molecularFormula: z.string().optional(),
        _molecularFormula: Element.optional(),
        molecularFormulaByMoiety: z.string().optional(),
        _molecularFormulaByMoiety: Element.optional(),
        isotope: z
          .array(SubstanceDefinitionIsotope)
          .describe(
            'Applicable for single substances that contain a radionuclide or a non-natural isotopic ratio.'
          )
          .optional(),
        molecularWeight: SubstanceDefinitionMolecularWeight.optional(),
        technique: z
          .array(CodeableConcept)
          .describe(
            'The method used to elucidate the structure or characterization of the drug substance. Examples: X-ray, HPLC, NMR, Peptide mapping, Ligand binding assay.'
          )
          .optional(),
        sourceDocument: z
          .array(Reference)
          .describe('Supporting literature about the source of information.')
          .optional(),
        representation: z
          .array(SubstanceDefinitionRepresentation)
          .describe(
            'A depiction of the structure or characterization of the substance.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinitionStructure =
  ZSubstanceDefinitionStructure as unknown as ISubstanceDefinitionStructure

Object.defineProperty(SubstanceDefinitionStructure, 'typeName', {
  get: () => 'SubstanceDefinitionStructure',
  enumerable: true,
  configurable: true,
})
