import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'
import { Coding, type TCoding } from './Coding'
import { Reference, type TReference } from './Reference'
import { DateTime, type TDateTime } from './DateTime'
import {
  ImagingStudyPerformer,
  type TImagingStudyPerformer,
} from './ImagingStudyPerformer'
import {
  ImagingStudyInstance,
  type TImagingStudyInstance,
} from './ImagingStudyInstance'

export type TImagingStudySeries = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  uid?: TId
  _uid?: TElement
  number?: TUnsignedInt
  _number?: TElement
  modality: TCoding
  description?: string
  _description?: TElement
  numberOfInstances?: TUnsignedInt
  _numberOfInstances?: TElement
  endpoint?: Array<TReference>
  bodySite?: TCoding
  laterality?: TCoding
  specimen?: Array<TReference>
  started?: TDateTime
  _started?: TElement
  performer?: Array<TImagingStudyPerformer>
  instance?: Array<TImagingStudyInstance>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImagingStudySeries extends z.ZodType<TImagingStudySeries> {
  get typeName(): 'ImagingStudySeries'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImagingStudySeries = z.lazy(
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
        uid: Id.optional(),
        _uid: Element.optional(),
        number: UnsignedInt.optional(),
        _number: Element.optional(),
        modality: Coding,
        description: z.string().optional(),
        _description: Element.optional(),
        numberOfInstances: UnsignedInt.optional(),
        _numberOfInstances: Element.optional(),
        endpoint: z
          .array(Reference)
          .describe(
            'The network service providing access (e.g., query, view, or retrieval) for this series. See implementation notes for information about using DICOM endpoints. A series-level endpoint, if present, has precedence over a study-level endpoint with the same Endpoint.connectionType.'
          )
          .optional(),
        bodySite: Coding.optional(),
        laterality: Coding.optional(),
        specimen: z
          .array(Reference)
          .describe(
            'The specimen imaged, e.g., for whole slide imaging of a biopsy.'
          )
          .optional(),
        started: DateTime.optional(),
        _started: Element.optional(),
        performer: z
          .array(ImagingStudyPerformer)
          .describe(
            'Indicates who or what performed the series and how they were involved.'
          )
          .optional(),
        instance: z
          .array(ImagingStudyInstance)
          .describe(
            'A single SOP instance within the series, e.g. an image, or presentation state.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'Representation of the content produced in a DICOM imaging study. A study comprises a set of series, each of which includes a set of Service-Object Pair Instances (SOP Instances - images or other data) acquired or produced in a common context.  A series is of only one modality (e.g. X-ray, CT, MR, ultrasound), but a study may have multiple series of different modalities.'
      )
  )
)
export const ImagingStudySeries =
  ZImagingStudySeries as unknown as IImagingStudySeries

Object.defineProperty(ImagingStudySeries, 'typeName', {
  get: () => 'ImagingStudySeries',
  enumerable: true,
  configurable: true,
})
