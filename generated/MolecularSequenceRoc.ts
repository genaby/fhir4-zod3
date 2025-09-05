import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TMolecularSequenceRoc = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  score?: Array<number>
  _score?: Array<TElement>
  numTP?: Array<number>
  _numTP?: Array<TElement>
  numFP?: Array<number>
  _numFP?: Array<TElement>
  numFN?: Array<number>
  _numFN?: Array<TElement>
  precision?: Array<number>
  _precision?: Array<TElement>
  sensitivity?: Array<number>
  _sensitivity?: Array<TElement>
  fMeasure?: Array<number>
  _fMeasure?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequenceRoc
  extends z.ZodType<TMolecularSequenceRoc> {
  get typeName(): 'MolecularSequenceRoc'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequenceRoc = z.lazy(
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
        score: z
          .array(z.number().int())
          .describe(
            'Invidual data point representing the GQ (genotype quality) score threshold.'
          )
          .optional(),
        _score: z.array(Element).describe('Extensions for score').optional(),
        numTP: z
          .array(z.number().int())
          .describe(
            'The number of true positives if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _numTP: z.array(Element).describe('Extensions for numTP').optional(),
        numFP: z
          .array(z.number().int())
          .describe(
            'The number of false positives if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _numFP: z.array(Element).describe('Extensions for numFP').optional(),
        numFN: z
          .array(z.number().int())
          .describe(
            'The number of false negatives if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _numFN: z.array(Element).describe('Extensions for numFN').optional(),
        precision: z
          .array(z.number())
          .describe(
            'Calculated precision if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _precision: z
          .array(Element)
          .describe('Extensions for precision')
          .optional(),
        sensitivity: z
          .array(z.number())
          .describe(
            'Calculated sensitivity if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _sensitivity: z
          .array(Element)
          .describe('Extensions for sensitivity')
          .optional(),
        fMeasure: z
          .array(z.number())
          .describe(
            'Calculated fScore if the GQ score threshold was set to "score" field value.'
          )
          .optional(),
        _fMeasure: z
          .array(Element)
          .describe('Extensions for fMeasure')
          .optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequenceRoc =
  ZMolecularSequenceRoc as unknown as IMolecularSequenceRoc

Object.defineProperty(MolecularSequenceRoc, 'typeName', {
  get: () => 'MolecularSequenceRoc',
  enumerable: true,
  configurable: true,
})
