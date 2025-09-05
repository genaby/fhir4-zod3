import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TNarrative = {
  id?: string
  extension?: Array<TExtension>
  status?: 'generated' | 'extensions' | 'additional' | 'empty'
  _status?: TElement
  div: string
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface INarrative extends z.ZodType<TNarrative> {
  get typeName(): 'Narrative'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZNarrative = z.lazy(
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
        status: z
          .enum(['generated', 'extensions', 'additional', 'empty'])
          .describe(
            "The status of the narrative - whether it's entirely generated (from just the defined data or the extensions too), or whether a human authored it and it may contain additional data."
          )
          .optional(),
        _status: Element.optional(),
        div: z.string().describe('xhtml'),
      })
      .passthrough()
      .describe(
        'A human-readable summary of the resource conveying the essential clinical and business information for the resource.'
      )
  )
)
export const Narrative = ZNarrative as unknown as INarrative

Object.defineProperty(Narrative, 'typeName', {
  get: () => 'Narrative',
  enumerable: true,
  configurable: true,
})
