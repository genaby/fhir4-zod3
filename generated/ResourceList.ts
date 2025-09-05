import { z } from 'zod'
import { ZAccount, type TAccount } from './Account'
import {
  ZActivityDefinition,
  type TActivityDefinition,
} from './ActivityDefinition'
import {
  ZAdministrableProductDefinition,
  type TAdministrableProductDefinition,
} from './AdministrableProductDefinition'
import { ZAdverseEvent, type TAdverseEvent } from './AdverseEvent'
import {
  ZAllergyIntolerance,
  type TAllergyIntolerance,
} from './AllergyIntolerance'
import { ZAppointment, type TAppointment } from './Appointment'
import {
  ZAppointmentResponse,
  type TAppointmentResponse,
} from './AppointmentResponse'
import { ZAuditEvent, type TAuditEvent } from './AuditEvent'
import { ZBasic, type TBasic } from './Basic'
import { ZBinary, type TBinary } from './Binary'
import {
  ZBiologicallyDerivedProduct,
  type TBiologicallyDerivedProduct,
} from './BiologicallyDerivedProduct'
import { ZBodyStructure, type TBodyStructure } from './BodyStructure'
import { ZBundle, type TBundle } from './Bundle'
import {
  ZCapabilityStatement,
  type TCapabilityStatement,
} from './CapabilityStatement'
import { ZCarePlan, type TCarePlan } from './CarePlan'
import { ZCareTeam, type TCareTeam } from './CareTeam'
import { ZCatalogEntry, type TCatalogEntry } from './CatalogEntry'
import { ZChargeItem, type TChargeItem } from './ChargeItem'
import {
  ZChargeItemDefinition,
  type TChargeItemDefinition,
} from './ChargeItemDefinition'
import { ZCitation, type TCitation } from './Citation'
import { ZClaim, type TClaim } from './Claim'
import { ZClaimResponse, type TClaimResponse } from './ClaimResponse'
import {
  ZClinicalImpression,
  type TClinicalImpression,
} from './ClinicalImpression'
import { ZClinicalUseIssue, type TClinicalUseIssue } from './ClinicalUseIssue'
import { ZCodeSystem, type TCodeSystem } from './CodeSystem'
import { ZCommunication, type TCommunication } from './Communication'
import {
  ZCommunicationRequest,
  type TCommunicationRequest,
} from './CommunicationRequest'
import {
  ZCompartmentDefinition,
  type TCompartmentDefinition,
} from './CompartmentDefinition'
import { ZComposition, type TComposition } from './Composition'
import { ZConceptMap, type TConceptMap } from './ConceptMap'
import { ZCondition, type TCondition } from './Condition'
import { ZConsent, type TConsent } from './Consent'
import { ZContract, type TContract } from './Contract'
import { ZCoverage, type TCoverage } from './Coverage'
import {
  ZCoverageEligibilityRequest,
  type TCoverageEligibilityRequest,
} from './CoverageEligibilityRequest'
import {
  ZCoverageEligibilityResponse,
  type TCoverageEligibilityResponse,
} from './CoverageEligibilityResponse'
import { ZDetectedIssue, type TDetectedIssue } from './DetectedIssue'
import { ZDevice, type TDevice } from './Device'
import { ZDeviceDefinition, type TDeviceDefinition } from './DeviceDefinition'
import { ZDeviceMetric, type TDeviceMetric } from './DeviceMetric'
import { ZDeviceRequest, type TDeviceRequest } from './DeviceRequest'
import {
  ZDeviceUseStatement,
  type TDeviceUseStatement,
} from './DeviceUseStatement'
import { ZDiagnosticReport, type TDiagnosticReport } from './DiagnosticReport'
import { ZDocumentManifest, type TDocumentManifest } from './DocumentManifest'
import {
  ZDocumentReference,
  type TDocumentReference,
} from './DocumentReference'
import { ZEncounter, type TEncounter } from './Encounter'
import { ZEndpoint, type TEndpoint } from './Endpoint'
import {
  ZEnrollmentRequest,
  type TEnrollmentRequest,
} from './EnrollmentRequest'
import {
  ZEnrollmentResponse,
  type TEnrollmentResponse,
} from './EnrollmentResponse'
import { ZEpisodeOfCare, type TEpisodeOfCare } from './EpisodeOfCare'
import { ZEventDefinition, type TEventDefinition } from './EventDefinition'
import { ZEvidence, type TEvidence } from './Evidence'
import { ZEvidenceReport, type TEvidenceReport } from './EvidenceReport'
import { ZEvidenceVariable, type TEvidenceVariable } from './EvidenceVariable'
import { ZExampleScenario, type TExampleScenario } from './ExampleScenario'
import {
  ZExplanationOfBenefit,
  type TExplanationOfBenefit,
} from './ExplanationOfBenefit'
import {
  ZFamilyMemberHistory,
  type TFamilyMemberHistory,
} from './FamilyMemberHistory'
import { ZFlag, type TFlag } from './Flag'
import { ZGoal, type TGoal } from './Goal'
import { ZGraphDefinition, type TGraphDefinition } from './GraphDefinition'
import { ZGroup, type TGroup } from './Group'
import { ZGuidanceResponse, type TGuidanceResponse } from './GuidanceResponse'
import {
  ZHealthcareService,
  type THealthcareService,
} from './HealthcareService'
import { ZImagingStudy, type TImagingStudy } from './ImagingStudy'
import { ZImmunization, type TImmunization } from './Immunization'
import {
  ZImmunizationEvaluation,
  type TImmunizationEvaluation,
} from './ImmunizationEvaluation'
import {
  ZImmunizationRecommendation,
  type TImmunizationRecommendation,
} from './ImmunizationRecommendation'
import {
  ZImplementationGuide,
  type TImplementationGuide,
} from './ImplementationGuide'
import { ZIngredient, type TIngredient } from './Ingredient'
import { ZInsurancePlan, type TInsurancePlan } from './InsurancePlan'
import { ZInvoice, type TInvoice } from './Invoice'
import { ZLibrary, type TLibrary } from './Library'
import { ZLinkage, type TLinkage } from './Linkage'
import { ZList, type TList } from './List'
import { ZLocation, type TLocation } from './Location'
import {
  ZManufacturedItemDefinition,
  type TManufacturedItemDefinition,
} from './ManufacturedItemDefinition'
import { ZMeasure, type TMeasure } from './Measure'
import { ZMeasureReport, type TMeasureReport } from './MeasureReport'
import { ZMedia, type TMedia } from './Media'
import { ZMedication, type TMedication } from './Medication'
import {
  ZMedicationAdministration,
  type TMedicationAdministration,
} from './MedicationAdministration'
import {
  ZMedicationDispense,
  type TMedicationDispense,
} from './MedicationDispense'
import {
  ZMedicationKnowledge,
  type TMedicationKnowledge,
} from './MedicationKnowledge'
import {
  ZMedicationRequest,
  type TMedicationRequest,
} from './MedicationRequest'
import {
  ZMedicationStatement,
  type TMedicationStatement,
} from './MedicationStatement'
import {
  ZMedicinalProductDefinition,
  type TMedicinalProductDefinition,
} from './MedicinalProductDefinition'
import {
  ZMessageDefinition,
  type TMessageDefinition,
} from './MessageDefinition'
import { ZMessageHeader, type TMessageHeader } from './MessageHeader'
import {
  ZMolecularSequence,
  type TMolecularSequence,
} from './MolecularSequence'
import { ZNamingSystem, type TNamingSystem } from './NamingSystem'
import { ZNutritionOrder, type TNutritionOrder } from './NutritionOrder'
import { ZNutritionProduct, type TNutritionProduct } from './NutritionProduct'
import { ZObservation, type TObservation } from './Observation'
import {
  ZObservationDefinition,
  type TObservationDefinition,
} from './ObservationDefinition'
import {
  ZOperationDefinition,
  type TOperationDefinition,
} from './OperationDefinition'
import { ZOperationOutcome, type TOperationOutcome } from './OperationOutcome'
import { ZOrganization, type TOrganization } from './Organization'
import {
  ZOrganizationAffiliation,
  type TOrganizationAffiliation,
} from './OrganizationAffiliation'
import {
  ZPackagedProductDefinition,
  type TPackagedProductDefinition,
} from './PackagedProductDefinition'
import { ZParameters, type TParameters } from './Parameters'
import { ZPatient, type TPatient } from './Patient'
import { ZPaymentNotice, type TPaymentNotice } from './PaymentNotice'
import {
  ZPaymentReconciliation,
  type TPaymentReconciliation,
} from './PaymentReconciliation'
import { ZPerson, type TPerson } from './Person'
import { ZPlanDefinition, type TPlanDefinition } from './PlanDefinition'
import { ZPractitioner, type TPractitioner } from './Practitioner'
import { ZPractitionerRole, type TPractitionerRole } from './PractitionerRole'
import { ZProcedure, type TProcedure } from './Procedure'
import { ZProvenance, type TProvenance } from './Provenance'
import { ZQuestionnaire, type TQuestionnaire } from './Questionnaire'
import {
  ZQuestionnaireResponse,
  type TQuestionnaireResponse,
} from './QuestionnaireResponse'
import {
  ZRegulatedAuthorization,
  type TRegulatedAuthorization,
} from './RegulatedAuthorization'
import { ZRelatedPerson, type TRelatedPerson } from './RelatedPerson'
import { ZRequestGroup, type TRequestGroup } from './RequestGroup'
import {
  ZResearchDefinition,
  type TResearchDefinition,
} from './ResearchDefinition'
import {
  ZResearchElementDefinition,
  type TResearchElementDefinition,
} from './ResearchElementDefinition'
import { ZResearchStudy, type TResearchStudy } from './ResearchStudy'
import { ZResearchSubject, type TResearchSubject } from './ResearchSubject'
import { ZRiskAssessment, type TRiskAssessment } from './RiskAssessment'
import { ZSchedule, type TSchedule } from './Schedule'
import { ZSearchParameter, type TSearchParameter } from './SearchParameter'
import { ZServiceRequest, type TServiceRequest } from './ServiceRequest'
import { ZSlot, type TSlot } from './Slot'
import { ZSpecimen, type TSpecimen } from './Specimen'
import {
  ZSpecimenDefinition,
  type TSpecimenDefinition,
} from './SpecimenDefinition'
import {
  ZStructureDefinition,
  type TStructureDefinition,
} from './StructureDefinition'
import { ZStructureMap, type TStructureMap } from './StructureMap'
import { ZSubscription, type TSubscription } from './Subscription'
import { ZSubstance, type TSubstance } from './Substance'
import {
  ZSubstanceDefinition,
  type TSubstanceDefinition,
} from './SubstanceDefinition'
import { ZSupplyDelivery, type TSupplyDelivery } from './SupplyDelivery'
import { ZSupplyRequest, type TSupplyRequest } from './SupplyRequest'
import { ZTask, type TTask } from './Task'
import {
  ZTerminologyCapabilities,
  type TTerminologyCapabilities,
} from './TerminologyCapabilities'
import { ZTestReport, type TTestReport } from './TestReport'
import { ZTestScript, type TTestScript } from './TestScript'
import { ZValueSet, type TValueSet } from './ValueSet'
import {
  ZVerificationResult,
  type TVerificationResult,
} from './VerificationResult'
import {
  ZVisionPrescription,
  type TVisionPrescription,
} from './VisionPrescription'

export type TResourceList =
  | TAccount
  | TActivityDefinition
  | TAdministrableProductDefinition
  | TAdverseEvent
  | TAllergyIntolerance
  | TAppointment
  | TAppointmentResponse
  | TAuditEvent
  | TBasic
  | TBinary
  | TBiologicallyDerivedProduct
  | TBodyStructure
  | TBundle
  | TCapabilityStatement
  | TCarePlan
  | TCareTeam
  | TCatalogEntry
  | TChargeItem
  | TChargeItemDefinition
  | TCitation
  | TClaim
  | TClaimResponse
  | TClinicalImpression
  | TClinicalUseIssue
  | TCodeSystem
  | TCommunication
  | TCommunicationRequest
  | TCompartmentDefinition
  | TComposition
  | TConceptMap
  | TCondition
  | TConsent
  | TContract
  | TCoverage
  | TCoverageEligibilityRequest
  | TCoverageEligibilityResponse
  | TDetectedIssue
  | TDevice
  | TDeviceDefinition
  | TDeviceMetric
  | TDeviceRequest
  | TDeviceUseStatement
  | TDiagnosticReport
  | TDocumentManifest
  | TDocumentReference
  | TEncounter
  | TEndpoint
  | TEnrollmentRequest
  | TEnrollmentResponse
  | TEpisodeOfCare
  | TEventDefinition
  | TEvidence
  | TEvidenceReport
  | TEvidenceVariable
  | TExampleScenario
  | TExplanationOfBenefit
  | TFamilyMemberHistory
  | TFlag
  | TGoal
  | TGraphDefinition
  | TGroup
  | TGuidanceResponse
  | THealthcareService
  | TImagingStudy
  | TImmunization
  | TImmunizationEvaluation
  | TImmunizationRecommendation
  | TImplementationGuide
  | TIngredient
  | TInsurancePlan
  | TInvoice
  | TLibrary
  | TLinkage
  | TList
  | TLocation
  | TManufacturedItemDefinition
  | TMeasure
  | TMeasureReport
  | TMedia
  | TMedication
  | TMedicationAdministration
  | TMedicationDispense
  | TMedicationKnowledge
  | TMedicationRequest
  | TMedicationStatement
  | TMedicinalProductDefinition
  | TMessageDefinition
  | TMessageHeader
  | TMolecularSequence
  | TNamingSystem
  | TNutritionOrder
  | TNutritionProduct
  | TObservation
  | TObservationDefinition
  | TOperationDefinition
  | TOperationOutcome
  | TOrganization
  | TOrganizationAffiliation
  | TPackagedProductDefinition
  | TParameters
  | TPatient
  | TPaymentNotice
  | TPaymentReconciliation
  | TPerson
  | TPlanDefinition
  | TPractitioner
  | TPractitionerRole
  | TProcedure
  | TProvenance
  | TQuestionnaire
  | TQuestionnaireResponse
  | TRegulatedAuthorization
  | TRelatedPerson
  | TRequestGroup
  | TResearchDefinition
  | TResearchElementDefinition
  | TResearchStudy
  | TResearchSubject
  | TRiskAssessment
  | TSchedule
  | TSearchParameter
  | TServiceRequest
  | TSlot
  | TSpecimen
  | TSpecimenDefinition
  | TStructureDefinition
  | TStructureMap
  | TSubscription
  | TSubstance
  | TSubstanceDefinition
  | TSupplyDelivery
  | TSupplyRequest
  | TTask
  | TTerminologyCapabilities
  | TTestReport
  | TTestScript
  | TValueSet
  | TVerificationResult
  | TVisionPrescription
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IResourceList extends z.ZodType<TResourceList> {
  get typeName(): 'ResourceList'
  get unionSchema(): ReturnType<typeof unionSchema>
}

export const ZResourceList = z.any().transform((x, ctx) => {
  if (x === undefined || x === null) {
    ctx.addIssue({
      code: 'custom',
      message: `Unexpected value ${x}`,
    })
    return z.NEVER
  }
  function fast(zobj: z.ZodObject<z.ZodRawShape>) {
    if (x === undefined || x === null)
      return {
        success: false,
        error: {
          code: 'invalid_type',
          message: `Expected object, received ${x}`,
          input: x,
        },
      }

    if (typeof x !== 'object')
      return {
        success: false,
        error: {
          code: 'invalid_type',
          message: `Expected object, received ${typeof x}`,
          input: x,
        },
      }

    for (const p in zobj.shape) {
      if (zobj.shape[p] instanceof z.ZodLiteral) {
        const fast = zobj.shape[p].safeParse(x[p])
        if (!fast.success) return fast
      }
    }
    for (const p in zobj.shape) {
      const zprop = zobj.shape[p]
      if (zprop instanceof z.ZodLiteral) continue
      if (zprop instanceof z.ZodType) {
        const fast = zprop.safeParse(x[p])
        if (!fast.success) return fast
      }
    }
    return { success: true, data: x }
  }

  const { unionSchema } = ResourceList
  for (const schema of unionSchema.options) {
    const s = schema instanceof z.ZodLazy ? schema.schema : schema
    if (s instanceof z.ZodObject) {
      const result = fast(s)
      if (result.success) return x as z.infer<typeof schema>
    }
    if (s instanceof z.ZodType) {
      const result = s.safeParse(x)
      if (result.success) return x as z.infer<typeof schema>
    }
  }

  ctx.addIssue({
    code: 'custom',
    message: 'Invalid union value',
  })

  return z.NEVER
})
export const ResourceList = ZResourceList as unknown as IResourceList

Object.defineProperty(ResourceList, 'typeName', {
  get: () => 'ResourceList',
  enumerable: true,
  configurable: true,
})

const unionSchema = () =>
  z.union([
    ZAccount,
    ZActivityDefinition,
    ZAdministrableProductDefinition,
    ZAdverseEvent,
    ZAllergyIntolerance,
    ZAppointment,
    ZAppointmentResponse,
    ZAuditEvent,
    ZBasic,
    ZBinary,
    ZBiologicallyDerivedProduct,
    ZBodyStructure,
    ZBundle,
    ZCapabilityStatement,
    ZCarePlan,
    ZCareTeam,
    ZCatalogEntry,
    ZChargeItem,
    ZChargeItemDefinition,
    ZCitation,
    ZClaim,
    ZClaimResponse,
    ZClinicalImpression,
    ZClinicalUseIssue,
    ZCodeSystem,
    ZCommunication,
    ZCommunicationRequest,
    ZCompartmentDefinition,
    ZComposition,
    ZConceptMap,
    ZCondition,
    ZConsent,
    ZContract,
    ZCoverage,
    ZCoverageEligibilityRequest,
    ZCoverageEligibilityResponse,
    ZDetectedIssue,
    ZDevice,
    ZDeviceDefinition,
    ZDeviceMetric,
    ZDeviceRequest,
    ZDeviceUseStatement,
    ZDiagnosticReport,
    ZDocumentManifest,
    ZDocumentReference,
    ZEncounter,
    ZEndpoint,
    ZEnrollmentRequest,
    ZEnrollmentResponse,
    ZEpisodeOfCare,
    ZEventDefinition,
    ZEvidence,
    ZEvidenceReport,
    ZEvidenceVariable,
    ZExampleScenario,
    ZExplanationOfBenefit,
    ZFamilyMemberHistory,
    ZFlag,
    ZGoal,
    ZGraphDefinition,
    ZGroup,
    ZGuidanceResponse,
    ZHealthcareService,
    ZImagingStudy,
    ZImmunization,
    ZImmunizationEvaluation,
    ZImmunizationRecommendation,
    ZImplementationGuide,
    ZIngredient,
    ZInsurancePlan,
    ZInvoice,
    ZLibrary,
    ZLinkage,
    ZList,
    ZLocation,
    ZManufacturedItemDefinition,
    ZMeasure,
    ZMeasureReport,
    ZMedia,
    ZMedication,
    ZMedicationAdministration,
    ZMedicationDispense,
    ZMedicationKnowledge,
    ZMedicationRequest,
    ZMedicationStatement,
    ZMedicinalProductDefinition,
    ZMessageDefinition,
    ZMessageHeader,
    ZMolecularSequence,
    ZNamingSystem,
    ZNutritionOrder,
    ZNutritionProduct,
    ZObservation,
    ZObservationDefinition,
    ZOperationDefinition,
    ZOperationOutcome,
    ZOrganization,
    ZOrganizationAffiliation,
    ZPackagedProductDefinition,
    ZParameters,
    ZPatient,
    ZPaymentNotice,
    ZPaymentReconciliation,
    ZPerson,
    ZPlanDefinition,
    ZPractitioner,
    ZPractitionerRole,
    ZProcedure,
    ZProvenance,
    ZQuestionnaire,
    ZQuestionnaireResponse,
    ZRegulatedAuthorization,
    ZRelatedPerson,
    ZRequestGroup,
    ZResearchDefinition,
    ZResearchElementDefinition,
    ZResearchStudy,
    ZResearchSubject,
    ZRiskAssessment,
    ZSchedule,
    ZSearchParameter,
    ZServiceRequest,
    ZSlot,
    ZSpecimen,
    ZSpecimenDefinition,
    ZStructureDefinition,
    ZStructureMap,
    ZSubscription,
    ZSubstance,
    ZSubstanceDefinition,
    ZSupplyDelivery,
    ZSupplyRequest,
    ZTask,
    ZTerminologyCapabilities,
    ZTestReport,
    ZTestScript,
    ZValueSet,
    ZVerificationResult,
    ZVisionPrescription,
  ])
Object.defineProperty(ResourceList, 'unionSchema', {
  get: unionSchema,
  enumerable: true,
  configurable: true,
})
