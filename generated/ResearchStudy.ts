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
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Period, type TPeriod } from './Period'
import { Annotation, type TAnnotation } from './Annotation'
import { ResearchStudyArm, type TResearchStudyArm } from './ResearchStudyArm'
import {
  ResearchStudyObjective,
  type TResearchStudyObjective,
} from './ResearchStudyObjective'

export type TResearchStudy = {
  resourceType: 'ResearchStudy'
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
  title?: string
  _title?: TElement
  protocol?: Array<TReference>
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  primaryPurposeType?: TCodeableConcept
  phase?: TCodeableConcept
  category?: Array<TCodeableConcept>
  focus?: Array<TCodeableConcept>
  condition?: Array<TCodeableConcept>
  contact?: Array<TContactDetail>
  relatedArtifact?: Array<TRelatedArtifact>
  keyword?: Array<TCodeableConcept>
  location?: Array<TCodeableConcept>
  description?: string
  _description?: TElement
  enrollment?: Array<TReference>
  period?: TPeriod
  sponsor?: TReference
  principalInvestigator?: TReference
  site?: Array<TReference>
  reasonStopped?: TCodeableConcept
  note?: Array<TAnnotation>
  arm?: Array<TResearchStudyArm>
  objective?: Array<TResearchStudyObjective>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IResearchStudy extends z.ZodType<TResearchStudy> {
  get typeName(): 'ResearchStudy'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZResearchStudy = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ResearchStudy')
          .describe('This is a ResearchStudy resource'),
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
            'Identifiers assigned to this research study by the sponsor or other systems.'
          )
          .optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        protocol: z
          .array(Reference)
          .describe(
            'The set of steps expected to be performed as part of the execution of the study.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger research study of which this particular study is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        primaryPurposeType: CodeableConcept.optional(),
        phase: CodeableConcept.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Codes categorizing the type of study such as investigational vs. observational, type of blinding, type of randomization, safety vs. efficacy, etc.'
          )
          .optional(),
        focus: z
          .array(CodeableConcept)
          .describe(
            'The medication(s), food(s), therapy(ies), device(s) or other concerns or interventions that the study is seeking to gain more information about.'
          )
          .optional(),
        condition: z
          .array(CodeableConcept)
          .describe(
            'The condition that is the focus of the study.  For example, In a study to examine risk factors for Lupus, might have as an inclusion criterion "healthy volunteer", but the target condition code would be a Lupus SNOMED code.'
          )
          .optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in learning more about or engaging with the study.'
          )
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe('Citations, references and other related documents.')
          .optional(),
        keyword: z
          .array(CodeableConcept)
          .describe('Key terms to aid in searching for or filtering the study.')
          .optional(),
        location: z
          .array(CodeableConcept)
          .describe(
            'Indicates a country, state or other region where the study is taking place.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        enrollment: z
          .array(Reference)
          .describe(
            'Reference to a Group that defines the criteria for and quantity of subjects participating in the study.  E.g. " 200 female Europeans between the ages of 20 and 45 with early onset diabetes".'
          )
          .optional(),
        period: Period.optional(),
        sponsor: Reference.optional(),
        principalInvestigator: Reference.optional(),
        site: z
          .array(Reference)
          .describe('A facility in which study activities are conducted.')
          .optional(),
        reasonStopped: CodeableConcept.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the study by the performer, subject or other participants.'
          )
          .optional(),
        arm: z
          .array(ResearchStudyArm)
          .describe(
            'Describes an expected sequence of events for one of the participants of a study.  E.g. Exposure to drug A, wash-out, exposure to drug B, wash-out, follow-up.'
          )
          .optional(),
        objective: z
          .array(ResearchStudyObjective)
          .describe(
            'A goal that the study is aiming to achieve in terms of a scientific question to be answered by the analysis of data collected during the study.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A process where a researcher or organization plans and then executes a series of steps intended to increase the field of healthcare-related knowledge.  This includes studies of safety, efficacy, comparative effectiveness and other information about medications, devices, therapies and other interventional and investigative techniques.  A ResearchStudy involves the gathering of information about human or animal subjects.'
      )
  )
)
export const ResearchStudy = ZResearchStudy as unknown as IResearchStudy

Object.defineProperty(ResearchStudy, 'typeName', {
  get: () => 'ResearchStudy',
  enumerable: true,
  configurable: true,
})
