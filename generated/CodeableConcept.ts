import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import { Element, type TElement } from './Element'

export type TCodeableConcept = {
  id?: string
  extension?: Array<TExtension>
  coding?: Array<TCoding>
  text?: string
  _text?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeableConcept extends z.ZodType<TCodeableConcept> {
  get typeName(): 'CodeableConcept'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeableConcept = z.lazy(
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
        coding: z
          .array(Coding)
          .describe('A reference to a code defined by a terminology system.')
          .optional(),
        text: z.string().optional(),
        _text: Element.optional(),
      })
      .passthrough()
      .describe(
        'A concept that may be defined by a formal reference to a terminology or ontology or may be provided by text.'
      )
  )
)
export const CodeableConcept = ZCodeableConcept as unknown as ICodeableConcept

Object.defineProperty(CodeableConcept, 'typeName', {
  get: () => 'CodeableConcept',
  enumerable: true,
  configurable: true,
})
