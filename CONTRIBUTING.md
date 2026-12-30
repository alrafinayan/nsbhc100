# Contributing to NSH 100

বাংলা বা ইংরেজিতে সমস্যা জানাতে পারেন। কারও ফোন নম্বর, ছবি, পাসের QR কোড বা নিবন্ধনের তথ্য প্রকাশ করবেন না।

## Report a problem

Search [existing issues](https://github.com/alrafinayan/nsbhc100/issues) first. Include the page path, language, browser, device and steps to reproduce. Use invented examples. For a private account or registration problem, contact the organisers through the site's contact page.

## Make a change

1. Fork the repository and create a branch from main. Follow the [local setup](README.md#getting-started).
2. Keep the change focused. For text changes, update matching keys in both languages in [translations.ts](src/lib/translations.ts).
3. Run `node --test tests/translations.test.mjs` with Node.js 24. This checks for missing keys and blank messages. Read both versions for meaning and spelling.
4. For web changes, run `npm run lint` and `npm run build`. Check the affected page in Bangla and English on a narrow screen and a desktop. Check keyboard navigation and long labels.
5. In your pull request, describe what changed and how you tested it. List any checks you could not run. Use synthetic data in screenshots and remove identifying details.

## Reusing the project

The [MIT license](LICENSE) covers the project source code. Supply your own branding, event text, photographs and test data when adapting the site for another school.
