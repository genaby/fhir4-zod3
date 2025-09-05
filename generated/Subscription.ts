import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Instant, type TInstant } from './Instant'
import {
  SubscriptionChannel,
  type TSubscriptionChannel,
} from './SubscriptionChannel'

export type TSubscription = {
  resourceType: 'Subscription'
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
  status?: TCode
  _status?: TElement
  contact?: Array<TContactPoint>
  end?: TInstant
  _end?: TElement
  reason?: string
  _reason?: TElement
  criteria?: string
  _criteria?: TElement
  error?: string
  _error?: TElement
  channel: TSubscriptionChannel
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISubscription extends z.ZodType<TSubscription> {
  get typeName(): 'Subscription'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSubscription = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Subscription')
          .describe('This is a Subscription resource'),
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
        status: Code.optional(),
        _status: Element.optional(),
        contact: z
          .array(ContactPoint)
          .describe(
            'Contact details for a human to contact about the subscription. The primary use of this for system administrator troubleshooting.'
          )
          .optional(),
        end: Instant.optional(),
        _end: Element.optional(),
        reason: z.string().optional(),
        _reason: Element.optional(),
        criteria: z.string().optional(),
        _criteria: Element.optional(),
        error: z.string().optional(),
        _error: Element.optional(),
        channel: SubscriptionChannel,
      })
      .passthrough()
      .describe(
        'The subscription resource is used to define a push-based subscription from a server to another system. Once a subscription is registered with the server, the server checks every resource that is created or updated, and if the resource matches the given criteria, it sends a message on the defined "channel" so that another system can take an appropriate action.'
      )
  )
)
export const Subscription = ZSubscription as unknown as ISubscription

Object.defineProperty(Subscription, 'typeName', {
  get: () => 'Subscription',
  enumerable: true,
  configurable: true,
})
