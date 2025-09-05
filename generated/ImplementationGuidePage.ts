import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'

export type TImplementationGuidePage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  nameUrl?: string
  _nameUrl?: TElement
  nameReference?: TReference
  title?: string
  _title?: TElement
  generation?: TCode
  _generation?: TElement
  page?: Array<TImplementationGuidePage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuidePage
  extends z.ZodType<TImplementationGuidePage> {
  get typeName(): 'ImplementationGuidePage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuidePage = z.lazy(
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
        nameUrl: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe('The source address for the page.')
          .optional(),
        _nameUrl: Element.optional(),
        nameReference: Reference.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        generation: Code.optional(),
        _generation: Element.optional(),
        page: z
          .array(ImplementationGuidePage)
          .describe('Nested Pages/Sections under this page.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuidePage =
  ZImplementationGuidePage as unknown as IImplementationGuidePage

Object.defineProperty(ImplementationGuidePage, 'typeName', {
  get: () => 'ImplementationGuidePage',
  enumerable: true,
  configurable: true,
})
