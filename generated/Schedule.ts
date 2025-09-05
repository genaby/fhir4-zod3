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

export type TSchedule = {
  resourceType: 'Schedule'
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
  active?: boolean
  _active?: TElement
  serviceCategory?: Array<TCodeableConcept>
  serviceType?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  actor: Array<TReference>
  planningHorizon?: TPeriod
  comment?: string
  _comment?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISchedule extends z.ZodType<TSchedule> {
  get typeName(): 'Schedule'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSchedule = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Schedule')
          .describe('This is a Schedule resource'),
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
          .describe('External Ids for this item.')
          .optional(),
        active: z.boolean().optional(),
        _active: Element.optional(),
        serviceCategory: z
          .array(CodeableConcept)
          .describe(
            'A broad categorization of the service that is to be performed during this appointment.'
          )
          .optional(),
        serviceType: z
          .array(CodeableConcept)
          .describe(
            'The specific service that is to be performed during this appointment.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe(
            'The specialty of a practitioner that would be required to perform the service requested in this appointment.'
          )
          .optional(),
        actor: z
          .array(Reference)
          .describe(
            'Slots that reference this schedule resource provide the availability details to these referenced resource(s).'
          ),
        planningHorizon: Period.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
      })
      .passthrough()
      .describe(
        'A container for slots of time that may be available for booking appointments.'
      )
  )
)
export const Schedule = ZSchedule as unknown as ISchedule

Object.defineProperty(Schedule, 'typeName', {
  get: () => 'Schedule',
  enumerable: true,
  configurable: true,
})
