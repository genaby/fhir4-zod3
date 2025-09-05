import { z } from 'zod'
import { Meta, type TMeta } from './Meta'
import { Uri, type TUri } from './Uri'
import { Element, type TElement } from './Element'
import { Code, type TCode } from './Code'
import { Narrative, type TNarrative } from './Narrative'
import { ResourceList, type TResourceList } from './ResourceList'
import { Extension, type TExtension } from './Extension'
import { Identifier, type TIdentifier } from './Identifier'
import { DateTime, type TDateTime } from './DateTime'
import { ContactDetail, type TContactDetail } from './ContactDetail'
import { UsageContext, type TUsageContext } from './UsageContext'
import { CodeableConcept, type TCodeableConcept } from './CodeableConcept'
import {
  ExampleScenarioActor,
  type TExampleScenarioActor,
} from './ExampleScenarioActor'
import {
  ExampleScenarioInstance,
  type TExampleScenarioInstance,
} from './ExampleScenarioInstance'
import {
  ExampleScenarioProcess,
  type TExampleScenarioProcess,
} from './ExampleScenarioProcess'
import { Canonical, type TCanonical } from './Canonical'

export type TExampleScenario = {
  resourceType: 'ExampleScenario'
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
  url?: TUri
  _url?: TElement
  identifier?: Array<TIdentifier>
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  copyright?: string
  _copyright?: TElement
  purpose?: string
  _purpose?: TElement
  actor?: Array<TExampleScenarioActor>
  instance?: Array<TExampleScenarioInstance>
  process?: Array<TExampleScenarioProcess>
  workflow?: Array<TCanonical>
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface IExampleScenario extends z.ZodType<TExampleScenario> {
  get typeName(): 'ExampleScenario'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZExampleScenario = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('ExampleScenario')
          .describe('This is a ExampleScenario resource'),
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
        url: Uri.optional(),
        _url: Element.optional(),
        identifier: z
          .array(Identifier)
          .describe(
            'A formal identifier that is used to identify this example scenario when it is represented in other formats, or referenced in a specification, model, design or an instance.'
          )
          .optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        status: Code.optional(),
        _status: Element.optional(),
        experimental: z.boolean().optional(),
        _experimental: Element.optional(),
        date: DateTime.optional(),
        _date: Element.optional(),
        publisher: z.string().optional(),
        _publisher: Element.optional(),
        contact: z
          .array(ContactDetail)
          .describe(
            'Contact details to assist a user in finding and communicating with the publisher.'
          )
          .optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate example scenario instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the example scenario is intended to be used.'
          )
          .optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        actor: z
          .array(ExampleScenarioActor)
          .describe('Actor participating in the resource.')
          .optional(),
        instance: z
          .array(ExampleScenarioInstance)
          .describe(
            'Each resource and each version that is present in the workflow.'
          )
          .optional(),
        process: z
          .array(ExampleScenarioProcess)
          .describe('Each major process - a group of operations.')
          .optional(),
        workflow: z
          .array(Canonical)
          .describe('Another nested workflow.')
          .optional(),
      })
      .passthrough()
      .describe('Example of workflow instance.')
  )
)
export const ExampleScenario = ZExampleScenario as unknown as IExampleScenario

Object.defineProperty(ExampleScenario, 'typeName', {
  get: () => 'ExampleScenario',
  enumerable: true,
  configurable: true,
})
