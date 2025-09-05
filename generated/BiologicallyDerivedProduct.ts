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
import {
  BiologicallyDerivedProductCollection,
  type TBiologicallyDerivedProductCollection,
} from './BiologicallyDerivedProductCollection'
import {
  BiologicallyDerivedProductProcessing,
  type TBiologicallyDerivedProductProcessing,
} from './BiologicallyDerivedProductProcessing'
import {
  BiologicallyDerivedProductManipulation,
  type TBiologicallyDerivedProductManipulation,
} from './BiologicallyDerivedProductManipulation'
import {
  BiologicallyDerivedProductStorage,
  type TBiologicallyDerivedProductStorage,
} from './BiologicallyDerivedProductStorage'

export type TBiologicallyDerivedProduct = {
  resourceType: 'BiologicallyDerivedProduct'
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
  productCategory?: TCode
  _productCategory?: TElement
  productCode?: TCodeableConcept
  status?: TCode
  _status?: TElement
  request?: Array<TReference>
  quantity?: number
  _quantity?: TElement
  parent?: Array<TReference>
  collection?: TBiologicallyDerivedProductCollection
  processing?: Array<TBiologicallyDerivedProductProcessing>
  manipulation?: TBiologicallyDerivedProductManipulation
  storage?: Array<TBiologicallyDerivedProductStorage>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IBiologicallyDerivedProduct
  extends z.ZodType<TBiologicallyDerivedProduct> {
  get typeName(): 'BiologicallyDerivedProduct'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZBiologicallyDerivedProduct = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('BiologicallyDerivedProduct')
          .describe('This is a BiologicallyDerivedProduct resource'),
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
            'This records identifiers associated with this biologically derived product instance that are defined by business processes and/or used to refer to it when a direct URL reference to the resource itself is not appropriate (e.g. in CDA documents, or in written / printed documentation).'
          )
          .optional(),
        productCategory: Code.optional(),
        _productCategory: Element.optional(),
        productCode: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        request: z
          .array(Reference)
          .describe(
            'Procedure request to obtain this biologically derived product.'
          )
          .optional(),
        quantity: z.number().int().optional(),
        _quantity: Element.optional(),
        parent: z
          .array(Reference)
          .describe('Parent product (if any).')
          .optional(),
        collection: BiologicallyDerivedProductCollection.optional(),
        processing: z
          .array(BiologicallyDerivedProductProcessing)
          .describe(
            'Any processing of the product during collection that does not change the fundamental nature of the product. For example adding anti-coagulants during the collection of Peripheral Blood Stem Cells.'
          )
          .optional(),
        manipulation: BiologicallyDerivedProductManipulation.optional(),
        storage: z
          .array(BiologicallyDerivedProductStorage)
          .describe('Product storage.')
          .optional(),
      })
      .passthrough()
      .describe(
        'A material substance originating from a biological entity intended to be transplanted or infused\ninto another (possibly the same) biological entity.'
      )
  )
)
export const BiologicallyDerivedProduct =
  ZBiologicallyDerivedProduct as unknown as IBiologicallyDerivedProduct

Object.defineProperty(BiologicallyDerivedProduct, 'typeName', {
  get: () => 'BiologicallyDerivedProduct',
  enumerable: true,
  configurable: true,
})
