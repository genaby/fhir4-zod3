import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  SubstanceDefinitionOfficial,
  type TSubstanceDefinitionOfficial,
} from './SubstanceDefinitionOfficial'
import { Reference, type TReference } from './Reference'

export type TSubstanceDefinitionName = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  type?: TCodeableConcept
  status?: TCodeableConcept
  preferred?: boolean
  _preferred?: TElement
  language?: Array<TCodeableConcept>
  domain?: Array<TCodeableConcept>
  jurisdiction?: Array<TCodeableConcept>
  synonym?: Array<TSubstanceDefinitionName>
  translation?: Array<TSubstanceDefinitionName>
  official?: Array<TSubstanceDefinitionOfficial>
  source?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionName
  extends z.ZodType<TSubstanceDefinitionName> {
  get typeName(): 'SubstanceDefinitionName'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionName = z.lazy(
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
        name: z.string().optional(),
        _name: Element.optional(),
        type: CodeableConcept.optional(),
        status: CodeableConcept.optional(),
        preferred: z.boolean().optional(),
        _preferred: Element.optional(),
        language: z
          .array(CodeableConcept)
          .describe('Human language that the name is written in.')
          .optional(),
        domain: z
          .array(CodeableConcept)
          .describe(
            'The use context of this name for example if there is a different name a drug active ingredient as opposed to a food colour additive.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe('The jurisdiction where this name applies.')
          .optional(),
        synonym: z
          .array(SubstanceDefinitionName)
          .describe(
            'A synonym of this particular name, by which the substance is also known.'
          )
          .optional(),
        translation: z
          .array(SubstanceDefinitionName)
          .describe('A translation for this name into another human language.')
          .optional(),
        official: z
          .array(SubstanceDefinitionOfficial)
          .describe('Details of the official nature of this name.')
          .optional(),
        source: z
          .array(Reference)
          .describe('Supporting literature.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinitionName =
  ZSubstanceDefinitionName as unknown as ISubstanceDefinitionName

Object.defineProperty(SubstanceDefinitionName, 'typeName', {
  get: () => 'SubstanceDefinitionName',
  enumerable: true,
  configurable: true,
})
