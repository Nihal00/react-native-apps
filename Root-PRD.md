Root PRD — Mobile Utility Apps Ecosystem

Document Version: 1.0
Status: Approved for Development
Platform: Android-first, iOS-ready
Primary Framework: React Native + TypeScript
Monetization: Unity LevelPlay Mediation
Initial Ad Networks: Unity Ads, AppLovin, and additional supported networks
First Product: PDF Toolkit
Future Products: Image Toolkit, AI Resume Builder, Expense Tracker, AI Interview Assistant, and other utility applications

1. Product Vision

Build a portfolio of high-quality, lightweight, useful mobile utility applications that can be independently published on the Google Play Store and monetized primarily through advertising, with optional premium features/subscriptions where appropriate.

The applications will share a common technical and design foundation while remaining independently deployable products.

The ecosystem should allow the development team to:

Build one reusable mobile foundation.
Launch multiple independent applications.
Reuse common components and infrastructure.
Reuse the monetization system.
Reuse analytics and crash reporting.
Maintain consistent UX quality.
Reduce development time for subsequent applications.
Experiment with different app categories.
Scale successful applications independently.
Add premium monetization later without redesigning the architecture.
2. Core Business Objective

The primary business objective is to create a portfolio of mobile applications capable of generating recurring revenue through advertising.

Secondary revenue sources may include:

Premium subscriptions.
One-time purchases.
Ad removal.
Feature unlocks.
AI credits.
Cloud storage upgrades.
Premium processing.

The business should not depend entirely on a single application or advertising network.

3. Product Portfolio Strategy

The ecosystem will consist of multiple independent applications.

Initial planned portfolio:

Mobile Utility Apps
│
├── PDF Toolkit
│
├── Image Toolkit
│
├── AI Resume Builder
│
├── Expense Tracker
│
├── AI Interview Assistant
│
├── Document Scanner
│
├── OCR / Text Scanner
│
└── Future Utility Apps

Each application should solve a clear user problem.

Applications should not be created merely to increase the number of Play Store listings.

Every application must provide meaningful functionality and maintain sufficient quality to comply with Google Play policies.

4. Product Family Architecture

The ecosystem is divided into four major layers.

┌───────────────────────────────────────────┐
│              Mobile Applications         │
│                                           │
│ PDF Toolkit │ Image Toolkit │ Resume App │
└─────────────────────┬─────────────────────┘
                      │
┌─────────────────────▼─────────────────────┐
│            Shared Mobile Foundation       │
│                                           │
│ UI Components                             │
│ Navigation                                │
│ Theme                                     │
│ Storage                                   │
│ Analytics                                 │
│ Ads / Mediation                            │
│ Error Handling                            │
│ Networking                                │
│ Permissions                               │
│ Privacy                                   │
└─────────────────────┬─────────────────────┘
                      │
┌─────────────────────▼─────────────────────┐
│              Backend Services             │
│                                           │
│ APIs │ Database │ Authentication │ AI     │
└─────────────────────┬─────────────────────┘
                      │
┌─────────────────────▼─────────────────────┐
│           External Services               │
│                                           │
│ LevelPlay │ AppLovin │ Unity Ads          │
│ AI APIs   │ Storage   │ Analytics         │
└───────────────────────────────────────────┘
5. Technology Stack
5.1 Mobile Application

Primary:

React Native
TypeScript

React Native is selected because it aligns with the team's existing React/TypeScript expertise and allows Android-first development while keeping iOS support possible later.

6. React Native Architecture

The application architecture should follow a modular structure.

Recommended:

src/
│
├── app/
│   ├── navigation/
│   ├── providers/
│   └── config/
│
├── components/
│   ├── common/
│   ├── buttons/
│   ├── cards/
│   ├── dialogs/
│   └── loading/
│
├── features/
│   └── <feature-name>/
│       ├── components/
│       ├── screens/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       └── utils/
│
├── services/
│   ├── ads/
│   ├── analytics/
│   ├── api/
│   ├── storage/
│   └── permissions/
│
├── theme/
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   └── index.ts
│
├── utils/
│
├── types/
│
└── assets/
7. Shared Foundation

The following capabilities should be treated as reusable ecosystem modules.

7.1 UI System

Shared components:

Button
IconButton
TextInput
SearchInput
Card
Bottom Sheet
Modal
Dialog
Toast
Snackbar
Progress indicator
Loading skeleton
Empty state
Error state
Confirmation dialog
File picker
Image picker
Settings item
Premium badge
Ad container
8. Design System

All applications should use a common design system while allowing product-specific branding.

The design system should define:

Colors
Typography
Spacing
Border radius
Shadows
Icons
Button styles
Cards
Forms
Navigation
Empty states
Error states
Loading states
Accessibility rules

Each app may have its own:

Primary brand color
Logo
App icon
Illustration style
Marketing identity

But the interaction patterns should remain consistent.

9. Theme Architecture

Support:

Light mode
Dark mode
System mode

Example:

Theme
│
├── Colors
├── Typography
├── Spacing
├── Radius
├── Shadows
└── Components

Theme values should not be hardcoded inside individual screens.

10. Navigation

Use a consistent navigation architecture.

Recommended structure:

Root Navigation
│
├── Onboarding
│
├── Main App
│   ├── Home
│   ├── Feature
│   ├── History
│   └── Settings
│
└── Premium

Not every application needs all navigation sections.

11. State Management

State management should remain lightweight.

Recommended hierarchy:

Local state

Use React state for:

Form values
Temporary UI state
Modal visibility
Loading state
Shared application state

Use a lightweight state management solution when necessary.

Candidates:

Zustand
Redux Toolkit

Default preference:

Zustand

Avoid global state unless multiple features actually require it.

12. Local Storage

Applications should prioritize local-first functionality where possible.

Potential technology:

AsyncStorage
MMKV
SQLite

Use local storage for:

User preferences
Recent files
App settings
History
Onboarding state
Feature configuration
Cached data

Sensitive data must not be stored insecurely.

13. Backend Architecture

Not every application requires a backend.

Use a backend only when functionality requires:

User accounts
Cloud synchronization
AI processing
Server-side processing
Payments
Subscription management
Remote configuration
Cloud storage
Cross-device synchronization

Recommended backend options:

Primary

Node.js + TypeScript

Alternative

FastAPI + Python

FastAPI is particularly suitable for AI/ML-related services.

14. Database

Preferred:

PostgreSQL

Potential managed solutions:

Supabase
Neon
Railway
Managed PostgreSQL

Database should be introduced only when required.

Simple offline applications should not unnecessarily depend on a backend.

15. Authentication

Authentication should be optional unless required by the product.

Potential solutions:

Supabase Auth
Firebase Authentication
Custom authentication

Anonymous usage should be supported wherever possible.

Users should not be forced to create accounts simply to use basic utilities.

16. Advertising Architecture

Primary advertising platform:

Unity LevelPlay

LevelPlay will act as the mediation layer.

Initial network strategy:

                    LevelPlay
                       │
       ┌───────────────┼────────────────┐
       │               │                │
   Unity Ads       AppLovin       Other Networks
       │               │                │
       └───────────────┼────────────────┘
                       │
                    Ad User

Additional networks may be introduced based on:

eCPM
Fill rate
Country performance
Ad quality
Reliability
Policy compliance
Revenue
17. Supported Ad Formats

The ecosystem should support:

Banner
Interstitial
Rewarded
App-open where appropriate
Native ads where supported by the selected mediation configuration

Ad formats should be abstracted behind an internal advertising service.

Example:

AdService
│
├── initialize()
├── showBanner()
├── hideBanner()
├── showInterstitial()
├── showRewarded()
├── preloadInterstitial()
└── preloadRewarded()

Individual features should never directly depend on the LevelPlay SDK.

Instead:

Feature
   ↓
AdService
   ↓
LevelPlay
   ↓
Ad Networks

This makes it possible to replace or add ad networks later.

18. Advertising Principles

Ads must never compromise the core user experience.

Rules:

Do not show ads immediately after app launch unless appropriate.
Do not repeatedly interrupt the same workflow.
Interstitial ads should appear only at natural transitions.
Rewarded ads should provide a clear user benefit.
Users should understand what they receive for watching a rewarded ad.
Avoid accidental clicks.
Do not place ads next to buttons in a misleading way.
Respect applicable consent/privacy requirements.
Use test ads during development.
Monitor invalid traffic and abnormal ad activity.
19. Rewarded Ad Strategy

Rewarded ads should be one of the major monetization mechanisms.

Example:

Free user
    ↓
Uses premium-ish feature
    ↓
"Watch an ad to continue"
    ↓
Rewarded advertisement
    ↓
Feature unlocked

Possible rewards:

Additional conversion
Additional PDF processing
Additional AI generation
Remove temporary limitation
Unlock advanced operation once
Additional export
Extra daily usage
20. Premium Monetization

Advertising should not be the only monetization mechanism.

Future premium options:

FREE
├── Ads
├── Usage limits
└── Basic features

PREMIUM
├── No ads
├── Unlimited features
├── Advanced features
└── Priority processing

For AI applications:

FREE
├── Limited AI credits
└── Rewarded ads for additional credits

PREMIUM
├── Larger AI quota
├── No ads
└── Advanced AI features
21. Analytics

Every application should have analytics from the beginning.

Track:

Acquisition
Install
First launch
Source
Country
Engagement
Daily active users
Monthly active users
Sessions
Session duration
Feature usage
Returning users
Monetization
Ad impressions
Rewarded completions
Interstitial impressions
Revenue
eCPM
Fill rate
ARPDAU
Product
Feature usage
Errors
Conversion success
File processing failures
User drop-off
22. Analytics Abstraction

Applications should use an internal analytics service.

AnalyticsService
│
├── trackAppOpened()
├── trackFeatureUsed()
├── trackFileProcessed()
├── trackAdShown()
├── trackRewardCompleted()
├── trackPurchase()
└── trackError()

This avoids coupling product code directly to a specific analytics provider.

23. Crash Reporting

Every production application must have crash/error monitoring.

Recommended:

Sentry

Track:

JavaScript exceptions
Native crashes where supported
API errors
Feature failures
Performance problems

Sensitive user data must not be sent to analytics or crash reporting services unnecessarily.

24. Privacy

Privacy must be considered from the beginning.

Each application should have:

Privacy Policy
Terms of Use where appropriate
Consent mechanism where required
Data collection disclosure
Advertising disclosure
Data deletion mechanism where applicable
Account deletion where accounts are supported

Do not collect data that isn't required.

25. Permission Strategy

Request the minimum permissions necessary.

Examples:

PDF app:

File access
    ↓
Only when user selects a file

Camera:

Camera permission
    ↓
Only when scanner feature is opened

Avoid requesting all permissions during onboarding.

Permissions should be contextual.

26. Security

Security requirements:

HTTPS only
Secure API communication
No API secrets inside the mobile application
Environment-specific configuration
Secure token storage
Input validation
Backend authorization
Rate limiting
Abuse prevention
Dependency updates

AI API keys must never be embedded directly into the React Native application.

27. Environment Strategy

Maintain:

Development
     ↓
Staging
     ↓
Production

Environment-specific configuration:

.env.development
.env.staging
.env.production

Never commit production secrets into Git.

28. Application Configuration

Every app must have its own configuration.

Example:

AppConfig
│
├── App Name
├── Bundle ID
├── Package Name
├── Version
├── Environment
├── Analytics ID
├── LevelPlay App ID
├── Ad Unit IDs
├── API URL
└── Feature Flags
29. Independent Application Identity

Although applications share the foundation, every application must have its own:

Application ID
Package name
App icon
Name
Branding
Store listing
Privacy policy association
Analytics configuration
Ad configuration
Versioning
Release pipeline

Example:

com.company.pdftoolkit

com.company.imagetoolkit

com.company.resumeai

com.company.expensetracker
30. Shared Code vs App-Specific Code
Shared
UI components
Theme
Navigation primitives
Analytics
Ads
Storage
Networking
Permissions
Error handling
Logging
Configuration
Privacy helpers
App-specific
Business logic
Feature screens
Domain models
Processing algorithms
Product-specific APIs
Product-specific onboarding
Product-specific branding
31. Recommended Repository Strategy

Initially:

mobile-utility-platform/
│
├── README.md
├── 00-root-prd.md
│
├── apps/
│   ├── pdf-toolkit/
│   ├── image-toolkit/
│   ├── resume-ai/
│   └── expense-tracker/
│
├── packages/
│   ├── ui/
│   ├── ads/
│   ├── analytics/
│   ├── storage/
│   ├── networking/
│   ├── permissions/
│   ├── config/
│   └── utilities/
│
├── backend/
│   ├── api/
│   └── services/
│
├── infrastructure/
│
└── docs/

A monorepo can be used to share packages efficiently.

Potential tooling:

Turborepo
pnpm
TypeScript
React Native
32. App Development Lifecycle

Every new application follows:

Idea
 ↓
Market Research
 ↓
Root Architecture Review
 ↓
App PRD
 ↓
UX Design
 ↓
Technical Design
 ↓
MVP Development
 ↓
Internal Testing
 ↓
Closed Testing
 ↓
Production Release
 ↓
Analytics
 ↓
Optimization
 ↓
Monetization Optimization
 ↓
Feature Expansion
33. MVP Philosophy

The first release should be small.

Do not build every possible feature before launch.

For every application:

MVP

Solve the primary problem.

V1.1

Fix usability issues.

V1.2

Add frequently requested features.

V2

Add advanced functionality and monetization improvements.

34. Quality Requirements

Every application must satisfy:

Performance
Fast startup
Smooth navigation
Minimal unnecessary network calls
Efficient memory usage
Efficient file processing
UX
Clear navigation
Minimal onboarding
Clear error messages
Responsive UI
Accessible controls
Reliability
No crashes during common workflows
Graceful failure handling
Retry mechanisms where appropriate
Offline support where practical
35. File Processing Requirements

For applications involving files:

Never overwrite original files without confirmation.
Show processing progress.
Handle large files safely.
Handle insufficient storage.
Handle corrupted files.
Handle unsupported formats.
Provide clear success/failure states.
Clean temporary files.
Avoid uploading files unnecessarily.
36. Offline-First Principle

Whenever possible, utility operations should happen locally.

Example:

Image compression

User Image
    ↓
Device
    ↓
Local Processing
    ↓
Compressed Image

rather than:

User Image
    ↓
Server
    ↓
Processing
    ↓
Download

Local processing provides:

Better privacy
Lower infrastructure costs
Faster processing
Offline functionality
Better scalability

Cloud processing should only be used when technically necessary.

37. AI Feature Principle

AI functionality should be introduced carefully.

AI features must include:

Usage limits
Rate limiting
Cost monitoring
Abuse protection
Error handling
Token optimization
Model selection
Fallback handling

Architecture:

Mobile App
    ↓
Backend API
    ↓
AI Service
    ↓
AI Provider

Never:

Mobile App
    ↓
AI API directly with secret API key
38. Cost Management

Every application must have a cost budget.

Track:

Revenue
   -
Ad Network Fees
   -
Cloud Infrastructure
   -
AI API Costs
   -
Storage
   -
Other Services
   =
Net Revenue

For AI applications, enforce per-user usage limits.

39. Feature Flags

Use feature flags for:

Experimental features
Monetization experiments
New ad placements
Beta functionality
A/B testing
Emergency feature disabling

Example:

featureFlags:
    newPdfCompressor: true
    rewardedConversion: true
    premiumFeature: false
40. Remote Configuration

Where practical, configurable values should be remotely adjustable.

Examples:

Ad frequency
Reward amount
Feature availability
Free usage limit
Premium pricing configuration
Maintenance mode

Do not make critical product behavior completely dependent on remote configuration.

The app should have safe defaults.

41. A/B Testing

Future applications should support controlled experimentation.

Possible experiments:

A:
"Watch Ad to Unlock"

B:
"Watch Ad — Get Free Conversion"

Measure:

CTR
Completion rate
Retention
Revenue
User abandonment

Do not sacrifice user experience purely to increase ad impressions.

42. Play Store Strategy

Each application requires:

Unique app name
App icon
Screenshots
Short description
Full description
Privacy policy
App category
Content rating
Data safety information
Target SDK compliance
App signing
Release configuration

Store listing optimization should include relevant search terms naturally without keyword stuffing.

43. Release Channels

Use:

Local Development
        ↓
Internal Testing
        ↓
Closed Testing
        ↓
Production

Production releases should be staged where appropriate.

44. Versioning

Use semantic-style versioning:

MAJOR.MINOR.PATCH

Example:

1.0.0
1.1.0
1.1.1
2.0.0

Android versionCode must increase with every Play Store release.

45. CI/CD

Future implementation should support automated:

TypeScript checks
Linting
Unit tests
Build
Android APK/AAB generation
Environment configuration
Release builds

Potential tools:

GitHub Actions
Fastlane
EAS where appropriate
Gradle
46. Testing Strategy

Testing levels:

Unit Tests
    ↓
Component Tests
    ↓
Integration Tests
    ↓
Device Testing
    ↓
Internal Testing
    ↓
Closed Testing
    ↓
Production

Important test scenarios:

First launch
Returning user
Offline mode
Poor network
Large files
Permission denial
Permission acceptance
Ad unavailable
Rewarded ad failure
Interstitial unavailable
App restart
Background/foreground
Low storage
Dark mode
Different screen sizes
47. Ad Failure Handling

The application must work even when ads fail.

Example:

Request Ad
    │
    ├── Ad Available
    │      ↓
    │    Show Ad
    │
    └── Ad Unavailable
           ↓
      Continue workflow

Never make the core functionality completely dependent on ad availability unless the product explicitly requires it.

48. Error Handling

Every feature should have:

Loading
   ↓
Success
   │
   └── Error
        ├── Retry
        ├── Cancel
        └── Help

Error messages should be human-readable.

Avoid exposing technical stack traces to users.

49. Accessibility

Applications should support:

Adequate touch targets
Screen readers where practical
Dynamic text sizing
Sufficient contrast
Clear labels
Avoiding color-only indicators
Accessible dialogs
Accessible icons
50. Internationalization

Initial release:

English

Architecture should remain ready for:

Hindi
Kannada
Spanish
Portuguese
French
German
Other high-value markets

Do not hardcode user-facing strings throughout the application.

51. Localization Structure

Example:

locales/
│
├── en/
│   └── translations.json
│
├── hi/
│   └── translations.json
│
└── kn/
    └── translations.json
52. Monetization KPIs

Primary:

Daily Revenue
Monthly Revenue
ARPDAU
eCPM
Fill Rate
Ad Impressions/User
Reward Completion Rate

Secondary:

DAU
MAU
Retention
Session frequency
Feature usage
53. Product KPIs

Track:

Acquisition
Installs
Store conversion rate
Activation
First feature used
First successful operation
Retention
D1
D7
D30
Engagement
Sessions/user
Features/user
Operations/user
Monetization
Revenue/user
Rewarded ad usage
Premium conversion
54. Revenue Strategy

The ecosystem should follow:

User Acquisition
       ↓
Free Utility
       ↓
Repeated Usage
       ↓
Ad Revenue
       ↓
Premium Conversion
       ↓
Higher LTV

For successful apps:

Free
 ↓
Ads
 ↓
Premium
 ↓
Subscription / One-time Purchase
55. App Portfolio Expansion

New applications should be evaluated based on:

Search demand
Competition
Development complexity
Monetization potential
Repeat usage
Retention potential
Technical feasibility
Operating cost
Policy risk

Score each idea before development.

Example:

Factor	Weight
Demand	25%
Monetization	20%
Competition	15%
Development Cost	15%
Retention	15%
Technical Risk	10%
56. Planned Applications
Application 01
PDF Toolkit

Core functionality:

Image → PDF
PDF → Image
Merge PDF
Split PDF
Compress PDF
Rotate PDF
Extract pages
PDF viewer
PDF sharing

Future:

OCR
Password protection
Watermark
Sign PDF
Cloud sync
57. Application 02
Image Toolkit

Potential features:

Image compression
Image resizing
Image conversion
Batch processing
JPG/PNG/WebP
Crop
Rotate
Image → PDF
Basic editing

Future:

Background removal
AI enhancement
OCR
58. Application 03
AI Resume Builder

Features:

Resume builder
AI professional summary
AI job-description matching
Cover letter generation
Resume improvement
ATS optimization
Multiple resume versions
PDF export

Monetization:

Ads
Rewarded AI generations
Premium subscription
AI credits
59. Application 04
Expense Tracker

Features:

Add expenses
Categories
Budgets
Monthly reports
Charts
Recurring expenses
Export
Offline storage

Future:

Cloud sync
AI expense analysis
Receipt scanning
Bank integration where feasible
60. Application 05
AI Interview Assistant

Potential features:

Interview questions
Role-specific questions
MCQs
Coding questions
AI explanations
Mock interviews
Interview scoring
Progress tracking

Potential target categories:

React
JavaScript
TypeScript
Node.js
Python
Java
General software engineering
61. App-Specific PRD Structure

Every application must have its own PRD.

Example:

apps/
│
├── 01-pdf-toolkit/
│   └── PRD.md
│
├── 02-image-toolkit/
│   └── PRD.md
│
├── 03-ai-resume-builder/
│   └── PRD.md
│
└── 04-expense-tracker/
    └── PRD.md

Each application PRD must contain:

1. Product Overview
2. Problem Statement
3. Goals
4. Non-Goals
5. Target Users
6. User Personas
7. User Stories
8. Feature Requirements
9. UX Requirements
10. Technical Requirements
11. Architecture
12. Data Model
13. API Requirements
14. Advertising Strategy
15. Monetization
16. Analytics
17. Privacy
18. Security
19. Performance
20. Testing
21. MVP Scope
22. Future Scope
23. KPIs
24. Release Plan
62. Shared Development Rules

Every developer working on the ecosystem must follow:

TypeScript strict mode.
Reusable components over duplication.
No hardcoded API secrets.
No direct ad SDK calls from feature code.
No unnecessary global state.
No unnecessary backend dependency.
Handle offline scenarios.
Handle ad failures.
Log production errors safely.
Follow accessibility standards.
Follow Play Store policies.
Keep dependencies updated.
Write tests for important business logic.
Avoid unnecessary third-party packages.
Document reusable modules.
63. Definition of Done

A feature is considered complete only when:

UI implemented
Business logic implemented
Loading state implemented
Error state implemented
Empty state implemented where applicable
Offline behavior considered
Permissions handled
Analytics events added
Ads integrated where required
Unit tests added where appropriate
Device tested
Performance reviewed
Accessibility reviewed
Privacy implications reviewed
64. Definition of Done — App Release

An application is production-ready when:

MVP functionality works
No critical crashes
Core flows tested
Ads tested
Rewarded ads tested
Ad failure handled
Analytics verified
Privacy policy published
Play Store metadata completed
App signing configured
Production configuration verified
Release AAB generated
Internal testing completed
Closed testing completed where required
Production release approved
65. Development Priorities

The ecosystem should be built in this order:

Phase 1
│
├── React Native foundation
├── TypeScript configuration
├── Navigation
├── Design system
├── Storage
├── Analytics
├── Crash reporting
├── Ads abstraction
└── LevelPlay integration
        ↓
Phase 2
│
└── PDF Toolkit
        ↓
Phase 3
│
└── Image Toolkit
        ↓
Phase 4
│
└── AI Resume Builder
        ↓
Phase 5
│
└── Additional apps
66. Initial Technical Milestone

Before building the PDF Toolkit features, create a reusable foundation capable of demonstrating:

App Launch
    ↓
Home Screen
    ↓
Theme
    ↓
Navigation
    ↓
Local Storage
    ↓
Analytics
    ↓
Crash Reporting
    ↓
LevelPlay Initialization
    ↓
Test Banner
    ↓
Test Interstitial
    ↓
Test Rewarded Ad

Only after this foundation is stable should product-specific development begin.

67. PDF Toolkit Development Milestone

The first application should follow:

Milestone 1
Project Setup

        ↓

Milestone 2
Shared Foundation

        ↓

Milestone 3
File Picker

        ↓

Milestone 4
Image → PDF

        ↓

Milestone 5
PDF → Image

        ↓

Milestone 6
Merge PDF

        ↓

Milestone 7
Split PDF

        ↓

Milestone 8
Compress PDF

        ↓

Milestone 9
History

        ↓

Milestone 10
Ads

        ↓

Milestone 11
Analytics

        ↓

Milestone 12
Testing

        ↓

Milestone 13
Play Store Release
68. Long-Term Vision

The long-term objective is not to build one application.

It is to create a repeatable mobile product engine.

                   MOBILE APP PLATFORM
                           │
           ┌───────────────┼────────────────┐
           │               │                │
       Utility          Productivity       AI
           │               │                │
     ┌─────┼─────┐     ┌───┼────┐       ┌──┼────┐
     │     │     │     │        │       │       │
    PDF  Image  OCR  Expense  Jobs   Resume  Interview

Each application should benefit from the infrastructure developed for previous applications.

The goal is:

Build once, reuse everywhere, launch independently, measure independently, and scale the winners.

69. Final Product Architecture

The final ecosystem should look approximately like:

                         PLAY STORE
                             │
              ┌──────────────┼──────────────┐
              │              │              │
         PDF Toolkit    Image Toolkit    Resume AI
              │              │              │
              └──────────────┼──────────────┘
                             │
                    SHARED RN FOUNDATION
                             │
       ┌─────────┬───────────┼───────────┬─────────┐
       │         │           │           │         │
      UI       Ads       Analytics     Storage   Network
       │         │           │           │         │
       └─────────┴───────────┼───────────┴─────────┘
                             │
                      UNITY LEVELPLAY
                             │
            ┌────────────────┼────────────────┐
            │                │                │
        Unity Ads        AppLovin        Other Networks
                             │
                             ▼
                          REVENUE
70. Initial Project Decision

The following decisions are considered the baseline for the ecosystem:

Area	Decision
Mobile framework	React Native
Language	TypeScript
Primary platform	Android
Future platform	iOS
Architecture	Modular
Repository	Monorepo
Shared packages	Yes
State management	Zustand where needed
Backend	Only when required
Primary DB	PostgreSQL
Local storage	MMKV / SQLite as appropriate
Authentication	Only when required
Ads	Unity LevelPlay
Primary ad network	Unity Ads
Additional networks	AppLovin + others
Analytics	Abstracted analytics service
Crash reporting	Sentry
AI backend	FastAPI or Node.js
CI/CD	GitHub Actions
First application	PDF Toolkit
Second application	Image Toolkit
Third application	AI Resume Builder
Primary revenue	Advertising
Secondary revenue	Premium/subscriptions/credits
71. Root PRD Success Criteria

The ecosystem will be considered successful when:

Technical
A new application can be started from the shared foundation quickly.
Common functionality does not need to be rewritten.
Ads can be configured independently per application.
Analytics can be configured independently.
Applications can be built and released independently.
Product
Applications provide genuine utility.
Applications achieve positive user retention.
Applications maintain good performance.
Applications maintain strong Play Store ratings.
Business
At least one application achieves consistent revenue.
Multiple applications diversify revenue.
Ad revenue exceeds infrastructure costs.
Successful applications gain premium monetization options.
The portfolio becomes progressively more profitable as additional applications are launched.