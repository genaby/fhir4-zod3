import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'

export type TCodeSystemFilter = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  code?: TCode
  _code?: TElement
  description?: string
  _description?: TElement
  operator?: Array<TCode>
  _operator?: Array<TElement>
  value?: string
  _value?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICodeSystemFilter extends z.ZodType<TCodeSystemFilter> {
  get typeName(): 'CodeSystemFilter'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCodeSystemFilter = z.lazy(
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
        code: Code.optional(),
        _code: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        operator: z
          .array(Code)
          .describe('A list of operators that can be used with the filter.')
          .optional(),
        _operator: z
          .array(Element)
          .describe('Extensions for operator')
          .optional(),
        value: z.string().optional(),
        _value: Element.optional(),
      })
      .passthrough()
      .describe(
        'The CodeSystem resource is used to declare the existence of and describe a code system or code system supplement and its key properties, and optionally define a part or all of its content.'
      )
  )
)
export const CodeSystemFilter =
  ZCodeSystemFilter as unknown as ICodeSystemFilter

Object.defineProperty(CodeSystemFilter, 'typeName', {
  get: () => 'CodeSystemFilter',
  enumerable: true,
  configurable: true,
})
