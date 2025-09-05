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
import { Instant, type TInstant } from './Instant'

export type TSlot = {
  resourceType: 'Slot'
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
  serviceCategory?: Array<TCodeableConcept>
  serviceType?: Array<TCodeableConcept>
  specialty?: Array<TCodeableConcept>
  appointmentType?: TCodeableConcept
  schedule: TReference
  status?: TCode
  _status?: TElement
  start?: TInstant
  _start?: TElement
  end?: TInstant
  _end?: TElement
  overbooked?: boolean
  _overbooked?: TElement
  comment?: string
  _comment?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISlot extends z.ZodType<TSlot> {
  get typeName(): 'Slot'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSlot = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z.literal('Slot').describe('This is a Slot resource'),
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
        serviceCategory: z
          .array(CodeableConcept)
          .describe(
            'A broad categorization of the service that is to be performed during this appointment.'
          )
          .optional(),
        serviceType: z
          .array(CodeableConcept)
          .describe(
            'The type of appointments that can be booked into this slot (ideally this would be an identifiable service - which is at a location, rather than the location itself). If provided then this overrides the value provided on the availability resource.'
          )
          .optional(),
        specialty: z
          .array(CodeableConcept)
          .describe(
            'The specialty of a practitioner that would be required to perform the service requested in this appointment.'
          )
          .optional(),
        appointmentType: CodeableConcept.optional(),
        schedule: Reference,
        status: Code.optional(),
        _status: Element.optional(),
        start: Instant.optional(),
        _start: Element.optional(),
        end: Instant.optional(),
        _end: Element.optional(),
        overbooked: z.boolean().optional(),
        _overbooked: Element.optional(),
        comment: z.string().optional(),
        _comment: Element.optional(),
      })
      .passthrough()
      .describe(
        'A slot of time on a schedule that may be available for booking appointments.'
      )
  )
)
export const Slot = ZSlot as unknown as ISlot

Object.defineProperty(Slot, 'typeName', {
  get: () => 'Slot',
  enumerable: true,
  configurable: true,
})
