import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import {
  ImplementationGuideResource1,
  type TImplementationGuideResource1,
} from './ImplementationGuideResource1'
import {
  ImplementationGuidePage1,
  type TImplementationGuidePage1,
} from './ImplementationGuidePage1'

export type TImplementationGuideManifest = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  rendering?: string
  _rendering?: TElement
  resource: Array<TImplementationGuideResource1>
  page?: Array<TImplementationGuidePage1>
  image?: Array<string>
  _image?: Array<TElement>
  other?: Array<string>
  _other?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuideManifest
  extends z.ZodType<TImplementationGuideManifest> {
  get typeName(): 'ImplementationGuideManifest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuideManifest = z.lazy(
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
        rendering: z.string().url().optional(),
        _rendering: Element.optional(),
        resource: z
          .array(ImplementationGuideResource1)
          .describe(
            'A resource that is part of the implementation guide. Conformance resources (value set, structure definition, capability statements etc.) are obvious candidates for inclusion, but any kind of resource can be included as an example resource.'
          ),
        page: z
          .array(ImplementationGuidePage1)
          .describe('Information about a page within the IG.')
          .optional(),
        image: z
          .array(z.string())
          .describe(
            'Indicates a relative path to an image that exists within the IG.'
          )
          .optional(),
        _image: z.array(Element).describe('Extensions for image').optional(),
        other: z
          .array(z.string())
          .describe(
            'Indicates the relative path of an additional non-page, non-image file that is part of the IG - e.g. zip, jar and similar files that could be the target of a hyperlink in a derived IG.'
          )
          .optional(),
        _other: z.array(Element).describe('Extensions for other').optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuideManifest =
  ZImplementationGuideManifest as unknown as IImplementationGuideManifest

Object.defineProperty(ImplementationGuideManifest, 'typeName', {
  get: () => 'ImplementationGuideManifest',
  enumerable: true,
  configurable: true,
})
