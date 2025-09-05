import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Id, type TId } from './Id'

export type TTestScriptAssert = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  label?: string
  _label?: TElement
  description?: string
  _description?: TElement
  direction?: TCode
  _direction?: TElement
  compareToSourceId?: string
  _compareToSourceId?: TElement
  compareToSourceExpression?: string
  _compareToSourceExpression?: TElement
  compareToSourcePath?: string
  _compareToSourcePath?: TElement
  contentType?: TCode
  _contentType?: TElement
  expression?: string
  _expression?: TElement
  headerField?: string
  _headerField?: TElement
  minimumId?: string
  _minimumId?: TElement
  navigationLinks?: boolean
  _navigationLinks?: TElement
  operator?: TCode
  _operator?: TElement
  path?: string
  _path?: TElement
  requestMethod?: TCode
  _requestMethod?: TElement
  requestURL?: string
  _requestURL?: TElement
  resource?: TCode
  _resource?: TElement
  response?: TCode
  _response?: TElement
  responseCode?: string
  _responseCode?: TElement
  sourceId?: TId
  _sourceId?: TElement
  validateProfileId?: TId
  _validateProfileId?: TElement
  value?: string
  _value?: TElement
  warningOnly?: boolean
  _warningOnly?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptAssert extends z.ZodType<TTestScriptAssert> {
  get typeName(): 'TestScriptAssert'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptAssert = z.lazy(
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
        label: z.string().optional(),
        _label: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        direction: Code.optional(),
        _direction: Element.optional(),
        compareToSourceId: z.string().optional(),
        _compareToSourceId: Element.optional(),
        compareToSourceExpression: z.string().optional(),
        _compareToSourceExpression: Element.optional(),
        compareToSourcePath: z.string().optional(),
        _compareToSourcePath: Element.optional(),
        contentType: Code.optional(),
        _contentType: Element.optional(),
        expression: z.string().optional(),
        _expression: Element.optional(),
        headerField: z.string().optional(),
        _headerField: Element.optional(),
        minimumId: z.string().optional(),
        _minimumId: Element.optional(),
        navigationLinks: z.boolean().optional(),
        _navigationLinks: Element.optional(),
        operator: Code.optional(),
        _operator: Element.optional(),
        path: z.string().optional(),
        _path: Element.optional(),
        requestMethod: Code.optional(),
        _requestMethod: Element.optional(),
        requestURL: z.string().optional(),
        _requestURL: Element.optional(),
        resource: Code.optional(),
        _resource: Element.optional(),
        response: Code.optional(),
        _response: Element.optional(),
        responseCode: z.string().optional(),
        _responseCode: Element.optional(),
        sourceId: Id.optional(),
        _sourceId: Element.optional(),
        validateProfileId: Id.optional(),
        _validateProfileId: Element.optional(),
        value: z.string().optional(),
        _value: Element.optional(),
        warningOnly: z.boolean().optional(),
        _warningOnly: Element.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptAssert =
  ZTestScriptAssert as unknown as ITestScriptAssert

Object.defineProperty(TestScriptAssert, 'typeName', {
  get: () => 'TestScriptAssert',
  enumerable: true,
  configurable: true,
})
