import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Canonical, type TCanonical } from './Canonical'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'
import { DateTime, type TDateTime } from './DateTime'
import { CarePlanActivity, type TCarePlanActivity } from './CarePlanActivity'
import { Annotation, type TAnnotation } from './Annotation'

export type TCarePlan = {
  resourceType: 'CarePlan'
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
  instantiatesCanonical?: Array<TCanonical>
  instantiatesUri?: Array<TUri>
  _instantiatesUri?: Array<TElement>
  basedOn?: Array<TReference>
  replaces?: Array<TReference>
  partOf?: Array<TReference>
  status?: TCode
  _status?: TElement
  intent?: TCode
  _intent?: TElement
  category?: Array<TCodeableConcept>
  title?: string
  _title?: TElement
  description?: string
  _description?: TElement
  subject: TReference
  encounter?: TReference
  period?: TPeriod
  created?: TDateTime
  _created?: TElement
  author?: TReference
  contributor?: Array<TReference>
  careTeam?: Array<TReference>
  addresses?: Array<TReference>
  supportingInfo?: Array<TReference>
  goal?: Array<TReference>
  activity?: Array<TCarePlanActivity>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICarePlan extends z.ZodType<TCarePlan> {
  get typeName(): 'CarePlan'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCarePlan = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('CarePlan')
          .describe('This is a CarePlan resource'),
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
            'Business identifiers assigned to this care plan by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, questionnaire or other definition that is adhered to in whole or in part by this CarePlan.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, questionnaire or other definition that is adhered to in whole or in part by this CarePlan.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        basedOn: z
          .array(Reference)
          .describe(
            'A care plan that is fulfilled in whole or in part by this care plan.'
          )
          .optional(),
        replaces: z
          .array(Reference)
          .describe(
            'Completed or terminated care plan whose function is taken by this new care plan.'
          )
          .optional(),
        partOf: z
          .array(Reference)
          .describe(
            'A larger care plan of which this particular care plan is a component or step.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        intent: Code.optional(),
        _intent: Element.optional(),
        category: z
          .array(CodeableConcept)
          .describe(
            'Identifies what "kind" of plan this is to support differentiation between multiple co-existing plans; e.g. "Home health", "psychiatric", "asthma", "disease management", "wellness plan", etc.'
          )
          .optional(),
        title: z.string().optional(),
        _title: Element.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        subject: Reference,
        encounter: Reference.optional(),
        period: Period.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        author: Reference.optional(),
        contributor: z
          .array(Reference)
          .describe(
            'Identifies the individual(s) or organization who provided the contents of the care plan.'
          )
          .optional(),
        careTeam: z
          .array(Reference)
          .describe(
            'Identifies all people and organizations who are expected to be involved in the care envisioned by this plan.'
          )
          .optional(),
        addresses: z
          .array(Reference)
          .describe(
            'Identifies the conditions/problems/concerns/diagnoses/etc. whose management and/or mitigation are handled by this plan.'
          )
          .optional(),
        supportingInfo: z
          .array(Reference)
          .describe(
            "Identifies portions of the patient's record that specifically influenced the formation of the plan.  These might include comorbidities, recent procedures, limitations, recent assessments, etc."
          )
          .optional(),
        goal: z
          .array(Reference)
          .describe(
            'Describes the intended objective(s) of carrying out the care plan.'
          )
          .optional(),
        activity: z
          .array(CarePlanActivity)
          .describe(
            'Identifies a planned action to occur as part of the plan.  For example, a medication to be used, lab tests to perform, self-monitoring, education, etc.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe('General notes about the care plan not covered elsewhere.')
          .optional(),
      })
      .passthrough()
      .describe(
        'Describes the intention of how one or more practitioners intend to deliver care for a particular patient, group or community for a period of time, possibly limited to care for a specific condition or set of conditions.'
      )
  )
)
export const CarePlan = ZCarePlan as unknown as ICarePlan

Object.defineProperty(CarePlan, 'typeName', {
  get: () => 'CarePlan',
  enumerable: true,
  configurable: true,
})
