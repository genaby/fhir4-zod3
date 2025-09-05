import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TImplementationGuidePage1 = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  anchor?: Array<string>
  _anchor?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuidePage1
  extends z.ZodType<TImplementationGuidePage1> {
  get typeName(): 'ImplementationGuidePage1'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuidePage1 = z.lazy(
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
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        anchor: z
          .array(z.string())
          .describe('The name of an anchor available on the page.')
          .optional(),
        _anchor: z.array(Element).describe('Extensions for anchor').optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuidePage1 =
  ZImplementationGuidePage1 as unknown as IImplementationGuidePage1

Object.defineProperty(ImplementationGuidePage1, 'typeName', {
  get: () => 'ImplementationGuidePage1',
  enumerable: true,
  configurable: true,
})
