import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import { DateTime, type TDateTime } from './DateTime'

export type TAnnotation = {
  id?: string
  extension?: Array<TExtension>
  authorReference?: TReference
  authorString?: string
  _authorString?: TElement
  time?: TDateTime
  _time?: TElement
  text?: string
  _text?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAnnotation extends z.ZodType<TAnnotation> {
  get typeName(): 'Annotation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAnnotation = z.lazy(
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
        authorReference: Reference.optional(),
        authorString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The individual responsible for making the annotation.')
          .optional(),
        _authorString: Element.optional(),
        time: DateTime.optional(),
        _time: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
      })
      .passthrough()
      .describe(
        'A  text note which also  contains information about who made the statement and when.'
      )
  )
)
export const Annotation = ZAnnotation as unknown as IAnnotation

Object.defineProperty(Annotation, 'typeName', {
  get: () => 'Annotation',
  enumerable: true,
  configurable: true,
})
