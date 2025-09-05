import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Reference, type TReference } from './Reference'
import { Narrative, type TNarrative } from './Narrative'
import { Code, type TCode } from './Code'
import { Quantity, type TQuantity } from './Quantity'

export type TEvidenceReportSection = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  title?: string
  _title?: TElement
  focus?: TCodeableConcept
  focusReference?: TReference
  author?: Array<TReference>
  text?: TNarrative
  mode?: TCode
  _mode?: TElement
  orderedBy?: TCodeableConcept
  entryClassifier?: Array<TCodeableConcept>
  entryReference?: Array<TReference>
  entryQuantity?: Array<TQuantity>
  emptyReason?: TCodeableConcept
  section?: Array<TEvidenceReportSection>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IEvidenceReportSection
  extends z.ZodType<TEvidenceReportSection> {
  get typeName(): 'EvidenceReportSection'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZEvidenceReportSection = z.lazy(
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
        title: z.string().optional(),
        _title: Element.optional(),
        focus: CodeableConcept.optional(),
        focusReference: Reference.optional(),
        author: z
          .array(Reference)
          .describe(
            'Identifies who is responsible for the information in this section, not necessarily who typed it in.'
          )
          .optional(),
        text: Narrative.optional(),
        mode: Code.optional(),
        _mode: Element.optional(),
        orderedBy: CodeableConcept.optional(),
        entryClassifier: z
          .array(CodeableConcept)
          .describe(
            'Specifies any type of classification of the evidence report.'
          )
          .optional(),
        entryReference: z
          .array(Reference)
          .describe(
            'A reference to the actual resource from which the narrative in the section is derived.'
          )
          .optional(),
        entryQuantity: z
          .array(Quantity)
          .describe('Quantity as content.')
          .optional(),
        emptyReason: CodeableConcept.optional(),
        section: z
          .array(EvidenceReportSection)
          .describe('A nested sub-section within this section.')
          .optional(),
      })
      .passthrough()
      .describe(
        'The EvidenceReport Resource is a specialized container for a collection of resources and codable concepts, adapted to support compositions of Evidence, EvidenceVariable, and Citation resources and related concepts.'
      )
  )
)
export const EvidenceReportSection =
  ZEvidenceReportSection as unknown as IEvidenceReportSection

Object.defineProperty(EvidenceReportSection, 'typeName', {
  get: () => 'EvidenceReportSection',
  enumerable: true,
  configurable: true,
})
