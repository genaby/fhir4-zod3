import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { ProvenanceAgent, type TProvenanceAgent } from './ProvenanceAgent'

export type TProvenanceEntity = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  role?: TCode
  _role?: TElement
  what: TReference
  agent?: Array<TProvenanceAgent>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IProvenanceEntity extends z.ZodType<TProvenanceEntity> {
  get typeName(): 'ProvenanceEntity'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZProvenanceEntity = z.lazy(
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
        role: Code.optional(),
        _role: Element.optional(),
        what: Reference,
        agent: z
          .array(ProvenanceAgent)
          .describe(
            "The entity is attributed to an agent to express the agent's responsibility for that entity, possibly along with other agents. This description can be understood as shorthand for saying that the agent was responsible for the activity which generated the entity."
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Provenance of a resource is a record that describes entities and processes involved in producing and delivering or otherwise influencing that resource. Provenance provides a critical foundation for assessing authenticity, enabling trust, and allowing reproducibility. Provenance assertions are a form of contextual metadata and can themselves become important records with their own provenance. Provenance statement indicates clinical significance in terms of confidence in authenticity, reliability, and trustworthiness, integrity, and stage in lifecycle (e.g. Document Completion - has the artifact been legally authenticated), all of which may impact security, privacy, and trust policies.'
      )
  )
)
export const ProvenanceEntity =
  ZProvenanceEntity as unknown as IProvenanceEntity

Object.defineProperty(ProvenanceEntity, 'typeName', {
  get: () => 'ProvenanceEntity',
  enumerable: true,
  configurable: true,
})
