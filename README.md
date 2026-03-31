Submitted by: Duban Correa

Veni Vici! is a cat discovery application that allows users to explore various cat breeds from around the world. By leveraging The Cat API, users can fetch random feline friends while maintaining a "Ban List" to filter out specific breeds, origins, or attributes they no longer wish to see.

Time spent: 4 hours spent in total

Required Features
The following required functionality is completed:

[x] API Fetch Button: Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data.

[x] Consistent Attributes: The type of attribute displayed for each image is consistent across API calls (Breed, Origin, Weight, and Life Span).

[x] Single Item Display: Only one item/data from the API call response is viewable at a time.

[x] Image Per Call: At least one image is displayed per API call that matches the displayed attributes.

[x] Randomness: API call response results appear random to the user.

[x] Clickable Attributes: At least one attribute for each API result is clickable to be added to a ban list.

[x] Ban List Management: Clicking on a clickable attribute adds it to the ban list; clicking an item in the ban list removes it.

[x] Functional Filtering: Attributes on the ban list prevent further images/API results with that attribute from being displayed.

The following stretch features are implemented:

[x] Multiple Clickable Attributes: Multiple types of attributes (Breed, Origin, etc.) are clickable and can be added to the ban list.

[x] Session History: Users can see a stored history of their previously displayed results from the current session in a dedicated side panel.

Video Walkthrough
Here's a walkthrough of implemented required features:

<img src='public/walkCats.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ScreenToGif (Windows)

Notes
The most significant challenge in this project was implementing the recursive filtering logic for the ban list. Since the API returns a random result, I had to ensure that if a "banned" cat was fetched, the application would automatically trigger a new fetch request without user intervention until a valid, non-banned result was found. Additionally, managing the state for the history side panel while maintaining a clean, responsive "Dark Mode" UI required careful CSS grid and flexbox planning.

License
Copyright 2026 Duban Correa

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

[http://www.apache.org/licenses/LICENSE-2.0](http://www.apache.org/licenses/LICENSE-2.0)
Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.