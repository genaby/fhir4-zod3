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
import { Timing, type TTiming } from './Timing'
import { Age, type TAge } from './Age'
import { Range, type TRange } from './Range'
import { Duration, type TDuration } from './Duration'
import {
  ActivityDefinitionParticipant,
  type TActivityDefinitionParticipant,
} from './ActivityDefinitionParticipant'
import { Quantity, type TQuantity } from './Quantity'
import { Dosage, type TDosage } from './Dosage'
import {
  ActivityDefinitionDynamicValue,
  type TActivityDefinitionDynamicValue,
} from './ActivityDefinitionDynamicValue'

export type TActivityDefinition = {
  resourceType: 'ActivityDefinition'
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
  kind?: TCode
  _kind?: TElement
  profile?: TCanonical
  code?: TCodeableConcept
  intent?: TCode
  _intent?: TElement
  priority?: TCode
  _priority?: TElement
  doNotPerform?: boolean
  _doNotPerform?: TElement
  timingTiming?: TTiming
  timingDateTime?: string
  _timingDateTime?: TElement
  timingAge?: TAge
  timingPeriod?: TPeriod
  timingRange?: TRange
  timingDuration?: TDuration
  location?: TReference
  participant?: Array<TActivityDefinitionParticipant>
  productReference?: TReference
  productCodeableConcept?: TCodeableConcept
  quantity?: TQuantity
  dosage?: Array<TDosage>
  bodySite?: Array<TCodeableConcept>
  specimenRequirement?: Array<TReference>
  observationRequirement?: Array<TReference>
  observationResultRequirement?: Array<TReference>
  transform?: TCanonical
  dynamicValue?: Array<TActivityDefinitionDynamicValue>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IActivityDefinition extends z.ZodType<TActivityDefinition> {
  get typeName(): 'ActivityDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZActivityDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ActivityDefinition')
          .describe('This is a ActivityDefinition resource'),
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
            'A formal identifier that is used to identify this activity definition when it is represented in other formats, or referenced in a specification, model, design or an instance.'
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
            'A code, group definition, or canonical reference that describes  or identifies the intended subject of the activity being defined.  Canonical references are allowed to support the definition of protocols for drug and substance quality specifications, and is allowed to reference a MedicinalProductDefinition, SubstanceDefinition, AdministrableProductDefinition, ManufacturedItemDefinition, or PackagedProductDefinition resource.'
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
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate activity definition instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the activity definition is intended to be used.'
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
            'Descriptive topics related to the content of the activity. Topics provide a high-level categorization of the activity that can be useful for filtering and searching.'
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
            'A reference to a Library resource containing any formal logic used by the activity definition.'
          )
          .optional(),
        kind: Code.optional(),
        _kind: Element.optional(),
        profile: Canonical.optional(),
        code: CodeableConcept.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        priority: Code.optional(),
        _priority: Element.optional(),
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        timingTiming: Timing.optional(),
        timingDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'The period, timing or frequency upon which the described activity is to occur.'
          )
          .optional(),
        _timingDateTime: Element.optional(),
        timingAge: Age.optional(),
        timingPeriod: Period.optional(),
        timingRange: Range.optional(),
        timingDuration: Duration.optional(),
        location: Reference.optional(),
        participant: z
          .array(ActivityDefinitionParticipant)
          .describe(
            'Indicates who should participate in performing the action described.'
          )
          .optional(),
        productReference: Reference.optional(),
        productCodeableConcept: CodeableConcept.optional(),
        quantity: Quantity.optional(),
        dosage: z
          .array(Dosage)
          .describe(
            'Provides detailed dosage instructions in the same way that they are described for MedicationRequest resources.'
          )
          .optional(),
        bodySite: z
          .array(CodeableConcept)
          .describe(
            "Indicates the sites on the subject's body where the procedure should be performed (I.e. the target sites)."
          )
          .optional(),
        specimenRequirement: z
          .array(Reference)
          .describe(
            'Defines specimen requirements for the action to be performed, such as required specimens for a lab test.'
          )
          .optional(),
        observationRequirement: z
          .array(Reference)
          .describe(
            'Defines observation requirements for the action to be performed, such as body weight or surface area.'
          )
          .optional(),
        observationResultRequirement: z
          .array(Reference)
          .describe(
            'Defines the observations that are expected to be produced by the action.'
          )
          .optional(),
        transform: Canonical.optional(),
        dynamicValue: z
          .array(ActivityDefinitionDynamicValue)
          .describe(
            "Dynamic values that will be evaluated to produce values for elements of the resulting resource. For example, if the dosage of a medication must be computed based on the patient's weight, a dynamic value would be used to specify an expression that calculated the weight, and the path on the request resource that would contain the result."
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'This resource allows for the definition of some activity to be performed, independent of a particular patient, practitioner, or other performance context.'
      )
  )
)
export const ActivityDefinition =
  ZActivityDefinition as unknown as IActivityDefinition

Object.defineProperty(ActivityDefinition, 'typeName', {
  get: () => 'ActivityDefinition',
  enumerable: true,
  configurable: true,
})
