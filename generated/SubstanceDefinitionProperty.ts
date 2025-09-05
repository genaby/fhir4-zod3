import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Quantity, type TQuantity } from './Quantity'
import { Range, type TRange } from './Range'
import { Reference, type TReference } from './Reference'

export type TSubstanceDefinitionProperty = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  category?: TCodeableConcept
  code?: TCodeableConcept
  parameters?: string
  _parameters?: TElement
  definingSubstance?: TCodeableReference
  amountQuantity?: TQuantity
  amountString?: string
  _amountString?: TElement
  referenceRange?: TRange
  source?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionProperty
  extends z.ZodType<TSubstanceDefinitionProperty> {
  get typeName(): 'SubstanceDefinitionProperty'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionProperty = z.lazy(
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
        category: CodeableConcept.optional(),
        code: CodeableConcept.optional(),
        parameters: z.string().optional(),
        _parameters: Element.optional(),
        definingSubstance: CodeableReference.optional(),
        amountQuantity: Quantity.optional(),
        amountString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Quantitative value for this property.')
          .optional(),
        _amountString: Element.optional(),
        referenceRange: Range.optional(),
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
export const SubstanceDefinitionProperty =
  ZSubstanceDefinitionProperty as unknown as ISubstanceDefinitionProperty

Object.defineProperty(SubstanceDefinitionProperty, 'typeName', {
  get: () => 'SubstanceDefinitionProperty',
  enumerable: true,
  configurable: true,
})
