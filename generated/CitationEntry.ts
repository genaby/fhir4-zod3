import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { HumanName, type THumanName } from './HumanName'
import { Element, type TElement } from './Element'
import { Identifier, type TIdentifier } from './Identifier'
import {
  CitationAffiliationInfo,
  type TCitationAffiliationInfo,
} from './CitationAffiliationInfo'
import { Address, type TAddress } from './Address'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'

export type TCitationEntry = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  name?: THumanName
  initials?: string
  _initials?: TElement
  collectiveName?: string
  _collectiveName?: TElement
  identifier?: Array<TIdentifier>
  affiliationInfo?: Array<TCitationAffiliationInfo>
  address?: Array<TAddress>
  telecom?: Array<TContactPoint>
  contribution?: Array<TCodeableConcept>
  notAnAuthor?: boolean
  _notAnAuthor?: TElement
  correspondingAuthor?: boolean
  _correspondingAuthor?: TElement
  listOrder?: number
  _listOrder?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ICitationEntry extends z.ZodType<TCitationEntry> {
  get typeName(): 'CitationEntry'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZCitationEntry = z.lazy(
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
        name: HumanName.optional(),
        initials: z.string().optional(),
        _initials: Element.optional(),
        collectiveName: z.string().optional(),
        _collectiveName: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe('Unique person identifier.')
          .optional(),
        affiliationInfo: z
          .array(CitationAffiliationInfo)
          .describe('Organization affiliated with the entity.')
          .optional(),
        address: z
          .array(Address)
          .describe('Physical mailing address for the author or contributor.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'Email or telephone contact methods for the author or contributor.'
          )
          .optional(),
        contribution: z
          .array(CodeableConcept)
          .describe(
            'This element identifies the specific nature of an individual’s contribution with respect to the cited work.'
          )
          .optional(),
        notAnAuthor: z.boolean().optional(),
        _notAnAuthor: Element.optional(),
        correspondingAuthor: z.boolean().optional(),
        _correspondingAuthor: Element.optional(),
        listOrder: z.number().positive().optional(),
        _listOrder: Element.optional(),
      })
      .passthrough()
      .describe(
        'The Citation Resource enables reference to any knowledge artifact for purposes of identification and attribution. The Citation Resource supports existing reference structures and developing publication practices such as versioning, expressing complex contributorship roles, and referencing computable resources.'
      )
  )
)
export const CitationEntry = ZCitationEntry as unknown as ICitationEntry

Object.defineProperty(CitationEntry, 'typeName', {
  get: () => 'CitationEntry',
  enumerable: true,
  configurable: true,
})
