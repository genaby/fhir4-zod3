import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { TestReportAction, type TTestReportAction } from './TestReportAction'

export type TTestReportSetup = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  action: Array<TTestReportAction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestReportSetup extends z.ZodType<TTestReportSetup> {
  get typeName(): 'TestReportSetup'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestReportSetup = z.lazy(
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
        action: z
          .array(TestReportAction)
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
export const TestReportSetup = ZTestReportSetup as unknown as ITestReportSetup

Object.defineProperty(TestReportSetup, 'typeName', {
  get: () => 'TestReportSetup',
  enumerable: true,
  configurable: true,
})
