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
import { DateTime, type TDateTime } from './DateTime'
import {
  CatalogEntryRelatedEntry,
  type TCatalogEntryRelatedEntry,
} from './CatalogEntryRelatedEntry'

export type TCatalogEntry = {
  resourceType: 'CatalogEntry'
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
  type?: TCodeableConcept
  orderable?: boolean
  _orderable?: TElement
  referencedItem: TReference
  additionalIdentifier?: Array<TIdentifier>
  classification?: Array<TCodeableConcept>
  status?: TCode
  _status?: TElement
  validityPeriod?: TPeriod
  validTo?: TDateTime
  _validTo?: TElement
  lastUpdated?: TDateTime
  _lastUpdated?: TElement
  additionalCharacteristic?: Array<TCodeableConcept>
  additionalClassification?: Array<TCodeableConcept>
  relatedEntry?: Array<TCatalogEntryRelatedEntry>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICatalogEntry extends z.ZodType<TCatalogEntry> {
  get typeName(): 'CatalogEntry'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCatalogEntry = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CatalogEntry')
          .describe('This is a CatalogEntry resource'),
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
            'Used in supporting different identifiers for the same product, e.g. manufacturer code and retailer code.'
          )
          .optional(),
        type: CodeableConcept.optional(),
        orderable: z.boolean().optional(),
        _orderable: Element.optional(),
        referencedItem: Reference,
        additionalIdentifier: z
          .array(Identifier)
          .describe('Used in supporting related concepts, e.g. NDC to RxNorm.')
          .optional(),
        classification: z
          .array(CodeableConcept)
          .describe('Classes of devices, or ATC for medication.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        validityPeriod: Period.optional(),
        validTo: DateTime.optional(),
        _validTo: Element.optional(),
        lastUpdated: DateTime.optional(),
        _lastUpdated: Element.optional(),
        additionalCharacteristic: z
          .array(CodeableConcept)
          .describe('Used for examplefor Out of Formulary, or any specifics.')
          .optional(),
        additionalClassification: z
          .array(CodeableConcept)
          .describe('User for example for ATC classification, or.')
          .optional(),
        relatedEntry: z
          .array(CatalogEntryRelatedEntry)
          .describe(
            'Used for example, to point to a substance, or to a device used to administer a medication.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Catalog entries are wrappers that contextualize items included in a catalog.'
      )
  )
)
export const CatalogEntry = ZCatalogEntry as unknown as ICatalogEntry

Object.defineProperty(CatalogEntry, 'typeName', {
  get: () => 'CatalogEntry',
  enumerable: true,
  configurable: true,
})
