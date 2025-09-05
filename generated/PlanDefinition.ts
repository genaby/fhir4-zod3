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
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { Date, type TDate } from './Date'
import { Period, type TPeriod } from './Period'
import { RelatedArtifact, type TRelatedArtifact } from './RelatedArtifact'
import { Canonical, type TCanonical } from './Canonical'
import {
  PlanDefinitionGoal,
  type TPlanDefinitionGoal,
} from './PlanDefinitionGoal'
import {
  PlanDefinitionAction,
  type TPlanDefinitionAction,
} from './PlanDefinitionAction'

export type TPlanDefinition = {
  resourceType: 'PlanDefinition'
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
  url?: TUri
  _url?: TElement
  identifier?: Array<TIdentifier>
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  subtitle?: string
  _subtitle?: TElement
  type?: TCodeableConcept
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  subjectCodeableConcept?: TCodeableConcept
  subjectReference?: TReference
  subjectCanonical?: string
  _subjectCanonical?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  description?: string
  _description?: TElement
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  purpose?: string
  _purpose?: TElement
  usage?: string
  _usage?: TElement
  copyright?: string
  _copyright?: TElement
  approvalDate?: TDate
  _approvalDate?: TElement
  lastReviewDate?: TDate
  _lastReviewDate?: TElement
  effectivePeriod?: TPeriod
  topic?: Array<TCodeableConcept>
  author?: Array<TContactDetail>
  editor?: Array<TContactDetail>
  reviewer?: Array<TContactDetail>
  endorser?: Array<TContactDetail>
  relatedArtifact?: Array<TRelatedArtifact>
  library?: Array<TCanonical>
  goal?: Array<TPlanDefinitionGoal>
  action?: Array<TPlanDefinitionAction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IPlanDefinition extends z.ZodType<TPlanDefinition> {
  get typeName(): 'PlanDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZPlanDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('PlanDefinition')
          .describe('This is a PlanDefinition resource'),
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
        url: Uri.optional(),
        _url: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this plan definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        subtitle: z.string().optional(),
        _subtitle: Element.optional(),
        type: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        experimental: z.boolean().optional(),
        _experimental: Element.optional(),
        subjectCodeableConcept: CodeableConcept.optional(),
        subjectReference: Reference.optional(),
        subjectCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'A code, group definition, or canonical reference that describes  or identifies the intended subject of the plan definition. Canonical references are allowed to support the definition of protocols for drug and substance quality specifications, and is allowed to reference a MedicinalProductDefinition, SubstanceDefinition, AdministrableProductDefinition, ManufacturedItemDefinition, or PackagedProductDefinition resource.'
          )
          .optional(),
        _subjectCanonical: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        publisher: z.string().optional(),
        _publisher: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the publisher.'
          )
          .optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate plan definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the plan definition is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        usage: z.string().optional(),
        _usage: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        approvalDate: Date.optional(),
        _approvalDate: Element.optional(),
        lastReviewDate: Date.optional(),
        _lastReviewDate: Element.optional(),
        effectivePeriod: Period.optional(),
        topic: z
          .array(CodeableConcept)
          .describe(
            'Descriptive topics related to the content of the plan definition. Topics provide a high-level categorization of the definition that can be useful for filtering and searching.'
          )
          .optional(),
        author: z
          .array(ContactDetail)
          .describe(
            'An individiual or organization primarily involved in the creation and maintenance of the content.'
          )
          .optional(),
        editor: z
          .array(ContactDetail)
          .describe(
            'An individual or organization primarily responsible for internal coherence of the content.'
          )
          .optional(),
        reviewer: z
          .array(ContactDetail)
          .describe(
            'An individual or organization primarily responsible for review of some aspect of the content.'
          )
          .optional(),
        endorser: z
          .array(ContactDetail)
          .describe(
            'An individual or organization responsible for officially endorsing the content for use in some setting.'
          )
          .optional(),
        relatedArtifact: z
          .array(RelatedArtifact)
          .describe(
            'Related artifacts such as additional documentation, justification, or bibliographic references.'
          )
          .optional(),
        library: z
          .array(Canonical)
          .describe(
            'A reference to a Library resource containing any formal logic used by the plan definition.'
          )
          .optional(),
        goal: z
          .array(PlanDefinitionGoal)
          .describe(
            'A goal describes an expected outcome that activities within the plan are intended to achieve. For example, weight loss, restoring an activity of daily living, obtaining herd immunity via immunization, meeting a process improvement objective, meeting the acceptance criteria for a test as specified by a quality specification, etc.'
          )
          .optional(),
        action: z
          .array(PlanDefinitionAction)
          .describe(
            'An action or group of actions to be taken as part of the plan. For example, in clinical care, an action would be to prescribe a particular indicated medication, or perform a particular test as appropriate. In pharmaceutical quality, an action would be the test that needs to be performed on a drug product as defined in the quality specification.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource allows for the definition of various types of plans as a sharable, consumable, and executable artifact. The resource is general enough to support the description of a broad range of clinical and non-clinical artifacts such as clinical decision support rules, order sets, protocols, and drug quality specifications.'
      )
  )
)
export const PlanDefinition = ZPlanDefinition as unknown as IPlanDefinition

Object.defineProperty(PlanDefinition, 'typeName', {
  get: () => 'PlanDefinition',
  enumerable: true,
  configurable: true,
})
