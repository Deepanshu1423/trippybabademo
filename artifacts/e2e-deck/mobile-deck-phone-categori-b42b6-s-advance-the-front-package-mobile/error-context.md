# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mobile-deck.spec.ts >> phone categories fit one row and both swipe directions advance the front package
- Location: tests\e2e\mobile-deck.spec.ts:19:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - generic [ref=e4]:
    - text: Extraordinary places. Thoughtfully curated.
    - link "Discover the winter collection" [ref=e5] [cursor=pointer]:
      - /url: /upcoming-trips
  - banner [ref=e6]:
    - generic [ref=e7]:
      - link "TrippyBaba home" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Trippy Baba - Pay less travel more" [ref=e10]
      - generic [ref=e11]:
        - switch "Dark theme" [ref=e12] [cursor=pointer]
        - button "Open navigation" [ref=e26] [cursor=pointer]
  - main [ref=e28]:
    - generic [ref=e30]:
      - region "Featured travel destinations" [ref=e31]:
        - img "Illustrative artwork of a backpacker overlooking Himalayan peaks at sunrise" [ref=e33]
        - generic [ref=e35]:
          - generic [ref=e36]:
            - generic [ref=e37]: EXPLORE MORE. SPEND LESS.
            - heading [level=1] [ref=e39]:
              - text: Book your trip to
              - link "Kashmir" [ref=e41] [cursor=pointer]:
                - /url: /destinations/kashmir
            - paragraph [ref=e42]: Wander. Connect. Come alive.
            - paragraph [ref=e43]: Big adventures. Good company. Prices that feel right. Find your next story with TrippyBaba.
            - generic [ref=e44]:
              - generic [ref=e45]:
                - generic [ref=e49]: Destination
                - combobox "Destination" [ref=e50]
                - button "Find My Trip" [ref=e51] [cursor=pointer]
              - generic [ref=e55]:
                - generic [ref=e56]:
                  - generic [ref=e59]: Travel month
                  - combobox "Travel month" [ref=e60] [cursor=pointer]:
                    - option "Any month" [selected]
                    - option "January"
                    - option "February"
                    - option "March"
                    - option "April"
                    - option "May"
                    - option "June"
                    - option "July"
                    - option "August"
                    - option "September"
                    - option "October"
                    - option "November"
                    - option "December"
                - generic [ref=e61]:
                  - generic [ref=e63]: Trip category
                  - combobox "Trip category" [ref=e64] [cursor=pointer]:
                    - option "Every travel style" [selected]
                    - option "Backpacking Trips"
                    - option "International Trips"
                    - option "Domestic Trips"
                    - option "Weekend Getaways"
                    - option "Himalayan Treks"
                    - option "Road Trips"
                    - option "Honeymoon Packages"
                    - option "All Girls Trips"
                    - option "Customized Tours"
            - generic [ref=e65]:
              - generic [ref=e66]:
                - button "Show Kashmir" [pressed] [ref=e67] [cursor=pointer]
                - button "Show Himachal" [ref=e68] [cursor=pointer]
                - button "Show Bali" [ref=e69] [cursor=pointer]
                - button "Show Thailand" [ref=e70] [cursor=pointer]
              - button "Previous destination" [ref=e71] [cursor=pointer]
              - button "Next destination" [ref=e74] [cursor=pointer]
              - button "Pause destination slideshow" [ref=e77] [cursor=pointer]
              - generic [ref=e81]: Illustrative travel imagery
          - generic [ref=e82]:
            - generic [ref=e87]:
              - strong [ref=e88]: "24"
              - generic [ref=e89]: Sample adventures
            - generic [ref=e94]:
              - strong [ref=e95]: "18"
              - generic [ref=e96]: Destinations to discover
            - generic [ref=e100]:
              - strong [ref=e101]: "9"
              - generic [ref=e102]: Ways to get away
            - generic [ref=e106]:
              - strong [ref=e107]: Your pace
              - generic [ref=e108]: Trips made around you
      - region "Discover travel categories" [ref=e109]:
        - generic [ref=e110]:
          - link "Winter escapes" [ref=e111] [cursor=pointer]:
            - /url: /packages?month=December
            - img "Winter adventures" [ref=e113]
          - link "Backpacking Trips" [ref=e120] [cursor=pointer]:
            - /url: /packages?category=Backpacking%20Trips
            - img "Backpacking Trips" [ref=e122]
            - generic [ref=e123]: Backpacking
          - link "International Trips" [ref=e124] [cursor=pointer]:
            - /url: /packages?category=International%20Trips
            - img "International Trips" [ref=e126]
            - generic [ref=e127]: International
          - link "Domestic Trips" [ref=e128] [cursor=pointer]:
            - /url: /packages?category=Domestic%20Trips
            - img "Domestic Trips" [ref=e130]
            - generic [ref=e131]: Domestic
          - link "Weekend Getaways" [ref=e132] [cursor=pointer]:
            - /url: /packages?category=Weekend%20Getaways
            - img "Weekend Getaways" [ref=e134]
            - generic [ref=e135]: Weekend escapes
          - link "Himalayan Treks" [ref=e136] [cursor=pointer]:
            - /url: /packages?category=Himalayan%20Treks
            - img "Himalayan Treks" [ref=e138]
            - generic [ref=e139]: Himalayan treks
          - link "Road Trips" [ref=e140] [cursor=pointer]:
            - /url: /packages?category=Road%20Trips
            - img "Road Trips" [ref=e142]
            - generic [ref=e143]: Road trips
          - link "Honeymoon Packages" [ref=e144] [cursor=pointer]:
            - /url: /packages?category=Honeymoon%20Packages
            - img "Honeymoon Packages" [ref=e146]
            - generic [ref=e147]: Honeymoon
          - link "All Girls Trips" [ref=e148] [cursor=pointer]:
            - /url: /packages?category=All%20Girls%20Trips
            - img "All Girls Trips" [ref=e150]
            - generic [ref=e151]: All girls trips
          - link "Customized Tours" [ref=e152] [cursor=pointer]:
            - /url: /customized-trips
            - img "Customized Tours" [ref=e154]
            - generic [ref=e155]: Just your way
      - generic [ref=e156]:
        - generic [ref=e158]:
          - generic [ref=e159]: MAKE THE HOLIDAYS A LITTLE MORE YOU
          - heading "Christmas & New Year escapes" [level=2] [ref=e162]
        - tablist "Christmas & New Year escapes categories" [ref=e163]:
          - tab "North India" [selected] [ref=e164] [cursor=pointer]
          - tab "International" [ref=e165] [cursor=pointer]
          - tab "North East" [ref=e166] [cursor=pointer]
          - tab "South India" [ref=e167] [cursor=pointer]
        - generic [ref=e168]:
          - region "Christmas & New Year escapes cards" [ref=e169]:
            - article [ref=e171]:
              - img "Kashmir illustrative travel photography" [ref=e172]
              - 'link "Explore Kashmir: A Little Piece of Paradise" [ref=e174] [cursor=pointer]':
                - /url: /packages/kashmir-a-little-piece-of-paradise
              - generic [ref=e175]: Winter collection
              - 'button "Save Kashmir: A Little Piece of Paradise to wishlist" [ref=e176] [cursor=pointer]'
              - generic [aria-hidden]:
                - generic: A SEASON TO REMEMBER
                - strong: Kashmir
                - emphasis: a little closer to paradise
              - generic [ref=e179]:
                - heading [level=3] [ref=e180]:
                  - 'link "Kashmir: A Little Piece of Paradise" [ref=e181] [cursor=pointer]':
                    - /url: /packages/kashmir-a-little-piece-of-paradise
                - generic [ref=e182]: Srinagar to Pahalgam
                - generic [ref=e186]:
                  - generic [ref=e187]: 5N / 6D
                  - generic [ref=e191]: Nov – Apr
                - generic [ref=e194]:
                  - generic [ref=e195]:
                    - deletion [ref=e196]: ₹19,999
                    - strong [ref=e197]: ₹15,999 / person
                  - generic [ref=e198]: Save₹4,000
                - generic [ref=e199]:
                  - link "View Trip" [ref=e200] [cursor=pointer]:
                    - /url: /packages/kashmir-a-little-piece-of-paradise
                  - button "Get a Quote" [ref=e201] [cursor=pointer]
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/manali-kasol-mountain-calling
                - generic: Winter collection
                - button
                - generic [aria-hidden]:
                  - generic: A SEASON TO REMEMBER
                  - strong: Himachal
                  - emphasis: follow the mountain calling
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/manali-kasol-mountain-calling
                      - text: "Manali & Kasol: Mountain Calling"
                  - generic: Delhi to Kasol
                  - generic:
                    - generic: 5N / 6D
                    - generic: Nov – Apr
                  - generic:
                    - generic:
                      - deletion: ₹12,999
                      - strong: ₹8,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/manali-kasol-mountain-calling
                      - text: View Trip
                    - button: Get a Quote
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/rajasthan-colours-of-the-desert
                - generic: Winter collection
                - button
                - generic [aria-hidden]:
                  - generic: A SEASON TO REMEMBER
                  - strong: Rajasthan
                  - emphasis: a thousand colourful stories
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/rajasthan-colours-of-the-desert
                      - text: "Rajasthan: Colours of the Desert"
                  - generic: Jaipur to Jaisalmer
                  - generic:
                    - generic: 6N / 7D
                    - generic: Nov – Apr
                  - generic:
                    - generic:
                      - deletion: ₹20,999
                      - strong: ₹16,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/rajasthan-colours-of-the-desert
                      - text: View Trip
                    - button: Get a Quote
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/rishikesh-a-riverside-weekend
                - generic: Winter collection
                - button
                - generic [aria-hidden]:
                  - generic: A SEASON TO REMEMBER
                  - strong: Uttarakhand
                  - emphasis: leave the everyday behind
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/rishikesh-a-riverside-weekend
                      - text: "Rishikesh: A Riverside Weekend"
                  - generic: Delhi to Delhi
                  - generic:
                    - generic: 2N / 3D
                    - generic: Nov – Apr
                  - generic:
                    - generic:
                      - deletion: ₹9,999
                      - strong: ₹5,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/rishikesh-a-riverside-weekend
                      - text: View Trip
                    - button: Get a Quote
          - generic [ref=e202]:
            - button "Previous Christmas & New Year escapes" [ref=e203] [cursor=pointer]
            - generic [ref=e206]:
              - status [ref=e207]: 1 / 4
              - generic [ref=e208]: Swipe either way
            - button "Next Christmas & New Year escapes" [ref=e214] [cursor=pointer]
        - generic [ref=e217]:
          - paragraph [ref=e218]: Illustrative art & photography · Sample prices and departures
          - generic [ref=e219]:
            - button "Show Christmas & New Year escapes page 1" [pressed] [ref=e220] [cursor=pointer]
            - button "Show Christmas & New Year escapes page 2" [ref=e221] [cursor=pointer]
            - button "Show Christmas & New Year escapes page 3" [ref=e222] [cursor=pointer]
            - button "Show Christmas & New Year escapes page 4" [ref=e223] [cursor=pointer]
          - link "View all trips" [ref=e224] [cursor=pointer]:
            - /url: /packages?month=December
      - region "Seasonal travel offers" [ref=e225]:
        - generic [ref=e226]:
          - img "Original winter campaign artwork with snowy Himalayan scenery and hikers" [ref=e227]
          - generic [ref=e229]:
            - generic [ref=e230]: CHRISTMAS & NEW YEAR COLLECTION
            - heading [level=2] [ref=e236]:
              - text: Make this winter
              - emphasis [ref=e237]: one to remember.
            - paragraph [ref=e238]: Snowy trails. Cosy stays. A brand-new kind of New Year.
            - generic [ref=e239]:
              - link "Explore winter trips" [ref=e240] [cursor=pointer]:
                - /url: /packages?month=December
              - generic [ref=e241]:
                - text: Sample trips from
                - strong [ref=e242]: ₹5,999
        - generic [ref=e243]:
          - button "Show winter campaign" [pressed] [ref=e244] [cursor=pointer]
          - button "Show tropical campaign" [ref=e245] [cursor=pointer]
      - generic [ref=e246]:
        - generic [ref=e248]:
          - generic [ref=e249]: PICK A DATE. MAKE A MEMORY.
          - heading "Upcoming Trips" [level=2] [ref=e252]
        - tablist "Upcoming Trips categories" [ref=e253]:
          - tab "Domestic" [selected] [ref=e254] [cursor=pointer]
          - tab "International" [ref=e255] [cursor=pointer]
        - generic "Filter departure month" [ref=e256]:
          - button "All Months" [pressed] [ref=e257] [cursor=pointer]
          - button "Nov" [ref=e258] [cursor=pointer]
          - button "Dec" [ref=e259] [cursor=pointer]
          - button "Jan" [ref=e260] [cursor=pointer]
          - button "Feb" [ref=e261] [cursor=pointer]
          - button "Mar" [ref=e262] [cursor=pointer]
          - button "Apr" [ref=e263] [cursor=pointer]
          - button "May" [ref=e264] [cursor=pointer]
          - button "Jun" [ref=e265] [cursor=pointer]
          - button "Sep" [ref=e266] [cursor=pointer]
          - button "Oct" [ref=e267] [cursor=pointer]
        - generic [ref=e268]:
          - region "Upcoming Trips cards" [ref=e269]:
            - article [ref=e271]:
              - img "Kashmir illustrative travel photography" [ref=e272]
              - 'link "Explore Kashmir: A Little Piece of Paradise" [ref=e274] [cursor=pointer]':
                - /url: /packages/kashmir-a-little-piece-of-paradise
              - generic [ref=e275]: Bestseller
              - 'button "Save Kashmir: A Little Piece of Paradise to wishlist" [ref=e276] [cursor=pointer]'
              - generic [aria-hidden]:
                - generic: FIND YOUR TRIPPY SIDE
                - strong: Kashmir
                - emphasis: a little closer to paradise
              - generic [ref=e279]:
                - heading [level=3] [ref=e280]:
                  - 'link "Kashmir: A Little Piece of Paradise" [ref=e281] [cursor=pointer]':
                    - /url: /packages/kashmir-a-little-piece-of-paradise
                - generic [ref=e282]: Srinagar to Pahalgam
                - generic [ref=e286]:
                  - generic [ref=e287]: 5N / 6D
                  - generic [ref=e291]: 28 Nov 2026
                - generic [ref=e294]:
                  - generic [ref=e295]:
                    - deletion [ref=e296]: ₹19,999
                    - strong [ref=e297]: ₹15,999 / person
                  - generic [ref=e298]: Save₹4,000
                - generic [ref=e299]:
                  - link "View Trip" [ref=e300] [cursor=pointer]:
                    - /url: /packages/kashmir-a-little-piece-of-paradise
                  - button "Get a Quote" [ref=e301] [cursor=pointer]
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/manali-kasol-mountain-calling
                - generic: Community pick
                - button
                - generic [aria-hidden]:
                  - generic: FIND YOUR TRIPPY SIDE
                  - strong: Himachal
                  - emphasis: follow the mountain calling
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/manali-kasol-mountain-calling
                      - text: "Manali & Kasol: Mountain Calling"
                  - generic: Delhi to Kasol
                  - generic:
                    - generic: 5N / 6D
                    - generic: 28 Nov 2026
                  - generic:
                    - generic:
                      - deletion: ₹12,999
                      - strong: ₹8,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/manali-kasol-mountain-calling
                      - text: View Trip
                    - button: Get a Quote
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/spiti-valley-the-great-escape
                - generic: Curated escape
                - button
                - generic [aria-hidden]:
                  - generic: FIND YOUR TRIPPY SIDE
                  - strong: Spiti Valley
                  - emphasis: take the road less travelled
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/spiti-valley-the-great-escape
                      - text: "Spiti Valley: The Great Escape"
                  - generic: Shimla to Shimla
                  - generic:
                    - generic: 7N / 8D
                    - generic: 13 Mar 2027
                  - generic:
                    - generic:
                      - deletion: ₹22,999
                      - strong: ₹18,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/spiti-valley-the-great-escape
                      - text: View Trip
                    - button: Get a Quote
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/ladakh-roads-to-remember
                - generic: Curated escape
                - button
                - generic [aria-hidden]:
                  - generic: FIND YOUR TRIPPY SIDE
                  - strong: Ladakh
                  - emphasis: where the wild roads lead
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/ladakh-roads-to-remember
                      - text: "Ladakh: Roads to Remember"
                  - generic: Leh to Leh
                  - generic:
                    - generic: 6N / 7D
                    - generic: 13 Mar 2027
                  - generic:
                    - generic:
                      - deletion: ₹26,999
                      - strong: ₹22,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/ladakh-roads-to-remember
                      - text: View Trip
                    - button: Get a Quote
          - generic [ref=e302]:
            - button "Previous Upcoming Trips" [ref=e303] [cursor=pointer]
            - generic [ref=e306]:
              - status [ref=e307]: 1 / 15
              - generic [ref=e308]: Swipe either way
            - button "Next Upcoming Trips" [ref=e314] [cursor=pointer]
        - generic [ref=e317]:
          - paragraph [ref=e318]: Illustrative art & photography · Sample prices and departures
          - generic [ref=e319]:
            - button "Show Upcoming Trips page 1" [pressed] [ref=e320] [cursor=pointer]
            - button "Show Upcoming Trips page 2" [ref=e321] [cursor=pointer]
            - button "Show Upcoming Trips page 3" [ref=e322] [cursor=pointer]
            - button "Show Upcoming Trips page 4" [ref=e323] [cursor=pointer]
            - button "Show Upcoming Trips page 5" [ref=e324] [cursor=pointer]
            - button "Show Upcoming Trips page 6" [ref=e325] [cursor=pointer]
            - button "Show Upcoming Trips page 7" [ref=e326] [cursor=pointer]
            - button "Show Upcoming Trips page 8" [ref=e327] [cursor=pointer]
            - button "Show Upcoming Trips page 9" [ref=e328] [cursor=pointer]
            - button "Show Upcoming Trips page 10" [ref=e329] [cursor=pointer]
            - button "Show Upcoming Trips page 11" [ref=e330] [cursor=pointer]
            - button "Show Upcoming Trips page 12" [ref=e331] [cursor=pointer]
            - button "Show Upcoming Trips page 13" [ref=e332] [cursor=pointer]
            - button "Show Upcoming Trips page 14" [ref=e333] [cursor=pointer]
            - button "Show Upcoming Trips page 15" [ref=e334] [cursor=pointer]
          - link "View all trips" [ref=e335] [cursor=pointer]:
            - /url: /upcoming-trips
      - generic [ref=e336]:
        - generic [ref=e338]:
          - generic [ref=e339]: YOUR NEXT GREAT STORY STARTS HERE
          - heading "Best Sellers" [level=2] [ref=e342]
        - tablist "Best Sellers categories" [ref=e343]:
          - tab "Backpacking" [selected] [ref=e344] [cursor=pointer]
          - tab "International" [ref=e345] [cursor=pointer]
          - tab "Road Trips" [ref=e346] [cursor=pointer]
          - tab "Treks" [ref=e347] [cursor=pointer]
          - tab "All Girls" [ref=e348] [cursor=pointer]
        - generic [ref=e349]:
          - region "Best Sellers cards" [ref=e350]:
            - article [ref=e352]:
              - img "Himachal Pradesh illustrative travel artwork" [ref=e353]
              - 'link "Explore Manali & Kasol: Mountain Calling" [ref=e355] [cursor=pointer]':
                - /url: /packages/manali-kasol-mountain-calling
              - generic [ref=e356]: Community pick
              - 'button "Save Manali & Kasol: Mountain Calling to wishlist" [ref=e357] [cursor=pointer]'
              - generic [aria-hidden]:
                - generic: FIND YOUR TRIPPY SIDE
                - strong: Himachal
                - emphasis: follow the mountain calling
              - generic [ref=e360]:
                - heading [level=3] [ref=e361]:
                  - 'link "Manali & Kasol: Mountain Calling" [ref=e362] [cursor=pointer]':
                    - /url: /packages/manali-kasol-mountain-calling
                - generic [ref=e363]: Delhi to Kasol
                - generic [ref=e367]:
                  - generic [ref=e368]: 5N / 6D
                  - generic [ref=e372]: Nov – Apr
                - generic [ref=e375]:
                  - generic [ref=e376]:
                    - deletion [ref=e377]: ₹12,999
                    - strong [ref=e378]: ₹8,999 / person
                  - generic [ref=e379]: Save₹4,000
                - generic [ref=e380]:
                  - link "View Trip" [ref=e381] [cursor=pointer]:
                    - /url: /packages/manali-kasol-mountain-calling
                  - button "Get a Quote" [ref=e382] [cursor=pointer]
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/meghalaya-into-the-clouds
                - generic: Bestseller
                - button
                - generic [aria-hidden]:
                  - generic: FIND YOUR TRIPPY SIDE
                  - strong: Meghalaya
                  - emphasis: somewhere above the clouds
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/meghalaya-into-the-clouds
                      - text: "Meghalaya: Into the Clouds"
                  - generic: Guwahati to Cherrapunji
                  - generic:
                    - generic: 5N / 6D
                    - generic: Nov – Apr
                  - generic:
                    - generic:
                      - deletion: ₹21,999
                      - strong: ₹17,999 / person
                    - generic: Save₹4,000
                  - generic:
                    - link:
                      - /url: /packages/meghalaya-into-the-clouds
                      - text: View Trip
                    - button: Get a Quote
            - generic [aria-hidden]:
              - article:
                - link:
                  - /url: /packages/bhutan-happiness-along-the-way
                - generic: Bestseller
                - button
                - generic [aria-hidden]:
                  - generic: FIND YOUR TRIPPY SIDE
                  - strong: Bhutan
                  - emphasis: new places. new perspectives.
                - generic:
                  - heading [level=3]:
                    - link:
                      - /url: /packages/bhutan-happiness-along-the-way
                      - text: "Bhutan: Happiness along the Way"
                  - generic: Paro to Punakha
                  - generic:
                    - generic: 6N / 7D
                    - generic: Nov – Apr
                  - generic:
                    - generic:
                      - deletion: ₹35,999
                      - strong: ₹28,999 / person
                    - generic: Save₹7,000
                  - generic:
                    - link:
                      - /url: /packages/bhutan-happiness-along-the-way
                      - text: View Trip
                    - button: Get a Quote
          - generic [ref=e383]:
            - button "Previous Best Sellers" [ref=e384] [cursor=pointer]
            - generic [ref=e387]:
              - status [ref=e388]: 1 / 3
              - generic [ref=e389]: Swipe either way
            - button "Next Best Sellers" [ref=e395] [cursor=pointer]
        - generic [ref=e398]:
          - paragraph [ref=e399]: Illustrative art & photography · Sample prices and departures
          - generic [ref=e400]:
            - button "Show Best Sellers page 1" [pressed] [ref=e401] [cursor=pointer]
            - button "Show Best Sellers page 2" [ref=e402] [cursor=pointer]
            - button "Show Best Sellers page 3" [ref=e403] [cursor=pointer]
          - link "View all trips" [ref=e404] [cursor=pointer]:
            - /url: /packages
      - generic [ref=e405]:
        - generic [ref=e406]:
          - generic [ref=e407]: PAY LESS. TRAVEL MORE.
          - heading "Big dreams. A smarter budget." [level=2] [ref=e411]: Big dreams.A smarter budget.
          - paragraph [ref=e412]: Your next adventure should fit your life. Build an itinerary around the things that matter to you.
          - generic [ref=e413]:
            - generic [ref=e414]: Your destination
            - generic [ref=e418]: Your budget
            - generic [ref=e422]: Your dates
          - link "Make it my kind of trip" [ref=e425] [cursor=pointer]:
            - /url: /customized-trips
        - generic [aria-hidden] [ref=e426]:
          - generic [ref=e427]: take the scenic route
          - generic [ref=e430]: a little island time
          - generic [ref=e433]: find a new perspective
          - generic [ref=e436]: ✦
      - generic [ref=e437]:
        - generic [ref=e439]:
          - generic [ref=e440]: A LITTLE MORE PERSONAL
          - heading "Customized Tours" [level=2] [ref=e441]
        - tablist "Customized tour destinations" [ref=e442]:
          - tab "International" [selected] [ref=e443] [cursor=pointer]
          - tab "Within India" [ref=e444] [cursor=pointer]
        - generic [ref=e445]:
          - region "customized destinations cards" [ref=e446]:
            - link "Bali travel scenery 2 sample trips Bali Island days, endless ways Your dates. Your way." [ref=e448] [cursor=pointer]:
              - /url: /destinations/bali
              - img "Bali travel scenery"
              - generic [ref=e449]: 2 sample trips
              - generic:
                - heading "Bali" [level=3]
                - paragraph: Island days, endless ways
                - generic: Your dates. Your way.
            - generic [aria-hidden]:
              - link:
                - /url: /destinations/thailand
                - generic: 1 sample trip
                - generic:
                  - heading [level=3]: Thailand
                  - paragraph: A different kind of everyday
                  - generic: Your dates. Your way.
            - generic [aria-hidden]:
              - link:
                - /url: /destinations/vietnam
                - generic: 1 sample trip
                - generic:
                  - heading [level=3]: Vietnam
                  - paragraph: Made for curious souls
                  - generic: Your dates. Your way.
            - generic [aria-hidden]:
              - link:
                - /url: /destinations/dubai
                - generic: 1 sample trip
                - generic:
                  - heading [level=3]: Dubai
                  - paragraph: Beyond the skyline
                  - generic: Your dates. Your way.
          - generic [ref=e450]:
            - button "Previous customized destinations" [ref=e451] [cursor=pointer]
            - generic [ref=e454]:
              - status [ref=e455]: 1 / 8
              - generic [ref=e456]: Swipe either way
            - button "Next customized destinations" [ref=e462] [cursor=pointer]
        - generic [ref=e465]:
          - paragraph [ref=e466]: Somewhere you’ve always wanted to go. A trip that’s entirely yours.
          - link "Plan a custom trip" [ref=e467] [cursor=pointer]:
            - /url: /customized-trips
      - generic [ref=e469]:
        - generic [ref=e471]:
          - generic [ref=e472]: A LITTLE MORE HEART IN EVERY JOURNEY
          - heading "Why go the TrippyBaba way?" [level=2] [ref=e473]
          - paragraph [ref=e474]: Because how you travel matters just as much as where you go.
        - generic [ref=e475]:
          - generic [ref=e476]:
            - heading "Big experiences. Fair prices." [level=3] [ref=e481]
            - paragraph [ref=e482]: More of what makes a trip memorable, with a budget that makes sense.
          - generic [ref=e483]:
            - heading "Every detail, thought through." [level=3] [ref=e487]
            - paragraph [ref=e488]: Thoughtful routes, local moments and just enough room for the unexpected.
          - generic [ref=e489]:
            - heading "Your trip. Your rhythm." [level=3] [ref=e498]
            - paragraph [ref=e499]: A group adventure or a private escape — find a travel style that feels like you.
          - generic [ref=e500]:
            - heading "A little help along the way." [level=3] [ref=e504]
            - paragraph [ref=e505]: A travel support approach built around the questions that matter to you.
          - generic [ref=e506]:
            - heading "Beyond the usual." [level=3] [ref=e510]
            - paragraph [ref=e511]: Quiet trails, little-known corners and places that stay with you.
          - generic [ref=e512]:
            - heading "Strangers to travel buddies." [level=3] [ref=e519]
            - paragraph [ref=e520]: Shared sunsets and good conversations. That’s the beauty of going together.
      - generic [ref=e523]:
        - generic [ref=e526]:
          - generic [ref=e527]: GOOD PLACES. EVEN BETTER COMPANY.
          - heading "A trip ends. The stories don’t." [level=2] [ref=e528]
          - paragraph [ref=e529]: A glimpse of the moments we travel for. Illustrative community gallery.
        - generic [ref=e530]:
          - generic [ref=e531]:
            - img "Mountain hiking inspiration" [ref=e532]
            - generic [ref=e533]: take the long way
          - generic [ref=e534]:
            - img "Friends sharing a moment" [ref=e535]
            - generic [ref=e536]: find your people
          - generic [ref=e537]:
            - img "Island travel inspiration" [ref=e538]
            - generic [ref=e539]: stay a little longer
          - generic [ref=e540]:
            - img "Mountain road trip inspiration" [ref=e541]
            - generic [ref=e542]: make it a memory
        - generic [ref=e543]:
          - generic [ref=e544]:
            - heading "The little things that stay with you." [level=3] [ref=e548]
            - generic [ref=e549]: Fictional reviews · Layout demo
          - generic [ref=e550]:
            - paragraph [ref=e551]: “The kind of trip where you forget to check your phone. Mountain mornings, new friends and so many little moments I’d love to relive.”
            - generic [ref=e552]:
              - generic [ref=e553]: AM
              - generic [ref=e554]:
                - strong [ref=e555]: Aarav M.
                - generic [ref=e556]: A mountain escape · Sample review
          - generic [ref=e557]:
            - button "Previous sample review" [ref=e558] [cursor=pointer]
            - button "Next sample review" [ref=e561] [cursor=pointer]
      - generic [ref=e565]:
        - generic [ref=e566]:
          - generic [ref=e567]:
            - generic [ref=e568]: FUEL FOR YOUR WANDERLUST
            - heading "A little inspiration for the road." [level=2] [ref=e569]
            - paragraph [ref=e570]: Travel stories, thoughtful tips and reasons to pack that bag.
          - link "Read the journal" [ref=e571] [cursor=pointer]:
            - /url: /blogs
        - generic [ref=e572]:
          - generic [ref=e573]:
            - link [ref=e574] [cursor=pointer]:
              - /url: /blogs/a-slower-side-of-kashmir
              - img "The Kashmir you discover when you slow down" [ref=e575]
            - generic [ref=e576]:
              - generic [ref=e577]: Destination stories
              - generic [ref=e578]: 5 min read
            - heading [level=3] [ref=e579]:
              - link "The Kashmir you discover when you slow down" [ref=e580] [cursor=pointer]:
                - /url: /blogs/a-slower-side-of-kashmir
            - paragraph [ref=e581]: "Beyond the postcard views: lake mornings, little cafés and the joy of taking your time."
            - link "Read the story" [ref=e582] [cursor=pointer]:
              - /url: /blogs/a-slower-side-of-kashmir
          - generic [ref=e583]:
            - link [ref=e584] [cursor=pointer]:
              - /url: /blogs/your-first-group-trip
              - img "Your first group trip? Here’s your starting point" [ref=e585]
            - generic [ref=e586]:
              - generic [ref=e587]: Travel together
              - generic [ref=e588]: 4 min read
            - heading [level=3] [ref=e589]:
              - link "Your first group trip? Here’s your starting point" [ref=e590] [cursor=pointer]:
                - /url: /blogs/your-first-group-trip
            - paragraph [ref=e591]: A small guide to packing light, meeting new people and saying yes to a new adventure.
            - link "Read the story" [ref=e592] [cursor=pointer]:
              - /url: /blogs/your-first-group-trip
          - generic [ref=e593]:
            - link [ref=e594] [cursor=pointer]:
              - /url: /blogs/bali-beyond-the-beaches
              - 'img "Bali beyond the beaches: a curious traveller’s guide" [ref=e595]'
            - generic [ref=e596]:
              - generic [ref=e597]: Travel inspiration
              - generic [ref=e598]: 6 min read
            - heading [level=3] [ref=e599]:
              - 'link "Bali beyond the beaches: a curious traveller’s guide" [ref=e600] [cursor=pointer]':
                - /url: /blogs/bali-beyond-the-beaches
            - paragraph [ref=e601]: Rice terraces, creative corners and a slower island rhythm. There’s more to discover.
            - link "Read the story" [ref=e602] [cursor=pointer]:
              - /url: /blogs/bali-beyond-the-beaches
      - generic [ref=e604]:
        - generic [ref=e605]:
          - generic [ref=e606]: A FEW THINGS YOU MIGHT BE WONDERING
          - heading "Good questions. Honest answers." [level=2] [ref=e607]: Good questions.Honest answers.
          - paragraph [ref=e608]: Still have something on your mind?We’re here to help you figure it out.
          - link "Let’s talk travel" [ref=e609] [cursor=pointer]:
            - /url: /contact
        - generic [ref=e610]:
          - generic [ref=e611]:
            - heading [level=3] [ref=e612]:
              - button "How do I book a trip with TrippyBaba?" [expanded] [ref=e613] [cursor=pointer]
            - paragraph [ref=e616]: Choose a package and select Enquire Now. This frontend demo lets you try the full enquiry flow. It does not make a booking or send your details to a travel team.
          - heading [level=3] [ref=e618]:
            - button "Can I join a group trip as a solo traveller?" [ref=e619] [cursor=pointer]
          - heading [level=3] [ref=e622]:
            - button "Can you customise my itinerary?" [ref=e623] [cursor=pointer]
          - heading [level=3] [ref=e626]:
            - button "How do payments and cancellations work?" [ref=e627] [cursor=pointer]
          - heading [level=3] [ref=e630]:
            - button "What is included in a package?" [ref=e631] [cursor=pointer]
          - heading [level=3] [ref=e634]:
            - button "Can I plan a private trip for a group?" [ref=e635] [cursor=pointer]
  - contentinfo [ref=e637]:
    - generic [ref=e638]:
      - generic [ref=e639]:
        - generic [ref=e640]:
          - generic [ref=e641]: THE WORLD IS CALLING
          - heading "Collect moments. Leave the ordinary behind." [level=2] [ref=e642]: Collect moments.Leave the ordinary behind.
        - link "Find your next adventure" [ref=e643] [cursor=pointer]:
          - /url: /customized-trips
      - generic [ref=e647]:
        - generic [ref=e648]:
          - link "TrippyBaba home" [ref=e649] [cursor=pointer]:
            - /url: /
            - img "Trippy Baba - Pay less travel more" [ref=e651]
          - paragraph [ref=e652]: For the curious souls, the mountain chasers and the “let’s just go” kind of people.
          - generic [ref=e653]:
            - link "Instagram contact information" [ref=e654] [cursor=pointer]:
              - /url: /contact#social
            - link "Facebook contact information" [ref=e658] [cursor=pointer]:
              - /url: /contact#social
            - link "YouTube contact information" [ref=e661] [cursor=pointer]:
              - /url: /contact#social
        - generic [ref=e665]:
          - heading "Discover TrippyBaba" [level=3] [ref=e666]
          - link "Our story" [ref=e667] [cursor=pointer]:
            - /url: /about
          - link "All trips" [ref=e668] [cursor=pointer]:
            - /url: /packages
          - link "Upcoming departures" [ref=e669] [cursor=pointer]:
            - /url: /upcoming-trips
          - link "Customised trips" [ref=e670] [cursor=pointer]:
            - /url: /customized-trips
          - link "Travel journal" [ref=e671] [cursor=pointer]:
            - /url: /blogs
          - link "Get in touch" [ref=e672] [cursor=pointer]:
            - /url: /contact
        - generic [ref=e673]:
          - heading "Explore India" [level=3] [ref=e674]
          - link "Kashmir" [ref=e675] [cursor=pointer]:
            - /url: /destinations/kashmir
          - link "Himachal Pradesh" [ref=e676] [cursor=pointer]:
            - /url: /destinations/himachal
          - link "Spiti Valley" [ref=e677] [cursor=pointer]:
            - /url: /destinations/spiti
          - link "Ladakh" [ref=e678] [cursor=pointer]:
            - /url: /destinations/ladakh
          - link "Meghalaya" [ref=e679] [cursor=pointer]:
            - /url: /destinations/meghalaya
          - link "Kerala" [ref=e680] [cursor=pointer]:
            - /url: /destinations/kerala
        - generic [ref=e681]:
          - heading "Go international" [level=3] [ref=e682]
          - link "Bali" [ref=e683] [cursor=pointer]:
            - /url: /destinations/bali
          - link "Thailand" [ref=e684] [cursor=pointer]:
            - /url: /destinations/thailand
          - link "Vietnam" [ref=e685] [cursor=pointer]:
            - /url: /destinations/vietnam
          - link "Dubai" [ref=e686] [cursor=pointer]:
            - /url: /destinations/dubai
          - link "Bhutan" [ref=e687] [cursor=pointer]:
            - /url: /destinations/bhutan
          - link "Maldives" [ref=e688] [cursor=pointer]:
            - /url: /destinations/maldives
        - generic [ref=e689]:
          - heading "Your kind of travel" [level=3] [ref=e690]
          - link "Backpacking Trips" [ref=e691] [cursor=pointer]:
            - /url: /packages?category=Backpacking%20Trips
          - link "Road Trips" [ref=e692] [cursor=pointer]:
            - /url: /packages?category=Road%20Trips
          - link "Himalayan Treks" [ref=e693] [cursor=pointer]:
            - /url: /packages?category=Himalayan%20Treks
          - link "All Girls Trips" [ref=e694] [cursor=pointer]:
            - /url: /packages?category=All%20Girls%20Trips
          - heading "Say hello" [level=3] [ref=e695]
          - link "Contact details coming soon" [ref=e696] [cursor=pointer]:
            - /url: /contact
          - paragraph [ref=e700]: Made for adventures in India & beyond
      - generic [ref=e704]:
        - generic [ref=e705]: © 2026 TrippyBaba. A frontend travel demo.
        - generic [ref=e706]:
          - link "Privacy Policy" [ref=e707] [cursor=pointer]:
            - /url: /policies/privacy
          - link "Terms & Conditions" [ref=e708] [cursor=pointer]:
            - /url: /policies/terms
          - link "Cancellation Policy" [ref=e709] [cursor=pointer]:
            - /url: /policies/cancellation
      - paragraph [ref=e710]: Sample prices, departures, availability and traveller stories are for demonstration only. No bookings, payments or enquiries are processed.
  - button "Open travel assistance" [ref=e711] [cursor=pointer]
  - button "Open Next.js Dev Tools" [ref=e719] [cursor=pointer]:
    - generic [ref=e722]:
      - text: Compiling
      - generic [ref=e723]:
        - generic [ref=e724]: .
        - generic [ref=e725]: .
        - generic [ref=e726]: .
  - alert [ref=e727]
```

# Test source

```ts
  1  | import { test, expect, type Page, type Locator } from '@playwright/test';
  2  | 
  3  | async function swipe(page: Page, card: Locator, direction: -1 | 1) {
  4  |   await card.scrollIntoViewIfNeeded();
  5  |   const rect = await card.boundingBox();
  6  |   if (!rect) throw new Error('The front card is not visible');
  7  |   const x = rect.x + rect.width / 2;
  8  |   const y = rect.y + 105;
  9  |   const session = await page.context().newCDPSession(page);
  10 |   try {
  11 |     await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  12 |     for (let step = 1; step <= 8; step++) {
  13 |       await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + direction * step * 13, y }] });
  14 |     }
  15 |     await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  16 |   } finally { await session.detach(); }
  17 | }
  18 | 
  19 | test('phone categories fit one row and both swipe directions advance the front package', async ({ page }, info) => {
  20 |   test.skip(info.project.name !== 'mobile', 'Touch interactions use the phone viewport.');
  21 |   const errors: string[] = [];
  22 |   page.on('pageerror', error => errors.push(error.message));
  23 |   await page.goto('/');
  24 |   const ribbon = page.locator('.travel-ribbon');
  25 |   await expect(ribbon.locator('a')).toHaveCount(10);
> 26 |   expect(await ribbon.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
     |                                                                                        ^ Error: expect(received).toBe(expected) // Object.is equality
  27 |   expect(await ribbon.locator('a').evaluateAll(links => new Set(links.map(link => Math.round(link.getBoundingClientRect().top))).size)).toBe(1);
  28 |   const deck = page.locator('.showcase-seasonal .mobile-card-deck');
  29 |   await expect(deck).toHaveAttribute('data-active-index', '0');
  30 |   const firstTitle = await deck.locator('.deck-front h3').innerText();
  31 |   await swipe(page, deck.locator('.deck-front'), -1);
  32 |   await expect(deck).toHaveAttribute('data-active-index', '1');
  33 |   await expect(deck.locator('.deck-front')).toHaveCount(1);
  34 |   await expect(deck.locator('.deck-front h3')).not.toHaveText(firstTitle);
  35 |   const secondTitle = await deck.locator('.deck-front h3').innerText();
  36 |   await swipe(page, deck.locator('.deck-front'), 1);
  37 |   await expect(deck).toHaveAttribute('data-active-index', '2');
  38 |   await expect(deck.locator('.deck-front')).toHaveCount(1);
  39 |   await expect(deck.locator('.deck-front h3')).not.toHaveText(secondTitle);
  40 |   await expect(page).toHaveURL('/');
  41 |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  42 |   // The underlying cards are decorative until promoted; only one quote action is exposed.
  43 |   await expect(deck.getByRole('button', { name: 'Get a Quote', exact: true })).toHaveCount(1);
  44 |   await deck.getByRole('button', { name: 'Get a Quote', exact: true }).click();
  45 |   await expect(page.locator('.enquiry-dialog')).toBeVisible();
  46 |   expect(errors).toEqual([]);
  47 | });
  48 | 
  49 | test('filtered phone package decks reset and support controls without a swipe', async ({ page }, info) => {
  50 |   test.skip(info.project.name !== 'mobile', 'The desktop uses its existing grid.');
  51 |   await page.emulateMedia({ reducedMotion: 'reduce' });
  52 |   await page.goto('/packages');
  53 |   const deck = page.locator('.deck-package');
  54 |   await expect(deck).toHaveAttribute('data-total', '9');
  55 |   const firstTitle = await deck.locator('.deck-front h3').innerText();
  56 |   await deck.getByRole('button', { name: 'Next packages', exact: true }).click();
  57 |   await expect(deck).toHaveAttribute('data-active-index', '1');
  58 |   await expect(deck.locator('.deck-front h3')).not.toHaveText(firstTitle);
  59 |   await page.getByLabel('Sort packages').selectOption('price-asc');
  60 |   await expect(deck).toHaveAttribute('data-active-index', '0');
  61 |   await expect(deck.locator('.deck-front h3')).toContainText('Rishikesh');
  62 |   await deck.locator('.deck-stage').focus();
  63 |   await page.keyboard.press('ArrowRight');
  64 |   await expect(deck).toHaveAttribute('data-active-index', '1');
  65 |   await expect(deck.getByRole('button', { name: /Save .* to wishlist/ })).toHaveCount(1);
  66 | });
  67 | 
  68 | test('laptop keeps its full category ribbon and package carousels', async ({ page }, info) => {
  69 |   test.skip(info.project.name !== 'desktop', 'Desktop regression coverage.');
  70 |   await page.goto('/');
  71 |   await expect(page.locator('.mobile-card-deck')).toHaveCount(0);
  72 |   await expect(page.locator('.showcase-seasonal .poster-carousel')).toBeVisible();
  73 |   await expect(page.locator('.travel-ribbon .ribbon-category > span').first()).toHaveCSS('position', 'static');
  74 |   await page.goto('/packages');
  75 |   await expect(page.locator('.package-grid .package-card')).toHaveCount(9);
  76 |   await expect(page.locator('.mobile-card-deck')).toHaveCount(0);
  77 | });
  78 | 
```