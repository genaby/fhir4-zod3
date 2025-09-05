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
import { DateTime, type TDateTime } from './DateTime'
import { MarketingStatus, type TMarketingStatus } from './MarketingStatus'
import { CodeableReference, type TCodeableReference } from './CodeableReference'
import { Reference, type TReference } from './Reference'
import {
  MedicinalProductDefinitionContact,
  type TMedicinalProductDefinitionContact,
} from './MedicinalProductDefinitionContact'
import {
  MedicinalProductDefinitionName,
  type TMedicinalProductDefinitionName,
} from './MedicinalProductDefinitionName'
import {
  MedicinalProductDefinitionCrossReference,
  type TMedicinalProductDefinitionCrossReference,
} from './MedicinalProductDefinitionCrossReference'
import {
  MedicinalProductDefinitionOperation,
  type TMedicinalProductDefinitionOperation,
} from './MedicinalProductDefinitionOperation'
import {
  MedicinalProductDefinitionAdministrableProduct,
  type TMedicinalProductDefinitionAdministrableProduct,
} from './MedicinalProductDefinitionAdministrableProduct'

export type TMedicinalProductDefinition = {
  resourceType: 'MedicinalProductDefinition'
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
  domain?: TCodeableConcept
  version?: string
  _version?: TElement
  status?: TCodeableConcept
  statusDate?: TDateTime
  _statusDate?: TElement
  description?: string
  _description?: TElement
  combinedPharmaceuticalDoseForm?: TCodeableConcept
  indication?: string
  _indication?: TElement
  legalStatusOfSupply?: TCodeableConcept
  additionalMonitoringIndicator?: TCodeableConcept
  specialMeasures?: Array<TCodeableConcept>
  paediatricUseIndicator?: TCodeableConcept
  classification?: Array<TCodeableConcept>
  characteristic?: Array<TCodeableConcept>
  marketingStatus?: Array<TMarketingStatus>
  packagedMedicinalProduct?: Array<TCodeableReference>
  ingredient?: Array<TCodeableReference>
  impurity?: Array<TReference>
  attachedDocument?: Array<TReference>
  masterFile?: Array<TReference>
  contact?: Array<TMedicinalProductDefinitionContact>
  clinicalTrial?: Array<TReference>
  name: Array<TMedicinalProductDefinitionName>
  crossReference?: Array<TMedicinalProductDefinitionCrossReference>
  operation?: Array<TMedicinalProductDefinitionOperation>
  administrableProduct?: Array<TMedicinalProductDefinitionAdministrableProduct>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicinalProductDefinition
  extends z.ZodType<TMedicinalProductDefinition> {
  get typeName(): 'MedicinalProductDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicinalProductDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicinalProductDefinition')
          .describe('This is a MedicinalProductDefinition resource'),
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
          .describe('Business identifier for this product. Could be an MPID.')
          .optional(),
        type: CodeableConcept.optional(),
        domain: CodeableConcept.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        status: CodeableConcept.optional(),
        statusDate: DateTime.optional(),
        _statusDate: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        combinedPharmaceuticalDoseForm: CodeableConcept.optional(),
        indication: z.string().optional(),
        _indication: Element.optional(),
        legalStatusOfSupply: CodeableConcept.optional(),
        additionalMonitoringIndicator: CodeableConcept.optional(),
        specialMeasures: z
          .array(CodeableConcept)
          .describe(
            'Whether the Medicinal Product is subject to special measures for regulatory reasons.'
          )
          .optional(),
        paediatricUseIndicator: CodeableConcept.optional(),
        classification: z
          .array(CodeableConcept)
          .describe('Allows the product to be classified by various systems.')
          .optional(),
        characteristic: z
          .array(CodeableConcept)
          .describe(
            'Allows the key product features to be recorded, such as "sugar free", "modified release", "parallel import".'
          )
          .optional(),
        marketingStatus: z
          .array(MarketingStatus)
          .describe(
            'Marketing status of the medicinal product, in contrast to marketing authorization.'
          )
          .optional(),
        packagedMedicinalProduct: z
          .array(CodeableReference)
          .describe('Package representation for the product.')
          .optional(),
        ingredient: z
          .array(CodeableReference)
          .describe(
            'The ingredients of this medicinal product - when not detailed in other resources. This is only needed if the ingredients are not specified by the AdministrableProductDefinition or via the PackagedProductDefinition references above. In cases where those levels of detail are not used, the ingredients may be specified directly here.'
          )
          .optional(),
        impurity: z
          .array(Reference)
          .describe(
            'Any component of the drug product which is not the chemical entity defined as the drug substance or an excipient in the drug product. This includes process-related impurities and contaminants, product-related impurities including degradation products.'
          )
          .optional(),
        attachedDocument: z
          .array(Reference)
          .describe(
            'Additional information or supporting documentation about the medicinal product.'
          )
          .optional(),
        masterFile: z
          .array(Reference)
          .describe(
            'A master file for to the medicinal product (e.g. Pharmacovigilance System Master File).'
          )
          .optional(),
        contact: z
          .array(MedicinalProductDefinitionContact)
          .describe(
            'A product specific contact, person (in a role), or an organization.'
          )
          .optional(),
        clinicalTrial: z
          .array(Reference)
          .describe(
            'Clinical trials or studies that this product is involved in.'
          )
          .optional(),
        name: z
          .array(MedicinalProductDefinitionName)
          .describe(
            "The product's name, including full name and possibly coded parts."
          ),
        crossReference: z
          .array(MedicinalProductDefinitionCrossReference)
          .describe(
            'Reference to another product, e.g. for linking authorised to investigational product.'
          )
          .optional(),
        operation: z
          .array(MedicinalProductDefinitionOperation)
          .describe(
            'A manufacturing or administrative process or step associated with (or performed on) the medicinal product.'
          )
          .optional(),
        administrableProduct: z
          .array(MedicinalProductDefinitionAdministrableProduct)
          .describe(
            "The product in its final form, mixed from its components if necessary, and ready to be administered to the patient. Also known as the 'Pharmaceutical Product'. Can repeat, for cases where the product has components that result in more than one administrable item."
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Detailed definition of a medicinal product, typically for uses other than direct patient care (e.g. regulatory use, drug catalogs).'
      )
  )
)
export const MedicinalProductDefinition =
  ZMedicinalProductDefinition as unknown as IMedicinalProductDefinition

Object.defineProperty(MedicinalProductDefinition, 'typeName', {
  get: () => 'MedicinalProductDefinition',
  enumerable: true,
  configurable: true,
})
