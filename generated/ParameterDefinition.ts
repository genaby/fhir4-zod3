import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TParameterDefinition = {
  id?: string
  extension?: Array<TExtension>
  name?: TCode
  _name?: TElement
  use?: TCode
  _use?: TElement
  min?: number
  _min?: TElement
  max?: string
  _max?: TElement
  documentation?: string
  _documentation?: TElement
  type?: TCode
  _type?: TElement
  profile?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IParameterDefinition extends z.ZodType<TParameterDefinition> {
  get typeName(): 'ParameterDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZParameterDefinition = z.lazy(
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
        name: Code.optional(),
        _name: Element.optional(),
        use: Code.optional(),
        _use: Element.optional(),
        min: z.number().int().optional(),
        _min: Element.optional(),
        max: z.string().optional(),
        _max: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        profile: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'The parameters to the module. This collection specifies both the input and output parameters. Input parameters are provided by the caller as part of the $evaluate operation. Output parameters are included in the GuidanceResponse.'
      )
  )
)
export const ParameterDefinition =
  ZParameterDefinition as unknown as IParameterDefinition

Object.defineProperty(ParameterDefinition, 'typeName', {
  get: () => 'ParameterDefinition',
  enumerable: true,
  configurable: true,
})
