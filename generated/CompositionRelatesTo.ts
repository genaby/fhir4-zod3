import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'

export type TCompositionRelatesTo = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  targetIdentifier?: TIdentifier
  targetReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICompositionRelatesTo
  extends z.ZodType<TCompositionRelatesTo> {
  get typeName(): 'CompositionRelatesTo'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCompositionRelatesTo = z.lazy(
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
        targetIdentifier: Identifier.optional(),
        targetReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A set of healthcare-related information that is assembled together into a single logical package that provides a single coherent statement of meaning, establishes its own context and that has clinical attestation with regard to who is making the statement. A Composition defines the structure and narrative content necessary for a document. However, a Composition alone does not constitute a document. Rather, the Composition must be the first entry in a Bundle where Bundle.type=document, and any other resources referenced from Composition must be included as subsequent entries in the Bundle (for example Patient, Practitioner, Encounter, etc.).'
      )
  )
)
export const CompositionRelatesTo =
  ZCompositionRelatesTo as unknown as ICompositionRelatesTo

Object.defineProperty(CompositionRelatesTo, 'typeName', {
  get: () => 'CompositionRelatesTo',
  enumerable: true,
  configurable: true,
})
