import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Id, type TId } from './Id'
import { Element, type TElement } from './Element'
import { Coding, type TCoding } from './Coding'
import { UnsignedInt, type TUnsignedInt } from './UnsignedInt'

export type TImagingStudyInstance = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  uid?: TId
  _uid?: TElement
  sopClass: TCoding
  number?: TUnsignedInt
  _number?: TElement
  title?: string
  _title?: TElement
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IImagingStudyInstance
  extends z.ZodType<TImagingStudyInstance> {
  get typeName(): 'ImagingStudyInstance'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZImagingStudyInstance = z.lazy(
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
        sopClass: Coding,
        number: UnsignedInt.optional(),
        _number: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
      })
      .passthrough()
      .describe(
        'Representation of the content produced in a DICOM imaging study. A study comprises a set of series, each of which includes a set of Service-Object Pair Instances (SOP Instances - images or other data) acquired or produced in a common context.  A series is of only one modality (e.g. X-ray, CT, MR, ultrasound), but a study may have multiple series of different modalities.'
      )
  )
)
export const ImagingStudyInstance =
  ZImagingStudyInstance as unknown as IImagingStudyInstance

Object.defineProperty(ImagingStudyInstance, 'typeName', {
  get: () => 'ImagingStudyInstance',
  enumerable: true,
  configurable: true,
})
