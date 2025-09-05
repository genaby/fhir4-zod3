import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Quantity, type TQuantity } from './Quantity'
import {
  MedicationKnowledgeRelatedMedicationKnowledge,
  type TMedicationKnowledgeRelatedMedicationKnowledge,
} from './MedicationKnowledgeRelatedMedicationKnowledge'
import {
  MedicationKnowledgeMonograph,
  type TMedicationKnowledgeMonograph,
} from './MedicationKnowledgeMonograph'
import {
  MedicationKnowledgeIngredient,
  type TMedicationKnowledgeIngredient,
} from './MedicationKnowledgeIngredient'
import {
  MedicationKnowledgeCost,
  type TMedicationKnowledgeCost,
} from './MedicationKnowledgeCost'
import {
  MedicationKnowledgeMonitoringProgram,
  type TMedicationKnowledgeMonitoringProgram,
} from './MedicationKnowledgeMonitoringProgram'
import {
  MedicationKnowledgeAdministrationGuidelines,
  type TMedicationKnowledgeAdministrationGuidelines,
} from './MedicationKnowledgeAdministrationGuidelines'
import {
  MedicationKnowledgeMedicineClassification,
  type TMedicationKnowledgeMedicineClassification,
} from './MedicationKnowledgeMedicineClassification'
import {
  MedicationKnowledgePackaging,
  type TMedicationKnowledgePackaging,
} from './MedicationKnowledgePackaging'
import {
  MedicationKnowledgeDrugCharacteristic,
  type TMedicationKnowledgeDrugCharacteristic,
} from './MedicationKnowledgeDrugCharacteristic'
import {
  MedicationKnowledgeRegulatory,
  type TMedicationKnowledgeRegulatory,
} from './MedicationKnowledgeRegulatory'
import {
  MedicationKnowledgeKinetics,
  type TMedicationKnowledgeKinetics,
} from './MedicationKnowledgeKinetics'

export type TMedicationKnowledge = {
  resourceType: 'MedicationKnowledge'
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
  code?: TCodeableConcept
  status?: TCode
  _status?: TElement
  manufacturer?: TReference
  doseForm?: TCodeableConcept
  amount?: TQuantity
  synonym?: Array<string>
  _synonym?: Array<TElement>
  relatedMedicationKnowledge?: Array<TMedicationKnowledgeRelatedMedicationKnowledge>
  associatedMedication?: Array<TReference>
  productType?: Array<TCodeableConcept>
  monograph?: Array<TMedicationKnowledgeMonograph>
  ingredient?: Array<TMedicationKnowledgeIngredient>
  preparationInstruction?: string
  _preparationInstruction?: TElement
  intendedRoute?: Array<TCodeableConcept>
  cost?: Array<TMedicationKnowledgeCost>
  monitoringProgram?: Array<TMedicationKnowledgeMonitoringProgram>
  administrationGuidelines?: Array<TMedicationKnowledgeAdministrationGuidelines>
  medicineClassification?: Array<TMedicationKnowledgeMedicineClassification>
  packaging?: TMedicationKnowledgePackaging
  drugCharacteristic?: Array<TMedicationKnowledgeDrugCharacteristic>
  contraindication?: Array<TReference>
  regulatory?: Array<TMedicationKnowledgeRegulatory>
  kinetics?: Array<TMedicationKnowledgeKinetics>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMedicationKnowledge extends z.ZodType<TMedicationKnowledge> {
  get typeName(): 'MedicationKnowledge'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMedicationKnowledge = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MedicationKnowledge')
          .describe('This is a MedicationKnowledge resource'),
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
        code: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        manufacturer: Reference.optional(),
        doseForm: CodeableConcept.optional(),
        amount: Quantity.optional(),
        synonym: z
          .array(z.string())
          .describe(
            'Additional names for a medication, for example, the name(s) given to a medication in different countries.  For example, acetaminophen and paracetamol or salbutamol and albuterol.'
          )
          .optional(),
        _synonym: z
          .array(Element)
          .describe('Extensions for synonym')
          .optional(),
        relatedMedicationKnowledge: z
          .array(MedicationKnowledgeRelatedMedicationKnowledge)
          .describe('Associated or related knowledge about a medication.')
          .optional(),
        associatedMedication: z
          .array(Reference)
          .describe(
            'Associated or related medications.  For example, if the medication is a branded product (e.g. Crestor), this is the Therapeutic Moeity (e.g. Rosuvastatin) or if this is a generic medication (e.g. Rosuvastatin), this would link to a branded product (e.g. Crestor).'
          )
          .optional(),
        productType: z
          .array(CodeableConcept)
          .describe(
            'Category of the medication or product (e.g. branded product, therapeutic moeity, generic product, innovator product, etc.).'
          )
          .optional(),
        monograph: z
          .array(MedicationKnowledgeMonograph)
          .describe('Associated documentation about the medication.')
          .optional(),
        ingredient: z
          .array(MedicationKnowledgeIngredient)
          .describe(
            'Identifies a particular constituent of interest in the product.'
          )
          .optional(),
        preparationInstruction: z.string().optional(),
        _preparationInstruction: Element.optional(),
        intendedRoute: z
          .array(CodeableConcept)
          .describe('The intended or approved route of administration.')
          .optional(),
        cost: z
          .array(MedicationKnowledgeCost)
          .describe('The price of the medication.')
          .optional(),
        monitoringProgram: z
          .array(MedicationKnowledgeMonitoringProgram)
          .describe('The program under which the medication is reviewed.')
          .optional(),
        administrationGuidelines: z
          .array(MedicationKnowledgeAdministrationGuidelines)
          .describe('Guidelines for the administration of the medication.')
          .optional(),
        medicineClassification: z
          .array(MedicationKnowledgeMedicineClassification)
          .describe(
            'Categorization of the medication within a formulary or classification system.'
          )
          .optional(),
        packaging: MedicationKnowledgePackaging.optional(),
        drugCharacteristic: z
          .array(MedicationKnowledgeDrugCharacteristic)
          .describe(
            'Specifies descriptive properties of the medicine, such as color, shape, imprints, etc.'
          )
          .optional(),
        contraindication: z
          .array(Reference)
          .describe(
            'Potential clinical issue with or between medication(s) (for example, drug-drug interaction, drug-disease contraindication, drug-allergy interaction, etc.).'
          )
          .optional(),
        regulatory: z
          .array(MedicationKnowledgeRegulatory)
          .describe('Regulatory information about a medication.')
          .optional(),
        kinetics: z
          .array(MedicationKnowledgeKinetics)
          .describe(
            'The time course of drug absorption, distribution, metabolism and excretion of a medication from the body.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Information about a medication that is used to support knowledge.'
      )
  )
)
export const MedicationKnowledge =
  ZMedicationKnowledge as unknown as IMedicationKnowledge

Object.defineProperty(MedicationKnowledge, 'typeName', {
  get: () => 'MedicationKnowledge',
  enumerable: true,
  configurable: true,
})
