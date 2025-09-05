import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Element, type TElement } from './Element'
import {
  MolecularSequenceOuter,
  type TMolecularSequenceOuter,
} from './MolecularSequenceOuter'
import {
  MolecularSequenceInner,
  type TMolecularSequenceInner,
} from './MolecularSequenceInner'

export type TMolecularSequenceStructureVariant = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  variantType?: TCodeableConcept
  exact?: boolean
  _exact?: TElement
  length?: number
  _length?: TElement
  outer?: TMolecularSequenceOuter
  inner?: TMolecularSequenceInner
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequenceStructureVariant
  extends z.ZodType<TMolecularSequenceStructureVariant> {
  get typeName(): 'MolecularSequenceStructureVariant'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequenceStructureVariant = z.lazy(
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
        variantType: CodeableConcept.optional(),
        exact: z.boolean().optional(),
        _exact: Element.optional(),
        length: z.number().int().optional(),
        _length: Element.optional(),
        outer: MolecularSequenceOuter.optional(),
        inner: MolecularSequenceInner.optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequenceStructureVariant =
  ZMolecularSequenceStructureVariant as unknown as IMolecularSequenceStructureVariant

Object.defineProperty(MolecularSequenceStructureVariant, 'typeName', {
  get: () => 'MolecularSequenceStructureVariant',
  enumerable: true,
  configurable: true,
})
