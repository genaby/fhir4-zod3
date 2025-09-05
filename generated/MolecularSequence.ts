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
import { Quantity, type TQuantity } from './Quantity'
import {
  MolecularSequenceReferenceSeq,
  type TMolecularSequenceReferenceSeq,
} from './MolecularSequenceReferenceSeq'
import {
  MolecularSequenceVariant,
  type TMolecularSequenceVariant,
} from './MolecularSequenceVariant'
import {
  MolecularSequenceQuality,
  type TMolecularSequenceQuality,
} from './MolecularSequenceQuality'
import {
  MolecularSequenceRepository,
  type TMolecularSequenceRepository,
} from './MolecularSequenceRepository'
import {
  MolecularSequenceStructureVariant,
  type TMolecularSequenceStructureVariant,
} from './MolecularSequenceStructureVariant'

export type TMolecularSequence = {
  resourceType: 'MolecularSequence'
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
  type?: TCode
  _type?: TElement
  coordinateSystem?: number
  _coordinateSystem?: TElement
  patient?: TReference
  specimen?: TReference
  device?: TReference
  performer?: TReference
  quantity?: TQuantity
  referenceSeq?: TMolecularSequenceReferenceSeq
  variant?: Array<TMolecularSequenceVariant>
  observedSeq?: string
  _observedSeq?: TElement
  quality?: Array<TMolecularSequenceQuality>
  readCoverage?: number
  _readCoverage?: TElement
  repository?: Array<TMolecularSequenceRepository>
  pointer?: Array<TReference>
  structureVariant?: Array<TMolecularSequenceStructureVariant>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IMolecularSequence extends z.ZodType<TMolecularSequence> {
  get typeName(): 'MolecularSequence'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZMolecularSequence = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('MolecularSequence')
          .describe('This is a MolecularSequence resource'),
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
            'A unique identifier for this particular sequence instance. This is a FHIR-defined id.'
          )
          .optional(),
        type: Code.optional(),
        _type: Element.optional(),
        coordinateSystem: z.number().int().optional(),
        _coordinateSystem: Element.optional(),
        patient: Reference.optional(),
        specimen: Reference.optional(),
        device: Reference.optional(),
        performer: Reference.optional(),
        quantity: Quantity.optional(),
        referenceSeq: MolecularSequenceReferenceSeq.optional(),
        variant: z
          .array(MolecularSequenceVariant)
          .describe(
            'The definition of variant here originates from Sequence ontology ([variant_of](http://www.sequenceontology.org/browser/current_svn/term/variant_of)). This element can represent amino acid or nucleic sequence change(including insertion,deletion,SNP,etc.)  It can represent some complex mutation or segment variation with the assist of CIGAR string.'
          )
          .optional(),
        observedSeq: z.string().optional(),
        _observedSeq: Element.optional(),
        quality: z
          .array(MolecularSequenceQuality)
          .describe(
            'An experimental feature attribute that defines the quality of the feature in a quantitative way, such as a phred quality score ([SO:0001686](http://www.sequenceontology.org/browser/current_svn/term/SO:0001686)).'
          )
          .optional(),
        readCoverage: z.number().int().optional(),
        _readCoverage: Element.optional(),
        repository: z
          .array(MolecularSequenceRepository)
          .describe(
            "Configurations of the external repository. The repository shall store target's observedSeq or records related with target's observedSeq."
          )
          .optional(),
        pointer: z
          .array(Reference)
          .describe(
            'Pointer to next atomic sequence which at most contains one variant.'
          )
          .optional(),
        structureVariant: z
          .array(MolecularSequenceStructureVariant)
          .describe('Information about chromosome structure variation.')
          .optional(),
      })
      .passthrough()
      .describe('Raw data describing a biological sequence.')
  )
)
export const MolecularSequence =
  ZMolecularSequence as unknown as IMolecularSequence

Object.defineProperty(MolecularSequence, 'typeName', {
  get: () => 'MolecularSequence',
  enumerable: true,
  configurable: true,
})
