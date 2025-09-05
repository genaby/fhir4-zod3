import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Id, type TId } from './Id'
import { Uri, type TUri } from './Uri'

export type TExpression = {
  id?: string
  extension?: Array<TExtension>
  description?: string
  _description?: TElement
  name?: TId
  _name?: TElement
  language?: 'text/cql' | 'text/fhirpath' | 'application/x-fhir-query'
  _language?: TElement
  expression?: string
  _expression?: TElement
  reference?: TUri
  _reference?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExpression extends z.ZodType<TExpression> {
  get typeName(): 'Expression'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExpression = z.lazy(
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
        description: z.string().optional(),
        _description: Element.optional(),
        name: Id.optional(),
        _name: Element.optional(),
        language: z
          .enum(['text/cql', 'text/fhirpath', 'application/x-fhir-query'])
          .describe('The media type of the language for the expression.')
          .optional(),
        _language: Element.optional(),
        expression: z.string().optional(),
        _expression: Element.optional(),
        reference: Uri.optional(),
        _reference: Element.optional(),
      })
      .passthrough()
      .describe(
        'A expression that is evaluated in a specified context and returns a value. The context of use of the expression must specify the context in which the expression is evaluated, and how the result of the expression is used.'
      )
  )
)
export const Expression = ZExpression as unknown as IExpression

Object.defineProperty(Expression, 'typeName', {
  get: () => 'Expression',
  enumerable: true,
  configurable: true,
})
