import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import {
  TestScriptRequestHeader,
  type TTestScriptRequestHeader,
} from './TestScriptRequestHeader'
import { Id, type TId } from './Id'

export type TTestScriptOperation = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCoding
  resource?: TCode
  _resource?: TElement
  label?: string
  _label?: TElement
  description?: string
  _description?: TElement
  accept?: TCode
  _accept?: TElement
  contentType?: TCode
  _contentType?: TElement
  destination?: number
  _destination?: TElement
  encodeRequestUrl?: boolean
  _encodeRequestUrl?: TElement
  method?: TCode
  _method?: TElement
  origin?: number
  _origin?: TElement
  params?: string
  _params?: TElement
  requestHeader?: Array<TTestScriptRequestHeader>
  requestId?: TId
  _requestId?: TElement
  responseId?: TId
  _responseId?: TElement
  sourceId?: TId
  _sourceId?: TElement
  targetId?: TId
  _targetId?: TElement
  url?: string
  _url?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScriptOperation extends z.ZodType<TTestScriptOperation> {
  get typeName(): 'TestScriptOperation'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScriptOperation = z.lazy(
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
        type: Coding.optional(),
        resource: Code.optional(),
        _resource: Element.optional(),
        label: z.string().optional(),
        _label: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        accept: Code.optional(),
        _accept: Element.optional(),
        contentType: Code.optional(),
        _contentType: Element.optional(),
        destination: z.number().int().optional(),
        _destination: Element.optional(),
        encodeRequestUrl: z.boolean().optional(),
        _encodeRequestUrl: Element.optional(),
        method: Code.optional(),
        _method: Element.optional(),
        origin: z.number().int().optional(),
        _origin: Element.optional(),
        params: z.string().optional(),
        _params: Element.optional(),
        requestHeader: z
          .array(TestScriptRequestHeader)
          .describe('Header elements would be used to set HTTP headers.')
          .optional(),
        requestId: Id.optional(),
        _requestId: Element.optional(),
        responseId: Id.optional(),
        _responseId: Element.optional(),
        sourceId: Id.optional(),
        _sourceId: Element.optional(),
        targetId: Id.optional(),
        _targetId: Element.optional(),
        url: z.string().optional(),
        _url: Element.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScriptOperation =
  ZTestScriptOperation as unknown as ITestScriptOperation

Object.defineProperty(TestScriptOperation, 'typeName', {
  get: () => 'TestScriptOperation',
  enumerable: true,
  configurable: true,
})
