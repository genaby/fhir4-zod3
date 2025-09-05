import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Timing, type TTiming } from './Timing'
import { DosageDoseAndRate, type TDosageDoseAndRate } from './DosageDoseAndRate'
import { Ratio, type TRatio } from './Ratio'
import { Quantity, type TQuantity } from './Quantity'

export type TDosage = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  sequence?: number
  _sequence?: TElement
  text?: string
  _text?: TElement
  additionalInstruction?: Array<TCodeableConcept>
  patientInstruction?: string
  _patientInstruction?: TElement
  timing?: TTiming
  asNeededBoolean?: boolean
  _asNeededBoolean?: TElement
  asNeededCodeableConcept?: TCodeableConcept
  site?: TCodeableConcept
  route?: TCodeableConcept
  method?: TCodeableConcept
  doseAndRate?: Array<TDosageDoseAndRate>
  maxDosePerPeriod?: TRatio
  maxDosePerAdministration?: TQuantity
  maxDosePerLifetime?: TQuantity
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IDosage extends z.ZodType<TDosage> {
  get typeName(): 'Dosage'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZDosage = z.lazy(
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
        sequence: z.number().int().optional(),
        _sequence: Element.optional(),
        text: z.string().optional(),
        _text: Element.optional(),
        additionalInstruction: z
          .array(CodeableConcept)
          .describe(
            'Supplemental instructions to the patient on how to take the medication  (e.g. "with meals" or"take half to one hour before food") or warnings for the patient about the medication (e.g. "may cause drowsiness" or "avoid exposure of skin to direct sunlight or sunlamps").'
          )
          .optional(),
        patientInstruction: z.string().optional(),
        _patientInstruction: Element.optional(),
        timing: Timing.optional(),
        asNeededBoolean: z
          .boolean()
          .describe(
            'Indicates whether the Medication is only taken when needed within a specific dosing schedule (Boolean option), or it indicates the precondition for taking the Medication (CodeableConcept).'
          )
          .optional(),
        _asNeededBoolean: Element.optional(),
        asNeededCodeableConcept: CodeableConcept.optional(),
        site: CodeableConcept.optional(),
        route: CodeableConcept.optional(),
        method: CodeableConcept.optional(),
        doseAndRate: z
          .array(DosageDoseAndRate)
          .describe('The amount of medication administered.')
          .optional(),
        maxDosePerPeriod: Ratio.optional(),
        maxDosePerAdministration: Quantity.optional(),
        maxDosePerLifetime: Quantity.optional(),
      })
      .passthrough()
      .describe(
        'Indicates how the medication is/was taken or should be taken by the patient.'
      )
  )
)
export const Dosage = ZDosage as unknown as IDosage

Object.defineProperty(Dosage, 'typeName', {
  get: () => 'Dosage',
  enumerable: true,
  configurable: true,
})
