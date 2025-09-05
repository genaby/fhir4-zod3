import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Element, type TElement } from './Element'
import { Uri, type TUri } from './Uri'
import { Coding, type TCoding } from './Coding'
import { AuditEventNetwork, type TAuditEventNetwork } from './AuditEventNetwork'

export type TAuditEventAgent = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCodeableConcept
  role?: Array<TCodeableConcept>
  who?: TReference
  altId?: string
  _altId?: TElement
  name?: string
  _name?: TElement
  requestor?: boolean
  _requestor?: TElement
  location?: TReference
  policy?: Array<TUri>
  _policy?: Array<TElement>
  media?: TCoding
  network?: TAuditEventNetwork
  purposeOfUse?: Array<TCodeableConcept>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAuditEventAgent extends z.ZodType<TAuditEventAgent> {
  get typeName(): 'AuditEventAgent'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAuditEventAgent = z.lazy(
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
        type: CodeableConcept.optional(),
        role: z
          .array(CodeableConcept)
          .describe(
            'The security role that the user was acting under, that come from local codes defined by the access control security system (e.g. RBAC, ABAC) used in the local context.'
          )
          .optional(),
        who: Reference.optional(),
        altId: z.string().optional(),
        _altId: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        requestor: z.boolean().optional(),
        _requestor: Element.optional(),
        location: Reference.optional(),
        policy: z
          .array(Uri)
          .describe(
            'The policy or plan that authorized the activity being recorded. Typically, a single activity may have multiple applicable policies, such as patient consent, guarantor funding, etc. The policy would also indicate the security token used.'
          )
          .optional(),
        _policy: z.array(Element).describe('Extensions for policy').optional(),
        media: Coding.optional(),
        network: AuditEventNetwork.optional(),
        purposeOfUse: z
          .array(CodeableConcept)
          .describe(
            'The reason (purpose of use), specific to this agent, that was used during the event being recorded.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of an event made for purposes of maintaining a security log. Typical uses include detection of intrusion attempts and monitoring for inappropriate usage.'
      )
  )
)
export const AuditEventAgent = ZAuditEventAgent as unknown as IAuditEventAgent

Object.defineProperty(AuditEventAgent, 'typeName', {
  get: () => 'AuditEventAgent',
  enumerable: true,
  configurable: true,
})
