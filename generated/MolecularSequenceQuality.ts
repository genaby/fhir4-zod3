import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Quantity, type TQuantity } from './Quantity'
import {
  MolecularSequenceRoc,
  type TMolecularSequenceRoc,
} from './MolecularSequenceRoc'

export type TMolecularSequenceQuality = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  standardSequence?: TCodeableConcept
  start?: number
  _start?: TElement
  end?: number
  _end?: TElement
  score?: TQuantity
  method?: TCodeableConcept
  truthTP?: number
  _truthTP?: TElement
  queryTP?: number
  _queryTP?: TElement
  truthFN?: number
  _truthFN?: TElement
  queryFP?: number
  _queryFP?: TElement
  gtFP?: number
  _gtFP?: TElement
  precision?: number
  _precision?: TElement
  recall?: number
  _recall?: TElement
  fScore?: number
  _fScore?: TElement
  roc?: TMolecularSequenceRoc
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequenceQuality
  extends z.ZodType<TMolecularSequenceQuality> {
  get typeName(): 'MolecularSequenceQuality'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequenceQuality = z.lazy(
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
        type: Code.optional(),
        _type: Element.optional(),
        standardSequence: CodeableConcept.optional(),
        start: z.number().int().optional(),
        _start: Element.optional(),
        end: z.number().int().optional(),
        _end: Element.optional(),
        score: Quantity.optional(),
        method: CodeableConcept.optional(),
        truthTP: z.number().optional(),
        _truthTP: Element.optional(),
        queryTP: z.number().optional(),
        _queryTP: Element.optional(),
        truthFN: z.number().optional(),
        _truthFN: Element.optional(),
        queryFP: z.number().optional(),
        _queryFP: Element.optional(),
        gtFP: z.number().optional(),
        _gtFP: Element.optional(),
        precision: z.number().optional(),
        _precision: Element.optional(),
        recall: z.number().optional(),
        _recall: Element.optional(),
        fScore: z.number().optional(),
        _fScore: Element.optional(),
        roc: MolecularSequenceRoc.optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequenceQuality =
  ZMolecularSequenceQuality as unknown as IMolecularSequenceQuality

Object.defineProperty(MolecularSequenceQuality, 'typeName', {
  get: () => 'MolecularSequenceQuality',
  enumerable: true,
  configurable: true,
})
