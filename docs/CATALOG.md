# 0.5 component catalog

All entries below are native web DSL components. Use `import "noqeri/ui" as ui` and the existing native loader. IDs must be unique in a document; caller-provided URLs must pass compiler validation. No client JS is included.

## Forms

- `TimeField(labelText: string, fieldId: string)`
- `MonthField(labelText: string, fieldId: string)`
- `WeekField(labelText: string, fieldId: string)`
- `UrlField(labelText: string, fieldId: string)`
- `ColorField(labelText: string, fieldId: string)`
- `RangeField(labelText: string, fieldId: string)`
- `CurrencyField(labelText: string, fieldId: string)`
- `QuantityField(labelText: string, fieldId: string)`
- `RangeInput(labelText: string, fieldId: string, minimum: string, maximum: string, increment: string, current: string)`
- `InputWithHelp(labelText: string, fieldId: string, hintId: string, hint: string)`
- `InvalidInput(labelText: string, fieldId: string, errorId: string, message: string, current: string)`
- `ReadOnlyValue(labelText: string, valueText: string)`
- `CheckedSwitch(labelText: string, fieldId: string)`
- `RadioGroupTwo(legendText: string, groupName: string, firstId: string, firstLabel: string, secondId: string, secondLabel: string)`
- `SegmentedChoiceTwo(legendText: string, groupName: string, firstId: string, firstLabel: string, secondId: string, secondLabel: string)`

## Navigation

- `SkipLink(labelText: string, href: string)`
- `ActiveNavLink(labelText: string, href: string)`
- `ExternalLink(labelText: string, href: string)`
- `LinkMenuTwo(titleText: string, firstLabel: string, firstHref: string, secondLabel: string, secondHref: string)`
- `RouteTabsTwo(currentLabel: string, currentHref: string, otherLabel: string, otherHref: string)`
- `BreadcrumbsThree(firstLabel: string, firstHref: string, secondLabel: string, secondHref: string, currentLabel: string)`
- `SearchForm(labelText: string, fieldId: string, actionUrl: string, buttonText: string)`

## Data display

- `DefinitionPair(firstTerm: string, firstValue: string, secondTerm: string, secondValue: string)`
- `ImageCard(srcUrl: string, altText: string, titleText: string, description: string)`
- `FigureWithCaption(srcUrl: string, altText: string, captionText: string)`
- `CodeBlock(languageLabel: string, sourceText: string)`
- `AvatarImage(srcUrl: string, altText: string)`
- `AvatarGroupThree(first: string, second: string, third: string, groupLabel: string)`
- `StatusDot(labelText: string)`
- `StatTrend(labelText: string, valueText: string, trendText: string)`
- `DataTableTwo(captionText: string, firstHeader: string, secondHeader: string, firstA: string, firstB: string, secondA: string, secondB: string)`
- `KeyValueCard(titleText: string, firstLabel: string, firstValue: string, secondLabel: string, secondValue: string)`

## Feedback

- `InlineNotice(message: string)`
- `NotificationCard(titleText: string, message: string, timeText: string)`
- `ErrorStateAction(titleText: string, message: string, actionText: string, href: string)`
- `EmptyStateAction(titleText: string, message: string, actionText: string, href: string)`
- `SkeletonAvatar()`
- `SkeletonTable()`

## Overlays and disclosure

- `AccordionTwo(firstTitle: string, firstBody: string, secondTitle: string, secondBody: string)`
- `HintDisclosure(labelText: string, hint: string)`
- `ActionDisclosure(titleText: string, message: string, actionLabel: string, href: string)`

## Layout and typography

- `Prose(titleText: string, bodyText: string)`
- `Abbreviation(shortText: string, fullText: string)`
- `SectionLabel(labelText: string)`
- `HorizontalRule()`
- `SplitFeature(eyebrowText: string, titleText: string, bodyText: string, actionLabel: string, href: string)`
- `PricingCard(planName: string, priceText: string, description: string, actionLabel: string, href: string)`

## Limitations

Controls use native browser behavior and form submission. Disclosure is not a modal, route tabs are navigation rather than ARIA tabs, and the data table is deliberately a bounded static table. Use the server for validation, sorting, filtering, pagination, and state. No arbitrary child slots, focus-trapped dialogs, virtualized lists, live comboboxes, or reactive charts are claimed.
