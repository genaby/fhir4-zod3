import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Annotation, type TAnnotation } from './Annotation'
import {
  SubstanceDefinitionMoiety,
  type TSubstanceDefinitionMoiety,
} from './SubstanceDefinitionMoiety'
import {
  SubstanceDefinitionProperty,
  type TSubstanceDefinitionProperty,
} from './SubstanceDefinitionProperty'
import {
  SubstanceDefinitionStructure,
  type TSubstanceDefinitionStructure,
} from './SubstanceDefinitionStructure'
import {
  SubstanceDefinitionCode,
  type TSubstanceDefinitionCode,
} from './SubstanceDefinitionCode'
import {
  SubstanceDefinitionName,
  type TSubstanceDefinitionName,
} from './SubstanceDefinitionName'
import {
  SubstanceDefinitionMolecularWeight,
  type TSubstanceDefinitionMolecularWeight,
} from './SubstanceDefinitionMolecularWeight'
import {
  SubstanceDefinitionRelationship,
  type TSubstanceDefinitionRelationship,
} from './SubstanceDefinitionRelationship'
import {
  SubstanceDefinitionSourceMaterial,
  type TSubstanceDefinitionSourceMaterial,
} from './SubstanceDefinitionSourceMaterial'

export type TSubstanceDefinition = {
  resourceType: 'SubstanceDefinition'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  version?: string
  _version?: TElement
  status?: TCodeableConcept
  category?: TCodeableConcept
  classification?: Array<TCodeableConcept>
  domain?: TCodeableConcept
  grade?: Array<TCodeableConcept>
  description?: string
  _description?: TElement
  source?: Array<TReference>
  note?: Array<TAnnotation>
  manufacturer?: Array<TReference>
  supplier?: Array<TReference>
  moiety?: Array<TSubstanceDefinitionMoiety>
  property?: Array<TSubstanceDefinitionProperty>
  structure?: TSubstanceDefinitionStructure
  code?: Array<TSubstanceDefinitionCode>
  name?: Array<TSubstanceDefinitionName>
  molecularWeight?: Array<TSubstanceDefinitionMolecularWeight>
  relationship?: Array<TSubstanceDefinitionRelationship>
  sourceMaterial?: TSubstanceDefinitionSourceMaterial
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinition extends z.ZodType<TSubstanceDefinition> {
  get typeName(): 'SubstanceDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('SubstanceDefinition')
          .describe('This is a SubstanceDefinition resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: Identifier.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        status: CodeableConcept.optional(),
        category: CodeableConcept.optional(),
        classification: z
          .array(CodeableConcept)
          .describe(
            'A lower level classification than category, such as the general types of polymer (linear or branch chain) or type of impurity (process related or contaminant).'
          )
          .optional(),
        domain: CodeableConcept.optional(),
        grade: z
          .array(CodeableConcept)
          .describe(
            'The quality standard, established benchmark, to which substance complies (e.g. USP/NF, Ph. Eur, JP, BP, Company Standard).'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        source: z
          .array(Reference)
          .describe('Supporting literature.')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            "Textual comment about the substance's catalogue or registry record."
          )
          .optional(),
        manufacturer: z
          .array(Reference)
          .describe('A company that makes this substance.')
          .optional(),
        supplier: z
          .array(Reference)
          .describe('A company that supplies this substance.')
          .optional(),
        moiety: z
          .array(SubstanceDefinitionMoiety)
          .describe('Moiety, for structural modifications.')
          .optional(),
        property: z
          .array(SubstanceDefinitionProperty)
          .describe(
            'General specifications for this substance, including how it is related to other substances.'
          )
          .optional(),
        structure: SubstanceDefinitionStructure.optional(),
        code: z
          .array(SubstanceDefinitionCode)
          .describe('Codes associated with the substance.')
          .optional(),
        name: z
          .array(SubstanceDefinitionName)
          .describe('Names applicable to this substance.')
          .optional(),
        molecularWeight: z
          .array(SubstanceDefinitionMolecularWeight)
          .describe(
            'The molecular weight or weight range (for proteins, polymers or nucleic acids).'
          )
          .optional(),
        relationship: z
          .array(SubstanceDefinitionRelationship)
          .describe(
            'A link between this substance and another, with details of the relationship.'
          )
          .optional(),
        sourceMaterial: SubstanceDefinitionSourceMaterial.optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinition =
  ZSubstanceDefinition as unknown as ISubstanceDefinition

Object.defineProperty(SubstanceDefinition, 'typeName', {
  get: () => 'SubstanceDefinition',
  enumerable: true,
  configurable: true,
})
