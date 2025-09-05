import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Ratio, type TRatio } from './Ratio'

export type TSubstanceDefinitionRelationship = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  substanceDefinitionReference?: TReference
  substanceDefinitionCodeableConcept?: TCodeableConcept
  type?: TCodeableConcept
  isDefining?: boolean
  _isDefining?: TElement
  amountQuantity?: TQuantity
  amountRange?: TRange
  amountRatio?: TRatio
  amountString?: string
  _amountString?: TElement
  amountRatioHighLimit?: TRatio
  amountType?: TCodeableConcept
  source?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionRelationship
  extends z.ZodType<TSubstanceDefinitionRelationship> {
  get typeName(): 'SubstanceDefinitionRelationship'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionRelationship = z.lazy(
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
        substanceDefinitionReference: Reference.optional(),
        substanceDefinitionCodeableConcept: CodeableConcept.optional(),
        type: CodeableConcept.optional(),
        isDefining: z.boolean().optional(),
        _isDefining: Element.optional(),
        amountQuantity: Quantity.optional(),
        amountRange: Range.optional(),
        amountRatio: Ratio.optional(),
        amountString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'A numeric factor for the relationship, for instance to express that the salt of a substance has some percentage of the active substance in relation to some other.'
          )
          .optional(),
        _amountString: Element.optional(),
        amountRatioHighLimit: Ratio.optional(),
        amountType: CodeableConcept.optional(),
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
export const SubstanceDefinitionRelationship =
  ZSubstanceDefinitionRelationship as unknown as ISubstanceDefinitionRelationship

Object.defineProperty(SubstanceDefinitionRelationship, 'typeName', {
  get: () => 'SubstanceDefinitionRelationship',
  enumerable: true,
  configurable: true,
})
