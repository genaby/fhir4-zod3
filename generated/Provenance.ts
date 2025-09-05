import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'
import { Instant, type TInstant } from './Instant'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ProvenanceAgent, type TProvenanceAgent } from './ProvenanceAgent'
import { ProvenanceEntity, type TProvenanceEntity } from './ProvenanceEntity'
import { Signature, type TSignature } from './Signature'

export type TProvenance = {
  resourceType: 'Provenance'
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
  target: Array<TReference>
  occurredPeriod?: TPeriod
  occurredDateTime?: string
  _occurredDateTime?: TElement
  recorded?: TInstant
  _recorded?: TElement
  policy?: Array<TUri>
  _policy?: Array<TElement>
  location?: TReference
  reason?: Array<TCodeableConcept>
  activity?: TCodeableConcept
  agent: Array<TProvenanceAgent>
  entity?: Array<TProvenanceEntity>
  signature?: Array<TSignature>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IProvenance extends z.ZodType<TProvenance> {
  get typeName(): 'Provenance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZProvenance = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Provenance')
          .describe('This is a Provenance resource'),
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
        target: z
          .array(Reference)
          .describe(
            'The Reference(s) that were generated or updated by  the activity described in this resource. A provenance can point to more than one target if multiple resources were created/updated by the same activity.'
          ),
        occurredPeriod: Period.optional(),
        occurredDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The period during which the activity occurred.')
          .optional(),
        _occurredDateTime: Element.optional(),
        recorded: Instant.optional(),
        _recorded: Element.optional(),
        policy: z
          .array(Uri)
          .describe(
            'Policy or plan the activity was defined by. Typically, a single activity may have multiple applicable policy documents, such as patient consent, guarantor funding, etc.'
          )
          .optional(),
        _policy: z.array(Element).describe('Extensions for policy').optional(),
        location: Reference.optional(),
        reason: z
          .array(CodeableConcept)
          .describe('The reason that the activity was taking place.')
          .optional(),
        activity: CodeableConcept.optional(),
        agent: z
          .array(ProvenanceAgent)
          .describe(
            'An actor taking a role in an activity  for which it can be assigned some degree of responsibility for the activity taking place.'
          ),
        entity: z
          .array(ProvenanceEntity)
          .describe('An entity used in this activity.')
          .optional(),
        signature: z
          .array(Signature)
          .describe(
            'A digital signature on the target Reference(s). The signer should match a Provenance.agent. The purpose of the signature is indicated.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Provenance of a resource is a record that describes entities and processes involved in producing and delivering or otherwise influencing that resource. Provenance provides a critical foundation for assessing authenticity, enabling trust, and allowing reproducibility. Provenance assertions are a form of contextual metadata and can themselves become important records with their own provenance. Provenance statement indicates clinical significance in terms of confidence in authenticity, reliability, and trustworthiness, integrity, and stage in lifecycle (e.g. Document Completion - has the artifact been legally authenticated), all of which may impact security, privacy, and trust policies.'
      )
  )
)
export const Provenance = ZProvenance as unknown as IProvenance

Object.defineProperty(Provenance, 'typeName', {
  get: () => 'Provenance',
  enumerable: true,
  configurable: true,
})
