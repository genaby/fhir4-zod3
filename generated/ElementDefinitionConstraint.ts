import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Canonical, type TCanonical } from './Canonical'

export type TElementDefinitionConstraint = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  key?: TId
  _key?: TElement
  requirements?: string
  _requirements?: TElement
  severity?: 'error' | 'warning'
  _severity?: TElement
  human?: string
  _human?: TElement
  expression?: string
  _expression?: TElement
  xpath?: string
  _xpath?: TElement
  source?: TCanonical
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IElementDefinitionConstraint
  extends z.ZodType<TElementDefinitionConstraint> {
  get typeName(): 'ElementDefinitionConstraint'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZElementDefinitionConstraint = z.lazy(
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
        key: Id.optional(),
        _key: Element.optional(),
        requirements: z.string().optional(),
        _requirements: Element.optional(),
        severity: z
          .enum(['error', 'warning'])
          .describe(
            'Identifies the impact constraint violation has on the conformance of the instance.'
          )
          .optional(),
        _severity: Element.optional(),
        human: z.string().optional(),
        _human: Element.optional(),
        expression: z.string().optional(),
        _expression: Element.optional(),
        xpath: z.string().optional(),
        _xpath: Element.optional(),
        source: Canonical.optional(),
      })
      .passthrough()
      .describe(
        'Captures constraints on each element within the resource, profile, or extension.'
      )
  )
)
export const ElementDefinitionConstraint =
  ZElementDefinitionConstraint as unknown as IElementDefinitionConstraint

Object.defineProperty(ElementDefinitionConstraint, 'typeName', {
  get: () => 'ElementDefinitionConstraint',
  enumerable: true,
  configurable: true,
})
