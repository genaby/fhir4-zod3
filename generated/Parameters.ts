import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import {
  ParametersParameter,
  type TParametersParameter,
} from './ParametersParameter'

export type TParameters = {
  resourceType: 'Parameters'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  parameter?: Array<TParametersParameter>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IParameters extends z.ZodType<TParameters> {
  get typeName(): 'Parameters'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZParameters = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Parameters')
          .describe('This is a Parameters resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        parameter: z
          .array(ParametersParameter)
          .describe('A parameter passed to or received from the operation.')
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource is a non-persisted resource used to pass information into and back from an [operation](operations.html). It has no other use, and there is no RESTful endpoint associated with it.'
      )
  )
)
export const Parameters = ZParameters as unknown as IParameters

Object.defineProperty(Parameters, 'typeName', {
  get: () => 'Parameters',
  enumerable: true,
  configurable: true,
})
