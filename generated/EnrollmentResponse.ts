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
import { DateTime, type TDateTime } from './DateTime'

export type TEnrollmentResponse = {
  resourceType: 'EnrollmentResponse'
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
  status?: TCode
  _status?: TElement
  request?: TReference
  outcome?: TCode
  _outcome?: TElement
  disposition?: string
  _disposition?: TElement
  created?: TDateTime
  _created?: TElement
  organization?: TReference
  requestProvider?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEnrollmentResponse extends z.ZodType<TEnrollmentResponse> {
  get typeName(): 'EnrollmentResponse'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEnrollmentResponse = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('EnrollmentResponse')
          .describe('This is a EnrollmentResponse resource'),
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
          .describe('The Response business identifier.')
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        request: Reference.optional(),
        outcome: Code.optional(),
        _outcome: Element.optional(),
        disposition: z.string().optional(),
        _disposition: Element.optional(),
        created: DateTime.optional(),
        _created: Element.optional(),
        organization: Reference.optional(),
        requestProvider: Reference.optional(),
      })
      .passthrough()
      .describe(
        'This resource provides enrollment and plan details from the processing of an EnrollmentRequest resource.'
      )
  )
)
export const EnrollmentResponse =
  ZEnrollmentResponse as unknown as IEnrollmentResponse

Object.defineProperty(EnrollmentResponse, 'typeName', {
  get: () => 'EnrollmentResponse',
  enumerable: true,
  configurable: true,
})
