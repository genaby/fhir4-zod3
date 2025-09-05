import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Code, type TCode } from './Code'
import { Element, type TElement } from './Element'
import { Period, type TPeriod } from './Period'
import { ConsentActor, type TConsentActor } from './ConsentActor'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Coding, type TCoding } from './Coding'
import { ConsentData, type TConsentData } from './ConsentData'

export type TConsentProvision = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  type?: TCode
  _type?: TElement
  period?: TPeriod
  actor?: Array<TConsentActor>
  action?: Array<TCodeableConcept>
  securityLabel?: Array<TCoding>
  purpose?: Array<TCoding>
  class?: Array<TCoding>
  code?: Array<TCodeableConcept>
  dataPeriod?: TPeriod
  data?: Array<TConsentData>
  provision?: Array<TConsentProvision>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IConsentProvision extends z.ZodType<TConsentProvision> {
  get typeName(): 'ConsentProvision'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZConsentProvision = z.lazy(
  cached(() =>
    z
      .object({
        id: z.string().optional(),
        extension: z
          .array(Extension)
          .describe(
            'May be used to represent additional information that is not part of the basic definition of the element. To make the use of extensions safe and manageable, there is a strict set of governance  applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension.'
          )
          .optional(),
        modifierExtension: z
          .array(Extension)
          .describe(
            "May be used to represent additional information that is not part of the basic definition of the element and that modifies the understanding of the element in which it is contained and/or the understanding of the containing element's descendants. Usually modifier elements provide negation or qualification. To make the use of extensions safe and manageable, there is a strict set of governance applied to the definition and use of extensions. Though any implementer can define an extension, there is a set of requirements that SHALL be met as part of the definition of the extension. Applications processing a resource are required to check for modifier extensions.\n\nModifier extensions SHALL NOT change the meaning of any elements on Resource or DomainResource (including cannot change the meaning of modifierExtension itself)."
          )
          .optional(),
        type: Code.optional(),
        _type: Element.optional(),
        period: Period.optional(),
        actor: z
          .array(ConsentActor)
          .describe(
            "Who or what is controlled by this rule. Use group to identify a set of actors by some property they share (e.g. 'admitting officers')."
          )
          .optional(),
        action: z
          .array(CodeableConcept)
          .describe('Actions controlled by this Rule.')
          .optional(),
        securityLabel: z
          .array(Coding)
          .describe(
            'A security label, comprised of 0..* security label fields (Privacy tags), which define which resources are controlled by this exception.'
          )
          .optional(),
        purpose: z
          .array(Coding)
          .describe(
            'The context of the activities a user is taking - why the user is accessing the data - that are controlled by this rule.'
          )
          .optional(),
        class: z
          .array(Coding)
          .describe(
            'The class of information covered by this rule. The type can be a FHIR resource type, a profile on a type, or a CDA document, or some other type that indicates what sort of information the consent relates to.'
          )
          .optional(),
        code: z
          .array(CodeableConcept)
          .describe(
            'If this code is found in an instance, then the rule applies.'
          )
          .optional(),
        dataPeriod: Period.optional(),
        data: z
          .array(ConsentData)
          .describe(
            'The resources controlled by this rule if specific resources are referenced.'
          )
          .optional(),
        provision: z
          .array(ConsentProvision)
          .describe(
            'Rules which provide exceptions to the base rule or subrules.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A record of a healthcare consumer’s  choices, which permits or denies identified recipient(s) or recipient role(s) to perform one or more actions within a given policy context, for specific purposes and periods of time.'
      )
  )
)
export const ConsentProvision =
  ZConsentProvision as unknown as IConsentProvision

Object.defineProperty(ConsentProvision, 'typeName', {
  get: () => 'ConsentProvision',
  enumerable: true,
  configurable: true,
})
