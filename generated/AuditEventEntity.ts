import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Coding, type TCoding } from './Coding'
import { Element, type TElement } from './Element'
import { AuditEventDetail, type TAuditEventDetail } from './AuditEventDetail'

export type TAuditEventEntity = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  what?: TReference
  type?: TCoding
  role?: TCoding
  lifecycle?: TCoding
  securityLabel?: Array<TCoding>
  name?: string
  _name?: TElement
  description?: string
  _description?: TElement
  query?: string
  _query?: TElement
  detail?: Array<TAuditEventDetail>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEventEntity extends z.ZodType<TAuditEventEntity> {
  get typeName(): 'AuditEventEntity'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEventEntity = z.lazy(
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
        what: Reference.optional(),
        type: Coding.optional(),
        role: Coding.optional(),
        lifecycle: Coding.optional(),
        securityLabel: z
          .array(Coding)
          .describe('Security labels for the identified entity.')
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        query: z.string().base64().describe('base64 encoded bytes').optional(),
        _query: Element.optional(),
        detail: z
          .array(AuditEventDetail)
          .describe(
            'Tagged value pairs for conveying additional information about the entity.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEventEntity =
  ZAuditEventEntity as unknown as IAuditEventEntity

Object.defineProperty(AuditEventEntity, 'typeName', {
  get: () => 'AuditEventEntity',
  enumerable: true,
  configurable: true,
})
