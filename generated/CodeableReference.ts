import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TCodeableReference = {
  id?: string
  extension?: Array<TExtension>
  concept?: TCodeableConcept
  reference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeableReference extends z.ZodType<TCodeableReference> {
  get typeName(): 'CodeableReference'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeableReference = z.lazy(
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
        concept: CodeableConcept.optional(),
        reference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A reference to a resource (by instance), or instead, a reference to a cencept defined in a terminology or ontology (by class).'
      )
  )
)
export const CodeableReference =
  ZCodeableReference as unknown as ICodeableReference

Object.defineProperty(CodeableReference, 'typeName', {
  get: () => 'CodeableReference',
  enumerable: true,
  configurable: true,
})
