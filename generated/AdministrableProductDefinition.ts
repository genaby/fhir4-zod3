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
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  AdministrableProductDefinitionProperty,
  type TAdministrableProductDefinitionProperty,
} from './AdministrableProductDefinitionProperty'
import {
  AdministrableProductDefinitionRouteOfAdministration,
  type TAdministrableProductDefinitionRouteOfAdministration,
} from './AdministrableProductDefinitionRouteOfAdministration'

export type TAdministrableProductDefinition = {
  resourceType: 'AdministrableProductDefinition'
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
  subject?: Array<TReference>
  administrableDoseForm?: TCodeableConcept
  unitOfPresentation?: TCodeableConcept
  producedFrom?: Array<TReference>
  ingredient?: Array<TReference>
  device?: Array<TReference>
  property?: Array<TAdministrableProductDefinitionProperty>
  routeOfAdministration: Array<TAdministrableProductDefinitionRouteOfAdministration>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IAdministrableProductDefinition
  extends z.ZodType<TAdministrableProductDefinition> {
  get typeName(): 'AdministrableProductDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZAdministrableProductDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('AdministrableProductDefinition')
          .describe('This is a AdministrableProductDefinition resource'),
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
          .describe('An identifier for the administrable product.')
          .optional(),
        subject: z
          .array(Reference)
          .describe(
            'The medicinal product that this is an administrable form of. This is not a reference to the item(s) that make up this administrable form - it is the whole product.'
          )
          .optional(),
        administrableDoseForm: CodeableConcept.optional(),
        unitOfPresentation: CodeableConcept.optional(),
        producedFrom: z
          .array(Reference)
          .describe(
            'The manufactured item(s) that this administrable product is produced from. Either a single item, or several that are mixed before administration (e.g. a power item and a solution item). Note that these are not raw ingredients.'
          )
          .optional(),
        ingredient: z
          .array(Reference)
          .describe(
            'The ingredients of this administrable medicinal product. Sometimes it may be appropriate to specify these via the associated manufactured item(s).'
          )
          .optional(),
        device: z
          .array(Reference)
          .describe(
            'A device that is integral to the medicinal product, in effect being considered as an "ingredient" of the medicinal product. This is not intended for devices that are just co-packaged.'
          )
          .optional(),
        property: z
          .array(AdministrableProductDefinitionProperty)
          .describe('Characteristics e.g. a products onset of action.')
          .optional(),
        routeOfAdministration: z
          .array(AdministrableProductDefinitionRouteOfAdministration)
          .describe(
            'The path by which the product is taken into or makes contact with the body. In some regions this is referred to as the licenced or approved route.'
          ),
      })
      .passthrough()
      .describe(
        'A medicinal product in the final form which is suitable for administering to a patient (after any mixing of multiple components, dissolution etc. has been performed).'
      )
  )
)
export const AdministrableProductDefinition =
  ZAdministrableProductDefinition as unknown as IAdministrableProductDefinition

Object.defineProperty(AdministrableProductDefinition, 'typeName', {
  get: () => 'AdministrableProductDefinition',
  enumerable: true,
  configurable: true,
})
