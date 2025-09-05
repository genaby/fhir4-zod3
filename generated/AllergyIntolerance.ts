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
import { Age, type TAge } from './Age'
import { Period, type TPeriod } from './Period'
import { Range, type TRange } from './Range'
import { DateTime, type TDateTime } from './DateTime'
import { Annotation, type TAnnotation } from './Annotation'
import {
  AllergyIntoleranceReaction,
  type TAllergyIntoleranceReaction,
} from './AllergyIntoleranceReaction'

export type TAllergyIntolerance = {
  resourceType: 'AllergyIntolerance'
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
  clinicalStatus?: TCodeableConcept
  verificationStatus?: TCodeableConcept
  type?: TCode
  _type?: TElement
  category?: Array<TCode>
  _category?: Array<TElement>
  criticality?: TCode
  _criticality?: TElement
  code?: TCodeableConcept
  patient: TReference
  encounter?: TReference
  onsetDateTime?: string
  _onsetDateTime?: TElement
  onsetAge?: TAge
  onsetPeriod?: TPeriod
  onsetRange?: TRange
  onsetString?: string
  _onsetString?: TElement
  recordedDate?: TDateTime
  _recordedDate?: TElement
  recorder?: TReference
  asserter?: TReference
  lastOccurrence?: TDateTime
  _lastOccurrence?: TElement
  note?: Array<TAnnotation>
  reaction?: Array<TAllergyIntoleranceReaction>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAllergyIntolerance extends z.ZodType<TAllergyIntolerance> {
  get typeName(): 'AllergyIntolerance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAllergyIntolerance = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('AllergyIntolerance')
          .describe('This is a AllergyIntolerance resource'),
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
            'Business identifiers assigned to this AllergyIntolerance by the performer or other systems which remain constant as the resource is updated and propagates from server to server.'
          )
          .optional(),
        clinicalStatus: CodeableConcept.optional(),
        verificationStatus: CodeableConcept.optional(),
        type: Code.optional(),
        _type: Element.optional(),
        category: z
          .array(Code)
          .describe('Category of the identified substance.')
          .optional(),
        _category: z
          .array(Element)
          .describe('Extensions for category')
          .optional(),
        criticality: Code.optional(),
        _criticality: Element.optional(),
        code: CodeableConcept.optional(),
        patient: Reference,
        encounter: Reference.optional(),
        onsetDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe(
            'Estimated or actual date,  date-time, or age when allergy or intolerance was identified.'
          )
          .optional(),
        _onsetDateTime: Element.optional(),
        onsetAge: Age.optional(),
        onsetPeriod: Period.optional(),
        onsetRange: Range.optional(),
        onsetString: z
          .string()
          .regex(new RegExp('^[ \\r\\n\\t\\S]+$'))
          .describe(
            'Estimated or actual date,  date-time, or age when allergy or intolerance was identified.'
          )
          .optional(),
        _onsetString: Element.optional(),
        recordedDate: DateTime.optional(),
        _recordedDate: Element.optional(),
        recorder: Reference.optional(),
        asserter: Reference.optional(),
        lastOccurrence: DateTime.optional(),
        _lastOccurrence: Element.optional(),
        note: z
          .array(Annotation)
          .describe(
            'Additional narrative about the propensity for the Adverse Reaction, not captured in other fields.'
          )
          .optional(),
        reaction: z
          .array(AllergyIntoleranceReaction)
          .describe(
            'Details about each adverse reaction event linked to exposure to the identified substance.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Risk of harmful or undesirable, physiological response which is unique to an individual and associated with exposure to a substance.'
      )
  )
)
export const AllergyIntolerance =
  ZAllergyIntolerance as unknown as IAllergyIntolerance

Object.defineProperty(AllergyIntolerance, 'typeName', {
  get: () => 'AllergyIntolerance',
  enumerable: true,
  configurable: true,
})
