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
import {
  SpecimenCollection,
  type TSpecimenCollection,
} from './SpecimenCollection'
import {
  SpecimenProcessing,
  type TSpecimenProcessing,
} from './SpecimenProcessing'
import { SpecimenContainer, type TSpecimenContainer } from './SpecimenContainer'
import { Annotation, type TAnnotation } from './Annotation'

export type TSpecimen = {
  resourceType: 'Specimen'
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
  accessionIdentifier?: TIdentifier
  status?: TCode
  _status?: TElement
  type?: TCodeableConcept
  subject?: TReference
  receivedTime?: TDateTime
  _receivedTime?: TElement
  parent?: Array<TReference>
  request?: Array<TReference>
  collection?: TSpecimenCollection
  processing?: Array<TSpecimenProcessing>
  container?: Array<TSpecimenContainer>
  condition?: Array<TCodeableConcept>
  note?: Array<TAnnotation>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimen extends z.ZodType<TSpecimen> {
  get typeName(): 'Specimen'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimen = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('Specimen')
          .describe('This is a Specimen resource'),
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
        identifier: z.array(Identifier).describe('Id for specimen.').optional(),
        accessionIdentifier: Identifier.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        type: CodeableConcept.optional(),
        subject: Reference.optional(),
        receivedTime: DateTime.optional(),
        _receivedTime: Element.optional(),
        parent: z
          .array(Reference)
          .describe(
            'Reference to the parent (source) specimen which is used when the specimen was either derived from or a component of another specimen.'
          )
          .optional(),
        request: z
          .array(Reference)
          .describe(
            'Details concerning a service request that required a specimen to be collected.'
          )
          .optional(),
        collection: SpecimenCollection.optional(),
        processing: z
          .array(SpecimenProcessing)
          .describe(
            'Details concerning processing and processing steps for the specimen.'
          )
          .optional(),
        container: z
          .array(SpecimenContainer)
          .describe(
            'The container holding the specimen.  The recursive nature of containers; i.e. blood in tube in tray in rack is not addressed here.'
          )
          .optional(),
        condition: z
          .array(CodeableConcept)
          .describe(
            'A mode or state of being that describes the nature of the specimen.'
          )
          .optional(),
        note: z
          .array(Annotation)
          .describe(
            'To communicate any details or issues about the specimen or during the specimen collection. (for example: broken vial, sent with patient, frozen).'
          )
          .optional(),
      })
      .passthrough()
      .describe('A sample to be used for analysis.')
  )
)
export const Specimen = ZSpecimen as unknown as ISpecimen

Object.defineProperty(Specimen, 'typeName', {
  get: () => 'Specimen',
  enumerable: true,
  configurable: true,
})
