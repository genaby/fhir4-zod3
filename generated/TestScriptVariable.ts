import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Id, type TId } from './Id'

export type TTestScriptVariable = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: string
  _name?: TElement
  defaultValue?: string
  _defaultValue?: TElement
  description?: string
  _description?: TElement
  expression?: string
  _expression?: TElement
  headerField?: string
  _headerField?: TElement
  hint?: string
  _hint?: TElement
  path?: string
  _path?: TElement
  sourceId?: TId
  _sourceId?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptVariable extends z.ZodType<TTestScriptVariable> {
  get typeName(): 'TestScriptVariable'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptVariable = z.lazy(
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
        defaultValue: z.string().optional(),
        _defaultValue: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        expression: z.string().optional(),
        _expression: Element.optional(),
        headerField: z.string().optional(),
        _headerField: Element.optional(),
        hint: z.string().optional(),
        _hint: Element.optional(),
        path: z.string().optional(),
        _path: Element.optional(),
        sourceId: Id.optional(),
        _sourceId: Element.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptVariable =
  ZTestScriptVariable as unknown as ITestScriptVariable

Object.defineProperty(TestScriptVariable, 'typeName', {
  get: () => 'TestScriptVariable',
  enumerable: true,
  configurable: true,
})
