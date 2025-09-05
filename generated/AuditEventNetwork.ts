import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'

export type TAuditEventNetwork = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  address?: string
  _address?: TElement
  type?: TCode
  _type?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEventNetwork extends z.ZodType<TAuditEventNetwork> {
  get typeName(): 'AuditEventNetwork'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEventNetwork = z.lazy(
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
        address: z.string().optional(),
        _address: Element.optional(),
        type: Code.optional(),
        _type: Element.optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEventNetwork =
  ZAuditEventNetwork as unknown as IAuditEventNetwork

Object.defineProperty(AuditEventNetwork, 'typeName', {
  get: () => 'AuditEventNetwork',
  enumerable: true,
  configurable: true,
})
