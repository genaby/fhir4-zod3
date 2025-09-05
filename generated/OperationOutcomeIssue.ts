import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TOperationOutcomeIssue = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  severity?: TCode
  _severity?: TElement
  code?: TCode
  _code?: TElement
  details?: TCodeableConcept
  diagnostics?: string
  _diagnostics?: TElement
  location?: Array<string>
  _location?: Array<TElement>
  expression?: Array<string>
  _expression?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IOperationOutcomeIssue
  extends z.ZodType<TOperationOutcomeIssue> {
  get typeName(): 'OperationOutcomeIssue'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZOperationOutcomeIssue = z.lazy(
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
        severity: Code.optional(),
        _severity: Element.optional(),
        code: Code.optional(),
        _code: Element.optional(),
        details: CodeableConcept.optional(),
        diagnostics: z.string().optional(),
        _diagnostics: Element.optional(),
        location: z
          .array(z.string())
          .describe(
            'This element is deprecated because it is XML specific. It is replaced by issue.expression, which is format independent, and simpler to parse. \n\nFor resource issues, this will be a simple XPath limited to element names, repetition indicators and the default child accessor that identifies one of the elements in the resource that caused this issue to be raised.  For HTTP errors, will be "http." + the parameter name.'
          )
          .optional(),
        _location: z
          .array(Element)
          .describe('Extensions for location')
          .optional(),
        expression: z
          .array(z.string())
          .describe(
            'A [simple subset of FHIRPath](fhirpath.html#simple) limited to element names, repetition indicators and the default child accessor that identifies one of the elements in the resource that caused this issue to be raised.'
          )
          .optional(),
        _expression: z
          .array(Element)
          .describe('Extensions for expression')
          .optional(),
      })
      .passthrough()
      .describe(
        'A collection of error, warning, or information messages that result from a system action.'
      )
  )
)
export const OperationOutcomeIssue =
  ZOperationOutcomeIssue as unknown as IOperationOutcomeIssue

Object.defineProperty(OperationOutcomeIssue, 'typeName', {
  get: () => 'OperationOutcomeIssue',
  enumerable: true,
  configurable: true,
})
