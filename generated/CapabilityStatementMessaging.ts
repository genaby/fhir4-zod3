import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import {
  CapabilityStatementEndpoint,
  type TCapabilityStatementEndpoint,
} from './CapabilityStatementEndpoint'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { Element, type TElement } from './Element'
import {
  CapabilityStatementSupportedMessage,
  type TCapabilityStatementSupportedMessage,
} from './CapabilityStatementSupportedMessage'

export type TCapabilityStatementMessaging = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  endpoint?: Array<TCapabilityStatementEndpoint>
  reliableCache?: TUnsignedInt
  _reliableCache?: TElement
  documentation?: string
  _documentation?: TElement
  supportedMessage?: Array<TCapabilityStatementSupportedMessage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICapabilityStatementMessaging
  extends z.ZodType<TCapabilityStatementMessaging> {
  get typeName(): 'CapabilityStatementMessaging'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCapabilityStatementMessaging = z.lazy(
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
        endpoint: z
          .array(CapabilityStatementEndpoint)
          .describe(
            'An endpoint (network accessible address) to which messages and/or replies are to be sent.'
          )
          .optional(),
        reliableCache: UnsignedInt.optional(),
        _reliableCache: Element.optional(),
        documentation: z.string().optional(),
        _documentation: Element.optional(),
        supportedMessage: z
          .array(CapabilityStatementSupportedMessage)
          .describe(
            'References to message definitions for messages this system can send or receive.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A Capability Statement documents a set of capabilities (behaviors) of a FHIR Server for a particular version of FHIR that may be used as a statement of actual server functionality or a statement of required or desired server implementation.'
      )
  )
)
export const CapabilityStatementMessaging =
  ZCapabilityStatementMessaging as unknown as ICapabilityStatementMessaging

Object.defineProperty(CapabilityStatementMessaging, 'typeName', {
  get: () => 'CapabilityStatementMessaging',
  enumerable: true,
  configurable: true,
})
