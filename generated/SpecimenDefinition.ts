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
import {
  SpecimenDefinitionTypeTested,
  type TSpecimenDefinitionTypeTested,
} from './SpecimenDefinitionTypeTested'

export type TSpecimenDefinition = {
  resourceType: 'SpecimenDefinition'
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
  identifier?: TIdentifier
  typeCollected?: TCodeableConcept
  patientPreparation?: Array<TCodeableConcept>
  timeAspect?: string
  _timeAspect?: TElement
  collection?: Array<TCodeableConcept>
  typeTested?: Array<TSpecimenDefinitionTypeTested>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimenDefinition extends z.ZodType<TSpecimenDefinition> {
  get typeName(): 'SpecimenDefinition'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimenDefinition = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('SpecimenDefinition')
          .describe('This is a SpecimenDefinition resource'),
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
        identifier: Identifier.optional(),
        typeCollected: CodeableConcept.optional(),
        patientPreparation: z
          .array(CodeableConcept)
          .describe('Preparation of the patient for specimen collection.')
          .optional(),
        timeAspect: z.string().optional(),
        _timeAspect: Element.optional(),
        collection: z
          .array(CodeableConcept)
          .describe('The action to be performed for collecting the specimen.')
          .optional(),
        typeTested: z
          .array(SpecimenDefinitionTypeTested)
          .describe(
            'Specimen conditioned in a container as expected by the testing laboratory.'
          )
          .optional(),
      })
      .passthrough()
      .describe('A kind of specimen with associated set of requirements.')
  )
)
export const SpecimenDefinition =
  ZSpecimenDefinition as unknown as ISpecimenDefinition

Object.defineProperty(SpecimenDefinition, 'typeName', {
  get: () => 'SpecimenDefinition',
  enumerable: true,
  configurable: true,
})
