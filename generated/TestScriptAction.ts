import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  TestScriptOperation,
  type TTestScriptOperation,
} from './TestScriptOperation'
import { TestScriptAssert, type TTestScriptAssert } from './TestScriptAssert'

export type TTestScriptAction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  operation?: TTestScriptOperation
  assert?: TTestScriptAssert
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptAction extends z.ZodType<TTestScriptAction> {
  get typeName(): 'TestScriptAction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptAction = z.lazy(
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
        operation: TestScriptOperation.optional(),
        assert: TestScriptAssert.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptAction =
  ZTestScriptAction as unknown as ITestScriptAction

Object.defineProperty(TestScriptAction, 'typeName', {
  get: () => 'TestScriptAction',
  enumerable: true,
  configurable: true,
})
