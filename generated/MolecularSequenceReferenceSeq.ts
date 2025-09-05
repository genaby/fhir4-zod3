import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Reference, type TReference } from './Reference'

export type TMolecularSequenceReferenceSeq = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  chromosome?: TCodeableConcept
  genomeBuild?: string
  _genomeBuild?: TElement
  orientation?: TCode
  _orientation?: TElement
  referenceSeqId?: TCodeableConcept
  referenceSeqPointer?: TReference
  referenceSeqString?: string
  _referenceSeqString?: TElement
  strand?: TCode
  _strand?: TElement
  windowStart?: number
  _windowStart?: TElement
  windowEnd?: number
  _windowEnd?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequenceReferenceSeq
  extends z.ZodType<TMolecularSequenceReferenceSeq> {
  get typeName(): 'MolecularSequenceReferenceSeq'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequenceReferenceSeq = z.lazy(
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
        chromosome: CodeableConcept.optional(),
        genomeBuild: z.string().optional(),
        _genomeBuild: Element.optional(),
        orientation: Code.optional(),
        _orientation: Element.optional(),
        referenceSeqId: CodeableConcept.optional(),
        referenceSeqPointer: Reference.optional(),
        referenceSeqString: z.string().optional(),
        _referenceSeqString: Element.optional(),
        strand: Code.optional(),
        _strand: Element.optional(),
        windowStart: z.number().int().optional(),
        _windowStart: Element.optional(),
        windowEnd: z.number().int().optional(),
        _windowEnd: Element.optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequenceReferenceSeq =
  ZMolecularSequenceReferenceSeq as unknown as IMolecularSequenceReferenceSeq

Object.defineProperty(MolecularSequenceReferenceSeq, 'typeName', {
  get: () => 'MolecularSequenceReferenceSeq',
  enumerable: true,
  configurable: true,
})
