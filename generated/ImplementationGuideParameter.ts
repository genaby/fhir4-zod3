import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'

export type TImplementationGuideParameter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  value?: string
  _value?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuideParameter
  extends z.ZodType<TImplementationGuideParameter> {
  get typeName(): 'ImplementationGuideParameter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuideParameter = z.lazy(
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
        value: z.string().optional(),
        _value: Element.optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuideParameter =
  ZImplementationGuideParameter as unknown as IImplementationGuideParameter

Object.defineProperty(ImplementationGuideParameter, 'typeName', {
  get: () => 'ImplementationGuideParameter',
  enumerable: true,
  configurable: true,
})
