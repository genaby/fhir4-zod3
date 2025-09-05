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
import { Period, type TPeriod } from './Period'
import { AccountCoverage, type TAccountCoverage } from './AccountCoverage'
import { AccountGuarantor, type TAccountGuarantor } from './AccountGuarantor'

export type TAccount = {
  resourceType: 'Account'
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
  type?: TCodeableConcept
  name?: string
  _name?: TElement
  subject?: Array<TReference>
  servicePeriod?: TPeriod
  coverage?: Array<TAccountCoverage>
  owner?: TReference
  description?: string
  _description?: TElement
  guarantor?: Array<TAccountGuarantor>
  partOf?: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAccount extends z.ZodType<TAccount> {
  get typeName(): 'Account'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAccount = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Account')
          .describe('This is a Account resource'),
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
            'Unique identifier used to reference the account.  Might or might not be intended for human use (e.g. credit card number).'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        subject: z
          .array(Reference)
          .describe(
            'Identifies the entity which incurs the expenses. While the immediate recipients of services or goods might be entities related to the subject, the expenses were ultimately incurred by the subject of the Account.'
          )
          .optional(),
        servicePeriod: Period.optional(),
        coverage: z
          .array(AccountCoverage)
          .describe(
            'The party(s) that are responsible for covering the payment of this account, and what order should they be applied to the account.'
          )
          .optional(),
        owner: Reference.optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        guarantor: z
          .array(AccountGuarantor)
          .describe(
            'The parties responsible for balancing the account if other payment options fall short.'
          )
          .optional(),
        partOf: Reference.optional(),
      })
      .passthrough()
      .describe(
        'A financial tool for tracking value accrued for a particular purpose.  In the healthcare field, used to track charges for a patient, cost centers, etc.'
      )
  )
)
export const Account = ZAccount as unknown as IAccount

Object.defineProperty(Account, 'typeName', {
  get: () => 'Account',
  enumerable: true,
  configurable: true,
})
