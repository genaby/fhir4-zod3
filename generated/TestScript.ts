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
import { TestScriptOrigin, type TTestScriptOrigin } from './TestScriptOrigin'
import {
  TestScriptDestination,
  type TTestScriptDestination,
} from './TestScriptDestination'
import {
  TestScriptMetadata,
  type TTestScriptMetadata,
} from './TestScriptMetadata'
import { TestScriptFixture, type TTestScriptFixture } from './TestScriptFixture'
import { Reference, type TReference } from './Reference'
import {
  TestScriptVariable,
  type TTestScriptVariable,
} from './TestScriptVariable'
import { TestScriptSetup, type TTestScriptSetup } from './TestScriptSetup'
import { TestScriptTest, type TTestScriptTest } from './TestScriptTest'
import {
  TestScriptTeardown,
  type TTestScriptTeardown,
} from './TestScriptTeardown'

export type TTestScript = {
  resourceType: 'TestScript'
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
  identifier?: TIdentifier
  version?: string
  _version?: TElement
  name?: string
  _name?: TElement
  title?: string
  _title?: TElement
  status?: TCode
  _status?: TElement
  experimental?: boolean
  _experimental?: TElement
  date?: TDateTime
  _date?: TElement
  publisher?: string
  _publisher?: TElement
  contact?: Array<TContactDetail>
  description?: string
  _description?: TElement
  useContext?: Array<TUsageContext>
  jurisdiction?: Array<TCodeableConcept>
  purpose?: string
  _purpose?: TElement
  copyright?: string
  _copyright?: TElement
  origin?: Array<TTestScriptOrigin>
  destination?: Array<TTestScriptDestination>
  metadata?: TTestScriptMetadata
  fixture?: Array<TTestScriptFixture>
  profile?: Array<TReference>
  variable?: Array<TTestScriptVariable>
  setup?: TTestScriptSetup
  test?: Array<TTestScriptTest>
  teardown?: TTestScriptTeardown
}
//type alias to prevent TypeScript compiler from out of memory on complex Zod types
export interface ITestScript extends z.ZodType<TTestScript> {
  get typeName(): 'TestScript'
}

function cached<T>(producer: () => T): () => T {
  let cache: T | undefined = undefined
  return () => {
    if (cache === undefined) cache = producer()
    return cache
  }
}

export const ZTestScript = z.lazy(
  cached(() =>
    z
      .object({
        resourceType: z
          .literal('TestScript')
          .describe('This is a TestScript resource'),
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
        identifier: Identifier.optional(),
        version: z.string().optional(),
        _version: Element.optional(),
        name: z.string().optional(),
        _name: Element.optional(),
        title: z.string().optional(),
        _title: Element.optional(),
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
        description: z.string().optional(),
        _description: Element.optional(),
        useContext: z
          .array(UsageContext)
          .describe(
            'The content was developed with a focus and intent of supporting the contexts that are listed. These contexts may be general categories (gender, age, ...) or may be references to specific programs (insurance plans, studies, ...) and may be used to assist with indexing and searching for appropriate test script instances.'
          )
          .optional(),
        jurisdiction: z
          .array(CodeableConcept)
          .describe(
            'A legal or geographic region in which the test script is intended to be used.'
          )
          .optional(),
        purpose: z.string().optional(),
        _purpose: Element.optional(),
        copyright: z.string().optional(),
        _copyright: Element.optional(),
        origin: z
          .array(TestScriptOrigin)
          .describe(
            'An abstract server used in operations within this test script in the origin element.'
          )
          .optional(),
        destination: z
          .array(TestScriptDestination)
          .describe(
            'An abstract server used in operations within this test script in the destination element.'
          )
          .optional(),
        metadata: TestScriptMetadata.optional(),
        fixture: z
          .array(TestScriptFixture)
          .describe(
            'Fixture in the test script - by reference (uri). All fixtures are required for the test script to execute.'
          )
          .optional(),
        profile: z
          .array(Reference)
          .describe('Reference to the profile to be used for validation.')
          .optional(),
        variable: z
          .array(TestScriptVariable)
          .describe(
            'Variable is set based either on element value in response body or on header field value in the response headers.'
          )
          .optional(),
        setup: TestScriptSetup.optional(),
        test: z
          .array(TestScriptTest)
          .describe('A test in this script.')
          .optional(),
        teardown: TestScriptTeardown.optional(),
      })
      .passthrough()
      .describe(
        'A structured set of tests against a FHIR server or client implementation to determine compliance against the FHIR specification.'
      )
  )
)
export const TestScript = ZTestScript as unknown as ITestScript

Object.defineProperty(TestScript, 'typeName', {
  get: () => 'TestScript',
  enumerable: true,
  configurable: true,
})
