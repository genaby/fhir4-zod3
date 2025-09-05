import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'
import {
  CareTeamParticipant,
  type TCareTeamParticipant,
} from './CareTeamParticipant'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Annotation, type TAnnotation } from './Annotation'

export type TCareTeam = {
  resourceType: 'CareTeam'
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
  identifier?: Array<TIdentifier>
  status?: TCode
  _status?: TElement
  category?: Array<TCodeableConcept>
  name?: string
  _name?: TElement
  subject?: TReference
  encounter?: TReference
  period?: TPeriod
  participant?: Array<TCareTeamParticipant>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  managingOrganization?: Array<TReference>
  telecom?: Array<TContactPoint>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICareTeam extends z.ZodType<TCareTeam> {
  get typeName(): 'CareTeam'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCareTeam = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CareTeam')
          .describe('This is a CareTeam resource'),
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
        identifier: z
          .array(Identifier)
          .describe(
            'Business identifiers assigned to this care team by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Identifies what kind of team.  This is to support differentiation between multiple co-existing teams, such as care plan team, episode of care team, longitudinal care team.'
          )
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        period: Period.optional(),
        participant: z
          .array(CareTeamParticipant)
          .describe(
            'Identifies all people and organizations who are expected to be involved in the care team.'
          )
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe('Describes why the care team exists.')
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe('Condition(s) that this care team addresses.')
          .optional(),
        managingOrganization: z
          .array(Reference)
          .describe('The organization responsible for the care team.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'A central contact detail for the care team (that applies to all members).'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe('Comments made about the CareTeam.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The Care Team includes all the people and organizations who plan to participate in the coordination and delivery of care for a patient.'
      )
  )
)
export const CareTeam = ZCareTeam as unknown as ICareTeam

Object.defineProperty(CareTeam, 'typeName', {
  get: () => 'CareTeam',
  enumerable: true,
  configurable: true,
})
