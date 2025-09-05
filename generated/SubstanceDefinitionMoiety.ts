import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Identifier, type TIdentifier } from './Identifier'
import { Element, type TElement } from './Element'
import { Quantity, type TQuantity } from './Quantity'

export type TSubstanceDefinitionMoiety = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  role?: TCodeableConcept
  identifier?: TIdentifier
  name?: string
  _name?: TElement
  stereochemistry?: TCodeableConcept
  opticalActivity?: TCodeableConcept
  molecularFormula?: string
  _molecularFormula?: TElement
  amountQuantity?: TQuantity
  amountString?: string
  _amountString?: TElement
  amountType?: TCodeableConcept
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstanceDefinitionMoiety
  extends z.ZodType<TSubstanceDefinitionMoiety> {
  get typeName(): 'SubstanceDefinitionMoiety'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstanceDefinitionMoiety = z.lazy(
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
        role: CodeableConcept.optional(),
        identifier: Identifier.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        stereochemistry: CodeableConcept.optional(),
        opticalActivity: CodeableConcept.optional(),
        molecularFormula: z.string().optional(),
        _molecularFormula: Element.optional(),
        amountQuantity: Quantity.optional(),
        amountString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('Quantitative value for this moiety.')
          .optional(),
        _amountString: Element.optional(),
        amountType: CodeableConcept.optional(),
      })
      .passthrough()
      .describe(
        'The detailed description of a substance, typically at a level beyond what is used for prescribing.'
      )
  )
)
export const SubstanceDefinitionMoiety =
  ZSubstanceDefinitionMoiety as unknown as ISubstanceDefinitionMoiety

Object.defineProperty(SubstanceDefinitionMoiety, 'typeName', {
  get: () => 'SubstanceDefinitionMoiety',
  enumerable: true,
  configurable: true,
})
