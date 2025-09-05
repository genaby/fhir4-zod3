import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  SupplyDeliverySuppliedItem,
  type TSupplyDeliverySuppliedItem,
} from './SupplyDeliverySuppliedItem'
import { Period, type TPeriod } from './Period'
import { Timing, type TTiming } from './Timing'

export type TSupplyDelivery = {
  resourceType: 'SupplyDelivery'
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
  basedOn?: Array<TReference>
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  patient?: TReference
  type?: TCodeableConcept
  suppliedItem?: TSupplyDeliverySuppliedItem
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  occurrenceTiming?: TTiming
  supplier?: TReference
  destination?: TReference
  receiver?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISupplyDelivery extends z.ZodType<TSupplyDelivery> {
  get typeName(): 'SupplyDelivery'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSupplyDelivery = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('SupplyDelivery')
          .describe('This is a SupplyDelivery resource'),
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
            'Identifier for the supply delivery event that is used to identify it across multiple disparate systems.'
          )
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A plan, proposal or order that is fulfilled in whole or in part by this event.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger event of which this particular event is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        patient: Reference.optional(),
        type: CodeableConcept.optional(),
        suppliedItem: SupplyDeliverySuppliedItem.optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('The date or time(s) the activity occurred.')
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        occurrenceTiming: Timing.optional(),
        supplier: Reference.optional(),
        destination: Reference.optional(),
        receiver: z
          .array(Reference)
          .describe('Identifies the person who picked up the Supply.')
          .optional(),
      })
      .passthrough()
      .describe('Record of delivery of what is supplied.')
  )
)
export const SupplyDelivery = ZSupplyDelivery as unknown as ISupplyDelivery

Object.defineProperty(SupplyDelivery, 'typeName', {
  get: () => 'SupplyDelivery',
  enumerable: true,
  configurable: true,
})
