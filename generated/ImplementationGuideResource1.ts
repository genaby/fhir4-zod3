import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'

export type TImplementationGuideResource1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  reference: TReference
  exampleBoolean?: boolean
  _exampleBoolean?: TElement
  exampleCanonical?: string
  _exampleCanonical?: TElement
  relativePath?: string
  _relativePath?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuideResource1
  extends z.ZodType<TImplementationGuideResource1> {
  get typeName(): 'ImplementationGuideResource1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuideResource1 = z.lazy(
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
        reference: Reference,
        exampleBoolean: z
          .boolean()
          .describe(
            'If true or a reference, indicates the resource is an example instance.  If a reference is present, indicates that the example is an example of the specified profile.'
          )
          .optional(),
        _exampleBoolean: Element.optional(),
        exampleCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'If true or a reference, indicates the resource is an example instance.  If a reference is present, indicates that the example is an example of the specified profile.'
          )
          .optional(),
        _exampleCanonical: Element.optional(),
        relativePath: z.string().url().optional(),
        _relativePath: Element.optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuideResource1 =
  ZImplementationGuideResource1 as unknown as IImplementationGuideResource1

Object.defineProperty(ImplementationGuideResource1, 'typeName', {
  get: () => 'ImplementationGuideResource1',
  enumerable: true,
  configurable: true,
})
