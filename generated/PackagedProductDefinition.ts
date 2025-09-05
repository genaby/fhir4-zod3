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
import { DateTime, type TDateTime } from './DateTime'
import { Quantity, type TQuantity } from './Quantity'
import { MarketingStatus, type TMarketingStatus } from './MarketingStatus'
import {
  PackagedProductDefinitionPackage,
  type TPackagedProductDefinitionPackage,
} from './PackagedProductDefinitionPackage'

export type TPackagedProductDefinition = {
  resourceType: 'PackagedProductDefinition'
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
  name?: string
  _name?: TElement
  type?: TCodeableConcept
  subject?: Array<TReference>
  status?: TCodeableConcept
  statusDate?: TDateTime
  _statusDate?: TElement
  containedItemQuantity?: Array<TQuantity>
  description?: string
  _description?: TElement
  legalStatusOfSupply?: TCodeableConcept
  marketingStatus?: Array<TMarketingStatus>
  characteristic?: Array<TCodeableConcept>
  copackagedIndicator?: boolean
  _copackagedIndicator?: TElement
  marketingAuthorization?: TReference
  manufacturer?: Array<TReference>
  package?: TPackagedProductDefinitionPackage
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPackagedProductDefinition
  extends z.ZodType<TPackagedProductDefinition> {
  get typeName(): 'PackagedProductDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPackagedProductDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('PackagedProductDefinition')
          .describe('This is a PackagedProductDefinition resource'),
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
          .describe('Unique identifier.')
          .optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        type: CodeableConcept.optional(),
        subject: z
          .array(Reference)
          .describe('The product that this is a pack for.')
          .optional(),
        status: CodeableConcept.optional(),
        statusDate: DateTime.optional(),
        _statusDate: Element.optional(),
        containedItemQuantity: z
          .array(Quantity)
          .describe(
            'A total of the amount of items in the package, per item type. This can be considered as the pack size. This attribite is repeatable so that the different item types in one pack type can be counted (e.g. a count of vials and count of syringes). Repeats are not to be used to represent differerent pack sizes (e.g. 20 pack vs 50 pack) - which would be different resource instances. This attribute differs from  containedItem.amount in that it can give a single count of all tablet types in a pack, even when these are different manufactured items.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        legalStatusOfSupply: CodeableConcept.optional(),
        marketingStatus: z
          .array(MarketingStatus)
          .describe('Marketing information.')
          .optional(),
        characteristic: z
          .array(CodeableConcept)
          .describe(
            'Allows the key features to be recorded, such as "hospital pack", "nurse prescribable", "calendar pack".'
          )
          .optional(),
        copackagedIndicator: z.boolean().optional(),
        _copackagedIndicator: Element.optional(),
        marketingAuthorization: Reference.optional(),
        manufacturer: z
          .array(Reference)
          .describe(
            'Manufacturer of this package type. When there are multiple it means these are all possible manufacturers.'
          )
          .optional(),
        package: PackagedProductDefinitionPackage.optional(),
      })
      .passthrough()
      .describe('A medically related item or items, in a container or package.')
  )
)
export const PackagedProductDefinition =
  ZPackagedProductDefinition as unknown as IPackagedProductDefinition

Object.defineProperty(PackagedProductDefinition, 'typeName', {
  get: () => 'PackagedProductDefinition',
  enumerable: true,
  configurable: true,
})
