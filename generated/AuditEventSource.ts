import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { Coding, type TCoding } from './Coding'

export type TAuditEventSource = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  site?: string
  _site?: TElement
  observer: TReference
  type?: Array<TCoding>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEventSource extends z.ZodType<TAuditEventSource> {
  get typeName(): 'AuditEventSource'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEventSource = z.lazy(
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
        site: z.string().optional(),
        _site: Element.optional(),
        observer: Reference,
        type: z
          .array(Coding)
          .describe(
            'Code specifying the type of source where event originated.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEventSource =
  ZAuditEventSource as unknown as IAuditEventSource

Object.defineProperty(AuditEventSource, 'typeName', {
  get: () => 'AuditEventSource',
  enumerable: true,
  configurable: true,
})
