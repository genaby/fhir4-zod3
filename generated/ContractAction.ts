import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ContractSubject, type TContractSubject } from './ContractSubject'
import { Reference, type TReference } from './Reference'
import { Period, type TPeriod } from './Period'
import { Timing, type TTiming } from './Timing'
import { Annotation, type TAnnotation } from './Annotation'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TContractAction = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  doNotPerform?: boolean
  _doNotPerform?: TElement
  type: TCodeableConcept
  subject?: Array<TContractSubject>
  intent: TCodeableConcept
  linkId?: Array<string>
  _linkId?: Array<TElement>
  status: TCodeableConcept
  context?: TReference
  contextLinkId?: Array<string>
  _contextLinkId?: Array<TElement>
  occurrenceDateTime?: string
  _occurrenceDateTime?: TElement
  occurrencePeriod?: TPeriod
  occurrenceTiming?: TTiming
  requester?: Array<TReference>
  requesterLinkId?: Array<string>
  _requesterLinkId?: Array<TElement>
  performerType?: Array<TCodeableConcept>
  performerRole?: TCodeableConcept
  performer?: TReference
  performerLinkId?: Array<string>
  _performerLinkId?: Array<TElement>
  reasonCode?: Array<TCodeableConcept>
  reasonReference?: Array<TReference>
  reason?: Array<string>
  _reason?: Array<TElement>
  reasonLinkId?: Array<string>
  _reasonLinkId?: Array<TElement>
  note?: Array<TAnnotation>
  securityLabelNumber?: Array<TUnsignedInt>
  _securityLabelNumber?: Array<TElement>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IContractAction extends z.ZodType<TContractAction> {
  get typeName(): 'ContractAction'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZContractAction = z.lazy(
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
        doNotPerform: z.boolean().optional(),
        _doNotPerform: Element.optional(),
        type: CodeableConcept,
        subject: z
          .array(ContractSubject)
          .describe('Entity of the action.')
          .optional(),
        intent: CodeableConcept,
        linkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text related to this action in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _linkId: z.array(Element).describe('Extensions for linkId').optional(),
        status: CodeableConcept,
        context: Reference.optional(),
        contextLinkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text related to the requester of this action in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _contextLinkId: z
          .array(Element)
          .describe('Extensions for contextLinkId')
          .optional(),
        occurrenceDateTime: z
          .string()
          .regex(
            new RegExp(
              '^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\\.[0-9]+)?(Z|(\\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$'
            )
          )
          .describe('When action happens.')
          .optional(),
        _occurrenceDateTime: Element.optional(),
        occurrencePeriod: Period.optional(),
        occurrenceTiming: Timing.optional(),
        requester: z
          .array(Reference)
          .describe(
            'Who or what initiated the action and has responsibility for its activation.'
          )
          .optional(),
        requesterLinkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text related to the requester of this action in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _requesterLinkId: z
          .array(Element)
          .describe('Extensions for requesterLinkId')
          .optional(),
        performerType: z
          .array(CodeableConcept)
          .describe(
            'The type of individual that is desired or required to perform or not perform the action.'
          )
          .optional(),
        performerRole: CodeableConcept.optional(),
        performer: Reference.optional(),
        performerLinkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text related to the reason type or reference of this  action in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _performerLinkId: z
          .array(Element)
          .describe('Extensions for performerLinkId')
          .optional(),
        reasonCode: z
          .array(CodeableConcept)
          .describe(
            'Rationale for the action to be performed or not performed. Describes why the action is permitted or prohibited.'
          )
          .optional(),
        reasonReference: z
          .array(Reference)
          .describe(
            'Indicates another resource whose existence justifies permitting or not permitting this action.'
          )
          .optional(),
        reason: z
          .array(z.string())
          .describe(
            'Describes why the action is to be performed or not performed in textual form.'
          )
          .optional(),
        _reason: z.array(Element).describe('Extensions for reason').optional(),
        reasonLinkId: z
          .array(z.string())
          .describe(
            'Id [identifier??] of the clause or question text related to the reason type or reference of this  action in the referenced form or QuestionnaireResponse.'
          )
          .optional(),
        _reasonLinkId: z
          .array(Element)
          .describe('Extensions for reasonLinkId')
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'Comments made about the term action made by the requester, performer, subject or other participants.'
          )
          .optional(),
        securityLabelNumber: z
          .array(UnsignedInt)
          .describe('Security labels that protects the action.')
          .optional(),
        _securityLabelNumber: z
          .array(Element)
          .describe('Extensions for securityLabelNumber')
          .optional(),
      })
      .passthrough()
      .describe(
        'Legally enforceable, formally recorded unilateral or bilateral directive i.e., a policy or agreement.'
      )
  )
)
export const ContractAction = ZContractAction as unknown as IContractAction

Object.defineProperty(ContractAction, 'typeName', {
  get: () => 'ContractAction',
  enumerable: true,
  configurable: true,
})
