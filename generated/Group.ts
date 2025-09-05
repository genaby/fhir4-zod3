import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { Reference, type TReference } from './Reference'
import {
  GroupCharacteristic,
  type TGroupCharacteristic,
} from './GroupCharacteristic'
import { GroupMember, type TGroupMember } from './GroupMember'

export type TGroup = {
  resourceType: 'Group'
  id?: string
  meta?: TMeta
  implicitRules?: TUri
  _implicitRules?: TElement
  language?: TCode
  _language?: TElement
  text?: TNarrative
  contained?: Array<TResourceList>
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  identifier?: Array<TIdentifier>
  active?: boolean
  _active?: TElement
  type?: TCode
  _type?: TElement
  actual?: boolean
  _actual?: TElement
  code?: TCodeableConcept
  name?: string
  _name?: TElement
  quantity?: TUnsignedInt
  _quantity?: TElement
  managingEntity?: TReference
  characteristic?: Array<TGroupCharacteristic>
  member?: Array<TGroupMember>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGroup extends z.ZodType<TGroup> {
  get typeName(): 'Group'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGroup = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Group').describe('This is a Group resource'),
        id: z.string().optional(),
        meta: Meta.optional(),
        implicitRules: Uri.optional(),
        _implicitRules: Element.optional(),
        language: Code.optional(),
        _language: Element.optional(),
        text: Narrative.optional(),
        contained: z
          .array(ResourceList)
          .describe(
            'These resources do not have an independent existence apart from the resource that contains them - they cannot be identified independently, and nor can they have their own independent transaction scope.'
          )
          .optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the resource. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the resource and that modifies the understanding of the element that contains it and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer is allowed to define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        identifier: z
          .array(Identifier)
          .describe('A unique business identifier for this group.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        actual: z.boolean().optional(),
        _actual: Element.optional(),
        code: CodeableConcept.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        quantity: UnsignedInt.optional(),
        _quantity: Element.optional(),
        managingEntity: Reference.optional(),
        characteristic: z
          .array(GroupCharacteristic)
          .describe(
            'Identifies traits whose presence r absence is shared by members of the group.'
          )
          .optional(),
        member: z
          .array(GroupMember)
          .describe(
            'Identifies the resource instances that are members of the group.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        "Represents a defined collection of entities that may be discussed or acted upon collectively but which are not expected to act collectively, and are not formally or legally recognized; i.e. a collection of entities that isn't an Organization."
      )
  )
)
export const Group = ZGroup as unknown as IGroup

Object.defineProperty(Group, 'typeName', {
  get: () => 'Group',
  enumerable: true,
  configurable: true,
})
