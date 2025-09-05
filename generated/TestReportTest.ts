import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { TestReportAction1, type TTestReportAction1 } from './TestReportAction1'

export type TTestReportTest = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  action: Array<TTestReportAction1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestReportTest extends z.ZodType<TTestReportTest> {
  get typeName(): 'TestReportTest'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestReportTest = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        action: z
          .array(TestReportAction1)
          .describe(
            'Action would contain either an operation or an assertion.'
          ),
      })
      .passthrough()
      .describe(
        'A summary of information based on the results of executing a TestScript.'
      )
  )
)
export const TestReportTest = ZTestReportTest as unknown as ITestReportTest

Object.defineProperty(TestReportTest, 'typeName', {
  get: () => 'TestReportTest',
  enumerable: true,
  configurable: true,
})
