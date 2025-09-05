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

export type TFhir =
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
export interface IFhir extends z.ZodType<TFhir> {
  get typeName(): 'Fhir'
  get unionSchema(): ReturnType<typeof unionSchema>
  get unionDiscriminator(): 'resourceType'
  get unionDiscriminatorValues(): Array<TFhir['resourceType']>
  get discriminatedUnionSchema(): ReturnType<typeof discriminatedUnionSchema>
}

export const ZFhir = z.any().transform((x, ctx) => {
  if (typeof x !== 'object') {
    ctx.addIssue({
      code: 'invalid_type',
      message: 'Expected object',

      received: typeof x,
      expected: 'object',
    })
    return z.NEVER
  }
  if (x === null) {
    ctx.addIssue({ code: 'custom', message: 'null is not allowed' })
    return z.NEVER
  }
  if (!('resourceType' in x && x['resourceType'])) {
    ctx.addIssue({
      code: 'custom',
      message: "'resourceType' is required",
      path: ['resourceType'],
    })
    return z.NEVER
  }
  if (typeof x['resourceType'] !== 'string') {
    ctx.addIssue({
      code: 'invalid_type',
      message: "'resourceType' is not a string",

      path: ['resourceType'],
      expected: 'string',
      received: typeof x['resourceType'],
    })
    return z.NEVER
  }

  function handle<T extends TFhir>(
    result: z.SafeParseReturnType<T, T>
  ): T | typeof z.NEVER {
    if (result.success) {
      return result.data
    }
    result.error.issues.forEach((issue) => ctx.addIssue(issue))
    return z.NEVER
  }

  switch (x['resourceType']) {
    case 'Account':
      return handle(ZAccount.safeParse(x))
    case 'ActivityDefinition':
      return handle(ZActivityDefinition.safeParse(x))
    case 'AdministrableProductDefinition':
      return handle(ZAdministrableProductDefinition.safeParse(x))
    case 'AdverseEvent':
      return handle(ZAdverseEvent.safeParse(x))
    case 'AllergyIntolerance':
      return handle(ZAllergyIntolerance.safeParse(x))
    case 'Appointment':
      return handle(ZAppointment.safeParse(x))
    case 'AppointmentResponse':
      return handle(ZAppointmentResponse.safeParse(x))
    case 'AuditEvent':
      return handle(ZAuditEvent.safeParse(x))
    case 'Basic':
      return handle(ZBasic.safeParse(x))
    case 'Binary':
      return handle(ZBinary.safeParse(x))
    case 'BiologicallyDerivedProduct':
      return handle(ZBiologicallyDerivedProduct.safeParse(x))
    case 'BodyStructure':
      return handle(ZBodyStructure.safeParse(x))
    case 'Bundle':
      return handle(ZBundle.safeParse(x))
    case 'CapabilityStatement':
      return handle(ZCapabilityStatement.safeParse(x))
    case 'CarePlan':
      return handle(ZCarePlan.safeParse(x))
    case 'CareTeam':
      return handle(ZCareTeam.safeParse(x))
    case 'CatalogEntry':
      return handle(ZCatalogEntry.safeParse(x))
    case 'ChargeItem':
      return handle(ZChargeItem.safeParse(x))
    case 'ChargeItemDefinition':
      return handle(ZChargeItemDefinition.safeParse(x))
    case 'Citation':
      return handle(ZCitation.safeParse(x))
    case 'Claim':
      return handle(ZClaim.safeParse(x))
    case 'ClaimResponse':
      return handle(ZClaimResponse.safeParse(x))
    case 'ClinicalImpression':
      return handle(ZClinicalImpression.safeParse(x))
    case 'ClinicalUseIssue':
      return handle(ZClinicalUseIssue.safeParse(x))
    case 'CodeSystem':
      return handle(ZCodeSystem.safeParse(x))
    case 'Communication':
      return handle(ZCommunication.safeParse(x))
    case 'CommunicationRequest':
      return handle(ZCommunicationRequest.safeParse(x))
    case 'CompartmentDefinition':
      return handle(ZCompartmentDefinition.safeParse(x))
    case 'Composition':
      return handle(ZComposition.safeParse(x))
    case 'ConceptMap':
      return handle(ZConceptMap.safeParse(x))
    case 'Condition':
      return handle(ZCondition.safeParse(x))
    case 'Consent':
      return handle(ZConsent.safeParse(x))
    case 'Contract':
      return handle(ZContract.safeParse(x))
    case 'Coverage':
      return handle(ZCoverage.safeParse(x))
    case 'CoverageEligibilityRequest':
      return handle(ZCoverageEligibilityRequest.safeParse(x))
    case 'CoverageEligibilityResponse':
      return handle(ZCoverageEligibilityResponse.safeParse(x))
    case 'DetectedIssue':
      return handle(ZDetectedIssue.safeParse(x))
    case 'Device':
      return handle(ZDevice.safeParse(x))
    case 'DeviceDefinition':
      return handle(ZDeviceDefinition.safeParse(x))
    case 'DeviceMetric':
      return handle(ZDeviceMetric.safeParse(x))
    case 'DeviceRequest':
      return handle(ZDeviceRequest.safeParse(x))
    case 'DeviceUseStatement':
      return handle(ZDeviceUseStatement.safeParse(x))
    case 'DiagnosticReport':
      return handle(ZDiagnosticReport.safeParse(x))
    case 'DocumentManifest':
      return handle(ZDocumentManifest.safeParse(x))
    case 'DocumentReference':
      return handle(ZDocumentReference.safeParse(x))
    case 'Encounter':
      return handle(ZEncounter.safeParse(x))
    case 'Endpoint':
      return handle(ZEndpoint.safeParse(x))
    case 'EnrollmentRequest':
      return handle(ZEnrollmentRequest.safeParse(x))
    case 'EnrollmentResponse':
      return handle(ZEnrollmentResponse.safeParse(x))
    case 'EpisodeOfCare':
      return handle(ZEpisodeOfCare.safeParse(x))
    case 'EventDefinition':
      return handle(ZEventDefinition.safeParse(x))
    case 'Evidence':
      return handle(ZEvidence.safeParse(x))
    case 'EvidenceReport':
      return handle(ZEvidenceReport.safeParse(x))
    case 'EvidenceVariable':
      return handle(ZEvidenceVariable.safeParse(x))
    case 'ExampleScenario':
      return handle(ZExampleScenario.safeParse(x))
    case 'ExplanationOfBenefit':
      return handle(ZExplanationOfBenefit.safeParse(x))
    case 'FamilyMemberHistory':
      return handle(ZFamilyMemberHistory.safeParse(x))
    case 'Flag':
      return handle(ZFlag.safeParse(x))
    case 'Goal':
      return handle(ZGoal.safeParse(x))
    case 'GraphDefinition':
      return handle(ZGraphDefinition.safeParse(x))
    case 'Group':
      return handle(ZGroup.safeParse(x))
    case 'GuidanceResponse':
      return handle(ZGuidanceResponse.safeParse(x))
    case 'HealthcareService':
      return handle(ZHealthcareService.safeParse(x))
    case 'ImagingStudy':
      return handle(ZImagingStudy.safeParse(x))
    case 'Immunization':
      return handle(ZImmunization.safeParse(x))
    case 'ImmunizationEvaluation':
      return handle(ZImmunizationEvaluation.safeParse(x))
    case 'ImmunizationRecommendation':
      return handle(ZImmunizationRecommendation.safeParse(x))
    case 'ImplementationGuide':
      return handle(ZImplementationGuide.safeParse(x))
    case 'Ingredient':
      return handle(ZIngredient.safeParse(x))
    case 'InsurancePlan':
      return handle(ZInsurancePlan.safeParse(x))
    case 'Invoice':
      return handle(ZInvoice.safeParse(x))
    case 'Library':
      return handle(ZLibrary.safeParse(x))
    case 'Linkage':
      return handle(ZLinkage.safeParse(x))
    case 'List':
      return handle(ZList.safeParse(x))
    case 'Location':
      return handle(ZLocation.safeParse(x))
    case 'ManufacturedItemDefinition':
      return handle(ZManufacturedItemDefinition.safeParse(x))
    case 'Measure':
      return handle(ZMeasure.safeParse(x))
    case 'MeasureReport':
      return handle(ZMeasureReport.safeParse(x))
    case 'Media':
      return handle(ZMedia.safeParse(x))
    case 'Medication':
      return handle(ZMedication.safeParse(x))
    case 'MedicationAdministration':
      return handle(ZMedicationAdministration.safeParse(x))
    case 'MedicationDispense':
      return handle(ZMedicationDispense.safeParse(x))
    case 'MedicationKnowledge':
      return handle(ZMedicationKnowledge.safeParse(x))
    case 'MedicationRequest':
      return handle(ZMedicationRequest.safeParse(x))
    case 'MedicationStatement':
      return handle(ZMedicationStatement.safeParse(x))
    case 'MedicinalProductDefinition':
      return handle(ZMedicinalProductDefinition.safeParse(x))
    case 'MessageDefinition':
      return handle(ZMessageDefinition.safeParse(x))
    case 'MessageHeader':
      return handle(ZMessageHeader.safeParse(x))
    case 'MolecularSequence':
      return handle(ZMolecularSequence.safeParse(x))
    case 'NamingSystem':
      return handle(ZNamingSystem.safeParse(x))
    case 'NutritionOrder':
      return handle(ZNutritionOrder.safeParse(x))
    case 'NutritionProduct':
      return handle(ZNutritionProduct.safeParse(x))
    case 'Observation':
      return handle(ZObservation.safeParse(x))
    case 'ObservationDefinition':
      return handle(ZObservationDefinition.safeParse(x))
    case 'OperationDefinition':
      return handle(ZOperationDefinition.safeParse(x))
    case 'OperationOutcome':
      return handle(ZOperationOutcome.safeParse(x))
    case 'Organization':
      return handle(ZOrganization.safeParse(x))
    case 'OrganizationAffiliation':
      return handle(ZOrganizationAffiliation.safeParse(x))
    case 'PackagedProductDefinition':
      return handle(ZPackagedProductDefinition.safeParse(x))
    case 'Parameters':
      return handle(ZParameters.safeParse(x))
    case 'Patient':
      return handle(ZPatient.safeParse(x))
    case 'PaymentNotice':
      return handle(ZPaymentNotice.safeParse(x))
    case 'PaymentReconciliation':
      return handle(ZPaymentReconciliation.safeParse(x))
    case 'Person':
      return handle(ZPerson.safeParse(x))
    case 'PlanDefinition':
      return handle(ZPlanDefinition.safeParse(x))
    case 'Practitioner':
      return handle(ZPractitioner.safeParse(x))
    case 'PractitionerRole':
      return handle(ZPractitionerRole.safeParse(x))
    case 'Procedure':
      return handle(ZProcedure.safeParse(x))
    case 'Provenance':
      return handle(ZProvenance.safeParse(x))
    case 'Questionnaire':
      return handle(ZQuestionnaire.safeParse(x))
    case 'QuestionnaireResponse':
      return handle(ZQuestionnaireResponse.safeParse(x))
    case 'RegulatedAuthorization':
      return handle(ZRegulatedAuthorization.safeParse(x))
    case 'RelatedPerson':
      return handle(ZRelatedPerson.safeParse(x))
    case 'RequestGroup':
      return handle(ZRequestGroup.safeParse(x))
    case 'ResearchDefinition':
      return handle(ZResearchDefinition.safeParse(x))
    case 'ResearchElementDefinition':
      return handle(ZResearchElementDefinition.safeParse(x))
    case 'ResearchStudy':
      return handle(ZResearchStudy.safeParse(x))
    case 'ResearchSubject':
      return handle(ZResearchSubject.safeParse(x))
    case 'RiskAssessment':
      return handle(ZRiskAssessment.safeParse(x))
    case 'Schedule':
      return handle(ZSchedule.safeParse(x))
    case 'SearchParameter':
      return handle(ZSearchParameter.safeParse(x))
    case 'ServiceRequest':
      return handle(ZServiceRequest.safeParse(x))
    case 'Slot':
      return handle(ZSlot.safeParse(x))
    case 'Specimen':
      return handle(ZSpecimen.safeParse(x))
    case 'SpecimenDefinition':
      return handle(ZSpecimenDefinition.safeParse(x))
    case 'StructureDefinition':
      return handle(ZStructureDefinition.safeParse(x))
    case 'StructureMap':
      return handle(ZStructureMap.safeParse(x))
    case 'Subscription':
      return handle(ZSubscription.safeParse(x))
    case 'Substance':
      return handle(ZSubstance.safeParse(x))
    case 'SubstanceDefinition':
      return handle(ZSubstanceDefinition.safeParse(x))
    case 'SupplyDelivery':
      return handle(ZSupplyDelivery.safeParse(x))
    case 'SupplyRequest':
      return handle(ZSupplyRequest.safeParse(x))
    case 'Task':
      return handle(ZTask.safeParse(x))
    case 'TerminologyCapabilities':
      return handle(ZTerminologyCapabilities.safeParse(x))
    case 'TestReport':
      return handle(ZTestReport.safeParse(x))
    case 'TestScript':
      return handle(ZTestScript.safeParse(x))
    case 'ValueSet':
      return handle(ZValueSet.safeParse(x))
    case 'VerificationResult':
      return handle(ZVerificationResult.safeParse(x))
    case 'VisionPrescription':
      return handle(ZVisionPrescription.safeParse(x))
    default: {
      ctx.addIssue({
        code: 'invalid_union_discriminator',
        path: ['resourceType'],
        message: `Invalid value '${x['resourceType']}' for discriminator property 'resourceType'`,
        options: Fhir.unionDiscriminatorValues,
      })
      return z.NEVER
    }
  }
})
export const Fhir = ZFhir as unknown as IFhir

Object.defineProperty(Fhir, 'typeName', {
  get: () => 'Fhir',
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
Object.defineProperty(Fhir, 'unionSchema', {
  get: unionSchema,
  enumerable: true,
  configurable: true,
})
Object.defineProperty(Fhir, 'unionDiscriminator', {
  get: () => 'resourceType',
  enumerable: true,
  configurable: true,
})
Object.defineProperty(Fhir, 'unionDiscriminatorValues', {
  get: () => [
    'Account',
    'ActivityDefinition',
    'AdministrableProductDefinition',
    'AdverseEvent',
    'AllergyIntolerance',
    'Appointment',
    'AppointmentResponse',
    'AuditEvent',
    'Basic',
    'Binary',
    'BiologicallyDerivedProduct',
    'BodyStructure',
    'Bundle',
    'CapabilityStatement',
    'CarePlan',
    'CareTeam',
    'CatalogEntry',
    'ChargeItem',
    'ChargeItemDefinition',
    'Citation',
    'Claim',
    'ClaimResponse',
    'ClinicalImpression',
    'ClinicalUseIssue',
    'CodeSystem',
    'Communication',
    'CommunicationRequest',
    'CompartmentDefinition',
    'Composition',
    'ConceptMap',
    'Condition',
    'Consent',
    'Contract',
    'Coverage',
    'CoverageEligibilityRequest',
    'CoverageEligibilityResponse',
    'DetectedIssue',
    'Device',
    'DeviceDefinition',
    'DeviceMetric',
    'DeviceRequest',
    'DeviceUseStatement',
    'DiagnosticReport',
    'DocumentManifest',
    'DocumentReference',
    'Encounter',
    'Endpoint',
    'EnrollmentRequest',
    'EnrollmentResponse',
    'EpisodeOfCare',
    'EventDefinition',
    'Evidence',
    'EvidenceReport',
    'EvidenceVariable',
    'ExampleScenario',
    'ExplanationOfBenefit',
    'FamilyMemberHistory',
    'Flag',
    'Goal',
    'GraphDefinition',
    'Group',
    'GuidanceResponse',
    'HealthcareService',
    'ImagingStudy',
    'Immunization',
    'ImmunizationEvaluation',
    'ImmunizationRecommendation',
    'ImplementationGuide',
    'Ingredient',
    'InsurancePlan',
    'Invoice',
    'Library',
    'Linkage',
    'List',
    'Location',
    'ManufacturedItemDefinition',
    'Measure',
    'MeasureReport',
    'Media',
    'Medication',
    'MedicationAdministration',
    'MedicationDispense',
    'MedicationKnowledge',
    'MedicationRequest',
    'MedicationStatement',
    'MedicinalProductDefinition',
    'MessageDefinition',
    'MessageHeader',
    'MolecularSequence',
    'NamingSystem',
    'NutritionOrder',
    'NutritionProduct',
    'Observation',
    'ObservationDefinition',
    'OperationDefinition',
    'OperationOutcome',
    'Organization',
    'OrganizationAffiliation',
    'PackagedProductDefinition',
    'Parameters',
    'Patient',
    'PaymentNotice',
    'PaymentReconciliation',
    'Person',
    'PlanDefinition',
    'Practitioner',
    'PractitionerRole',
    'Procedure',
    'Provenance',
    'Questionnaire',
    'QuestionnaireResponse',
    'RegulatedAuthorization',
    'RelatedPerson',
    'RequestGroup',
    'ResearchDefinition',
    'ResearchElementDefinition',
    'ResearchStudy',
    'ResearchSubject',
    'RiskAssessment',
    'Schedule',
    'SearchParameter',
    'ServiceRequest',
    'Slot',
    'Specimen',
    'SpecimenDefinition',
    'StructureDefinition',
    'StructureMap',
    'Subscription',
    'Substance',
    'SubstanceDefinition',
    'SupplyDelivery',
    'SupplyRequest',
    'Task',
    'TerminologyCapabilities',
    'TestReport',
    'TestScript',
    'ValueSet',
    'VerificationResult',
    'VisionPrescription',
  ],
  enumerable: true,
  configurable: true,
})
const discriminatedUnionSchema = () =>
  z.discriminatedUnion('resourceType', [
    ZAccount instanceof z.ZodLazy ? ZAccount.schema : ZAccount,
    ZActivityDefinition instanceof z.ZodLazy
      ? ZActivityDefinition.schema
      : ZActivityDefinition,
    ZAdministrableProductDefinition instanceof z.ZodLazy
      ? ZAdministrableProductDefinition.schema
      : ZAdministrableProductDefinition,
    ZAdverseEvent instanceof z.ZodLazy ? ZAdverseEvent.schema : ZAdverseEvent,
    ZAllergyIntolerance instanceof z.ZodLazy
      ? ZAllergyIntolerance.schema
      : ZAllergyIntolerance,
    ZAppointment instanceof z.ZodLazy ? ZAppointment.schema : ZAppointment,
    ZAppointmentResponse instanceof z.ZodLazy
      ? ZAppointmentResponse.schema
      : ZAppointmentResponse,
    ZAuditEvent instanceof z.ZodLazy ? ZAuditEvent.schema : ZAuditEvent,
    ZBasic instanceof z.ZodLazy ? ZBasic.schema : ZBasic,
    ZBinary instanceof z.ZodLazy ? ZBinary.schema : ZBinary,
    ZBiologicallyDerivedProduct instanceof z.ZodLazy
      ? ZBiologicallyDerivedProduct.schema
      : ZBiologicallyDerivedProduct,
    ZBodyStructure instanceof z.ZodLazy
      ? ZBodyStructure.schema
      : ZBodyStructure,
    ZBundle instanceof z.ZodLazy ? ZBundle.schema : ZBundle,
    ZCapabilityStatement instanceof z.ZodLazy
      ? ZCapabilityStatement.schema
      : ZCapabilityStatement,
    ZCarePlan instanceof z.ZodLazy ? ZCarePlan.schema : ZCarePlan,
    ZCareTeam instanceof z.ZodLazy ? ZCareTeam.schema : ZCareTeam,
    ZCatalogEntry instanceof z.ZodLazy ? ZCatalogEntry.schema : ZCatalogEntry,
    ZChargeItem instanceof z.ZodLazy ? ZChargeItem.schema : ZChargeItem,
    ZChargeItemDefinition instanceof z.ZodLazy
      ? ZChargeItemDefinition.schema
      : ZChargeItemDefinition,
    ZCitation instanceof z.ZodLazy ? ZCitation.schema : ZCitation,
    ZClaim instanceof z.ZodLazy ? ZClaim.schema : ZClaim,
    ZClaimResponse instanceof z.ZodLazy
      ? ZClaimResponse.schema
      : ZClaimResponse,
    ZClinicalImpression instanceof z.ZodLazy
      ? ZClinicalImpression.schema
      : ZClinicalImpression,
    ZClinicalUseIssue instanceof z.ZodLazy
      ? ZClinicalUseIssue.schema
      : ZClinicalUseIssue,
    ZCodeSystem instanceof z.ZodLazy ? ZCodeSystem.schema : ZCodeSystem,
    ZCommunication instanceof z.ZodLazy
      ? ZCommunication.schema
      : ZCommunication,
    ZCommunicationRequest instanceof z.ZodLazy
      ? ZCommunicationRequest.schema
      : ZCommunicationRequest,
    ZCompartmentDefinition instanceof z.ZodLazy
      ? ZCompartmentDefinition.schema
      : ZCompartmentDefinition,
    ZComposition instanceof z.ZodLazy ? ZComposition.schema : ZComposition,
    ZConceptMap instanceof z.ZodLazy ? ZConceptMap.schema : ZConceptMap,
    ZCondition instanceof z.ZodLazy ? ZCondition.schema : ZCondition,
    ZConsent instanceof z.ZodLazy ? ZConsent.schema : ZConsent,
    ZContract instanceof z.ZodLazy ? ZContract.schema : ZContract,
    ZCoverage instanceof z.ZodLazy ? ZCoverage.schema : ZCoverage,
    ZCoverageEligibilityRequest instanceof z.ZodLazy
      ? ZCoverageEligibilityRequest.schema
      : ZCoverageEligibilityRequest,
    ZCoverageEligibilityResponse instanceof z.ZodLazy
      ? ZCoverageEligibilityResponse.schema
      : ZCoverageEligibilityResponse,
    ZDetectedIssue instanceof z.ZodLazy
      ? ZDetectedIssue.schema
      : ZDetectedIssue,
    ZDevice instanceof z.ZodLazy ? ZDevice.schema : ZDevice,
    ZDeviceDefinition instanceof z.ZodLazy
      ? ZDeviceDefinition.schema
      : ZDeviceDefinition,
    ZDeviceMetric instanceof z.ZodLazy ? ZDeviceMetric.schema : ZDeviceMetric,
    ZDeviceRequest instanceof z.ZodLazy
      ? ZDeviceRequest.schema
      : ZDeviceRequest,
    ZDeviceUseStatement instanceof z.ZodLazy
      ? ZDeviceUseStatement.schema
      : ZDeviceUseStatement,
    ZDiagnosticReport instanceof z.ZodLazy
      ? ZDiagnosticReport.schema
      : ZDiagnosticReport,
    ZDocumentManifest instanceof z.ZodLazy
      ? ZDocumentManifest.schema
      : ZDocumentManifest,
    ZDocumentReference instanceof z.ZodLazy
      ? ZDocumentReference.schema
      : ZDocumentReference,
    ZEncounter instanceof z.ZodLazy ? ZEncounter.schema : ZEncounter,
    ZEndpoint instanceof z.ZodLazy ? ZEndpoint.schema : ZEndpoint,
    ZEnrollmentRequest instanceof z.ZodLazy
      ? ZEnrollmentRequest.schema
      : ZEnrollmentRequest,
    ZEnrollmentResponse instanceof z.ZodLazy
      ? ZEnrollmentResponse.schema
      : ZEnrollmentResponse,
    ZEpisodeOfCare instanceof z.ZodLazy
      ? ZEpisodeOfCare.schema
      : ZEpisodeOfCare,
    ZEventDefinition instanceof z.ZodLazy
      ? ZEventDefinition.schema
      : ZEventDefinition,
    ZEvidence instanceof z.ZodLazy ? ZEvidence.schema : ZEvidence,
    ZEvidenceReport instanceof z.ZodLazy
      ? ZEvidenceReport.schema
      : ZEvidenceReport,
    ZEvidenceVariable instanceof z.ZodLazy
      ? ZEvidenceVariable.schema
      : ZEvidenceVariable,
    ZExampleScenario instanceof z.ZodLazy
      ? ZExampleScenario.schema
      : ZExampleScenario,
    ZExplanationOfBenefit instanceof z.ZodLazy
      ? ZExplanationOfBenefit.schema
      : ZExplanationOfBenefit,
    ZFamilyMemberHistory instanceof z.ZodLazy
      ? ZFamilyMemberHistory.schema
      : ZFamilyMemberHistory,
    ZFlag instanceof z.ZodLazy ? ZFlag.schema : ZFlag,
    ZGoal instanceof z.ZodLazy ? ZGoal.schema : ZGoal,
    ZGraphDefinition instanceof z.ZodLazy
      ? ZGraphDefinition.schema
      : ZGraphDefinition,
    ZGroup instanceof z.ZodLazy ? ZGroup.schema : ZGroup,
    ZGuidanceResponse instanceof z.ZodLazy
      ? ZGuidanceResponse.schema
      : ZGuidanceResponse,
    ZHealthcareService instanceof z.ZodLazy
      ? ZHealthcareService.schema
      : ZHealthcareService,
    ZImagingStudy instanceof z.ZodLazy ? ZImagingStudy.schema : ZImagingStudy,
    ZImmunization instanceof z.ZodLazy ? ZImmunization.schema : ZImmunization,
    ZImmunizationEvaluation instanceof z.ZodLazy
      ? ZImmunizationEvaluation.schema
      : ZImmunizationEvaluation,
    ZImmunizationRecommendation instanceof z.ZodLazy
      ? ZImmunizationRecommendation.schema
      : ZImmunizationRecommendation,
    ZImplementationGuide instanceof z.ZodLazy
      ? ZImplementationGuide.schema
      : ZImplementationGuide,
    ZIngredient instanceof z.ZodLazy ? ZIngredient.schema : ZIngredient,
    ZInsurancePlan instanceof z.ZodLazy
      ? ZInsurancePlan.schema
      : ZInsurancePlan,
    ZInvoice instanceof z.ZodLazy ? ZInvoice.schema : ZInvoice,
    ZLibrary instanceof z.ZodLazy ? ZLibrary.schema : ZLibrary,
    ZLinkage instanceof z.ZodLazy ? ZLinkage.schema : ZLinkage,
    ZList instanceof z.ZodLazy ? ZList.schema : ZList,
    ZLocation instanceof z.ZodLazy ? ZLocation.schema : ZLocation,
    ZManufacturedItemDefinition instanceof z.ZodLazy
      ? ZManufacturedItemDefinition.schema
      : ZManufacturedItemDefinition,
    ZMeasure instanceof z.ZodLazy ? ZMeasure.schema : ZMeasure,
    ZMeasureReport instanceof z.ZodLazy
      ? ZMeasureReport.schema
      : ZMeasureReport,
    ZMedia instanceof z.ZodLazy ? ZMedia.schema : ZMedia,
    ZMedication instanceof z.ZodLazy ? ZMedication.schema : ZMedication,
    ZMedicationAdministration instanceof z.ZodLazy
      ? ZMedicationAdministration.schema
      : ZMedicationAdministration,
    ZMedicationDispense instanceof z.ZodLazy
      ? ZMedicationDispense.schema
      : ZMedicationDispense,
    ZMedicationKnowledge instanceof z.ZodLazy
      ? ZMedicationKnowledge.schema
      : ZMedicationKnowledge,
    ZMedicationRequest instanceof z.ZodLazy
      ? ZMedicationRequest.schema
      : ZMedicationRequest,
    ZMedicationStatement instanceof z.ZodLazy
      ? ZMedicationStatement.schema
      : ZMedicationStatement,
    ZMedicinalProductDefinition instanceof z.ZodLazy
      ? ZMedicinalProductDefinition.schema
      : ZMedicinalProductDefinition,
    ZMessageDefinition instanceof z.ZodLazy
      ? ZMessageDefinition.schema
      : ZMessageDefinition,
    ZMessageHeader instanceof z.ZodLazy
      ? ZMessageHeader.schema
      : ZMessageHeader,
    ZMolecularSequence instanceof z.ZodLazy
      ? ZMolecularSequence.schema
      : ZMolecularSequence,
    ZNamingSystem instanceof z.ZodLazy ? ZNamingSystem.schema : ZNamingSystem,
    ZNutritionOrder instanceof z.ZodLazy
      ? ZNutritionOrder.schema
      : ZNutritionOrder,
    ZNutritionProduct instanceof z.ZodLazy
      ? ZNutritionProduct.schema
      : ZNutritionProduct,
    ZObservation instanceof z.ZodLazy ? ZObservation.schema : ZObservation,
    ZObservationDefinition instanceof z.ZodLazy
      ? ZObservationDefinition.schema
      : ZObservationDefinition,
    ZOperationDefinition instanceof z.ZodLazy
      ? ZOperationDefinition.schema
      : ZOperationDefinition,
    ZOperationOutcome instanceof z.ZodLazy
      ? ZOperationOutcome.schema
      : ZOperationOutcome,
    ZOrganization instanceof z.ZodLazy ? ZOrganization.schema : ZOrganization,
    ZOrganizationAffiliation instanceof z.ZodLazy
      ? ZOrganizationAffiliation.schema
      : ZOrganizationAffiliation,
    ZPackagedProductDefinition instanceof z.ZodLazy
      ? ZPackagedProductDefinition.schema
      : ZPackagedProductDefinition,
    ZParameters instanceof z.ZodLazy ? ZParameters.schema : ZParameters,
    ZPatient instanceof z.ZodLazy ? ZPatient.schema : ZPatient,
    ZPaymentNotice instanceof z.ZodLazy
      ? ZPaymentNotice.schema
      : ZPaymentNotice,
    ZPaymentReconciliation instanceof z.ZodLazy
      ? ZPaymentReconciliation.schema
      : ZPaymentReconciliation,
    ZPerson instanceof z.ZodLazy ? ZPerson.schema : ZPerson,
    ZPlanDefinition instanceof z.ZodLazy
      ? ZPlanDefinition.schema
      : ZPlanDefinition,
    ZPractitioner instanceof z.ZodLazy ? ZPractitioner.schema : ZPractitioner,
    ZPractitionerRole instanceof z.ZodLazy
      ? ZPractitionerRole.schema
      : ZPractitionerRole,
    ZProcedure instanceof z.ZodLazy ? ZProcedure.schema : ZProcedure,
    ZProvenance instanceof z.ZodLazy ? ZProvenance.schema : ZProvenance,
    ZQuestionnaire instanceof z.ZodLazy
      ? ZQuestionnaire.schema
      : ZQuestionnaire,
    ZQuestionnaireResponse instanceof z.ZodLazy
      ? ZQuestionnaireResponse.schema
      : ZQuestionnaireResponse,
    ZRegulatedAuthorization instanceof z.ZodLazy
      ? ZRegulatedAuthorization.schema
      : ZRegulatedAuthorization,
    ZRelatedPerson instanceof z.ZodLazy
      ? ZRelatedPerson.schema
      : ZRelatedPerson,
    ZRequestGroup instanceof z.ZodLazy ? ZRequestGroup.schema : ZRequestGroup,
    ZResearchDefinition instanceof z.ZodLazy
      ? ZResearchDefinition.schema
      : ZResearchDefinition,
    ZResearchElementDefinition instanceof z.ZodLazy
      ? ZResearchElementDefinition.schema
      : ZResearchElementDefinition,
    ZResearchStudy instanceof z.ZodLazy
      ? ZResearchStudy.schema
      : ZResearchStudy,
    ZResearchSubject instanceof z.ZodLazy
      ? ZResearchSubject.schema
      : ZResearchSubject,
    ZRiskAssessment instanceof z.ZodLazy
      ? ZRiskAssessment.schema
      : ZRiskAssessment,
    ZSchedule instanceof z.ZodLazy ? ZSchedule.schema : ZSchedule,
    ZSearchParameter instanceof z.ZodLazy
      ? ZSearchParameter.schema
      : ZSearchParameter,
    ZServiceRequest instanceof z.ZodLazy
      ? ZServiceRequest.schema
      : ZServiceRequest,
    ZSlot instanceof z.ZodLazy ? ZSlot.schema : ZSlot,
    ZSpecimen instanceof z.ZodLazy ? ZSpecimen.schema : ZSpecimen,
    ZSpecimenDefinition instanceof z.ZodLazy
      ? ZSpecimenDefinition.schema
      : ZSpecimenDefinition,
    ZStructureDefinition instanceof z.ZodLazy
      ? ZStructureDefinition.schema
      : ZStructureDefinition,
    ZStructureMap instanceof z.ZodLazy ? ZStructureMap.schema : ZStructureMap,
    ZSubscription instanceof z.ZodLazy ? ZSubscription.schema : ZSubscription,
    ZSubstance instanceof z.ZodLazy ? ZSubstance.schema : ZSubstance,
    ZSubstanceDefinition instanceof z.ZodLazy
      ? ZSubstanceDefinition.schema
      : ZSubstanceDefinition,
    ZSupplyDelivery instanceof z.ZodLazy
      ? ZSupplyDelivery.schema
      : ZSupplyDelivery,
    ZSupplyRequest instanceof z.ZodLazy
      ? ZSupplyRequest.schema
      : ZSupplyRequest,
    ZTask instanceof z.ZodLazy ? ZTask.schema : ZTask,
    ZTerminologyCapabilities instanceof z.ZodLazy
      ? ZTerminologyCapabilities.schema
      : ZTerminologyCapabilities,
    ZTestReport instanceof z.ZodLazy ? ZTestReport.schema : ZTestReport,
    ZTestScript instanceof z.ZodLazy ? ZTestScript.schema : ZTestScript,
    ZValueSet instanceof z.ZodLazy ? ZValueSet.schema : ZValueSet,
    ZVerificationResult instanceof z.ZodLazy
      ? ZVerificationResult.schema
      : ZVerificationResult,
    ZVisionPrescription instanceof z.ZodLazy
      ? ZVisionPrescription.schema
      : ZVisionPrescription,
  ])
Object.defineProperty(Fhir, 'discriminatedUnionSchema', {
  get: discriminatedUnionSchema,
  enumerable: true,
  configurable: true,
})
