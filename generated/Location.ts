import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { Coding, type TCoding } from './Coding'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { ContactPoint, type TContactPoint } from './ContactPoint'
import { Address, type TAddress } from './Address'
import { LocationPosition, type TLocationPosition } from './LocationPosition'
import { Reference, type TReference } from './Reference'
import {
  LocationHoursOfOperation,
  type TLocationHoursOfOperation,
} from './LocationHoursOfOperation'

export type TLocation = {
  resourceType: 'Location'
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
  operationalStatus?: TCoding
  name?: string
  _name?: TElement
  alias?: Array<string>
  _alias?: Array<TElement>
  description?: string
  _description?: TElement
  mode?: TCode
  _mode?: TElement
  type?: Array<TCodeableConcept>
  telecom?: Array<TContactPoint>
  address?: TAddress
  physicalType?: TCodeableConcept
  position?: TLocationPosition
  managingOrganization?: TReference
  partOf?: TReference
  hoursOfOperation?: Array<TLocationHoursOfOperation>
  availabilityExceptions?: string
  _availabilityExceptions?: TElement
  endpoint?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ILocation extends z.ZodType<TLocation> {
  get typeName(): 'Location'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZLocation = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Location')
          .describe('This is a Location resource'),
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
            'Unique code or number identifying the location to its users.'
          )
          .optional(),
        status: Code.optional(),
        _status: Element.optional(),
        operationalStatus: Coding.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        alias: z
          .array(z.string())
          .describe(
            'A list of alternate names that the location is known as, or was known as, in the past.'
          )
          .optional(),
        _alias: z.array(Element).describe('Extensions for alias').optional(),
        description: z.string().optional(),
        _description: Element.optional(),
        mode: Code.optional(),
        _mode: Element.optional(),
        type: z
          .array(CodeableConcept)
          .describe('Indicates the type of function performed at the location.')
          .optional(),
        telecom: z
          .array(ContactPoint)
          .describe(
            'The contact details of communication devices available at the location. This can include phone numbers, fax numbers, mobile numbers, email addresses and web sites.'
          )
          .optional(),
        address: Address.optional(),
        physicalType: CodeableConcept.optional(),
        position: LocationPosition.optional(),
        managingOrganization: Reference.optional(),
        partOf: Reference.optional(),
        hoursOfOperation: z
          .array(LocationHoursOfOperation)
          .describe(
            'What days/times during a week is this location usually open.'
          )
          .optional(),
        availabilityExceptions: z.string().optional(),
        _availabilityExceptions: Element.optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'Technical endpoints providing access to services operated for the location.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Details and position information for a physical place where services are provided and resources and participants may be stored, found, contained, or accommodated.'
      )
  )
)
export const Location = ZLocation as unknown as ILocation

Object.defineProperty(Location, 'typeName', {
  get: () => 'Location',
  enumerable: true,
  configurable: true,
})
