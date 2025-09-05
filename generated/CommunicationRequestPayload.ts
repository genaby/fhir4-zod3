import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Attachment, type TAttachment } from './Attachment'
import { Reference, type TReference } from './Reference'

export type TCommunicationRequestPayload = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  contentString?: string
  _contentString?: TElement
  contentAttachment?: TAttachment
  contentReference?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICommunicationRequestPayload
  extends z.ZodType<TCommunicationRequestPayload> {
  get typeName(): 'CommunicationRequestPayload'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCommunicationRequestPayload = z.lazy(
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
        contentString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The communicated content (or for multi-part communications, one portion of the communication).'
          )
          .optional(),
        _contentString: Element.optional(),
        contentAttachment: Attachment.optional(),
        contentReference: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A request to convey information; e.g. the CDS system proposes that an alert be sent to a responsible provider, the CDS system proposes that the public health agency be notified about a reportable condition.'
      )
  )
)
export const CommunicationRequestPayload =
  ZCommunicationRequestPayload as unknown as ICommunicationRequestPayload

Object.defineProperty(CommunicationRequestPayload, 'typeName', {
  get: () => 'CommunicationRequestPayload',
  enumerable: true,
  configurable: true,
})
