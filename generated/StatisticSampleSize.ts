import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Annotation, type TAnnotation } from './Annotation'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TStatisticSampleSize = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  description?: string
  _description?: TElement
  note?: Array<TAnnotation>
  numberOfStudies?: TUnsignedInt
  _numberOfStudies?: TElement
  numberOfParticipants?: TUnsignedInt
  _numberOfParticipants?: TElement
  knownDataCount?: TUnsignedInt
  _knownDataCount?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IStatisticSampleSize extends z.ZodType<TStatisticSampleSize> {
  get typeName(): 'StatisticSampleSize'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZStatisticSampleSize = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        note: z
          .array(Annotation)
          .describe('Footnote or explanatory note about the sample size.')
          .optional(),
        numberOfStudies: UnsignedInt.optional(),
        _numberOfStudies: Element.optional(),
        numberOfParticipants: UnsignedInt.optional(),
        _numberOfParticipants: Element.optional(),
        knownDataCount: UnsignedInt.optional(),
        _knownDataCount: Element.optional(),
      })
      .passthrough()
      .describe(
        'A fact or piece of data from a  study of a large quantity of numerical data.  A mathematical or quantified characteristic of a group of observations.'
      )
  )
)
export const StatisticSampleSize =
  ZStatisticSampleSize as unknown as IStatisticSampleSize

Object.defineProperty(StatisticSampleSize, 'typeName', {
  get: () => 'StatisticSampleSize',
  enumerable: true,
  configurable: true,
})
