import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Id, type TId } from './Id'

export type TImplementationGuideResource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  reference: TReference
  fhirVersion?: Array<TCode>
  _fhirVersion?: Array<TElement>
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  exampleBoolean?: boolean
  _exampleBoolean?: TElement
  exampleCanonical?: string
  _exampleCanonical?: TElement
  groupingId?: TId
  _groupingId?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImplementationGuideResource
  extends z.ZodType<TImplementationGuideResource> {
  get typeName(): 'ImplementationGuideResource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImplementationGuideResource = z.lazy(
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
        fhirVersion: z
          .array(Code)
          .describe(
            'Indicates the FHIR Version(s) this artifact is intended to apply to. If no versions are specified, the resource is assumed to apply to all the versions stated in ImplementationGuide.fhirVersion.'
          )
          .optional(),
        _fhirVersion: z
          .array(Element)
          .describe('Extensions for fhirVersion')
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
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
        groupingId: Id.optional(),
        _groupingId: Element.optional(),
      })
      .passthrough()
      .describe(
        'A set of rules of how a particular interoperability or standards problem is solved - typically through the use of FHIR resources. This resource is used to gather all the parts of an implementation guide into a logical whole and to publish a computable definition of all the parts.'
      )
  )
)
export const ImplementationGuideResource =
  ZImplementationGuideResource as unknown as IImplementationGuideResource

Object.defineProperty(ImplementationGuideResource, 'typeName', {
  get: () => 'ImplementationGuideResource',
  enumerable: true,
  configurable: true,
})
