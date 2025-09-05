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
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { DateTime, type TDateTime } from './DateTime'
import { Quantity, type TQuantity } from './Quantity'
import {
  SubstanceIngredient,
  type TSubstanceIngredient,
} from './SubstanceIngredient'

export type TSubstance = {
  resourceType: 'Substance'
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
  identifier?: Array<TIdentifier>
  instance?: boolean
  _instance?: TElement
  status?: TCode
  _status?: TElement
  category?: Array<TCodeableConcept>
  code: TCodeableReference
  description?: string
  _description?: TElement
  expiry?: TDateTime
  _expiry?: TElement
  quantity?: TQuantity
  ingredient?: Array<TSubstanceIngredient>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubstance extends z.ZodType<TSubstance> {
  get typeName(): 'Substance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubstance = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Substance')
          .describe('This is a Substance resource'),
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
        identifier: z
          .array(Identifier)
          .describe(
            'Unique identifier for the substance. For an instance, an identifier associated with the package/container (usually a label affixed directly).'
          )
          .optional(),
        instance: z.boolean().optional(),
        _instance: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'A code that classifies the general type of substance.  This is used  for searching, sorting and display purposes.'
          )
          .optional(),
        code: CodeableReference,
        description: z.string().optional(),
        _description: Element.optional(),
        expiry: DateTime.optional(),
        _expiry: Element.optional(),
        quantity: Quantity.optional(),
        ingredient: z
          .array(SubstanceIngredient)
          .describe('A substance can be composed of other substances.')
          .optional(),
      })
      .passthrough()
      .describe('A homogeneous material with a definite composition.')
  )
)
export const Substance = ZSubstance as unknown as ISubstance

Object.defineProperty(Substance, 'typeName', {
  get: () => 'Substance',
  enumerable: true,
  configurable: true,
})
