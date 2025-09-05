import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Uri, type TUri } from './Uri'
import { Period, type TPeriod } from './Period'
import { Reference, type TReference } from './Reference'

export type TIdentifier = {
  id?: string
  extension?: Array<TExtension>
  use?: 'usual' | 'official' | 'temp' | 'secondary' | 'old'
  _use?: TElement
  type?: TCodeableConcept
  system?: TUri
  _system?: TElement
  value?: string
  _value?: TElement
  period?: TPeriod
  assigner?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IIdentifier extends z.ZodType<TIdentifier> {
  get typeName(): 'Identifier'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZIdentifier = z.lazy(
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
        use: z
          .enum(['usual', 'official', 'temp', 'secondary', 'old'])
          .describe('The purpose of this identifier.')
          .optional(),
        _use: Element.optional(),
        type: CodeableConcept.optional(),
        system: Uri.optional(),
        _system: Element.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
        period: Period.optional(),
        assigner: Reference.optional(),
      })
      .passthrough()
      .describe(
        'An identifier - identifies some entity uniquely and unambiguously. Typically this is used for business identifiers.'
      )
  )
)
export const Identifier = ZIdentifier as unknown as IIdentifier

Object.defineProperty(Identifier, 'typeName', {
  get: () => 'Identifier',
  enumerable: true,
  configurable: true,
})
