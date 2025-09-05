import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Canonical, type TCanonical } from './Canonical'

export type TTestScriptCapability = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  required?: boolean
  _required?: TElement
  validated?: boolean
  _validated?: TElement
  description?: string
  _description?: TElement
  origin?: Array<number>
  _origin?: Array<TElement>
  destination?: number
  _destination?: TElement
  link?: Array<TUri>
  _link?: Array<TElement>
  capabilities: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptCapability
  extends z.ZodType<TTestScriptCapability> {
  get typeName(): 'TestScriptCapability'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptCapability = z.lazy(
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
        required: z.boolean().optional(),
        _required: Element.optional(),
        validated: z.boolean().optional(),
        _validated: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        origin: z
          .array(z.number().int())
          .describe('Which origin server these requirements apply to.')
          .optional(),
        _origin: z.array(Element).describe('Extensions for origin').optional(),
        destination: z.number().int().optional(),
        _destination: Element.optional(),
        link: z
          .array(Uri)
          .describe(
            'Links to the FHIR specification that describes this interaction and the resources involved in more detail.'
          )
          .optional(),
        _link: z.array(Element).describe('Extensions for link').optional(),
        capabilities: Canonical,
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptCapability =
  ZTestScriptCapability as unknown as ITestScriptCapability

Object.defineProperty(TestScriptCapability, 'typeName', {
  get: () => 'TestScriptCapability',
  enumerable: true,
  configurable: true,
})
