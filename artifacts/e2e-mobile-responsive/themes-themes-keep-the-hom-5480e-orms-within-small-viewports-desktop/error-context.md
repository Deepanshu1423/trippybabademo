# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: themes.spec.ts >> themes keep the homepage and forms within small viewports
- Location: tests\e2e\themes.spec.ts:54:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 55

- Array []
+ Array [
+   "A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:
+
+ - A server/client branch `if (typeof window !== 'undefined')`.
+ - Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
+ - Date formatting in a user's locale which doesn't match the server.
+ - External changing data without sending a snapshot of it along with the HTML.
+ - Invalid HTML tag nesting.
+
+ It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.
+
+ %s%s https://react.dev/link/hydration-mismatch 
+
+   ...
+     <HTTPAccessFallbackErrorBoundary pathname=\"/\" notFound={{...}} forbidden={undefined} unauthorized={undefined} ...>
+       <RedirectBoundary>
+         <RedirectErrorBoundary router={{...}}>
+           <InnerLayoutRouter url=\"/\" tree={[...]} params={{}} renderTree={{...}} segmentPath={[...]} ...>
+             <SegmentViewNode type=\"page\" pagePath=\"page.tsx\">
+               <SegmentTrieNode>
+               <Home>
+                 <HomePage>
+                   <div className=\"screenshot...\">
+                     <HeroSlider>
+                       <section className=\"adventure-...\" aria-label=\"Featured t...\" aria-roledescription=\"carousel\">
+                         <AnimatePresence>
+                         <div>
+                         <div className=\"container ...\">
+                           <div className=\"adventure-...\">
+                             <span>
+                             <h1>
+                             <p>
+                             <p>
+                             <form className=\"hero-trip-...\" onSubmit={function onSubmit}>
+                               <div className=\"hero-locat...\">
+                                 <MapPin>
+                                 <label>
+                                 <input
+                                   id=\"hero-destination\"
+                                   list=\"hero-places\"
+                                   autoComplete=\"off\"
+                                   placeholder=\"Where do you want to go?\"
+                                   value=\"\"
+                                   onChange={function onChange}
+ -                                 style={{caret-color:\"transparent\"}}
+                                 >
+                                 ...
+                               ...
+                             ...
+                           ...
+                     ...
+             ...
+           ...
+ ",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - link "Skip to content" [ref=f3e2] [cursor=pointer]:
    - /url: "#main-content"
  - generic [ref=f3e3]:
    - generic [ref=f3e6]:
      - text: Extraordinary places. Thoughtfully curated.
      - link "Discover the winter collection" [ref=f3e7] [cursor=pointer]:
        - /url: /upcoming-trips
    - generic [ref=f3e8]: INDIA & BEYOND
  - banner [ref=f3e9]:
    - generic [ref=f3e10]:
      - link "TrippyBaba home" [ref=f3e11] [cursor=pointer]:
        - /url: /
        - img "Trippy Baba - Pay less travel more" [ref=f3e13]
      - navigation "Main navigation" [ref=f3e14]:
        - button "Show Group Trips menu" [ref=f3e16] [cursor=pointer]: Group Trips
        - button "Show Customized menu" [ref=f3e20] [cursor=pointer]: Customized
        - link "Winter & New Year" [ref=f3e24] [cursor=pointer]:
          - /url: /packages?month=December
        - button "Show Trending menu" [ref=f3e28] [cursor=pointer]: Trending
        - button "Show More menu" [ref=f3e32] [cursor=pointer]: More
      - generic [ref=f3e35]:
        - switch "Dark theme" [active] [ref=f3e36] [cursor=pointer]
        - link "LET’S TALK TRAVEL Your personal travel team" [ref=f3e50] [cursor=pointer]:
          - /url: /contact
          - generic [ref=f3e53]:
            - text: LET’S TALK TRAVEL
            - generic [ref=f3e54]: Your personal travel team
        - link "Search trips" [ref=f3e55] [cursor=pointer]:
          - /url: /packages
        - link "Wishlist, 0 saved trips" [ref=f3e59] [cursor=pointer]:
          - /url: /wishlist
        - button "Plan a trip" [ref=f3e62] [cursor=pointer]
  - main [ref=f3e63]:
    - generic [ref=f3e65]:
      - region "Featured travel destinations" [ref=f3e66]:
        - img "Illustrative artwork of a backpacker overlooking Himalayan peaks at sunrise" [ref=f3e68]
        - generic [ref=f3e70]:
          - generic [ref=f3e71]:
            - generic [ref=f3e72]: EXPLORE MORE. SPEND LESS.
            - heading [level=1] [ref=f3e74]:
              - text: Book your trip to
              - link "Kashmir" [ref=f3e76] [cursor=pointer]:
                - /url: /destinations/kashmir
            - paragraph [ref=f3e77]: Wander. Connect. Come alive.
            - paragraph [ref=f3e78]: Big adventures. Good company. Prices that feel right.Find your next story with TrippyBaba.
            - generic [ref=f3e79]:
              - generic [ref=f3e80]:
                - generic [ref=f3e84]: Destination
                - combobox "Destination" [ref=f3e85]
                - button "Find My Trip" [ref=f3e86] [cursor=pointer]
              - generic [ref=f3e91]:
                - generic [ref=f3e92]:
                  - generic [ref=f3e95]: Travel month
                  - combobox "Travel month" [ref=f3e96] [cursor=pointer]:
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
                - generic [ref=f3e97]:
                  - generic [ref=f3e99]: Trip category
                  - combobox "Trip category" [ref=f3e100] [cursor=pointer]:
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
            - generic [ref=f3e101]:
              - generic [ref=f3e102]:
                - button "Show Kashmir" [pressed] [ref=f3e103] [cursor=pointer]
                - button "Show Himachal" [ref=f3e104] [cursor=pointer]
                - button "Show Bali" [ref=f3e105] [cursor=pointer]
                - button "Show Thailand" [ref=f3e106] [cursor=pointer]
              - button "Previous destination" [ref=f3e107] [cursor=pointer]
              - button "Next destination" [ref=f3e110] [cursor=pointer]
              - button "Pause destination slideshow" [ref=f3e113] [cursor=pointer]
              - generic [ref=f3e117]: Illustrative travel imagery
          - complementary "Sample traveller stories" [ref=f3e118]:
            - generic [ref=f3e119]: TRAVEL FEELS BETTER TOGETHER
            - article [ref=f3e126]:
              - generic [ref=f3e127]: AM
              - generic [ref=f3e128]:
                - generic "Illustrative five star review" [ref=f3e129]
                - paragraph [ref=f3e140]: Mountain mornings, unexpected friendships and a thousand reasons to take the scenic route. My kind of adventure.
                - generic [ref=f3e141]:
                  - strong [ref=f3e142]: Aarav M.
                  - generic [ref=f3e143]: Mountain escape
            - article [ref=f3e144]:
              - generic [ref=f3e145]: RS
              - generic [ref=f3e146]:
                - generic "Illustrative five star review" [ref=f3e147]
                - paragraph [ref=f3e158]: A little adventure, a little downtime and a lot of beautiful views. Exactly how I imagine my next island escape.
                - generic [ref=f3e159]:
                  - strong [ref=f3e160]: Riya S.
                  - generic [ref=f3e161]: Island adventure
            - article [ref=f3e162]:
              - generic [ref=f3e163]: KP
              - generic [ref=f3e164]:
                - generic "Illustrative five star review" [ref=f3e165]
                - paragraph [ref=f3e176]: Came for the landscapes. Stayed for the conversations. Every stop feels different with your kind of people.
                - generic [ref=f3e177]:
                  - strong [ref=f3e178]: Kabir P.
                  - generic [ref=f3e179]: A journey together
            - paragraph [ref=f3e180]: Fictional traveller stories · Layout demonstration
          - generic [ref=f3e181]:
            - generic [ref=f3e186]:
              - strong [ref=f3e187]: "24"
              - generic [ref=f3e188]: Sample adventures
            - generic [ref=f3e193]:
              - strong [ref=f3e194]: "18"
              - generic [ref=f3e195]: Destinations to discover
            - generic [ref=f3e199]:
              - strong [ref=f3e200]: "9"
              - generic [ref=f3e201]: Ways to get away
            - generic [ref=f3e205]:
              - strong [ref=f3e206]: Your pace
              - generic [ref=f3e207]: Trips made around you
      - region "Discover travel categories" [ref=f3e208]:
        - generic [ref=f3e209]:
          - link "Winter escapes" [ref=f3e210] [cursor=pointer]:
            - /url: /packages?month=December
            - img "Winter adventures" [ref=f3e212]
          - link "Backpacking Trips" [ref=f3e219] [cursor=pointer]:
            - /url: /packages?category=Backpacking%20Trips
            - img "Backpacking Trips" [ref=f3e221]
            - generic [ref=f3e222]: Backpacking
          - link "International Trips" [ref=f3e223] [cursor=pointer]:
            - /url: /packages?category=International%20Trips
            - img "International Trips" [ref=f3e225]
            - generic [ref=f3e226]: International
          - link "Domestic Trips" [ref=f3e227] [cursor=pointer]:
            - /url: /packages?category=Domestic%20Trips
            - img "Domestic Trips" [ref=f3e229]
            - generic [ref=f3e230]: Domestic
          - link "Weekend Getaways" [ref=f3e231] [cursor=pointer]:
            - /url: /packages?category=Weekend%20Getaways
            - img "Weekend Getaways" [ref=f3e233]
            - generic [ref=f3e234]: Weekend escapes
          - link "Himalayan Treks" [ref=f3e235] [cursor=pointer]:
            - /url: /packages?category=Himalayan%20Treks
            - img "Himalayan Treks" [ref=f3e237]
            - generic [ref=f3e238]: Himalayan treks
          - link "Road Trips" [ref=f3e239] [cursor=pointer]:
            - /url: /packages?category=Road%20Trips
            - img "Road Trips" [ref=f3e241]
            - generic [ref=f3e242]: Road trips
          - link "Honeymoon Packages" [ref=f3e243] [cursor=pointer]:
            - /url: /packages?category=Honeymoon%20Packages
            - img "Honeymoon Packages" [ref=f3e245]
            - generic [ref=f3e246]: Honeymoon
          - link "All Girls Trips" [ref=f3e247] [cursor=pointer]:
            - /url: /packages?category=All%20Girls%20Trips
            - img "All Girls Trips" [ref=f3e249]
            - generic [ref=f3e250]: All girls trips
          - link "Customized Tours" [ref=f3e251] [cursor=pointer]:
            - /url: /customized-trips
            - img "Customized Tours" [ref=f3e253]
            - generic [ref=f3e254]: Just your way
      - generic [ref=f3e255]:
        - generic [ref=f3e256]:
          - generic [ref=f3e257]:
            - generic [ref=f3e258]: MAKE THE HOLIDAYS A LITTLE MORE YOU
            - heading "Christmas & New Year escapes" [level=2] [ref=f3e261]
          - generic [ref=f3e262]:
            - button "Previous Christmas & New Year escapes" [disabled] [ref=f3e263]
            - button "Next Christmas & New Year escapes" [disabled] [ref=f3e266]
        - tablist "Christmas & New Year escapes categories" [ref=f3e269]:
          - tab "North India" [selected] [ref=f3e270] [cursor=pointer]
          - tab "International" [ref=f3e271] [cursor=pointer]
          - tab "North East" [ref=f3e272] [cursor=pointer]
          - tab "South India" [ref=f3e273] [cursor=pointer]
        - tabpanel [ref=f3e274]:
          - article [ref=f3e275]:
            - img "Kashmir illustrative travel photography" [ref=f3e276]
            - 'link "Explore Kashmir: A Little Piece of Paradise" [ref=f3e278] [cursor=pointer]':
              - /url: /packages/kashmir-a-little-piece-of-paradise
            - generic [ref=f3e279]: Winter collection
            - 'button "Save Kashmir: A Little Piece of Paradise to wishlist" [ref=f3e280] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: A SEASON TO REMEMBER
              - strong: Kashmir
              - emphasis: a little closer to paradise
            - generic [ref=f3e283]:
              - heading [level=3] [ref=f3e284]:
                - 'link "Kashmir: A Little Piece of Paradise" [ref=f3e285] [cursor=pointer]':
                  - /url: /packages/kashmir-a-little-piece-of-paradise
              - generic [ref=f3e286]: Srinagar to Pahalgam
              - generic [ref=f3e290]:
                - generic [ref=f3e291]: 5N / 6D
                - generic [ref=f3e295]: Nov – Apr
              - generic [ref=f3e298]:
                - generic [ref=f3e299]:
                  - deletion [ref=f3e300]: ₹19,999
                  - strong [ref=f3e301]: ₹15,999 / person
                - generic [ref=f3e302]: Save₹4,000
              - generic [ref=f3e303]:
                - link "View Trip" [ref=f3e304] [cursor=pointer]:
                  - /url: /packages/kashmir-a-little-piece-of-paradise
                - button "Get a Quote" [ref=f3e305] [cursor=pointer]
          - article [ref=f3e306]:
            - img "Himachal Pradesh illustrative travel artwork" [ref=f3e307]
            - 'link "Explore Manali & Kasol: Mountain Calling" [ref=f3e309] [cursor=pointer]':
              - /url: /packages/manali-kasol-mountain-calling
            - generic [ref=f3e310]: Winter collection
            - 'button "Save Manali & Kasol: Mountain Calling to wishlist" [ref=f3e311] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: A SEASON TO REMEMBER
              - strong: Himachal
              - emphasis: follow the mountain calling
            - generic [ref=f3e314]:
              - heading [level=3] [ref=f3e315]:
                - 'link "Manali & Kasol: Mountain Calling" [ref=f3e316] [cursor=pointer]':
                  - /url: /packages/manali-kasol-mountain-calling
              - generic [ref=f3e317]: Delhi to Kasol
              - generic [ref=f3e321]:
                - generic [ref=f3e322]: 5N / 6D
                - generic [ref=f3e326]: Nov – Apr
              - generic [ref=f3e329]:
                - generic [ref=f3e330]:
                  - deletion [ref=f3e331]: ₹12,999
                  - strong [ref=f3e332]: ₹8,999 / person
                - generic [ref=f3e333]: Save₹4,000
              - generic [ref=f3e334]:
                - link "View Trip" [ref=f3e335] [cursor=pointer]:
                  - /url: /packages/manali-kasol-mountain-calling
                - button "Get a Quote" [ref=f3e336] [cursor=pointer]
          - article [ref=f3e337]:
            - img "Rajasthan illustrative travel photography" [ref=f3e338]
            - 'link "Explore Rajasthan: Colours of the Desert" [ref=f3e340] [cursor=pointer]':
              - /url: /packages/rajasthan-colours-of-the-desert
            - generic [ref=f3e341]: Winter collection
            - 'button "Save Rajasthan: Colours of the Desert to wishlist" [ref=f3e342] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: A SEASON TO REMEMBER
              - strong: Rajasthan
              - emphasis: a thousand colourful stories
            - generic [ref=f3e345]:
              - heading [level=3] [ref=f3e346]:
                - 'link "Rajasthan: Colours of the Desert" [ref=f3e347] [cursor=pointer]':
                  - /url: /packages/rajasthan-colours-of-the-desert
              - generic [ref=f3e348]: Jaipur to Jaisalmer
              - generic [ref=f3e352]:
                - generic [ref=f3e353]: 6N / 7D
                - generic [ref=f3e357]: Nov – Apr
              - generic [ref=f3e360]:
                - generic [ref=f3e361]:
                  - deletion [ref=f3e362]: ₹20,999
                  - strong [ref=f3e363]: ₹16,999 / person
                - generic [ref=f3e364]: Save₹4,000
              - generic [ref=f3e365]:
                - link "View Trip" [ref=f3e366] [cursor=pointer]:
                  - /url: /packages/rajasthan-colours-of-the-desert
                - button "Get a Quote" [ref=f3e367] [cursor=pointer]
          - article [ref=f3e368]:
            - img "Uttarakhand illustrative travel photography" [ref=f3e369]
            - 'link "Explore Rishikesh: A Riverside Weekend" [ref=f3e371] [cursor=pointer]':
              - /url: /packages/rishikesh-a-riverside-weekend
            - generic [ref=f3e372]: Winter collection
            - 'button "Save Rishikesh: A Riverside Weekend to wishlist" [ref=f3e373] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: A SEASON TO REMEMBER
              - strong: Uttarakhand
              - emphasis: leave the everyday behind
            - generic [ref=f3e376]:
              - heading [level=3] [ref=f3e377]:
                - 'link "Rishikesh: A Riverside Weekend" [ref=f3e378] [cursor=pointer]':
                  - /url: /packages/rishikesh-a-riverside-weekend
              - generic [ref=f3e379]: Delhi to Delhi
              - generic [ref=f3e383]:
                - generic [ref=f3e384]: 2N / 3D
                - generic [ref=f3e388]: Nov – Apr
              - generic [ref=f3e391]:
                - generic [ref=f3e392]:
                  - deletion [ref=f3e393]: ₹9,999
                  - strong [ref=f3e394]: ₹5,999 / person
                - generic [ref=f3e395]: Save₹4,000
              - generic [ref=f3e396]:
                - link "View Trip" [ref=f3e397] [cursor=pointer]:
                  - /url: /packages/rishikesh-a-riverside-weekend
                - button "Get a Quote" [ref=f3e398] [cursor=pointer]
        - generic [ref=f3e399]:
          - paragraph [ref=f3e400]: Illustrative art & photography · Sample prices and departures
          - button "Show Christmas & New Year escapes page 1" [pressed] [ref=f3e402] [cursor=pointer]
          - link "View all trips" [ref=f3e403] [cursor=pointer]:
            - /url: /packages?month=December
      - region "Seasonal travel offers" [ref=f3e404]:
        - generic [ref=f3e405]:
          - img "Original winter campaign artwork with snowy Himalayan scenery and hikers" [ref=f3e406]
          - generic [ref=f3e408]:
            - generic [ref=f3e409]: CHRISTMAS & NEW YEAR COLLECTION
            - heading [level=2] [ref=f3e415]:
              - text: Make this winter
              - emphasis [ref=f3e416]: one to remember.
            - paragraph [ref=f3e417]: Snowy trails. Cosy stays. A brand-new kind of New Year.
            - generic [ref=f3e418]:
              - link "Explore winter trips" [ref=f3e419] [cursor=pointer]:
                - /url: /packages?month=December
              - generic [ref=f3e420]:
                - text: Sample trips from
                - strong [ref=f3e421]: ₹5,999
          - generic [ref=f3e422]: TRIPPYBABAWINTER EDITION 2026–27
        - generic [ref=f3e423]:
          - button "Show winter campaign" [pressed] [ref=f3e424] [cursor=pointer]
          - button "Show tropical campaign" [ref=f3e425] [cursor=pointer]
      - generic [ref=f3e426]:
        - generic [ref=f3e427]:
          - generic [ref=f3e428]:
            - generic [ref=f3e429]: PICK A DATE. MAKE A MEMORY.
            - heading "Upcoming Trips" [level=2] [ref=f3e432]
          - generic [ref=f3e433]:
            - button "Previous Upcoming Trips" [disabled] [ref=f3e434]
            - button "Next Upcoming Trips" [ref=f3e437] [cursor=pointer]
        - tablist "Upcoming Trips categories" [ref=f3e440]:
          - tab "Domestic" [selected] [ref=f3e441] [cursor=pointer]
          - tab "International" [ref=f3e442] [cursor=pointer]
        - generic "Filter departure month" [ref=f3e443]:
          - button "All Months" [pressed] [ref=f3e444] [cursor=pointer]
          - button "Nov" [ref=f3e445] [cursor=pointer]
          - button "Dec" [ref=f3e446] [cursor=pointer]
          - button "Jan" [ref=f3e447] [cursor=pointer]
          - button "Feb" [ref=f3e448] [cursor=pointer]
          - button "Mar" [ref=f3e449] [cursor=pointer]
          - button "Apr" [ref=f3e450] [cursor=pointer]
          - button "May" [ref=f3e451] [cursor=pointer]
          - button "Jun" [ref=f3e452] [cursor=pointer]
          - button "Sep" [ref=f3e453] [cursor=pointer]
          - button "Oct" [ref=f3e454] [cursor=pointer]
        - tabpanel [ref=f3e455]:
          - article [ref=f3e456]:
            - img "Kashmir illustrative travel photography" [ref=f3e457]
            - 'link "Explore Kashmir: A Little Piece of Paradise" [ref=f3e459] [cursor=pointer]':
              - /url: /packages/kashmir-a-little-piece-of-paradise
            - generic [ref=f3e460]: Bestseller
            - 'button "Save Kashmir: A Little Piece of Paradise to wishlist" [ref=f3e461] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Kashmir
              - emphasis: a little closer to paradise
            - generic [ref=f3e464]:
              - heading [level=3] [ref=f3e465]:
                - 'link "Kashmir: A Little Piece of Paradise" [ref=f3e466] [cursor=pointer]':
                  - /url: /packages/kashmir-a-little-piece-of-paradise
              - generic [ref=f3e467]: Srinagar to Pahalgam
              - generic [ref=f3e471]:
                - generic [ref=f3e472]: 5N / 6D
                - generic [ref=f3e476]: 28 Nov 2026
              - generic [ref=f3e479]:
                - generic [ref=f3e480]:
                  - deletion [ref=f3e481]: ₹19,999
                  - strong [ref=f3e482]: ₹15,999 / person
                - generic [ref=f3e483]: Save₹4,000
              - generic [ref=f3e484]:
                - link "View Trip" [ref=f3e485] [cursor=pointer]:
                  - /url: /packages/kashmir-a-little-piece-of-paradise
                - button "Get a Quote" [ref=f3e486] [cursor=pointer]
          - article [ref=f3e487]:
            - img "Himachal Pradesh illustrative travel artwork" [ref=f3e488]
            - 'link "Explore Manali & Kasol: Mountain Calling" [ref=f3e490] [cursor=pointer]':
              - /url: /packages/manali-kasol-mountain-calling
            - generic [ref=f3e491]: Community pick
            - 'button "Save Manali & Kasol: Mountain Calling to wishlist" [ref=f3e492] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Himachal
              - emphasis: follow the mountain calling
            - generic [ref=f3e495]:
              - heading [level=3] [ref=f3e496]:
                - 'link "Manali & Kasol: Mountain Calling" [ref=f3e497] [cursor=pointer]':
                  - /url: /packages/manali-kasol-mountain-calling
              - generic [ref=f3e498]: Delhi to Kasol
              - generic [ref=f3e502]:
                - generic [ref=f3e503]: 5N / 6D
                - generic [ref=f3e507]: 28 Nov 2026
              - generic [ref=f3e510]:
                - generic [ref=f3e511]:
                  - deletion [ref=f3e512]: ₹12,999
                  - strong [ref=f3e513]: ₹8,999 / person
                - generic [ref=f3e514]: Save₹4,000
              - generic [ref=f3e515]:
                - link "View Trip" [ref=f3e516] [cursor=pointer]:
                  - /url: /packages/manali-kasol-mountain-calling
                - button "Get a Quote" [ref=f3e517] [cursor=pointer]
          - article [ref=f3e518]:
            - img "Spiti Valley illustrative travel artwork" [ref=f3e519]
            - 'link "Explore Spiti Valley: The Great Escape" [ref=f3e521] [cursor=pointer]':
              - /url: /packages/spiti-valley-the-great-escape
            - generic [ref=f3e522]: Curated escape
            - 'button "Save Spiti Valley: The Great Escape to wishlist" [ref=f3e523] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Spiti Valley
              - emphasis: take the road less travelled
            - generic [ref=f3e526]:
              - heading [level=3] [ref=f3e527]:
                - 'link "Spiti Valley: The Great Escape" [ref=f3e528] [cursor=pointer]':
                  - /url: /packages/spiti-valley-the-great-escape
              - generic [ref=f3e529]: Shimla to Shimla
              - generic [ref=f3e533]:
                - generic [ref=f3e534]: 7N / 8D
                - generic [ref=f3e538]: 13 Mar 2027
              - generic [ref=f3e541]:
                - generic [ref=f3e542]:
                  - deletion [ref=f3e543]: ₹22,999
                  - strong [ref=f3e544]: ₹18,999 / person
                - generic [ref=f3e545]: Save₹4,000
              - generic [ref=f3e546]:
                - link "View Trip" [ref=f3e547] [cursor=pointer]:
                  - /url: /packages/spiti-valley-the-great-escape
                - button "Get a Quote" [ref=f3e548] [cursor=pointer]
          - article [ref=f3e549]:
            - img "Ladakh illustrative travel photography" [ref=f3e550]
            - 'link "Explore Ladakh: Roads to Remember" [ref=f3e552] [cursor=pointer]':
              - /url: /packages/ladakh-roads-to-remember
            - generic [ref=f3e553]: Curated escape
            - 'button "Save Ladakh: Roads to Remember to wishlist" [ref=f3e554] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Ladakh
              - emphasis: where the wild roads lead
            - generic [ref=f3e557]:
              - heading [level=3] [ref=f3e558]:
                - 'link "Ladakh: Roads to Remember" [ref=f3e559] [cursor=pointer]':
                  - /url: /packages/ladakh-roads-to-remember
              - generic [ref=f3e560]: Leh to Leh
              - generic [ref=f3e564]:
                - generic [ref=f3e565]: 6N / 7D
                - generic [ref=f3e569]: 13 Mar 2027
              - generic [ref=f3e572]:
                - generic [ref=f3e573]:
                  - deletion [ref=f3e574]: ₹26,999
                  - strong [ref=f3e575]: ₹22,999 / person
                - generic [ref=f3e576]: Save₹4,000
              - generic [ref=f3e577]:
                - link "View Trip" [ref=f3e578] [cursor=pointer]:
                  - /url: /packages/ladakh-roads-to-remember
                - button "Get a Quote" [ref=f3e579] [cursor=pointer]
          - article [ref=f3e580]:
            - img "Meghalaya illustrative travel artwork" [ref=f3e581]
            - 'link "Explore Meghalaya: Into the Clouds" [ref=f3e583] [cursor=pointer]':
              - /url: /packages/meghalaya-into-the-clouds
            - generic [ref=f3e584]: Bestseller
            - 'button "Save Meghalaya: Into the Clouds to wishlist" [ref=f3e585] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Meghalaya
              - emphasis: somewhere above the clouds
            - generic [ref=f3e588]:
              - heading [level=3] [ref=f3e589]:
                - 'link "Meghalaya: Into the Clouds" [ref=f3e590] [cursor=pointer]':
                  - /url: /packages/meghalaya-into-the-clouds
              - generic [ref=f3e591]: Guwahati to Cherrapunji
              - generic [ref=f3e595]:
                - generic [ref=f3e596]: 5N / 6D
                - generic [ref=f3e600]: 28 Nov 2026
              - generic [ref=f3e603]:
                - generic [ref=f3e604]:
                  - deletion [ref=f3e605]: ₹21,999
                  - strong [ref=f3e606]: ₹17,999 / person
                - generic [ref=f3e607]: Save₹4,000
              - generic [ref=f3e608]:
                - link "View Trip" [ref=f3e609] [cursor=pointer]:
                  - /url: /packages/meghalaya-into-the-clouds
                - button "Get a Quote" [ref=f3e610] [cursor=pointer]
          - article [ref=f3e611]:
            - img "Kerala illustrative travel photography" [ref=f3e612]
            - 'link "Explore Kerala: Backwaters & Beautiful Days" [ref=f3e614] [cursor=pointer]':
              - /url: /packages/kerala-backwaters-beautiful-days
            - generic [ref=f3e615]: Curated escape
            - 'button "Save Kerala: Backwaters & Beautiful Days to wishlist" [ref=f3e616] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Kerala
              - emphasis: slow down. breathe it in.
            - generic [ref=f3e619]:
              - heading [level=3] [ref=f3e620]:
                - 'link "Kerala: Backwaters & Beautiful Days" [ref=f3e621] [cursor=pointer]':
                  - /url: /packages/kerala-backwaters-beautiful-days
              - generic [ref=f3e622]: Kochi to Alleppey
              - generic [ref=f3e626]:
                - generic [ref=f3e627]: 5N / 6D
                - generic [ref=f3e631]: 28 Nov 2026
              - generic [ref=f3e634]:
                - generic [ref=f3e635]:
                  - deletion [ref=f3e636]: ₹18,999
                  - strong [ref=f3e637]: ₹14,999 / person
                - generic [ref=f3e638]: Save₹4,000
              - generic [ref=f3e639]:
                - link "View Trip" [ref=f3e640] [cursor=pointer]:
                  - /url: /packages/kerala-backwaters-beautiful-days
                - button "Get a Quote" [ref=f3e641] [cursor=pointer]
          - article [ref=f3e642]:
            - img "Goa illustrative travel photography" [ref=f3e643]
            - 'link "Explore Goa: A Well-deserved Pause" [ref=f3e645] [cursor=pointer]':
              - /url: /packages/goa-a-well-deserved-pause
            - generic [ref=f3e646]: Curated escape
            - 'button "Save Goa: A Well-deserved Pause to wishlist" [ref=f3e647] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Goa
              - emphasis: sunsets look good on you
            - generic [ref=f3e650]:
              - heading [level=3] [ref=f3e651]:
                - 'link "Goa: A Well-deserved Pause" [ref=f3e652] [cursor=pointer]':
                  - /url: /packages/goa-a-well-deserved-pause
              - generic [ref=f3e653]: Goa to South Goa
              - generic [ref=f3e657]:
                - generic [ref=f3e658]: 3N / 4D
                - generic [ref=f3e662]: 28 Nov 2026
              - generic [ref=f3e665]:
                - generic [ref=f3e666]:
                  - deletion [ref=f3e667]: ₹11,999
                  - strong [ref=f3e668]: ₹7,999 / person
                - generic [ref=f3e669]: Save₹4,000
              - generic [ref=f3e670]:
                - link "View Trip" [ref=f3e671] [cursor=pointer]:
                  - /url: /packages/goa-a-well-deserved-pause
                - button "Get a Quote" [ref=f3e672] [cursor=pointer]
          - article [ref=f3e673]:
            - img "Rajasthan illustrative travel photography" [ref=f3e674]
            - 'link "Explore Rajasthan: Colours of the Desert" [ref=f3e676] [cursor=pointer]':
              - /url: /packages/rajasthan-colours-of-the-desert
            - generic [ref=f3e677]: Bestseller
            - 'button "Save Rajasthan: Colours of the Desert to wishlist" [ref=f3e678] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Rajasthan
              - emphasis: a thousand colourful stories
            - generic [ref=f3e681]:
              - heading [level=3] [ref=f3e682]:
                - 'link "Rajasthan: Colours of the Desert" [ref=f3e683] [cursor=pointer]':
                  - /url: /packages/rajasthan-colours-of-the-desert
              - generic [ref=f3e684]: Jaipur to Jaisalmer
              - generic [ref=f3e688]:
                - generic [ref=f3e689]: 6N / 7D
                - generic [ref=f3e693]: 28 Nov 2026
              - generic [ref=f3e696]:
                - generic [ref=f3e697]:
                  - deletion [ref=f3e698]: ₹20,999
                  - strong [ref=f3e699]: ₹16,999 / person
                - generic [ref=f3e700]: Save₹4,000
              - generic [ref=f3e701]:
                - link "View Trip" [ref=f3e702] [cursor=pointer]:
                  - /url: /packages/rajasthan-colours-of-the-desert
                - button "Get a Quote" [ref=f3e703] [cursor=pointer]
          - article [ref=f3e704]:
            - img "Andaman illustrative travel photography" [ref=f3e705]
            - 'link "Explore Andaman: Somewhere in the Blue" [ref=f3e707] [cursor=pointer]':
              - /url: /packages/andaman-somewhere-in-the-blue
            - generic [ref=f3e708]: Curated escape
            - 'button "Save Andaman: Somewhere in the Blue to wishlist" [ref=f3e709] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Andaman
              - emphasis: somewhere in the blue
            - generic [ref=f3e712]:
              - heading [level=3] [ref=f3e713]:
                - 'link "Andaman: Somewhere in the Blue" [ref=f3e714] [cursor=pointer]':
                  - /url: /packages/andaman-somewhere-in-the-blue
              - generic [ref=f3e715]: Port Blair to Neil Island
              - generic [ref=f3e719]:
                - generic [ref=f3e720]: 5N / 6D
                - generic [ref=f3e724]: 28 Nov 2026
              - generic [ref=f3e727]:
                - generic [ref=f3e728]:
                  - deletion [ref=f3e729]: ₹27,999
                  - strong [ref=f3e730]: ₹23,999 / person
                - generic [ref=f3e731]: Save₹4,000
              - generic [ref=f3e732]:
                - link "View Trip" [ref=f3e733] [cursor=pointer]:
                  - /url: /packages/andaman-somewhere-in-the-blue
                - button "Get a Quote" [ref=f3e734] [cursor=pointer]
          - article [ref=f3e735]:
            - img "Uttarakhand illustrative travel photography" [ref=f3e736]
            - 'link "Explore Rishikesh: A Riverside Weekend" [ref=f3e738] [cursor=pointer]':
              - /url: /packages/rishikesh-a-riverside-weekend
            - generic [ref=f3e739]: Curated escape
            - 'button "Save Rishikesh: A Riverside Weekend to wishlist" [ref=f3e740] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Uttarakhand
              - emphasis: leave the everyday behind
            - generic [ref=f3e743]:
              - heading [level=3] [ref=f3e744]:
                - 'link "Rishikesh: A Riverside Weekend" [ref=f3e745] [cursor=pointer]':
                  - /url: /packages/rishikesh-a-riverside-weekend
              - generic [ref=f3e746]: Delhi to Delhi
              - generic [ref=f3e750]:
                - generic [ref=f3e751]: 2N / 3D
                - generic [ref=f3e755]: 28 Nov 2026
              - generic [ref=f3e758]:
                - generic [ref=f3e759]:
                  - deletion [ref=f3e760]: ₹9,999
                  - strong [ref=f3e761]: ₹5,999 / person
                - generic [ref=f3e762]: Save₹4,000
              - generic [ref=f3e763]:
                - link "View Trip" [ref=f3e764] [cursor=pointer]:
                  - /url: /packages/rishikesh-a-riverside-weekend
                - button "Get a Quote" [ref=f3e765] [cursor=pointer]
          - article [ref=f3e766]:
            - img "Uttarakhand illustrative travel photography" [ref=f3e767]
            - 'link "Explore Chopta & Tungnath: Above the Everyday" [ref=f3e769] [cursor=pointer]':
              - /url: /packages/chopta-tungnath-above-the-everyday
            - generic [ref=f3e770]: Bestseller
            - 'button "Save Chopta & Tungnath: Above the Everyday to wishlist" [ref=f3e771] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Uttarakhand
              - emphasis: leave the everyday behind
            - generic [ref=f3e774]:
              - heading [level=3] [ref=f3e775]:
                - 'link "Chopta & Tungnath: Above the Everyday" [ref=f3e776] [cursor=pointer]':
                  - /url: /packages/chopta-tungnath-above-the-everyday
              - generic [ref=f3e777]: Rishikesh to Rishikesh
              - generic [ref=f3e781]:
                - generic [ref=f3e782]: 4N / 5D
                - generic [ref=f3e786]: 13 Mar 2027
              - generic [ref=f3e789]:
                - generic [ref=f3e790]:
                  - deletion [ref=f3e791]: ₹13,999
                  - strong [ref=f3e792]: ₹9,999 / person
                - generic [ref=f3e793]: Save₹4,000
              - generic [ref=f3e794]:
                - link "View Trip" [ref=f3e795] [cursor=pointer]:
                  - /url: /packages/chopta-tungnath-above-the-everyday
                - button "Get a Quote" [ref=f3e796] [cursor=pointer]
          - article [ref=f3e797]:
            - img "Himachal Pradesh illustrative travel artwork" [ref=f3e798]
            - 'link "Explore Triund: A Weekend under the Stars" [ref=f3e800] [cursor=pointer]':
              - /url: /packages/triund-a-weekend-under-the-stars
            - generic [ref=f3e801]: Curated escape
            - 'button "Save Triund: A Weekend under the Stars to wishlist" [ref=f3e802] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Himachal
              - emphasis: follow the mountain calling
            - generic [ref=f3e805]:
              - heading [level=3] [ref=f3e806]:
                - 'link "Triund: A Weekend under the Stars" [ref=f3e807] [cursor=pointer]':
                  - /url: /packages/triund-a-weekend-under-the-stars
              - generic [ref=f3e808]: Dharamshala to Triund
              - generic [ref=f3e812]:
                - generic [ref=f3e813]: 2N / 3D
                - generic [ref=f3e817]: 28 Nov 2026
              - generic [ref=f3e820]:
                - generic [ref=f3e821]:
                  - deletion [ref=f3e822]: ₹10,499
                  - strong [ref=f3e823]: ₹6,499 / person
                - generic [ref=f3e824]: Save₹4,000
              - generic [ref=f3e825]:
                - link "View Trip" [ref=f3e826] [cursor=pointer]:
                  - /url: /packages/triund-a-weekend-under-the-stars
                - button "Get a Quote" [ref=f3e827] [cursor=pointer]
          - article [ref=f3e828]:
            - img "Meghalaya illustrative travel artwork" [ref=f3e829]
            - 'link "Explore Meghalaya: Girls on the Go" [ref=f3e831] [cursor=pointer]':
              - /url: /packages/meghalaya-girls-on-the-go
            - generic [ref=f3e832]: Bestseller
            - 'button "Save Meghalaya: Girls on the Go to wishlist" [ref=f3e833] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Meghalaya
              - emphasis: somewhere above the clouds
            - generic [ref=f3e836]:
              - heading [level=3] [ref=f3e837]:
                - 'link "Meghalaya: Girls on the Go" [ref=f3e838] [cursor=pointer]':
                  - /url: /packages/meghalaya-girls-on-the-go
              - generic [ref=f3e839]: Guwahati to Dawki
              - generic [ref=f3e843]:
                - generic [ref=f3e844]: 5N / 6D
                - generic [ref=f3e848]: 28 Nov 2026
              - generic [ref=f3e851]:
                - generic [ref=f3e852]:
                  - deletion [ref=f3e853]: ₹22,999
                  - strong [ref=f3e854]: ₹18,999 / person
                - generic [ref=f3e855]: Save₹4,000
              - generic [ref=f3e856]:
                - link "View Trip" [ref=f3e857] [cursor=pointer]:
                  - /url: /packages/meghalaya-girls-on-the-go
                - button "Get a Quote" [ref=f3e858] [cursor=pointer]
          - article [ref=f3e859]:
            - img "Kerala illustrative travel photography" [ref=f3e860]
            - 'link "Explore Kerala: Your Journey, Your Pace" [ref=f3e862] [cursor=pointer]':
              - /url: /packages/kerala-your-journey-your-pace
            - generic [ref=f3e863]: Curated escape
            - 'button "Save Kerala: Your Journey, Your Pace to wishlist" [ref=f3e864] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Kerala
              - emphasis: slow down. breathe it in.
            - generic [ref=f3e867]:
              - heading [level=3] [ref=f3e868]:
                - 'link "Kerala: Your Journey, Your Pace" [ref=f3e869] [cursor=pointer]':
                  - /url: /packages/kerala-your-journey-your-pace
              - generic [ref=f3e870]: Kochi to Kumarakom
              - generic [ref=f3e874]:
                - generic [ref=f3e875]: 6N / 7D
                - generic [ref=f3e879]: 28 Nov 2026
              - generic [ref=f3e882]:
                - generic [ref=f3e883]:
                  - deletion [ref=f3e884]: ₹25,999
                  - strong [ref=f3e885]: ₹21,999 / person
                - generic [ref=f3e886]: Save₹4,000
              - generic [ref=f3e887]:
                - link "View Trip" [ref=f3e888] [cursor=pointer]:
                  - /url: /packages/kerala-your-journey-your-pace
                - button "Get a Quote" [ref=f3e889] [cursor=pointer]
          - article [ref=f3e890]:
            - img "Kashmir illustrative travel photography" [ref=f3e891]
            - 'link "Explore Kashmir for Two: A Mountain Love Story" [ref=f3e893] [cursor=pointer]':
              - /url: /packages/kashmir-for-two-a-mountain-love-story
            - generic [ref=f3e894]: Curated escape
            - 'button "Save Kashmir for Two: A Mountain Love Story to wishlist" [ref=f3e895] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Kashmir
              - emphasis: a little closer to paradise
            - generic [ref=f3e898]:
              - heading [level=3] [ref=f3e899]:
                - 'link "Kashmir for Two: A Mountain Love Story" [ref=f3e900] [cursor=pointer]':
                  - /url: /packages/kashmir-for-two-a-mountain-love-story
              - generic [ref=f3e901]: Srinagar to Gulmarg
              - generic [ref=f3e905]:
                - generic [ref=f3e906]: 6N / 7D
                - generic [ref=f3e910]: 28 Nov 2026
              - generic [ref=f3e913]:
                - generic [ref=f3e914]:
                  - deletion [ref=f3e915]: ₹28,999
                  - strong [ref=f3e916]: ₹24,999 / person
                - generic [ref=f3e917]: Save₹4,000
              - generic [ref=f3e918]:
                - link "View Trip" [ref=f3e919] [cursor=pointer]:
                  - /url: /packages/kashmir-for-two-a-mountain-love-story
                - button "Get a Quote" [ref=f3e920] [cursor=pointer]
        - generic [ref=f3e921]:
          - paragraph [ref=f3e922]: Illustrative art & photography · Sample prices and departures
          - generic [ref=f3e923]:
            - button "Show Upcoming Trips page 1" [pressed] [ref=f3e924] [cursor=pointer]
            - button "Show Upcoming Trips page 2" [ref=f3e925] [cursor=pointer]
            - button "Show Upcoming Trips page 3" [ref=f3e926] [cursor=pointer]
            - button "Show Upcoming Trips page 4" [ref=f3e927] [cursor=pointer]
          - link "View all trips" [ref=f3e928] [cursor=pointer]:
            - /url: /upcoming-trips
      - generic [ref=f3e929]:
        - generic [ref=f3e930]:
          - generic [ref=f3e931]:
            - generic [ref=f3e932]: YOUR NEXT GREAT STORY STARTS HERE
            - heading "Best Sellers" [level=2] [ref=f3e935]
          - generic [ref=f3e936]:
            - button "Previous Best Sellers" [disabled] [ref=f3e937]
            - button "Next Best Sellers" [disabled] [ref=f3e940]
        - tablist "Best Sellers categories" [ref=f3e943]:
          - tab "Backpacking" [selected] [ref=f3e944] [cursor=pointer]
          - tab "International" [ref=f3e945] [cursor=pointer]
          - tab "Road Trips" [ref=f3e946] [cursor=pointer]
          - tab "Treks" [ref=f3e947] [cursor=pointer]
          - tab "All Girls" [ref=f3e948] [cursor=pointer]
        - tabpanel [ref=f3e949]:
          - article [ref=f3e950]:
            - img "Himachal Pradesh illustrative travel artwork" [ref=f3e951]
            - 'link "Explore Manali & Kasol: Mountain Calling" [ref=f3e953] [cursor=pointer]':
              - /url: /packages/manali-kasol-mountain-calling
            - generic [ref=f3e954]: Community pick
            - 'button "Save Manali & Kasol: Mountain Calling to wishlist" [ref=f3e955] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Himachal
              - emphasis: follow the mountain calling
            - generic [ref=f3e958]:
              - heading [level=3] [ref=f3e959]:
                - 'link "Manali & Kasol: Mountain Calling" [ref=f3e960] [cursor=pointer]':
                  - /url: /packages/manali-kasol-mountain-calling
              - generic [ref=f3e961]: Delhi to Kasol
              - generic [ref=f3e965]:
                - generic [ref=f3e966]: 5N / 6D
                - generic [ref=f3e970]: Nov – Apr
              - generic [ref=f3e973]:
                - generic [ref=f3e974]:
                  - deletion [ref=f3e975]: ₹12,999
                  - strong [ref=f3e976]: ₹8,999 / person
                - generic [ref=f3e977]: Save₹4,000
              - generic [ref=f3e978]:
                - link "View Trip" [ref=f3e979] [cursor=pointer]:
                  - /url: /packages/manali-kasol-mountain-calling
                - button "Get a Quote" [ref=f3e980] [cursor=pointer]
          - article [ref=f3e981]:
            - img "Meghalaya illustrative travel artwork" [ref=f3e982]
            - 'link "Explore Meghalaya: Into the Clouds" [ref=f3e984] [cursor=pointer]':
              - /url: /packages/meghalaya-into-the-clouds
            - generic [ref=f3e985]: Bestseller
            - 'button "Save Meghalaya: Into the Clouds to wishlist" [ref=f3e986] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Meghalaya
              - emphasis: somewhere above the clouds
            - generic [ref=f3e989]:
              - heading [level=3] [ref=f3e990]:
                - 'link "Meghalaya: Into the Clouds" [ref=f3e991] [cursor=pointer]':
                  - /url: /packages/meghalaya-into-the-clouds
              - generic [ref=f3e992]: Guwahati to Cherrapunji
              - generic [ref=f3e996]:
                - generic [ref=f3e997]: 5N / 6D
                - generic [ref=f3e1001]: Nov – Apr
              - generic [ref=f3e1004]:
                - generic [ref=f3e1005]:
                  - deletion [ref=f3e1006]: ₹21,999
                  - strong [ref=f3e1007]: ₹17,999 / person
                - generic [ref=f3e1008]: Save₹4,000
              - generic [ref=f3e1009]:
                - link "View Trip" [ref=f3e1010] [cursor=pointer]:
                  - /url: /packages/meghalaya-into-the-clouds
                - button "Get a Quote" [ref=f3e1011] [cursor=pointer]
          - article [ref=f3e1012]:
            - img "Bhutan illustrative travel photography" [ref=f3e1013]
            - 'link "Explore Bhutan: Happiness along the Way" [ref=f3e1015] [cursor=pointer]':
              - /url: /packages/bhutan-happiness-along-the-way
            - generic [ref=f3e1016]: Bestseller
            - 'button "Save Bhutan: Happiness along the Way to wishlist" [ref=f3e1017] [cursor=pointer]'
            - generic [aria-hidden]:
              - generic: FIND YOUR TRIPPY SIDE
              - strong: Bhutan
              - emphasis: new places. new perspectives.
            - generic [ref=f3e1020]:
              - heading [level=3] [ref=f3e1021]:
                - 'link "Bhutan: Happiness along the Way" [ref=f3e1022] [cursor=pointer]':
                  - /url: /packages/bhutan-happiness-along-the-way
              - generic [ref=f3e1023]: Paro to Punakha
              - generic [ref=f3e1027]:
                - generic [ref=f3e1028]: 6N / 7D
                - generic [ref=f3e1032]: Nov – Apr
              - generic [ref=f3e1035]:
                - generic [ref=f3e1036]:
                  - deletion [ref=f3e1037]: ₹35,999
                  - strong [ref=f3e1038]: ₹28,999 / person
                - generic [ref=f3e1039]: Save₹7,000
              - generic [ref=f3e1040]:
                - link "View Trip" [ref=f3e1041] [cursor=pointer]:
                  - /url: /packages/bhutan-happiness-along-the-way
                - button "Get a Quote" [ref=f3e1042] [cursor=pointer]
        - generic [ref=f3e1043]:
          - paragraph [ref=f3e1044]: Illustrative art & photography · Sample prices and departures
          - button "Show Best Sellers page 1" [pressed] [ref=f3e1046] [cursor=pointer]
          - link "View all trips" [ref=f3e1047] [cursor=pointer]:
            - /url: /packages
      - generic [ref=f3e1048]:
        - generic [ref=f3e1049]:
          - generic [ref=f3e1050]: PAY LESS. TRAVEL MORE.
          - heading "Big dreams. A smarter budget." [level=2] [ref=f3e1054]: Big dreams.A smarter budget.
          - paragraph [ref=f3e1055]: Your next adventure should fit your life.Build an itinerary around the things that matter to you.
          - generic [ref=f3e1056]:
            - generic [ref=f3e1057]: Your destination
            - generic [ref=f3e1061]: Your budget
            - generic [ref=f3e1065]: Your dates
          - link "Make it my kind of trip" [ref=f3e1068] [cursor=pointer]:
            - /url: /customized-trips
        - generic [aria-hidden] [ref=f3e1069]:
          - generic [ref=f3e1070]: take the scenic route
          - generic [ref=f3e1073]: a little island time
          - generic [ref=f3e1076]: find a new perspective
          - generic [ref=f3e1079]: ✦
      - generic [ref=f3e1080]:
        - generic [ref=f3e1081]:
          - generic [ref=f3e1082]:
            - generic [ref=f3e1083]: A LITTLE MORE PERSONAL
            - heading "Customized Tours" [level=2] [ref=f3e1084]
          - generic [ref=f3e1085]:
            - button "Previous customized destinations" [ref=f3e1086] [cursor=pointer]
            - button "Next customized destinations" [ref=f3e1089] [cursor=pointer]
        - tablist "Customized tour destinations" [ref=f3e1092]:
          - tab "International" [selected] [ref=f3e1093] [cursor=pointer]
          - tab "Within India" [ref=f3e1094] [cursor=pointer]
        - tabpanel [ref=f3e1095]:
          - link "Bali travel scenery 2 sample trips Bali Island days, endless ways Your dates. Your way." [ref=f3e1096] [cursor=pointer]:
            - /url: /destinations/bali
            - img "Bali travel scenery" [ref=f3e1097]
            - generic [ref=f3e1098]: 2 sample trips
            - generic [ref=f3e1099]:
              - heading "Bali" [level=3] [ref=f3e1100]
              - paragraph [ref=f3e1101]: Island days, endless ways
              - generic [ref=f3e1102]: Your dates. Your way.
          - link "Thailand travel scenery 1 sample trip Thailand A different kind of everyday Your dates. Your way." [ref=f3e1103] [cursor=pointer]:
            - /url: /destinations/thailand
            - img "Thailand travel scenery" [ref=f3e1104]
            - generic [ref=f3e1105]: 1 sample trip
            - generic [ref=f3e1106]:
              - heading "Thailand" [level=3] [ref=f3e1107]
              - paragraph [ref=f3e1108]: A different kind of everyday
              - generic [ref=f3e1109]: Your dates. Your way.
          - link "Vietnam travel scenery 1 sample trip Vietnam Made for curious souls Your dates. Your way." [ref=f3e1110] [cursor=pointer]:
            - /url: /destinations/vietnam
            - img "Vietnam travel scenery" [ref=f3e1111]
            - generic [ref=f3e1112]: 1 sample trip
            - generic [ref=f3e1113]:
              - heading "Vietnam" [level=3] [ref=f3e1114]
              - paragraph [ref=f3e1115]: Made for curious souls
              - generic [ref=f3e1116]: Your dates. Your way.
          - link "Dubai travel scenery 1 sample trip Dubai Beyond the skyline Your dates. Your way." [ref=f3e1117] [cursor=pointer]:
            - /url: /destinations/dubai
            - img "Dubai travel scenery" [ref=f3e1118]
            - generic [ref=f3e1119]: 1 sample trip
            - generic [ref=f3e1120]:
              - heading "Dubai" [level=3] [ref=f3e1121]
              - paragraph [ref=f3e1122]: Beyond the skyline
              - generic [ref=f3e1123]: Your dates. Your way.
          - link "Singapore travel scenery 1 sample trip Singapore Small island, big discoveries Your dates. Your way." [ref=f3e1124] [cursor=pointer]:
            - /url: /destinations/singapore
            - img "Singapore travel scenery" [ref=f3e1125]
            - generic [ref=f3e1126]: 1 sample trip
            - generic [ref=f3e1127]:
              - heading "Singapore" [level=3] [ref=f3e1128]
              - paragraph [ref=f3e1129]: Small island, big discoveries
              - generic [ref=f3e1130]: Your dates. Your way.
          - link "Bhutan travel scenery 1 sample trip Bhutan A breath of something different Your dates. Your way." [ref=f3e1131] [cursor=pointer]:
            - /url: /destinations/bhutan
            - img "Bhutan travel scenery" [ref=f3e1132]
            - generic [ref=f3e1133]: 1 sample trip
            - generic [ref=f3e1134]:
              - heading "Bhutan" [level=3] [ref=f3e1135]
              - paragraph [ref=f3e1136]: A breath of something different
              - generic [ref=f3e1137]: Your dates. Your way.
          - link "Maldives travel scenery 1 sample trip Maldives Let the world wait Your dates. Your way." [ref=f3e1138] [cursor=pointer]:
            - /url: /destinations/maldives
            - img "Maldives travel scenery" [ref=f3e1139]
            - generic [ref=f3e1140]: 1 sample trip
            - generic [ref=f3e1141]:
              - heading "Maldives" [level=3] [ref=f3e1142]
              - paragraph [ref=f3e1143]: Let the world wait
              - generic [ref=f3e1144]: Your dates. Your way.
          - link "Malaysia travel scenery 1 sample trip Malaysia A world of little wonders Your dates. Your way." [ref=f3e1145] [cursor=pointer]:
            - /url: /destinations/malaysia
            - img "Malaysia travel scenery" [ref=f3e1146]
            - generic [ref=f3e1147]: 1 sample trip
            - generic [ref=f3e1148]:
              - heading "Malaysia" [level=3] [ref=f3e1149]
              - paragraph [ref=f3e1150]: A world of little wonders
              - generic [ref=f3e1151]: Your dates. Your way.
        - generic [ref=f3e1152]:
          - paragraph [ref=f3e1153]: Somewhere you’ve always wanted to go. A trip that’s entirely yours.
          - link "Plan a custom trip" [ref=f3e1154] [cursor=pointer]:
            - /url: /customized-trips
      - generic [ref=f3e1156]:
        - generic [ref=f3e1158]:
          - generic [ref=f3e1159]: A LITTLE MORE HEART IN EVERY JOURNEY
          - heading "Why go the TrippyBaba way?" [level=2] [ref=f3e1160]
          - paragraph [ref=f3e1161]: Because how you travel matters just as much as where you go.
        - generic [ref=f3e1162]:
          - generic [ref=f3e1163]:
            - heading "Big experiences. Fair prices." [level=3] [ref=f3e1168]
            - paragraph [ref=f3e1169]: More of what makes a trip memorable, with a budget that makes sense.
          - generic [ref=f3e1170]:
            - heading "Every detail, thought through." [level=3] [ref=f3e1174]
            - paragraph [ref=f3e1175]: Thoughtful routes, local moments and just enough room for the unexpected.
          - generic [ref=f3e1176]:
            - heading "Your trip. Your rhythm." [level=3] [ref=f3e1183]
            - paragraph [ref=f3e1184]: A group adventure or a private escape — find a travel style that feels like you.
          - generic [ref=f3e1185]:
            - heading "A little help along the way." [level=3] [ref=f3e1189]
            - paragraph [ref=f3e1190]: A travel support approach built around the questions that matter to you.
          - generic [ref=f3e1191]:
            - heading "Beyond the usual." [level=3] [ref=f3e1195]
            - paragraph [ref=f3e1196]: Quiet trails, little-known corners and places that stay with you.
          - generic [ref=f3e1197]:
            - heading "Strangers to travel buddies." [level=3] [ref=f3e1204]
            - paragraph [ref=f3e1205]: Shared sunsets and good conversations. That’s the beauty of going together.
      - generic [ref=f3e1208]:
        - generic [ref=f3e1209]:
          - generic [ref=f3e1211]:
            - generic [ref=f3e1212]: GOOD PLACES. EVEN BETTER COMPANY.
            - heading "A trip ends. The stories don’t." [level=2] [ref=f3e1213]
            - paragraph [ref=f3e1214]: A glimpse of the moments we travel for. Illustrative community gallery.
          - generic [ref=f3e1215]: "#FindYourTrippySide"
        - generic [ref=f3e1216]:
          - generic [ref=f3e1217]:
            - img "Mountain hiking inspiration" [ref=f3e1218]
            - generic [ref=f3e1219]: take the long way
          - generic [ref=f3e1220]:
            - img "Friends sharing a moment" [ref=f3e1221]
            - generic [ref=f3e1222]: find your people
          - generic [ref=f3e1223]:
            - img "Island travel inspiration" [ref=f3e1224]
            - generic [ref=f3e1225]: stay a little longer
          - generic [ref=f3e1226]:
            - img "Mountain road trip inspiration" [ref=f3e1227]
            - generic [ref=f3e1228]: make it a memory
        - generic [ref=f3e1229]:
          - generic [ref=f3e1230]:
            - heading "The little things that stay with you." [level=3] [ref=f3e1234]: The little thingsthat stay with you.
            - generic [ref=f3e1235]: Fictional reviews · Layout demo
          - generic [ref=f3e1236]:
            - paragraph [ref=f3e1237]: “The kind of trip where you forget to check your phone. Mountain mornings, new friends and so many little moments I’d love to relive.”
            - generic [ref=f3e1238]:
              - generic [ref=f3e1239]: AM
              - generic [ref=f3e1240]:
                - strong [ref=f3e1241]: Aarav M.
                - generic [ref=f3e1242]: A mountain escape · Sample review
          - generic [ref=f3e1243]:
            - button "Previous sample review" [ref=f3e1244] [cursor=pointer]
            - button "Next sample review" [ref=f3e1247] [cursor=pointer]
      - generic [ref=f3e1251]:
        - generic [ref=f3e1252]:
          - generic [ref=f3e1253]:
            - generic [ref=f3e1254]: FUEL FOR YOUR WANDERLUST
            - heading "A little inspiration for the road." [level=2] [ref=f3e1255]
            - paragraph [ref=f3e1256]: Travel stories, thoughtful tips and reasons to pack that bag.
          - link "Read the journal" [ref=f3e1257] [cursor=pointer]:
            - /url: /blogs
        - generic [ref=f3e1258]:
          - generic [ref=f3e1259]:
            - link [ref=f3e1260] [cursor=pointer]:
              - /url: /blogs/a-slower-side-of-kashmir
              - img "The Kashmir you discover when you slow down" [ref=f3e1261]
            - generic [ref=f3e1262]:
              - generic [ref=f3e1263]: Destination stories
              - generic [ref=f3e1264]: 5 min read
            - heading [level=3] [ref=f3e1265]:
              - link "The Kashmir you discover when you slow down" [ref=f3e1266] [cursor=pointer]:
                - /url: /blogs/a-slower-side-of-kashmir
            - paragraph [ref=f3e1267]: "Beyond the postcard views: lake mornings, little cafés and the joy of taking your time."
            - link "Read the story" [ref=f3e1268] [cursor=pointer]:
              - /url: /blogs/a-slower-side-of-kashmir
          - generic [ref=f3e1269]:
            - link [ref=f3e1270] [cursor=pointer]:
              - /url: /blogs/your-first-group-trip
              - img "Your first group trip? Here’s your starting point" [ref=f3e1271]
            - generic [ref=f3e1272]:
              - generic [ref=f3e1273]: Travel together
              - generic [ref=f3e1274]: 4 min read
            - heading [level=3] [ref=f3e1275]:
              - link "Your first group trip? Here’s your starting point" [ref=f3e1276] [cursor=pointer]:
                - /url: /blogs/your-first-group-trip
            - paragraph [ref=f3e1277]: A small guide to packing light, meeting new people and saying yes to a new adventure.
            - link "Read the story" [ref=f3e1278] [cursor=pointer]:
              - /url: /blogs/your-first-group-trip
          - generic [ref=f3e1279]:
            - link [ref=f3e1280] [cursor=pointer]:
              - /url: /blogs/bali-beyond-the-beaches
              - 'img "Bali beyond the beaches: a curious traveller’s guide" [ref=f3e1281]'
            - generic [ref=f3e1282]:
              - generic [ref=f3e1283]: Travel inspiration
              - generic [ref=f3e1284]: 6 min read
            - heading [level=3] [ref=f3e1285]:
              - 'link "Bali beyond the beaches: a curious traveller’s guide" [ref=f3e1286] [cursor=pointer]':
                - /url: /blogs/bali-beyond-the-beaches
            - paragraph [ref=f3e1287]: Rice terraces, creative corners and a slower island rhythm. There’s more to discover.
            - link "Read the story" [ref=f3e1288] [cursor=pointer]:
              - /url: /blogs/bali-beyond-the-beaches
      - generic [ref=f3e1290]:
        - generic [ref=f3e1291]:
          - generic [ref=f3e1292]: A FEW THINGS YOU MIGHT BE WONDERING
          - heading "Good questions. Honest answers." [level=2] [ref=f3e1293]: Good questions.Honest answers.
          - paragraph [ref=f3e1294]: Still have something on your mind?We’re here to help you figure it out.
          - link "Let’s talk travel" [ref=f3e1295] [cursor=pointer]:
            - /url: /contact
        - generic [ref=f3e1296]:
          - generic [ref=f3e1297]:
            - heading [level=3] [ref=f3e1298]:
              - button "How do I book a trip with TrippyBaba?" [expanded] [ref=f3e1299] [cursor=pointer]
            - paragraph [ref=f3e1302]: Choose a package and select Enquire Now. This frontend demo lets you try the full enquiry flow. It does not make a booking or send your details to a travel team.
          - heading [level=3] [ref=f3e1304]:
            - button "Can I join a group trip as a solo traveller?" [ref=f3e1305] [cursor=pointer]
          - heading [level=3] [ref=f3e1308]:
            - button "Can you customise my itinerary?" [ref=f3e1309] [cursor=pointer]
          - heading [level=3] [ref=f3e1312]:
            - button "How do payments and cancellations work?" [ref=f3e1313] [cursor=pointer]
          - heading [level=3] [ref=f3e1316]:
            - button "What is included in a package?" [ref=f3e1317] [cursor=pointer]
          - heading [level=3] [ref=f3e1320]:
            - button "Can I plan a private trip for a group?" [ref=f3e1321] [cursor=pointer]
  - contentinfo [ref=f3e1323]:
    - generic [ref=f3e1324]:
      - generic [ref=f3e1325]:
        - generic [ref=f3e1326]:
          - generic [ref=f3e1327]: THE WORLD IS CALLING
          - heading "Collect moments. Leave the ordinary behind." [level=2] [ref=f3e1328]: Collect moments.Leave the ordinary behind.
        - link "Find your next adventure" [ref=f3e1329] [cursor=pointer]:
          - /url: /customized-trips
      - generic [ref=f3e1333]:
        - generic [ref=f3e1334]:
          - link "TrippyBaba home" [ref=f3e1335] [cursor=pointer]:
            - /url: /
            - img "Trippy Baba - Pay less travel more" [ref=f3e1337]
          - paragraph [ref=f3e1338]: For the curious souls, the mountain chasers and the “let’s just go” kind of people.
          - generic [ref=f3e1339]:
            - link "Instagram contact information" [ref=f3e1340] [cursor=pointer]:
              - /url: /contact#social
            - link "Facebook contact information" [ref=f3e1344] [cursor=pointer]:
              - /url: /contact#social
            - link "YouTube contact information" [ref=f3e1347] [cursor=pointer]:
              - /url: /contact#social
        - generic [ref=f3e1351]:
          - heading "Discover TrippyBaba" [level=3] [ref=f3e1352]
          - link "Our story" [ref=f3e1353] [cursor=pointer]:
            - /url: /about
          - link "All trips" [ref=f3e1354] [cursor=pointer]:
            - /url: /packages
          - link "Upcoming departures" [ref=f3e1355] [cursor=pointer]:
            - /url: /upcoming-trips
          - link "Customised trips" [ref=f3e1356] [cursor=pointer]:
            - /url: /customized-trips
          - link "Travel journal" [ref=f3e1357] [cursor=pointer]:
            - /url: /blogs
          - link "Get in touch" [ref=f3e1358] [cursor=pointer]:
            - /url: /contact
        - generic [ref=f3e1359]:
          - heading "Explore India" [level=3] [ref=f3e1360]
          - link "Kashmir" [ref=f3e1361] [cursor=pointer]:
            - /url: /destinations/kashmir
          - link "Himachal Pradesh" [ref=f3e1362] [cursor=pointer]:
            - /url: /destinations/himachal
          - link "Spiti Valley" [ref=f3e1363] [cursor=pointer]:
            - /url: /destinations/spiti
          - link "Ladakh" [ref=f3e1364] [cursor=pointer]:
            - /url: /destinations/ladakh
          - link "Meghalaya" [ref=f3e1365] [cursor=pointer]:
            - /url: /destinations/meghalaya
          - link "Kerala" [ref=f3e1366] [cursor=pointer]:
            - /url: /destinations/kerala
        - generic [ref=f3e1367]:
          - heading "Go international" [level=3] [ref=f3e1368]
          - link "Bali" [ref=f3e1369] [cursor=pointer]:
            - /url: /destinations/bali
          - link "Thailand" [ref=f3e1370] [cursor=pointer]:
            - /url: /destinations/thailand
          - link "Vietnam" [ref=f3e1371] [cursor=pointer]:
            - /url: /destinations/vietnam
          - link "Dubai" [ref=f3e1372] [cursor=pointer]:
            - /url: /destinations/dubai
          - link "Bhutan" [ref=f3e1373] [cursor=pointer]:
            - /url: /destinations/bhutan
          - link "Maldives" [ref=f3e1374] [cursor=pointer]:
            - /url: /destinations/maldives
        - generic [ref=f3e1375]:
          - heading "Your kind of travel" [level=3] [ref=f3e1376]
          - link "Backpacking Trips" [ref=f3e1377] [cursor=pointer]:
            - /url: /packages?category=Backpacking%20Trips
          - link "Road Trips" [ref=f3e1378] [cursor=pointer]:
            - /url: /packages?category=Road%20Trips
          - link "Himalayan Treks" [ref=f3e1379] [cursor=pointer]:
            - /url: /packages?category=Himalayan%20Treks
          - link "All Girls Trips" [ref=f3e1380] [cursor=pointer]:
            - /url: /packages?category=All%20Girls%20Trips
          - heading "Say hello" [level=3] [ref=f3e1381]
          - link "Contact details coming soon" [ref=f3e1382] [cursor=pointer]:
            - /url: /contact
          - paragraph [ref=f3e1386]: Made for adventures in India & beyond
      - generic [ref=f3e1390]:
        - generic [ref=f3e1391]: © 2026 TrippyBaba. A frontend travel demo.
        - generic [ref=f3e1392]:
          - link "Privacy Policy" [ref=f3e1393] [cursor=pointer]:
            - /url: /policies/privacy
          - link "Terms & Conditions" [ref=f3e1394] [cursor=pointer]:
            - /url: /policies/terms
          - link "Cancellation Policy" [ref=f3e1395] [cursor=pointer]:
            - /url: /policies/cancellation
      - paragraph [ref=f3e1396]: Sample prices, departures, availability and traveller stories are for demonstration only. No bookings, payments or enquiries are processed.
  - button "Open travel assistance" [ref=f3e1397] [cursor=pointer]:
    - generic [ref=f3e1400]: Let’s plan a trip
  - button "Open Next.js Dev Tools" [ref=f3e1406] [cursor=pointer]:
    - generic [ref=f3e1409]:
      - text: Compiling
      - generic [ref=f3e1410]:
        - generic [ref=f3e1411]: .
        - generic [ref=f3e1412]: .
        - generic [ref=f3e1413]: .
  - alert [ref=f3e1414]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('theme toggle reveals from its centre and persists through navigation and reload', async ({ page }) => {
  4  |   await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  5  |   const errors: string[] = [];
  6  |   page.on('pageerror', error => errors.push(error.message));
  7  |   page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  8  |   await page.goto('/');
  9  |   const toggle = page.getByRole('switch', { name: 'Dark theme' });
  10 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  11 |   await expect(page.locator('.site-header .original-logo')).toHaveAttribute('src', /plain_logo/);
  12 |   await page.evaluate(async () => { await document.fonts.ready; });
  13 |   await page.waitForFunction(() => getComputedStyle(document.querySelector('.adventure-copy h1')!).opacity === '1');
  14 |   await toggle.click();
  15 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  16 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  17 |   const animations = await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)').map(animation => (animation.effect as KeyframeEffect).getKeyframes()));
  18 |   expect(animations.length).toBe(1);
  19 |   expect(animations[0][0].clipPath).toMatch(/^circle\(0px at /);
  20 |   await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  21 |   await toggle.click();
  22 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  23 |   await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  24 |   await toggle.click();
  25 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  26 |   await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  27 |   await page.goto('/packages');
  28 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  29 |   await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 22, 25)');
  30 |   await expect(page.locator('.package-card').first()).toHaveCSS('background-color', 'rgb(25, 34, 38)');
  31 |   await page.reload();
  32 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  33 |   await toggle.focus();
  34 |   await page.keyboard.press('Space');
  35 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  36 |   await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 251, 249)');
  37 |   expect(errors).toEqual([]);
  38 | });
  39 | 
  40 | test('system theme and reduced motion work without animation', async ({ page }) => {
  41 |   await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  42 |   await page.goto('/contact');
  43 |   const toggle = page.getByRole('switch', { name: 'Dark theme' });
  44 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  45 |   await expect(page.locator('.page-opening-curtain')).toHaveCSS('display', 'none');
  46 |   await toggle.click();
  47 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  48 |   expect(await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)').length)).toBe(0);
  49 |   await page.reload();
  50 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  51 |   await expect(page.locator('input').first()).toHaveCSS('color', 'rgb(25, 45, 40)');
  52 | });
  53 | 
  54 | test('themes keep the homepage and forms within small viewports', async ({ page }) => {
  55 |   const errors: string[] = [];
  56 |   page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  57 |   await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  58 |   for (const width of [320, 390, 768, 1440]) {
  59 |     await page.setViewportSize({ width, height: 950 });
  60 |     await page.goto('/');
  61 |     const toggle = page.getByRole('switch', { name: 'Dark theme' });
  62 |     await expect(toggle).toBeInViewport();
  63 |     for (let i = 0; i < 2; i++) {
  64 |       expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  65 |       await expect(page.locator('.hero-scene img').first()).toHaveCSS('filter', 'none');
  66 |       await page.screenshot({ path: `artifacts/previews/theme-${await page.locator('html').getAttribute('data-theme')}-${width}.png` });
  67 |       await toggle.click();
  68 |     }
  69 |   }
> 70 |   expect(errors).toEqual([]);
     |                  ^ Error: expect(received).toEqual(expected) // deep equality
  71 | });
  72 | 
```