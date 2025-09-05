import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { TestScriptLink, type TTestScriptLink } from './TestScriptLink'
import {
  TestScriptCapability,
  type TTestScriptCapability,
} from './TestScriptCapability'

export type TTestScriptMetadata = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  link?: Array<TTestScriptLink>
  capability: Array<TTestScriptCapability>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptMetadata extends z.ZodType<TTestScriptMetadata> {
  get typeName(): 'TestScriptMetadata'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptMetadata = z.lazy(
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
        link: z
          .array(TestScriptLink)
          .describe(
            'A link to the FHIR specification that this test is covering.'
          )
          .optional(),
        capability: z
          .array(TestScriptCapability)
          .describe(
            'Capabilities that must exist and are assumed to function correctly on the FHIR server being tested.'
          ),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptMetadata =
  ZTestScriptMetadata as unknown as ITestScriptMetadata

Object.defineProperty(TestScriptMetadata, 'typeName', {
  get: () => 'TestScriptMetadata',
  enumerable: true,
  configurable: true,
})
