import { z } from 'zod'
import { Extension, type TExtension } from './Extension'
import { Element, type TElement } from './Element'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import { Code, type TCode } from './Code'
import {
  SpecimenDefinitionContainer,
  type TSpecimenDefinitionContainer,
} from './SpecimenDefinitionContainer'
import { Duration, type TDuration } from './Duration'
import {
  SpecimenDefinitionHandling,
  type TSpecimenDefinitionHandling,
} from './SpecimenDefinitionHandling'

export type TSpecimenDefinitionTypeTested = {
  id?: string
  extension?: Array<TExtension>
  modifierExtension?: Array<TExtension>
  isDerived?: boolean
  _isDerived?: TElement
  type?: TCodeableConcept
  preference?: TCode
  _preference?: TElement
  container?: TSpecimenDefinitionContainer
  requirement?: string
  _requirement?: TElement
  retentionTime?: TDuration
  rejectionCriterion?: Array<TCodeableConcept>
  handling?: Array<TSpecimenDefinitionHandling>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ISpecimenDefinitionTypeTested
  extends z.ZodType<TSpecimenDefinitionTypeTested> {
  get typeName(): 'SpecimenDefinitionTypeTested'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZSpecimenDefinitionTypeTested = z.lazy(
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
        isDerived: z.boolean().optional(),
        _isDerived: Element.optional(),
        type: CodeableConcept.optional(),
        preference: Code.optional(),
        _preference: Element.optional(),
        container: SpecimenDefinitionContainer.optional(),
        requirement: z.string().optional(),
        _requirement: Element.optional(),
        retentionTime: Duration.optional(),
        rejectionCriterion: z
          .array(CodeableConcept)
          .describe(
            'Criterion for rejection of the specimen in its container by the laboratory.'
          )
          .optional(),
        handling: z
          .array(SpecimenDefinitionHandling)
          .describe(
            'Set of instructions for preservation/transport of the specimen at a defined temperature interval, prior the testing process.'
          )
          .optional(),
      })
      .passthrough()
      .describe('A kind of specimen with associated set of requirements.')
  )
)
export const SpecimenDefinitionTypeTested =
  ZSpecimenDefinitionTypeTested as unknown as ISpecimenDefinitionTypeTested

Object.defineProperty(SpecimenDefinitionTypeTested, 'typeName', {
  get: () => 'SpecimenDefinitionTypeTested',
  enumerable: true,
  configurable: true,
})
