import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TMolecularSequenceVariant = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  start?: number
  _start?: TElement
  end?: number
  _end?: TElement
  observedAllele?: string
  _observedAllele?: TElement
  referenceAllele?: string
  _referenceAllele?: TElement
  cigar?: string
  _cigar?: TElement
  variantPointer?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequenceVariant
  extends z.ZodType<TMolecularSequenceVariant> {
  get typeName(): 'MolecularSequenceVariant'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequenceVariant = z.lazy(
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
        start: z.number().int().optional(),
        _start: Element.optional(),
        end: z.number().int().optional(),
        _end: Element.optional(),
        observedAllele: z.string().optional(),
        _observedAllele: Element.optional(),
        referenceAllele: z.string().optional(),
        _referenceAllele: Element.optional(),
        cigar: z.string().optional(),
        _cigar: Element.optional(),
        variantPointer: Reference.optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequenceVariant =
  ZMolecularSequenceVariant as unknown as IMolecularSequenceVariant

Object.defineProperty(MolecularSequenceVariant, 'typeName', {
  get: () => 'MolecularSequenceVariant',
  enumerable: true,
  configurable: true,
})
