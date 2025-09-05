import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Coding, type TCoding } from './Coding'
import { Period, type TPeriod } from './Period'
import { Instant, type TInstant } from './Instant'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { AuditEventAgent, type TAuditEventAgent } from './AuditEventAgent'
import { AuditEventSource, type TAuditEventSource } from './AuditEventSource'
import { AuditEventEntity, type TAuditEventEntity } from './AuditEventEntity'

export type TAuditEvent = {
  resourceType: 'AuditEvent'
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
  type: TCoding
  subtype?: Array<TCoding>
  action?: TCode
  _action?: TElement
  period?: TPeriod
  recorded?: TInstant
  _recorded?: TElement
  outcome?: TCode
  _outcome?: TElement
  outcomeDesc?: string
  _outcomeDesc?: TElement
  purposeOfEvent?: Array<TCodeableConcept>
  agent: Array<TAuditEventAgent>
  source: TAuditEventSource
  entity?: Array<TAuditEventEntity>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEvent extends z.ZodType<TAuditEvent> {
  get typeName(): 'AuditEvent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEvent = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('AuditEvent')
          .describe('This is a AuditEvent resource'),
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
        type: Coding,
        subtype: z
          .array(Coding)
          .describe('Identifier for the category of event.')
          .optional(),
        action: Code.optional(),
        _action: Element.optional(),
        period: Period.optional(),
        recorded: Instant.optional(),
        _recorded: Element.optional(),
        outcome: Code.optional(),
        _outcome: Element.optional(),
        outcomeDesc: z.string().optional(),
        _outcomeDesc: Element.optional(),
        purposeOfEvent: z
          .array(CodeableConcept)
          .describe(
            'The purposeOfUse (reason) that was used during the event being recorded.'
          )
          .optional(),
        agent: z
          .array(AuditEventAgent)
          .describe(
            'An actor taking an active role in the event or activity that is logged.'
          ),
        source: AuditEventSource,
        entity: z
          .array(AuditEventEntity)
          .describe(
            'Specific instances of data or objects that have been accessed.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEvent = ZAuditEvent as unknown as IAuditEvent

Object.defineProperty(AuditEvent, 'typeName', {
  get: () => 'AuditEvent',
  enumerable: true,
  configurable: true,
})
