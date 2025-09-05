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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import { Period, type TPeriod } from './Period'
import { Age, type TAge } from './Age'
import { Range, type TRange } from './Range'
import { Annotation, type TAnnotation } from './Annotation'
import {
  FamilyMemberHistoryCondition,
  type TFamilyMemberHistoryCondition,
} from './FamilyMemberHistoryCondition'

export type TFamilyMemberHistory = {
  resourceType: 'FamilyMemberHistory'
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
  status?: TCode
  _status?: TElement
  dataAbsentReason?: TCodeableConcept
  patient: TReference
  date?: TDateTime
  _date?: TElement
  name?: string
  _name?: TElement
  relationship: TCodeableConcept
  sex?: TCodeableConcept
  bornPeriod?: TPeriod
  bornDate?: string
  _bornDate?: TElement
  bornString?: string
  _bornString?: TElement
  ageAge?: TAge
  ageRange?: TRange
  ageString?: string
  _ageString?: TElement
  estimatedAge?: boolean
  _estimatedAge?: TElement
  deceasedBoolean?: boolean
  _deceasedBoolean?: TElement
  deceasedAge?: TAge
  deceasedRange?: TRange
  deceasedDate?: string
  _deceasedDate?: TElement
  deceasedString?: string
  _deceasedString?: TElement
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
  condition?: Array<TFamilyMemberHistoryCondition>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IFamilyMemberHistory extends z.ZodType<TFamilyMemberHistory> {
  get typeName(): 'FamilyMemberHistory'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZFamilyMemberHistory = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('FamilyMemberHistory')
          .describe('This is a FamilyMemberHistory resource'),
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
            'Business identifiers assigned to this family member history by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        instantiatesCanonical: z
          .array(Canonical)
          .describe(
            'The URL pointing to a FHIR-defined protocol, guideline, orderset or other definition that is adhered to in whole or in part by this FamilyMemberHistory.'
          )
          .optional(),
        instantiatesUri: z
          .array(Uri)
          .describe(
            'The URL pointing to an externally maintained protocol, guideline, orderset or other definition that is adhered to in whole or in part by this FamilyMemberHistory.'
          )
          .optional(),
        _instantiatesUri: z
          .array(Element)
          .describe('Extensions for instantiatesUri')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        dataAbsentReason: CodeableConcept.optional(),
        patient: Reference,
        date: DateTime.optional(),
        _date: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        relationship: CodeableConcept,
        sex: CodeableConcept.optional(),
        bornPeriod: Period.optional(),
        bornDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe('The actual or approximate date of birth of the relative.')
          .optional(),
        _bornDate: Element.optional(),
        bornString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe('The actual or approximate date of birth of the relative.')
          .optional(),
        _bornString: Element.optional(),
        ageAge: Age.optional(),
        ageRange: Range.optional(),
        ageString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'The age of the relative at the time the family member history is recorded.'
          )
          .optional(),
        _ageString: Element.optional(),
        estimatedAge: z.boolean().optional(),
        _estimatedAge: Element.optional(),
        deceasedBoolean: z
          .boolean()
          .describe(
            'Deceased flag or the actual or approximate age of the relative at the time of death for the family member history record.'
          )
          .optional(),
        _deceasedBoolean: Element.optional(),
        deceasedAge: Age.optional(),
        deceasedRange: Range.optional(),
        deceasedDate: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$'
            )
          )
          .describe(
            'Deceased flag or the actual or approximate age of the relative at the time of death for the family member history record.'
          )
          .optional(),
        _deceasedDate: Element.optional(),
        deceasedString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Deceased flag or the actual or approximate age of the relative at the time of death for the family member history record.'
          )
          .optional(),
        _deceasedString: Element.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Describes why the family member history occurred in coded or textual form.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates a Condition, Observation, AllergyIntolerance, or QuestionnaireResponse that justifies this family member history event.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'This property allows a non condition-specific note to the made about the related person. Ideally, the note would be in the condition property, but this is not always possible.'
          )
          .optional(),
        condition: z
          .array(FamilyMemberHistoryCondition)
          .describe(
            'The significant Conditions (or condition) that the family member had. This is a repeating section to allow a system to represent more than one condition per resource, though there is nothing stopping multiple resources - one per condition.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Significant health conditions for a person related to the patient relevant in the context of care for the patient.'
      )
  )
)
export const FamilyMemberHistory =
  ZFamilyMemberHistory as unknown as IFamilyMemberHistory

Object.defineProperty(FamilyMemberHistory, 'typeName', {
  get: () => 'FamilyMemberHistory',
  enumerable: true,
  configurable: true,
})
