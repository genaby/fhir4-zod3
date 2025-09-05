import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { Address, type TAddress } from './Address'
import { Quantity, type TQuantity } from './Quantity'
import { Money, type TMoney } from './Money'
import {
  ClaimResponseAdjudication,
  type TClaimResponseAdjudication,
} from './ClaimResponseAdjudication'
import {
  ClaimResponseDetail1,
  type TClaimResponseDetail1,
} from './ClaimResponseDetail1'

export type TClaimResponseAddItem = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  itemSequence?: Array<number>
  _itemSequence?: Array<TElement>
  detailSequence?: Array<number>
  _detailSequence?: Array<TElement>
  subdetailSequence?: Array<number>
  _subdetailSequence?: Array<TElement>
  provider?: Array<TReference>
  productOrService: TCodeableConcept
  modifier?: Array<TCodeableConcept>
  programCode?: Array<TCodeableConcept>
  servicedDate?: string
  _servicedDate?: TElement
  servicedPeriod?: TPeriod
  locationCodeableConcept?: TCodeableConcept
  locationAddress?: TAddress
  locationReference?: TReference
  quantity?: TQuantity
  unitPrice?: TMoney
  factor?: number
  _factor?: TElement
  net?: TMoney
  bodySite?: TCodeableConcept
  subSite?: Array<TCodeableConcept>
  noteNumber?: Array<number>
  _noteNumber?: Array<TElement>
  adjudication: Array<TClaimResponseAdjudication>
  detail?: Array<TClaimResponseDetail1>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IClaimResponseAddItem
  extends z.ZodType<TClaimResponseAddItem> {
  get typeName(): 'ClaimResponseAddItem'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZClaimResponseAddItem = z.lazy(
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
        itemSequence: z
          .array(z.number().positive())
          .describe(
            'Claim items which this service line is intended to replace.'
          )
          .optional(),
        _itemSequence: z
          .array(Element)
          .describe('Extensions for itemSequence')
          .optional(),
        detailSequence: z
          .array(z.number().positive())
          .describe(
            'The sequence number of the details within the claim item which this line is intended to replace.'
          )
          .optional(),
        _detailSequence: z
          .array(Element)
          .describe('Extensions for detailSequence')
          .optional(),
        subdetailSequence: z
          .array(z.number().positive())
          .describe(
            'The sequence number of the sub-details within the details within the claim item which this line is intended to replace.'
          )
          .optional(),
        _subdetailSequence: z
          .array(Element)
          .describe('Extensions for subdetailSequence')
          .optional(),
        provider: z
          .array(Reference)
          .describe(
            'The providers who are authorized for the services rendered to the patient.'
          )
          .optional(),
        productOrService: CodeableConcept,
        modifier: z
          .array(CodeableConcept)
          .describe(
            'Item typification or modifiers codes to convey additional context for the product or service.'
          )
          .optional(),
        programCode: z
          .array(CodeableConcept)
          .describe('Identifies the program under which this may be recovered.')
          .optional(),
        servicedDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'The date or dates when the service or product was supplied, performed or completed.'
          )
          .optional(),
        _servicedDate: Element.optional(),
        servicedPeriod: Period.optional(),
        locationCodeableConcept: CodeableConcept.optional(),
        locationAddress: Address.optional(),
        locationReference: Reference.optional(),
        quantity: Quantity.optional(),
        unitPrice: Money.optional(),
        factor: z.number().optional(),
        _factor: Element.optional(),
        net: Money.optional(),
        bodySite: CodeableConcept.optional(),
        subSite: z
          .array(CodeableConcept)
          .describe(
            'A region or surface of the bodySite, e.g. limb region or tooth surface(s).'
          )
          .optional(),
        noteNumber: z
          .array(z.number().positive())
          .describe(
            'The numbers associated with notes below which apply to the adjudication of this item.'
          )
          .optional(),
        _noteNumber: z
          .array(Element)
          .describe('Extensions for noteNumber')
          .optional(),
        adjudication: z
          .array(ClaimResponseAdjudication)
          .describe('The adjudication results.'),
        detail: z
          .array(ClaimResponseDetail1)
          .describe(
            'The second-tier service adjudications for payor added services.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource provides the adjudication details from the processing of a Claim resource.'
      )
  )
)
export const ClaimResponseAddItem =
  ZClaimResponseAddItem as unknown as IClaimResponseAddItem

Object.defineProperty(ClaimResponseAddItem, 'typeName', {
  get: () => 'ClaimResponseAddItem',
  enumerable: true,
  configurable: true,
})
