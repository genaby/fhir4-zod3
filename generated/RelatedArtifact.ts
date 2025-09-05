import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'
import { Canonical, type TCanonical } from './Canonical'

export type TRelatedArtifact = {
  id?: string
  extension?: Array<TExtension>
  type?:
    | 'documentation'
    | 'justification'
    | 'citation'
    | 'predecessor'
    | 'successor'
    | 'derived-from'
    | 'depends-on'
    | 'composed-of'
  _type?: TElement
  label?: string
  _label?: TElement
  display?: string
  _display?: TElement
  citation?: string
  _citation?: TElement
  url?: string
  _url?: TElement
  document?: TAttachment
  resource?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IRelatedArtifact extends z.ZodType<TRelatedArtifact> {
  get typeName(): 'RelatedArtifact'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZRelatedArtifact = z.lazy(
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
        type: z
          .enum([
            'documentation',
            'justification',
            'citation',
            'predecessor',
            'successor',
            'derived-from',
            'depends-on',
            'composed-of',
          ])
          .describe('The type of relationship to the related artifact.')
          .optional(),
        _type: Element.optional(),
        label: z.string().optional(),
        _label: Element.optional(),
        display: z.string().optional(),
        _display: Element.optional(),
        citation: z.string().optional(),
        _citation: Element.optional(),
        url: z.string().url().optional(),
        _url: Element.optional(),
        document: Attachment.optional(),
        resource: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'Related artifacts such as additional documentation, justification, or bibliographic references.'
      )
  )
)
export const RelatedArtifact = ZRelatedArtifact as unknown as IRelatedArtifact

Object.defineProperty(RelatedArtifact, 'typeName', {
  get: () => 'RelatedArtifact',
  enumerable: true,
  configurable: true,
})
