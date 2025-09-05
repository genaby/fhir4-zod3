import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Coding, type TCoding } from './Coding'

export type TTestScriptDestination = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  index?: number
  _index?: TElement
  profile: TCoding
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptDestination
  extends z.ZodType<TTestScriptDestination> {
  get typeName(): 'TestScriptDestination'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptDestination = z.lazy(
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
        index: z.number().int().optional(),
        _index: Element.optional(),
        profile: Coding,
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptDestination =
  ZTestScriptDestination as unknown as ITestScriptDestination

Object.defineProperty(TestScriptDestination, 'typeName', {
  get: () => 'TestScriptDestination',
  enumerable: true,
  configurable: true,
})
