import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'

export type TDocumentManifestRelated = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: TIdentifier
  ref?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDocumentManifestRelated
  extends z.ZodType<TDocumentManifestRelated> {
  get typeName(): 'DocumentManifestRelated'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDocumentManifestRelated = z.lazy(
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
        identifier: Identifier.optional(),
        ref: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A collection of documents compiled for a purpose together with metadata that applies to the collection.'
      )
  )
)
export const DocumentManifestRelated =
  ZDocumentManifestRelated as unknown as IDocumentManifestRelated

Object.defineProperty(DocumentManifestRelated, 'typeName', {
  get: () => 'DocumentManifestRelated',
  enumerable: true,
  configurable: true,
})
