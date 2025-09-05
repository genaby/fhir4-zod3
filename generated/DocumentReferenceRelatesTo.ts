import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TDocumentReferenceRelatesTo = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  target: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDocumentReferenceRelatesTo
  extends z.ZodType<TDocumentReferenceRelatesTo> {
  get typeName(): 'DocumentReferenceRelatesTo'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDocumentReferenceRelatesTo = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        target: Reference,
      })
      .passthrough()
      .describe(
        'A reference to a document of any kind for any purpose. Provides metadata about the document so that the document can be discovered and managed. The scope of a document is any seralized object with a mime-type, so includes formal patient centric documents (CDA), cliical notes, scanned paper, and non-patient specific documents like policy text.'
      )
  )
)
export const DocumentReferenceRelatesTo =
  ZDocumentReferenceRelatesTo as unknown as IDocumentReferenceRelatesTo

Object.defineProperty(DocumentReferenceRelatesTo, 'typeName', {
  get: () => 'DocumentReferenceRelatesTo',
  enumerable: true,
  configurable: true,
})
