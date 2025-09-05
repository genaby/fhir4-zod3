import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'
import { Element, type TElement } from './Element'

export type TGroupMember = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  entity: TReference
  period?: TPeriod
  inactive?: boolean
  _inactive?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGroupMember extends z.ZodType<TGroupMember> {
  get typeName(): 'GroupMember'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGroupMember = z.lazy(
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
        entity: Reference,
        period: Period.optional(),
        inactive: z.boolean().optional(),
        _inactive: Element.optional(),
      })
      .passthrough()
      .describe(
        "Represents a defined collection of entities that may be discussed or acted upon collectively but which are not expected to act collectively, and are not formally or legally recognized; i.e. a collection of entities that isn't an Organization."
      )
  )
)
export const GroupMember = ZGroupMember as unknown as IGroupMember

Object.defineProperty(GroupMember, 'typeName', {
  get: () => 'GroupMember',
  enumerable: true,
  configurable: true,
})
