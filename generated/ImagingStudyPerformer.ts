import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'

export type TImagingStudyPerformer = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  function?: TCodeableConcept
  actor: TReference
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImagingStudyPerformer
  extends z.ZodType<TImagingStudyPerformer> {
  get typeName(): 'ImagingStudyPerformer'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImagingStudyPerformer = z.lazy(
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
        function: CodeableConcept.optional(),
        actor: Reference,
      })
      .passthrough()
      .describe(
        'Representation of the content produced in a DICOM imaging study. A study comprises a set of series, each of which includes a set of Service-Object Pair Instances (SOP Instances - images or other data) acquired or produced in a common context.  A series is of only one modality (e.g. X-ray, CT, MR, ultrasound), but a study may have multiple series of different modalities.'
      )
  )
)
export const ImagingStudyPerformer =
  ZImagingStudyPerformer as unknown as IImagingStudyPerformer

Object.defineProperty(ImagingStudyPerformer, 'typeName', {
  get: () => 'ImagingStudyPerformer',
  enumerable: true,
  configurable: true,
})
