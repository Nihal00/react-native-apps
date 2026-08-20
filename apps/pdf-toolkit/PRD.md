# PRD — PDF Toolkit

**Document Version:** 1.0
**Status:** Ready for Development
**Product:** PDF Toolkit
**Platform:** Android-first
**Framework:** React Native + TypeScript
**Monetization:** Unity LevelPlay
**Primary Ad Network:** Unity Ads
**Mediation Partners:** AppLovin + additional supported networks
**Backend:** Not required for MVP
**Storage:** Local-first
**Parent PRD:** `00-root-prd.md`

---

# 1. Product Overview

PDF Toolkit is an Android utility application that provides common PDF operations from a single, simple interface.

The application should allow users to perform common PDF and document operations directly on their device without requiring an account or uploading documents to a server.

The MVP should prioritize:

* Simplicity
* Fast processing
* Privacy
* Offline functionality
* Reliable file handling
* Minimal onboarding
* Clear monetization
* High-quality UX

The application will initially focus on utility rather than advanced PDF editing.

---

# 2. Product Vision

> **A fast, simple and privacy-friendly PDF utility app that lets users perform common PDF operations directly from their phone.**

The user should be able to open the application and perform the required PDF operation within a few taps.

Example:

```text
Open App
   ↓
Select "Images to PDF"
   ↓
Select Images
   ↓
Configure PDF
   ↓
Create PDF
   ↓
Save / Share
```

---

# 3. Problem Statement

Mobile users frequently need to perform simple PDF operations such as:

* Convert images into PDFs
* Merge PDFs
* Split PDFs
* Compress PDFs
* Convert PDF pages into images
* Rotate PDF pages

Existing PDF applications often suffer from:

* Too many unnecessary features
* Complicated interfaces
* Mandatory accounts
* Cloud uploads
* Aggressive advertising
* Expensive subscriptions
* Slow processing

PDF Toolkit should provide a focused alternative.

---

# 4. Goals

## Primary Goals

1. Provide common PDF utilities in one application.
2. Process files locally wherever technically possible.
3. Require no account for MVP.
4. Work offline for core operations.
5. Provide a simple and fast user experience.
6. Monetize through Unity LevelPlay.
7. Establish a reusable architecture for future utility applications.
8. Build a foundation that can later support premium features.

---

# 5. Non-Goals

The MVP will NOT attempt to become a full Adobe Acrobat replacement.

The following are outside MVP scope:

* Full PDF text editing
* Advanced document authoring
* Electronic signatures
* Cloud document management
* Collaboration
* Team accounts
* Enterprise document management
* Real-time collaboration
* AI document analysis
* Advanced OCR
* Cloud synchronization

These can be considered for future versions.

---

# 6. Target Audience

## Primary Users

### General smartphone users

Users who occasionally need simple PDF operations.

### Students

Typical use cases:

* Convert notes/photos into PDF
* Merge assignment PDFs
* Compress documents
* Share documents

### Professionals

Typical use cases:

* Compress documents
* Merge reports
* Convert scanned documents
* Share PDFs

### Job seekers

Typical use cases:

* Combine documents
* Convert images to PDF
* Compress resumes/documents
* Share application documents

### Small businesses

Typical use cases:

* Combine invoices
* Compress documents
* Convert photos into PDFs

---

# 7. User Personas

## Persona 1 — Student

Needs to convert multiple photos of handwritten notes into a single PDF.

Primary requirement:

> Fast image-to-PDF conversion.

---

## Persona 2 — Professional

Needs to reduce the size of a PDF before emailing it.

Primary requirement:

> PDF compression.

---

## Persona 3 — Job Applicant

Has multiple documents that need to be combined into one PDF.

Primary requirement:

> PDF merging.

---

# 8. Core Value Proposition

The application should communicate:

> **All essential PDF tools in one simple app.**

Secondary messaging:

* Fast
* Simple
* Offline
* Private
* No account required

---

# 9. MVP Features

The MVP will contain the following features:

| Feature          | Priority |
| ---------------- | -------- |
| Image → PDF      | P0       |
| Merge PDF        | P0       |
| Split PDF        | P0       |
| Compress PDF     | P0       |
| PDF → Image      | P1       |
| Rotate PDF       | P1       |
| PDF History      | P1       |
| File sharing     | P0       |
| File picker      | P0       |
| Basic PDF viewer | P1       |
| Settings         | P0       |
| Ads              | P0       |
| Analytics        | P0       |

---

# 10. Home Screen

The home screen is the primary entry point.

## Layout

```text
┌────────────────────────────────┐
│          PDF Toolkit           │
│                                │
│     "Simple PDF Tools"         │
│                                │
├────────────────────────────────┤
│                                │
│  ┌────────────┐ ┌────────────┐ │
│  │ Images     │ │ Merge PDF  │ │
│  │ → PDF      │ │            │ │
│  └────────────┘ └────────────┘ │
│                                │
│  ┌────────────┐ ┌────────────┐ │
│  │ Split PDF  │ │ Compress   │ │
│  │            │ │ PDF        │ │
│  └────────────┘ └────────────┘ │
│                                │
│  ┌────────────┐ ┌────────────┐ │
│  │ PDF →      │ │ Rotate PDF │ │
│  │ Image      │ │            │ │
│  └────────────┘ └────────────┘ │
│                                │
│             History            │
│                                │
├────────────────────────────────┤
│            AD AREA             │
└────────────────────────────────┘
```

The exact UI should be finalized during UX design.

---

# 11. Home Screen Requirements

The home screen must:

* Clearly communicate the app purpose.
* Show the primary PDF tools.
* Keep the most frequently used tools visible.
* Provide access to history.
* Provide settings.
* Reserve a non-intrusive area for advertising.
* Avoid excessive visual clutter.

---

# 12. Image → PDF

## Description

Allow users to select one or more images and convert them into a PDF.

## User Flow

```text
Home
 ↓
Images → PDF
 ↓
Image Picker
 ↓
Select Images
 ↓
Reorder Images
 ↓
Preview
 ↓
PDF Settings
 ↓
Create PDF
 ↓
Success
 ↓
Save / Share
```

---

# 13. Image Selection

Supported sources:

* Device gallery
* File picker where appropriate

Users should be able to:

* Select one image
* Select multiple images
* Remove images
* Reorder images
* Preview images

Supported initial image formats should include common mobile formats such as:

* JPG/JPEG
* PNG
* WebP where supported by the selected processing implementation

Unsupported formats must produce a clear error.

---

# 14. Image-to-PDF Settings

MVP settings:

* Page size
* Orientation
* Image fit
* Margin
* Quality

Default:

```text
Page Size: A4
Orientation: Auto
Margin: Small
Quality: Medium/High
```

The defaults should be optimized for normal document usage.

---

# 15. Merge PDF

## Description

Combine multiple PDF files into a single PDF.

## User Flow

```text
Home
 ↓
Merge PDF
 ↓
Select PDFs
 ↓
Reorder
 ↓
Preview
 ↓
Merge
 ↓
Success
 ↓
Save / Share
```

Users must be able to:

* Select multiple PDFs
* Reorder PDFs
* Remove selected PDFs
* View file names
* View page counts where available

---

# 16. Merge Validation

Before processing:

* At least two files should be selected.
* Files must be valid PDFs.
* Corrupted files should be identified.
* Unsupported/encrypted PDFs should produce an understandable error.

---

# 17. Split PDF

## Description

Allow users to extract selected pages from a PDF.

## User Flow

```text
Home
 ↓
Split PDF
 ↓
Select PDF
 ↓
Display Pages
 ↓
Select Pages
 ↓
Split
 ↓
Save / Share
```

Possible selection modes:

* Individual pages
* Page range
* Multiple ranges

MVP can initially support:

> Individual page selection + page range.

---

# 18. Split Output

The application should provide clear output naming.

Example:

```text
original-document_pages_1-5.pdf
```

The user should be able to rename the output before saving if practical.

---

# 19. Compress PDF

## Description

Reduce PDF file size while preserving acceptable quality.

## User Flow

```text
Home
 ↓
Compress PDF
 ↓
Select PDF
 ↓
Choose Compression Level
 ↓
Compress
 ↓
Show Before/After Size
 ↓
Save / Share
```

---

# 20. Compression Levels

MVP:

```text
Low Compression
Medium Compression
High Compression
```

Display:

```text
Original: 8.4 MB

Estimated:
Low:    ~6.8 MB
Medium: ~4.2 MB
High:   ~2.1 MB
```

Actual size should be calculated after processing.

The application must never falsely promise a specific output size.

---

# 21. PDF → Image

Convert PDF pages into images.

User flow:

```text
Select PDF
 ↓
Select Pages
 ↓
Select Image Format
 ↓
Convert
 ↓
Save / Share
```

Initial formats:

* PNG
* JPG

Users may select:

* All pages
* Selected pages
* Page range

---

# 22. Rotate PDF

Allow users to rotate pages.

Options:

* 90° clockwise
* 180°
* 270° clockwise

The app should allow:

* Rotate selected pages
* Rotate all pages

---

# 23. PDF Preview

A basic preview system should allow users to inspect documents before processing.

Required:

* Page thumbnails
* Page number
* Zoom where technically practical
* Page selection

The MVP does not require full PDF annotation.

---

# 24. File History

History should display recently processed files.

Example:

```text
History

Resume.pdf
Compressed
Today, 6:42 PM
3.2 MB → 1.4 MB

Assignment.pdf
Merged
Today, 5:12 PM
5 pages

Notes.pdf
Created
Yesterday
```

Users should be able to:

* Open
* Share
* Delete history entry

History should store metadata rather than unnecessarily duplicating large files.

---

# 25. File Storage

The app should distinguish between:

### Temporary files

Used during processing.

### Output files

Files explicitly generated by the user.

### History

Metadata references to processed files.

Temporary files must be cleaned up.

---

# 26. File Naming

Generated files should use predictable names.

Examples:

```text
images_to_pdf_20260812.pdf

merged_pdf_20260812.pdf

compressed_document_20260812.pdf

split_pages_1-5_20260812.pdf
```

Where practical, preserve the original filename.

---

# 27. Save & Share

After successful processing:

```text
┌──────────────────────────────┐
│       PDF Created!           │
│                              │
│       document.pdf           │
│                              │
│   [ Open ] [ Share ]         │
│                              │
│         [ Done ]             │
└──────────────────────────────┘
```

Supported actions:

* Open
* Share
* Save
* Rename
* Delete

---

# 28. File Picker

The file picker must support:

* PDFs
* Images
* Multiple selection where required
* Sorting where provided by the OS
* Cancellation

The app should gracefully handle:

* User cancellation
* Missing files
* Unsupported formats
* Permission problems

---

# 29. Permissions

Request permissions only when required.

Do not request storage/file permissions during first launch unless the OS/API requires it for the specific operation.

Examples:

```text
User selects Images → request photo/media access if required.

User selects Camera Scanner → request camera permission.

User selects PDF → open document picker.
```

The application should follow modern Android storage APIs.

---

# 30. Offline Functionality

All core MVP operations should work offline wherever the selected libraries allow.

Offline:

* Image → PDF
* Merge PDF
* Split PDF
* Compress PDF
* PDF → Image
* Rotate PDF
* History
* File management

Internet should primarily be required for:

* Advertising
* Analytics
* Remote configuration
* Future cloud functionality

---

# 31. No Account Requirement

MVP users should NOT need to:

* Register
* Login
* Provide email
* Create a profile

The app should be usable immediately after installation.

---

# 32. Onboarding

Onboarding should be minimal.

Preferred:

```text
First Launch
   ↓
One simple introduction
   ↓
Home
```

Do not create a multi-page onboarding sequence unless analytics proves it improves activation.

---

# 33. Empty State

Example:

```text
No recent documents

Your processed PDFs will appear here.

[ Create PDF ]
```

Empty states should provide an actionable next step.

---

# 34. Error States

Errors should be human-readable.

Examples:

### Invalid PDF

> This PDF appears to be damaged or unsupported.

### Insufficient storage

> Not enough storage space to create this PDF.

### Processing failure

> We couldn't process this file. Please try again.

### Unsupported format

> This file format isn't supported.

Never display raw technical errors.

---

# 35. Processing UI

File processing may take time.

Display:

```text
Processing...

████████████░░░░ 72%

Please don't close the app.
```

Where accurate progress is unavailable, use an indeterminate progress indicator rather than displaying fabricated percentages.

---

# 36. Large File Handling

The application should handle reasonably large PDFs without crashing.

Requirements:

* Avoid loading entire files into memory unnecessarily.
* Process pages incrementally where possible.
* Release resources after processing.
* Clean temporary files.
* Handle low-memory conditions gracefully.

---

# 37. Performance Requirements

Target:

* Home screen appears quickly.
* Navigation should remain smooth.
* File selection should respond immediately.
* Processing should not freeze the UI.
* Large operations should run outside the UI thread where appropriate.

PDF processing should be isolated from UI rendering.

---

# 38. Architecture

Recommended:

```text
React Native UI
       │
       ▼
Feature Layer
       │
       ▼
PDF Service
       │
       ├── PDF Processor
       ├── Image Processor
       ├── File Service
       └── Storage Service
```

---

# 39. Feature Architecture

Example:

```text
features/
│
├── imageToPdf/
│   ├── screens/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   └── utils/
│
├── mergePdf/
│
├── splitPdf/
│
├── compressPdf/
│
├── pdfToImage/
│
├── rotatePdf/
│
└── history/
```

---

# 40. PDF Service

All PDF operations should be exposed through a unified service.

Example conceptual interface:

```text
PdfService

createFromImages()
merge()
split()
compress()
convertToImages()
rotate()
getMetadata()
getPageCount()
generatePreview()
```

Feature screens should not contain low-level PDF processing logic.

---

# 41. Native Processing

React Native should be used for:

* UI
* Navigation
* Application state
* Business orchestration

Native modules or proven native libraries may be used for:

* PDF manipulation
* PDF rendering
* Image processing
* File operations

This is important because PDF processing can be computationally intensive.

---

# 42. Recommended Dependency Strategy

Before implementation, evaluate libraries based on:

* Android compatibility
* React Native compatibility
* New Architecture support
* Maintenance activity
* License
* Performance
* File-size impact
* Security
* Offline support

Do not automatically select a library merely because it is popular.

The final library choices should be documented in the technical implementation plan.

---

# 43. Advertising Architecture

Use the shared ecosystem `AdService`.

```text
PDF Feature
    ↓
AdService
    ↓
LevelPlay
    ↓
Mediation Networks
```

The PDF Toolkit application must not directly call Unity Ads APIs from individual screens.

---

# 44. Ad Placements

Initial strategy:

### Banner

Place on:

* Home
* History

Avoid placing banners:

* Directly beside critical buttons
* During intensive processing
* Where they can be accidentally tapped

### Interstitial

Show at natural workflow boundaries.

Example:

```text
User finishes processing
        ↓
Success screen
        ↓
Interstitial
        ↓
Result
```

However, frequency must be controlled.

### Rewarded

Use for optional benefits.

Examples:

* Additional premium-style conversion
* Higher compression option
* Batch operation
* Remove a temporary limitation

The MVP should avoid making the entire core app unusable without watching ads.

---

# 45. Ad Frequency

Initial configuration should be conservative.

Example configuration:

```text
minimum_interstitial_interval = 120 seconds

maximum_interstitials_per_session = 3
```

These are starting values, not permanent requirements.

Use analytics to optimize later.

Do not show an interstitial after every action.

---

# 46. Rewarded Ad Flow

Example:

```text
User selects restricted feature
       ↓
Feature explanation
       ↓
"Watch Ad"
       ↓
Rewarded Ad
       ↓
Ad completed?
   ├── Yes → Unlock feature
   └── No  → Keep feature locked
```

If the ad fails to load:

> Ad unavailable. Please try again later.

Do not punish the user for an ad-network failure.

---

# 47. Premium Strategy

Future premium plan:

```text
PDF Toolkit Premium

- No advertisements
- Unlimited processing
- Advanced compression
- Batch operations
- Advanced PDF tools
- Priority features
```

MVP does not require subscriptions.

Architecture should remain compatible with adding them later.

---

# 48. Analytics Events

The following events should be implemented.

## App

```text
app_opened
onboarding_completed
session_started
```

## Feature

```text
feature_opened
file_selected
processing_started
processing_completed
processing_failed
```

## Specific

```text
image_to_pdf_started
image_to_pdf_completed

merge_pdf_started
merge_pdf_completed

split_pdf_started
split_pdf_completed

compress_pdf_started
compress_pdf_completed

pdf_to_image_started
pdf_to_image_completed

rotate_pdf_started
rotate_pdf_completed
```

## Engagement

```text
file_shared
file_opened
history_opened
history_item_deleted
```

## Ads

```text
ad_request
ad_loaded
ad_failed
ad_impression
rewarded_started
rewarded_completed
rewarded_failed
interstitial_shown
```

---

# 49. Important Analytics Properties

Events should include properties where appropriate.

Examples:

```text
file_size
page_count
operation_type
processing_duration
compression_level
output_size
image_count
success
failure_reason
country
app_version
```

Do not send the actual contents of user documents.

---

# 50. Privacy Requirements

The app should clearly communicate:

* Files are processed locally where applicable.
* Files are not uploaded to a server unless a future feature explicitly requires it.
* Advertising/analytics services may process technical information as disclosed in the privacy policy.

The application must not upload user PDFs merely for analytics.

---

# 51. Security Requirements

Requirements:

* No PDF contents sent to analytics.
* No document names sent unnecessarily.
* No secrets in client code.
* Secure temporary file handling.
* Clean temporary files.
* Validate file types.
* Protect against malicious/corrupted files.
* Keep processing libraries updated.

---

# 52. Temporary File Policy

Temporary files should:

* Be stored in an application-controlled temporary directory.
* Be removed after successful processing.
* Be removed after failed processing.
* Be cleaned during app startup when possible.

Do not leave large temporary files indefinitely.

---

# 53. Accessibility

All major controls must have:

* Accessible labels
* Adequate touch targets
* Screen reader support
* Visible focus/interaction states
* Sufficient contrast

Icons must not be the only indication of an action.

---

# 54. Dark Mode

The application must support:

* Light
* Dark
* System

PDF previews should remain readable in both modes.

---

# 55. Localization

MVP language:

**English**

Architecture must allow future localization.

Potential future languages:

* Hindi
* Kannada
* Spanish
* Portuguese
* French
* German

---

# 56. Monetization KPIs

Track:

* DAU
* MAU
* Ads/user
* Interstitial impressions
* Rewarded impressions
* Reward completion rate
* eCPM
* Fill rate
* ARPDAU
* Daily revenue
* Monthly revenue

---

# 57. Product KPIs

Primary:

### Activation

Percentage of new users who successfully complete their first PDF operation.

### Retention

* D1
* D7
* D30

### Engagement

* Operations/user
* Sessions/user
* Most-used feature

### Quality

* Crash-free users
* Processing success rate
* Average processing time

---

# 58. MVP Success Criteria

The MVP should be considered successful when:

* Users can complete the primary PDF operations reliably.
* Core operations work offline.
* No account is required.
* Application does not crash during normal operations.
* Ads load correctly.
* Ad failures don't break the app.
* Analytics events are recorded correctly.
* Processing success rate is high.
* The application can be submitted to Google Play.

---

# 59. MVP Scope

## P0 — Must Have

* Home
* Image → PDF
* Merge PDF
* Split PDF
* Compress PDF
* File picker
* File saving
* File sharing
* Processing states
* Error handling
* LevelPlay
* Banner ads
* Interstitial ads
* Rewarded ads
* Analytics
* Privacy policy
* Settings

## P1 — Should Have

* PDF → Image
* Rotate PDF
* History
* Basic PDF preview
* Dark mode

## P2 — Future

* OCR
* Scanner
* Watermark
* Password protection
* PDF signing
* Advanced compression
* Cloud storage
* AI PDF tools
* Premium subscription

---

# 60. MVP Screens

Minimum screens:

```text
1. Splash / Initialization
2. Home
3. Image Selection
4. Image Reordering
5. Image → PDF Settings
6. PDF Processing
7. Success
8. Merge PDF
9. Split PDF
10. Compress PDF
11. PDF → Image
12. Rotate PDF
13. PDF Preview
14. History
15. Settings
16. Privacy Policy
17. About
```

Some screens can be implemented as reusable flows rather than separate navigation destinations.

---

# 61. Settings

Settings should contain:

```text
Settings

Appearance
├── Theme
│
Notifications
├── Notifications

Preferences
├── Default PDF settings

Privacy
├── Privacy Policy
├── Terms

About
├── App Version
├── Rate App
├── Contact Support
```

The exact settings should remain minimal.

---

# 62. Rate App

After meaningful usage, users may be asked to rate the application.

Do not display the rating request immediately after installation.

Possible trigger:

```text
Successful operations >= 3
AND
User has used app on multiple occasions
```

---

# 63. Support

Support should provide:

* FAQ
* Contact option
* Report problem

The support flow should avoid collecting sensitive document content unless absolutely necessary.

---

# 64. App Store Positioning

Potential product name:

**PDF Toolkit – PDF Converter**

Possible positioning:

> Simple PDF tools for converting, merging, splitting and compressing documents.

Store listing should focus on actual supported features and avoid misleading claims.

---

# 65. Play Store Screenshots

Initial screenshot concepts:

### Screenshot 1

> All Your PDF Tools in One Place

### Screenshot 2

> Convert Images to PDF

### Screenshot 3

> Merge Multiple PDFs

### Screenshot 4

> Compress PDFs Easily

### Screenshot 5

> Split and Extract Pages

Screenshots must reflect the actual application.

---

# 66. Performance Testing

Test at minimum:

* Small PDF
* Medium PDF
* Large PDF
* 1 image
* 10 images
* 50 images
* Multi-page PDF
* Low-storage device
* Low-memory device
* Offline device
* Slow device

---

# 67. Device Testing

Test across:

* Small Android phone
* Standard Android phone
* Large Android phone
* Different Android versions
* Different screen densities
* Low-end device
* Mid-range device
* High-end device

---

# 68. Failure Scenarios

Test:

* User cancels picker
* Invalid PDF
* Corrupted PDF
* Password-protected PDF
* Unsupported PDF
* Empty PDF
* Extremely large file
* Storage unavailable
* Permission denied
* Processing interrupted
* App backgrounded during processing
* App killed during processing
* Ad unavailable
* Analytics unavailable
* Network unavailable

---

# 69. Testing Checklist

* [ ] App launches correctly
* [ ] Home loads correctly
* [ ] Image picker works
* [ ] Multiple image selection works
* [ ] Image reordering works
* [ ] Image → PDF works
* [ ] Merge works
* [ ] Split works
* [ ] Compression works
* [ ] PDF → Image works
* [ ] Rotation works
* [ ] Save works
* [ ] Share works
* [ ] History works
* [ ] Dark mode works
* [ ] Offline operations work
* [ ] Ad initialization works
* [ ] Banner works
* [ ] Interstitial works
* [ ] Rewarded works
* [ ] Ad failure is handled
* [ ] Analytics events fire
* [ ] Crash reporting works
* [ ] Privacy links work
* [ ] No critical crashes
* [ ] Release AAB builds successfully

---

# 70. Development Milestones

## Milestone 1 — Project Foundation ✅ Completed 2026-08-12

* [x] React Native project — native `android/`/`ios/` generated via the RN community CLI (RN 0.87, `com.mobileutility.pdftoolkit`)
* [x] TypeScript — strict, extends the monorepo base config, `npm run typecheck` clean
* [x] Folder architecture — `src/app`, `components`, `features/<name>`, `theme`, `utils`, `types` per Root-PRD.md §6
* [x] Navigation — `RootNavigator` (Splash → Home → History/Settings, `ComingSoon` placeholder per tool)
* [x] Theme — `src/theme/` (colors/typography/spacing/radius/shadows) + `ThemeProvider`/`useTheme()`, light/dark/system
* [x] Shared components — first batch in `packages/ui` (Button, Card, LoadingIndicator, EmptyState, ErrorState)
* [x] Environment configuration — `.env.development`/`.env.staging`/`.env.production` via `react-native-dotenv` → `appConfig.ts`

---

## Milestone 2 — File Infrastructure ✅ Completed 2026-08-12

* [x] File picker — `packages/ui` (`pickPdfDocuments`/`pickSinglePdfDocument` via `@react-native-documents/picker` SAF, `pickImages` via `react-native-image-picker`), wrapped app-side in `src/services/filePicker`
* [x] File storage — `packages/storage` (`createFileSystem`, app-scoped documents/temp/output dirs via `@dr.pogodin/react-native-fs`), instantiated in `src/services/storage`
* [x] Temporary file management — `cleanTemporaryDirectory()` wired into `SplashScreen` startup (§52); temp dir cleared before Home is reached
* [x] File metadata — `createFileMetadataStore` (generic CRUD over `FileMetadata` records, persisted via the key-value store) — persistence layer ready for Milestone 8's History UI
* [x] Sharing — `shareFile()` wrapping `react-native-share`, cancellation normalized to `{ shared: false }` rather than thrown
* [x] Permissions — `packages/permissions` (`checkPermission`/`requestPermission`, Android 13+ `READ_MEDIA_IMAGES` vs. legacy `READ_EXTERNAL_STORAGE`), requested contextually via `ensureMediaLibraryAccess()` — not at launch

Also added: `packages/storage`'s `AsyncStorage`-backed + in-memory `KeyValueStore`, predictable output file naming (`generateOutputFileName`, PRD §26/§18), and unit tests for all pure logic (`packages/utilities`, `packages/storage`) — `npm run test`/`npm run typecheck` clean across every workspace.

---

## Milestone 3 — Image → PDF ✅ Completed 2026-08-12

* [x] Image selection — `features/imageToPdf/screens/ImageSelectionScreen.tsx`, via `pickImagesForConversion()` (gallery + contextual media permission, §29); unsupported formats rejected with a clear message (§13) by `partitionSupportedImages()`
* [x] Reordering — move-up/move-down controls per row (`SelectedImageRow`, `reorderImages()`) rather than drag-and-drop, to avoid a new gesture/reanimated native dependency for this milestone
* [x] Preview — tap a thumbnail for a full-screen modal preview; pinch-zoom deferred (§23 "zoom where technically practical") — no zoom library in the project yet
* [x] PDF generation — `services/pdf/imageToPdf.ts` (`createPdfFromImages`), the `createFromImages()` slice of the PDF Service (§38/§40); pure-JS assembly via `pdf-lib`, per-image recompression via `@bam.tech/react-native-image-resizer` (also normalizes WebP → JPEG, since pdf-lib can't embed WebP directly)
* [x] Settings — `features/imageToPdf/screens/PdfSettingsScreen.tsx`: Page Size (A4/Letter/Fit to Image), Orientation (Auto/Portrait/Landscape), Image Fit (Fit/Fill), Margin, Quality — layout math is pure and unit-tested in `services/pdf/layout.ts`
* [x] Save — output written to the app's `outputDir` (§25) with a predictable name (`generateOutputFileName`, §26) and recorded via `fileMetadataStore` (ready for Milestone 8's History UI)
* [x] Share — `features/imageToPdf/screens/SuccessScreen.tsx` via the existing `shareFile()`; "Open" deferred until Milestone 7's in-app PDF viewer exists — sharing already lets the user hand the file to any viewer

Also added: real progress reporting during processing (§35 — no fabricated percentages, driven by actual per-image completion) via `ProcessingOverlay`; temp files for per-image recompression live in the app's own temp dir and are cleaned up whether processing succeeds or fails (§52). New native dependency (`@bam.tech/react-native-image-resizer`) requires a native rebuild (`npm install` + a fresh `npm run android`) before this milestone can be exercised on-device.

---

## Milestone 4 — Merge PDF

* [ ] Multiple PDF selection
* [ ] Reordering
* [ ] Validation
* [ ] Merge
* [ ] Save
* [ ] Share

---

## Milestone 5 — Split PDF

* [ ] PDF preview
* [ ] Page selection
* [ ] Range selection
* [ ] Extraction
* [ ] Save
* [ ] Share

---

## Milestone 6 — Compression

* [ ] Compression levels
* [ ] Processing
* [ ] Size comparison
* [ ] Save
* [ ] Share

---

## Milestone 7 — Additional Tools

* [ ] PDF → Image
* [ ] Rotate PDF
* [ ] Basic PDF viewer

---

## Milestone 8 — History

* [ ] History storage
* [ ] History UI
* [ ] Open
* [ ] Share
* [ ] Delete

---

## Milestone 9 — Monetization

* [ ] LevelPlay integration
* [ ] Unity Ads
* [ ] AppLovin
* [ ] Banner
* [ ] Interstitial
* [ ] Rewarded
* [ ] Ad failure handling
* [ ] Frequency control

---

## Milestone 10 — Analytics

* [ ] Analytics service
* [ ] Event tracking
* [ ] Revenue tracking
* [ ] Feature tracking
* [ ] Error tracking

---

## Milestone 11 — QA

* [ ] Functional testing
* [ ] Performance testing
* [ ] Device testing
* [ ] Offline testing
* [ ] Ad testing
* [ ] Crash testing
* [ ] Privacy review

---

## Milestone 12 — Release

* [ ] App icon
* [ ] Screenshots
* [ ] Store listing
* [ ] Privacy policy
* [ ] Data safety
* [ ] Content rating
* [ ] Production AAB
* [ ] Internal testing
* [ ] Closed testing
* [ ] Production release

---

# 71. Future Roadmap

## Version 1.1

* Improved PDF viewer
* Better history
* More compression options
* Improved UX

## Version 1.2

* Batch operations
* OCR
* Document scanner

## Version 2.0

* PDF password protection
* Watermark
* PDF signing
* Advanced PDF tools

## Version 3.0

Potential AI functionality:

* Summarize PDF
* Ask questions about PDF
* Extract key information
* Generate notes
* Generate flashcards

AI functionality should only be introduced after validating demand and ensuring API costs can be supported by monetization.

---

# 72. Future AI Architecture

If AI features are introduced:

```text
PDF
 ↓
Local extraction
 ↓
Text
 ↓
Backend API
 ↓
AI Model
 ↓
Response
 ↓
Mobile App
```

PDF files should not automatically be uploaded to an AI provider.

Users should explicitly understand when a document is being processed remotely.

---

# 73. Cost Strategy

MVP should minimize infrastructure costs.

Preferred architecture:

```text
PDF Processing
      ↓
Local Device
      ↓
$0 Server Processing Cost
```

Backend should only be introduced when needed.

This is an important business requirement because the initial revenue source is advertising.

---

# 74. Monetization Principle

The application must optimize:

> **Revenue per active user without destroying retention.**

Do NOT optimize solely for:

> Maximum ads per session.

A user who sees too many ads may uninstall the application, reducing long-term revenue.

---

# 75. Product North Star Metric

Primary North Star Metric:

> **Successful PDF operations per active user per month.**

Supporting metrics:

* Retention
* Processing success rate
* Revenue/user
* Ad engagement
* Session frequency

---

# 76. Launch Strategy

Initial launch should focus on:

1. Stable core functionality.
2. Strong Play Store listing.
3. Good screenshots.
4. Reliable ads.
5. Minimal crashes.
6. Good onboarding.
7. Fast processing.
8. Collecting analytics.
9. Monitoring reviews.
10. Iterating based on actual usage.

Do not launch dozens of features simultaneously.

---

# 77. Post-Launch Optimization

After launch, analyze:

```text
Which feature is used most?
        ↓
Which feature brings users?
        ↓
Which feature retains users?
        ↓
Where do users leave?
        ↓
Where do ads perform best?
        ↓
Which countries generate revenue?
        ↓
What should be improved?
```

Product decisions should be based on real usage data rather than assumptions.

---

# 78. Final MVP Definition

The first production version of PDF Toolkit should provide:

```text
                PDF TOOLKIT
                     │
        ┌────────────┼────────────┐
        │            │            │
    Convert       Organize     Optimize
        │            │            │
    Image → PDF   Merge        Compress
    PDF → Image   Split
                  Rotate
                     │
                     ▼
               Save / Share
                     │
                     ▼
              Local History
                     │
                     ▼
              Monetization
                     │
             ┌───────┴───────┐
             │               │
         LevelPlay        Premium
          Ads             Future
```

---

# 79. Final Acceptance Criteria

PDF Toolkit MVP can proceed to production when:

* [ ] All P0 features work reliably.
* [ ] P1 features included for launch are stable.
* [ ] Core operations work without an account.
* [ ] Core operations work offline.
* [ ] Files remain on-device unless the user explicitly chooses functionality requiring upload.
* [ ] Large files do not cause frequent crashes.
* [ ] Temporary files are cleaned.
* [ ] File sharing works.
* [ ] LevelPlay is integrated.
* [ ] Unity Ads is working.
* [ ] Additional mediation network(s) are configured.
* [ ] Ad frequency is controlled.
* [ ] Rewarded ads provide a meaningful benefit.
* [ ] Analytics is working.
* [ ] Crash monitoring is working.
* [ ] Privacy policy is available.
* [ ] Required Play Store declarations are completed.
* [ ] Application passes internal QA.
* [ ] Production AAB is generated.
* [ ] Play Store listing is complete.

---

# 80. Relationship to Root PRD

This document inherits the ecosystem-wide requirements from:

```text
00-root-prd.md
```

The root PRD controls:

* Technology standards
* Shared architecture
* Design system
* Analytics architecture
* Advertising architecture
* Security standards
* Privacy standards
* Development standards
* Release standards

This PRD controls:

* PDF Toolkit functionality
* PDF-specific UX
* PDF processing
* PDF-specific monetization
* PDF-specific analytics
* PDF-specific roadmap

Any conflict should be resolved by updating the root PRD or explicitly documenting an exception in this PRD.

---

# 81. Development Principle

The application should always follow this principle:

> **Simple for the user, modular for the developer, private by default, and profitable without compromising usability.**

The first version should not try to be the most feature-rich PDF application.

It should aim to be:

**Fast + Simple + Reliable + Useful + Privacy-friendly.**