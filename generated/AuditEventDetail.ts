import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'

export type TAuditEventDetail = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: string
  _type?: TElement
  valueString?: string
  _valueString?: TElement
  valueBase64Binary?: string
  _valueBase64Binary?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEventDetail extends z.ZodType<TAuditEventDetail> {
  get typeName(): 'AuditEventDetail'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEventDetail = z.lazy(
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
        type: z.string().optional(),
        _type: Element.optional(),
        valueString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The  value of the extra detail.')
          .optional(),
        _valueString: Element.optional(),
        valueBase64Binary: z
          .string()
          .regex(new RegExp('^(\\s*([0-9a-zA-Z\\+/=]){4}\\s*)+$'))
          .describe('The  value of the extra detail.')
          .optional(),
        _valueBase64Binary: Element.optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEventDetail =
  ZAuditEventDetail as unknown as IAuditEventDetail

Object.defineProperty(AuditEventDetail, 'typeName', {
  get: () => 'AuditEventDetail',
  enumerable: true,
  configurable: true,
})
