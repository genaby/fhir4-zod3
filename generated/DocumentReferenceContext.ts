import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Reference, type TReference } from './Reference'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Period, type TPeriod } from './Period'

export type TDocumentReferenceContext = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  encounter?: Array<TReference>
  event?: Array<TCodeableConcept>
  period?: TPeriod
  facilityType?: TCodeableConcept
  practiceSetting?: TCodeableConcept
  sourcePatientInfo?: TReference
  related?: Array<TReference>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDocumentReferenceContext
  extends z.ZodType<TDocumentReferenceContext> {
  get typeName(): 'DocumentReferenceContext'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDocumentReferenceContext = z.lazy(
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
        encounter: z
          .array(Reference)
          .describe(
            'Describes the clinical encounter or type of care that the document content is associated with.'
          )
          .optional(),
        event: z
          .array(CodeableConcept)
          .describe(
            'This list of codes represents the main clinical acts, such as a colonoscopy or an appendectomy, being documented. In some cases, the event is inherent in the type Code, such as a "History and Physical Report" in which the procedure being documented is necessarily a "History and Physical" act.'
          )
          .optional(),
        period: Period.optional(),
        facilityType: CodeableConcept.optional(),
        practiceSetting: CodeableConcept.optional(),
        sourcePatientInfo: Reference.optional(),
        related: z
          .array(Reference)
          .describe(
            'Related identifiers or resources associated with the DocumentReference.'
          )
          .optional(),
      })
      .passthrough()
      .describe(
        'A reference to a document of any kind for any purpose. Provides metadata about the document so that the document can be discovered and managed. The scope of a document is any seralized object with a mime-type, so includes formal patient centric documents (CDA), cliical notes, scanned paper, and non-patient specific documents like policy text.'
      )
  )
)
export const DocumentReferenceContext =
  ZDocumentReferenceContext as unknown as IDocumentReferenceContext

Object.defineProperty(DocumentReferenceContext, 'typeName', {
  get: () => 'DocumentReferenceContext',
  enumerable: true,
  configurable: true,
})
