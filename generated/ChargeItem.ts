import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Timing, type TTiming } from './Timing'
import {
  ChargeItemPerformer,
  type TChargeItemPerformer,
} from './ChargeItemPerformer'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'

export type TChargeItem = {
  resourceType: 'ChargeItem'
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
  definitionUri?: Array<TUri>
  _definitionUri?: Array<TElement>
  definitionCanonical?: Array<TCanonical>
  status?: TCode
  _status?: TElement
  partOf?: Array<TReference>
  code: TCodeableConcept
  subject: TReference
  context?: TReference
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  occurrenceTiming?: TTiming
  performer?: Array<TChargeItemPerformer>
  performingOrganization?: TReference
  requestingOrganization?: TReference
  costCenter?: TReference
  quantity?: TQuantity
  bodysite?: Array<TCodeableConcept>
  factorOverride?: number
  _factorOverride?: TElement
  priceOverride?: TMoney
  overrideReason?: string
  _overrideReason?: TElement
  enterer?: TReference
  enteredDate?: TDateTime
  _enteredDate?: TElement
  reason?: Array<TCodeableConcept>
  service?: Array<TReference>
  productReference?: TReference
  productCodeableConcept?: TCodeableConcept
  account?: Array<TReference>
  note?: Array<TAnnotation>
  supportingInformation?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IChargeItem extends z.ZodType<TChargeItem> {
  get typeName(): 'ChargeItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZChargeItem = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ChargeItem')
          .describe('This is a ChargeItem resource'),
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
            'Identifiers assigned to this event performer or other systems.'
          )
          .optional(),
        definitionUri: z
          .array(Uri)
          .describe(
            'References the (external) source of pricing information, rules of application for the code this ChargeItem uses.'
          )
          .optional(),
        _definitionUri: z
          .array(Element)
          .describe('Extensions for definitionUri')
          .optional(),
        definitionCanonical: z
          .array(Canonical)
          .describe(
            'References the source of pricing information, rules of application for the code this ChargeItem uses.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        partOf: z
          .array(Reference)
          .describe(
            'ChargeItems can be grouped to larger ChargeItems covering the whole set.'
          )
          .optional(),
        code: CodeableConcept,
        subject: Reference,
        context: Reference.optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Date/time(s) or duration when the charged service was applied.'
          )
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        occurrenceTiming: Timing.optional(),
        performer: z
          .array(ChargeItemPerformer)
          .describe(
            'Indicates who or what performed or participated in the charged service.'
          )
          .optional(),
        performingOrganization: Reference.optional(),
        requestingOrganization: Reference.optional(),
        costCenter: Reference.optional(),
        quantity: Quantity.optional(),
        bodysite: z
          .array(CodeableConcept)
          .describe(
            'The anatomical location where the related service has been applied.'
          )
          .optional(),
        factorOverride: z.number().optional(),
        _factorOverride: Element.optional(),
        priceOverride: Money.optional(),
        overrideReason: z.string().optional(),
        _overrideReason: Element.optional(),
        enterer: Reference.optional(),
        enteredDate: DateTime.optional(),
        _enteredDate: Element.optional(),
        reason: z
          .array(CodeableConcept)
          .describe(
            'Describes why the event occurred in coded or textual form.'
          )
          .optional(),
        service: z
          .array(Reference)
          .describe('Indicated the rendered service that caused this charge.')
          .optional(),
        productReference: Reference.optional(),
        productCodeableConcept: CodeableConcept.optional(),
        account: z
          .array(Reference)
          .describe('Account into which this ChargeItems belongs.')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the event by the performer, subject or other participants.'
          )
          .optional(),
        supportingInformation: z
          .array(Reference)
          .describe('Further information supporting this charge.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The resource ChargeItem describes the provision of healthcare provider products for a certain patient, therefore referring not only to the product, but containing in addition details of the provision, like date, time, amounts and participating organizations and persons. Main Usage of the ChargeItem is to enable the billing process and internal cost allocation.'
      )
  )
)
export const ChargeItem = ZChargeItem as unknown as IChargeItem

Object.defineProperty(ChargeItem, 'typeName', {
  get: () => 'ChargeItem',
  enumerable: true,
  configurable: true,
})
