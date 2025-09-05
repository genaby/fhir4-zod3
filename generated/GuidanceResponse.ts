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
import { Annotation, type TAnnotation } from './Annotation'
import { DataRequirement, type TDataRequirement } from './DataRequirement'

export type TGuidanceResponse = {
  resourceType: 'GuidanceResponse'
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
  requestIdentifier?: TIdentifier
  identifier?: Array<TIdentifier>
  moduleUri?: string
  _moduleUri?: TElement
  moduleCanonical?: string
  _moduleCanonical?: TElement
  moduleCodeableConcept?: TCodeableConcept
  status?: TCode
  _status?: TElement
  subject?: TReference
  encounter?: TReference
  occurrenceDateTime?: TDateTime
  _occurrenceDateTime?: TElement
  performer?: TReference
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  note?: Array<TAnnotation>
  evaluationMessage?: Array<TReference>
  outputParameters?: TReference
  result?: TReference
  dataRequirement?: Array<TDataRequirement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IGuidanceResponse extends z.ZodType<TGuidanceResponse> {
  get typeName(): 'GuidanceResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZGuidanceResponse = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('GuidanceResponse')
          .describe('This is a GuidanceResponse resource'),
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
        requestIdentifier: Identifier.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'Allows a service to provide  unique, business identifiers for the response.'
          )
          .optional(),
        moduleUri: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'An identifier, CodeableConcept or canonical reference to the guidance that was requested.'
          )
          .optional(),
        _moduleUri: Element.optional(),
        moduleCanonical: z
          .string()
          .regex(new RegExp('^\\S*$'))
          .describe(
            'An identifier, CodeableConcept or canonical reference to the guidance that was requested.'
          )
          .optional(),
        _moduleCanonical: Element.optional(),
        moduleCodeableConcept: CodeableConcept.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        subject: Reference.optional(),
        encounter: Reference.optional(),
        occurrenceDateTime: DateTime.optional(),
        _occurrenceDateTime: Element.optional(),
        performer: Reference.optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Describes the reason for the guidance response in coded or textual form.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates the reason the request was initiated. This is typically provided as a parameter to the evaluation and echoed by the service, although for some use cases, such as subscription- or event-based scenarios, it may provide an indication of the cause for the response.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Provides a mechanism to communicate additional information about the response.'
          )
          .optional(),
        evaluationMessage: z
          .array(Reference)
          .describe(
            'Messages resulting from the evaluation of the artifact or artifacts. As part of evaluating the request, the engine may produce informational or warning messages. These messages will be provided by this element.'
          )
          .optional(),
        outputParameters: Reference.optional(),
        result: Reference.optional(),
        dataRequirement: z
          .array(DataRequirement)
          .describe(
            'If the evaluation could not be completed due to lack of information, or additional information would potentially result in a more accurate response, this element will a description of the data required in order to proceed with the evaluation. A subsequent request to the service should include this data.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A guidance response is the formal response to a guidance request, including any output parameters returned by the evaluation, as well as the description of any proposed actions to be taken.'
      )
  )
)
export const GuidanceResponse =
  ZGuidanceResponse as unknown as IGuidanceResponse

Object.defineProperty(GuidanceResponse, 'typeName', {
  get: () => 'GuidanceResponse',
  enumerable: true,
  configurable: true,
})
