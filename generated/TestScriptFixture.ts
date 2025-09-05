import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'

export type TTestScriptFixture = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  autocreate?: boolean
  _autocreate?: TElement
  autodelete?: boolean
  _autodelete?: TElement
  resource?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptFixture extends z.ZodType<TTestScriptFixture> {
  get typeName(): 'TestScriptFixture'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptFixture = z.lazy(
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
        autocreate: z.boolean().optional(),
        _autocreate: Element.optional(),
        autodelete: z.boolean().optional(),
        _autodelete: Element.optional(),
        resource: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptFixture =
  ZTestScriptFixture as unknown as ITestScriptFixture

Object.defineProperty(TestScriptFixture, 'typeName', {
  get: () => 'TestScriptFixture',
  enumerable: true,
  configurable: true,
})
