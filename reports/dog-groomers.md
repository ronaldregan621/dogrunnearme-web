# Dog groomers and self serve dog wash report

Branch: `cursor/dog-groomers-directory-4e7d`
Base: `main` at squash merge of PR #10 (`662552318ef8cb2e039b0d9c2f07fc582d009e69`)
Verified date (America/New_York): 2026-12-22
PR: https://github.com/ronaldregan621/dogrunnearme-web/pull/12
Preview: https://dogrunnearme-web-git-cursor-dog-groome-35a230-kamaal-s-projects.vercel.app/dog-groomers
Feature commit: `f5e5f2bc9ffc9e43b223e322b340b7cfccc77e1d`
Head SHA: the branch tip after the report SHA note is committed

## Counts

| Scope | Count |
| --- | --- |
| Total listings | 93 |
| Westchester region | 40 |
| Fairfield region | 53 |
| Fairfield County page, including Westchester mobiles that list Greenwich | 55 |
| Groomer type | 69 |
| Self serve wash type | 19 |
| Mobile groomer type | 11 |
| Detail pages | 62 |
| Card only listings | 31 |
| Left out | 23 |

Some shops carry more than one type. Pooch Parlor is a salon that also offers mobile grooming. The hub type counts can overlap.

Card only listings, kept as full cards on the hub, county pages, and wash page: every Petco and PetSmart salon, plus Pet Pantry Rye, Pet Pantry Scarsdale, Pet Pantry Riverside, Pet Pantry Wilton, Pet Pantry New Canaan, Pet Pantry Fairfield, Pet Supplies Plus Shelton, Choice Pet Hartsdale, Choice Pet Westport, Choice Pet Shelton, Choice Pet Ridgefield, Choice Pet Darien, and Choice Pet Trumbull. Choice Pet Fairfield keeps a detail page because its store page names Lake Hills Plaza.

## Reviewer changes

1. Town by town research added verified shops and chain locations. That pass reached 94 listings before Southbury was removed. Facts come only from each business website or official chain location page.
2. The Grooming Room, Latina Paws, Chelita's Grooming, and Pooch Parlor do not show a street address or map pin. Each page says the town, and to call for the address. The Grooming Room hours are Tuesdays, Fridays, and Saturdays, by appointment.
3. Strawberry Hill hours include office hours and dog wash hours from the official wash, contact, and location pages. The unconfirmed hours note is gone.
4. Internal notes are not rendered. Price notes that described a page were rewritten into owner facing price facts.
5. The partnership sentence and the top notice banner are removed. Meta descriptions tell a dog owner what the page helps them do.
6. The six Pet Pantry stores and other address, phone, and hours wash listings have no detail page. Their old detail URLs return 404 and are not in the sitemap.
7. Detail titles use the business name, service, and town, such as "Neon Dog: Dog Groomer in Norwalk, CT".
8. Sparky Suds and The Luxe Dog list Greenwich, so they also appear on the Fairfield County page with Dogfather Mobile, Lucky Dog Fairfield, and H. Williams.


## Follow up fixes

1. Choice Pet Southbury was removed because Southbury is in New Haven County. The Southbury town center was removed too. Every remaining listing town was checked: Westchester towns are in Westchester County, and Fairfield towns including Brookfield, Monroe, Newtown, Bethel, Shelton, Stratford, and Riverside are in Fairfield County. Riverside is part of Greenwich.
2. Petco and PetSmart pages repeated the same chain text with a different address, so those salons are full cards without detail pages. Self wash stores that only had an address, phone, and hours were already cards. Choice Pet Fairfield keeps a detail page because the store page names Lake Hills Plaza. Sitemap, card links, and ItemList structured data point card only listings at the county page card.
3. Every detail title now uses one pattern with a colon and state, such as `Dogfather Fairfield: Dog Groomer in Fairfield, CT`. The site name is added only when the title stays at 60 characters or fewer. Titles are not padded to reach a length.
4. Hub county cards count each listing once: 40 in Westchester and 53 in Fairfield, which add to 93. The Fairfield County page says that some Westchester mobile groomers also serve Greenwich.

## Named town coverage

| Town | What is listed |
| --- | --- |
| Yonkers | Sparky Suds Mobile Grooming (mobile service area); Petco Yonkers (listed in town); PetSmart Yonkers (listed in town); Your Pet's Paradise (listed in town); Dogs World Grooming (listed in town); Latina Paws (listed in town); Lucky Dog Mobile Groomers Westchester (mobile service area) |
| Mount Vernon | Sparky Suds Mobile Grooming (mobile service area); Petco Mount Vernon (listed in town); Lucky Dog Mobile Groomers Westchester (mobile service area); Puppy Playground (listed in town) |
| Larchmont | Sparky Suds Mobile Grooming (mobile service area); The Luxe Dog (mobile service area); Petco Larchmont (listed in town); Lucky Dog Mobile Groomers Westchester (mobile service area) |
| Mamaroneck | Sparky Suds Mobile Grooming (mobile service area); The Luxe Dog (mobile service area); Shampooch Dog Salon (listed in town); Lucky Dog Mobile Groomers Westchester (mobile service area) |
| Port Chester | Sparky Suds Mobile Grooming (mobile service area); Wellingtons Dog Grooming (listed in town); Bark and Mane Westchester (mobile service area); Lucky Dog Mobile Groomers Westchester (mobile service area); Pet Spa Center (listed in town) |
| Tarrytown | Sparky Suds Mobile Grooming (mobile service area); The Luxe Dog (mobile service area); Bark and Mane Westchester (mobile service area); Lucky Dog Mobile Groomers Westchester (mobile service area); Zoomin Groomin Pleasantville (mobile service area); Pooch Parlor (mobile service area) |
| Ossining | Sparky Suds Mobile Grooming (mobile service area); Get Groomed Pet Salon (listed in town); Bark and Mane Westchester (mobile service area); Zoomin Groomin Pleasantville (mobile service area); Pooch Parlor (mobile service area) |
| Peekskill | Precision Mobile Pet Grooming (listed in town); Pooch Parlor (mobile service area) |
| Croton-on-Hudson | Croton's Pampered Pet (listed in town); Bark and Mane Westchester (mobile service area); Pooch Parlor (mobile service area) |
| Pleasantville | Sparky Suds Mobile Grooming (mobile service area); Bark and Mane Westchester (mobile service area); Zoomin Groomin Pleasantville (listed in town); Pooch Parlor (mobile service area) |
| Bedford Hills | Sparky Suds Mobile Grooming (mobile service area); Bark and Mane Westchester (mobile service area); Lucky Paws Bedford Hills (listed in town); Lucky Dog Mobile Groomers Westchester (mobile service area); Zoomin Groomin Pleasantville (mobile service area); Pooch Parlor (mobile service area) |
| Somers | Sparky Suds Mobile Grooming (mobile service area); Bark and Mane Westchester (mobile service area) |
| Greenwich | Sparky Suds Mobile Grooming (mobile service area); The Luxe Dog (mobile service area); Jauja Pet Greenwich (listed in town); K9 Studio (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area); H. Williams Mobile Pet Spa (mobile service area) |
| Stamford | Groom to Bloom Dog Grooming (listed in town); PetSmart Stamford (listed in town); Woof To Purrfection (listed in town); K9 Petz (listed in town); Pawlor Fur Dogs (listed in town); Doggie Depot (listed in town); Lucky Dog Mobile Groomers Fairfield (mobile service area); H. Williams Mobile Pet Spa (mobile service area) |
| Darien | Choice Pet Darien (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area); H. Williams Mobile Pet Spa (mobile service area) |
| Danbury | Petco Danbury (listed in town); Woof Gang Danbury (listed in town); Wags Danbury Grooming (listed in town); Central Bark Danbury (listed in town); The Natural Dog Salon (listed in town); Beyond The Flea (listed in town); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Bethel | The Pampered Pooch (listed in town); Fluffy Puppy Dog Grooming (listed in town); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Ridgefield | Choice Pet Ridgefield (listed in town); Treated Groom Spa (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Newtown | Groomer Has It (listed in town); Dogfather Mobile Grooming (mobile service area) |
| Trumbull | Choice Pet Trumbull (listed in town); Wet Paws Dog Grooming (listed in town); Pet Degree Trumbull (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Bridgeport | Petco Bridgeport (listed in town); Pawtero Bridgeport (listed in town); Lamar Grooming Studio (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Shelton | Pet Supplies Plus Shelton (listed in town); Choice Pet Shelton (listed in town); Doggie Styles Shelton (listed in town); Dogfather Mobile Grooming (mobile service area) |
| Stratford | Petco Stratford (listed in town); Dogfather Stratford (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area) |
| Monroe | Continental Dog Grooming Salon (listed in town); Haus of Dog (listed in town); FurEver Zen (listed in town); Dogfather Mobile Grooming (mobile service area); Lucky Dog Mobile Groomers Fairfield (mobile service area) |

Tarrytown and Somers have mobile coverage from official service area lists. No fixed Tarrytown or Somers salon was verified from an official page in this pass. Pleasantville has Zoomin Groomin. Pleasantville Grooming and The Pink Dogue could not be confirmed because those sites did not load.

## Listings included

### Westchester

| Name | Town | Types | Phone | Detail page | Checked | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Lucky Paws Bedford Hills | Bedford Hills | Groomer | (914) 242-8422 | Yes | 2026-12-22 | https://luckypawsusa.com/online-booking/ |
| Pooch Parlor | Briarcliff Manor | Groomer, Mobile | (914) 208-6131 | Yes | 2026-12-22 | https://www.poochparlor.dog/ |
| Croton's Pampered Pet | Croton-on-Hudson | Groomer | (914) 862-4009 | Yes | 2026-12-22 | https://crotonspamperedpet.com/ |
| PetSmart Greenburgh | Greenburgh | Groomer | (914) 461-2306 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/greenburgh/greenburgh/grooming |
| Woofz N Wagz | Harrison | Groomer | (914) 529-0722 | Yes | 2026-12-22 | https://www.woofznwagz.com/ |
| Choice Pet Hartsdale | Hartsdale | Self serve wash | (914) 684-1444 | Card only | 2026-12-22 | https://choicepet.com/location/hartsdale |
| Petco Hartsdale | Hartsdale | Groomer | (914) 421-0900 | Card only | 2026-12-22 | https://stores.petco.com/ny/hartsdale/full-service-grooming-hartsdale-ny-787.html |
| Petco Larchmont | Larchmont | Groomer | (914) 834-4974 | Card only | 2026-12-22 | https://stores.petco.com/ny/larchmont/full-service-grooming-larchmont-ny-3719.html |
| Shampooch Dog Salon | Mamaroneck | Groomer | (914) 698-2468 | Yes | 2026-12-22 | https://shampoochdogsalon.com/ |
| PetSmart Mohegan Lake | Mohegan Lake | Groomer | (914) 528-4478 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/mohegan-lake/cortlandt/grooming |
| Petco Mount Kisco | Mount Kisco | Groomer | (914) 244-7247 | Card only | 2026-12-22 | https://stores.petco.com/ny/mount-kisco/full-service-grooming-mountkisco-ny-3720.html |
| Wipe Your Paws Mount Kisco | Mount Kisco | Groomer | (914) 242-7297 | Yes | 2026-12-21 | https://www.wipeyourpawsny.com/grooming.html |
| Petco Mount Vernon | Mount Vernon | Groomer | (914) 699-3270 | Card only | 2026-12-22 | https://stores.petco.com/ny/mt-vernon/full-service-grooming-mtvernon-ny-1781.html |
| Puppy Playground | Mount Vernon | Groomer | (914) 863-0002 | Yes | 2026-12-22 | https://puppyplaygroundmv.com/ |
| Dogtopia of New Rochelle Spa | New Rochelle | Groomer | (914) 908-4707 | Yes | 2026-12-21 | https://www.dogtopia.com/new-rochelle/dog-spa/ |
| For Pet's Sake Grooming | New Rochelle | Groomer | (914) 633-7387 | Yes | 2026-12-21 | https://www.forpetssakegrooming.com/contact/3138808 |
| Get Groomed Pet Salon | Ossining | Groomer | (845) 637-9834 | Yes | 2026-12-22 | https://getgroomedpetsalon.com/ |
| Precision Mobile Pet Grooming | Peekskill | Mobile | (845) 857-0388 | Yes | 2026-12-22 | https://precisiongrooming.wixsite.com/website |
| PetSmart Pelham | Pelham | Groomer | (914) 235-0796 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/pelham/pelham/grooming |
| Zoomin Groomin Pleasantville | Pleasantville | Mobile | (914) 252-3090 | Yes | 2026-12-22 | https://www.zoomingroomin.com/locations/new-york/pleasantville/ |
| Pet Spa Center | Port Chester | Groomer | (914) 939-6060 | Yes | 2026-12-22 | https://petspacenter.com/ |
| Wellingtons Dog Grooming | Port Chester | Groomer | (914) 939-4512 | Yes | 2026-12-22 | https://wellingtonsdoggrooming.com/ |
| Jauja Pet Rye | Rye | Groomer | (475) 257-8403 | Yes | 2026-12-22 | https://www.jaujapet.com/ |
| Pet Pantry Rye | Rye | Self serve wash | (914) 967-0444 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |
| Pet Pantry Scarsdale | Scarsdale | Self serve wash | (914) 612-4355 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |
| Bark and Mane Westchester | Westchester County | Mobile | (914) 729-7077 | Yes | 2026-12-22 | https://www.barkandmane.com/pet-groomers/central-northern-westchester-ny/ |
| Lucky Dog Mobile Groomers Westchester | Westchester County | Mobile | (914) 240-2000 | Yes | 2026-12-22 | https://luckydogmobilegroomers.com/westchester-county-ny/ |
| Muddy Buddies Mobile Dog Grooming | Westchester County | Mobile | (914) 509-5459 | Yes | 2026-12-21 | https://muddybuddies.com/ |
| Sparky Suds Mobile Grooming | Westchester County | Mobile | (914) 222-3535 | Yes | 2026-12-21 | https://sparkysuds.com/ |
| The Luxe Dog | Westchester County | Mobile | (914) 291-3075 | Yes | 2026-12-21 | https://www.theluxedogmobile.com/ |
| Chelita's Grooming | White Plains | Groomer | (914) 830-5220 | Yes | 2026-12-22 | https://www.chelitasgrooming.com/ |
| NY Breeder Pet Grooming | White Plains | Groomer | (914) 949-7877 | Yes | 2026-12-21 | https://nybreeder.com/pet-grooming/ |
| The Grooming Room | White Plains | Groomer | (347) 327-4308 | Yes | 2026-12-22 | https://www.dog-groom.com/ |
| Dogs World Grooming | Yonkers | Groomer | (914) 776-7913 | Yes | 2026-12-22 | https://dogsworldgrooming.wixsite.com/dogsworldgrooming-1 |
| Latina Paws | Yonkers | Groomer | (929) 225-6683 | Yes | 2026-12-22 | https://www.latinapaws.com/ |
| PetSmart Yonkers | Yonkers | Groomer | (914) 771-5756 | Card only | 2026-12-22 | https://stores.petsmart.com/ny/yonkers/north-yonkers/grooming |
| Petco Yonkers | Yonkers | Groomer | (914) 961-8287 | Card only | 2026-12-22 | https://stores.petco.com/ny/yonkers/full-service-grooming-yonkers-ny-1714.html |
| Your Pet's Paradise | Yonkers | Groomer | (914) 613-4169 | Yes | 2026-12-22 | https://yourpetsparadiseny.com/ |
| Pet Supplies Plus Yorktown Heights | Yorktown Heights | Groomer, Self serve wash | (914) 930-8585 | Yes | 2026-12-22 | https://www.petsuppliesplus.com/store/ny/yorktown-heights/4056 |
| Wipe Your Paws Yorktown | Yorktown Heights | Groomer | (914) 214-5022 | Yes | 2026-12-21 | https://www.wipeyourpawsny.com/grooming.html |

### Fairfield

| Name | Town | Types | Phone | Detail page | Checked | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Fluffy Puppy Dog Grooming | Bethel | Groomer | (475) 206-5137 | Yes | 2026-12-22 | https://fluffypuppydoggrooming.com/ |
| The Pampered Pooch | Bethel | Groomer, Self serve wash | (203) 456-6813 | Yes | 2026-12-22 | https://thepamperedpoochbethel.com/ |
| Lamar Grooming Studio | Bridgeport | Groomer, Self serve wash | (203) 540-3934 | Yes | 2026-12-22 | https://lamargroomingstudioct.com |
| Pawtero Bridgeport | Bridgeport | Groomer | (203) 873-9406 | Yes | 2026-12-22 | https://www.pawtero.com/bridgeport/ |
| Petco Bridgeport | Bridgeport | Groomer | (203) 690-3774 | Card only | 2026-12-22 | https://stores.petco.com/ct/bridgeport/full-service-grooming-bridgeport-ct-3778.html |
| Petco Brookfield | Brookfield | Groomer | (203) 775-3337 | Card only | 2026-12-22 | https://stores.petco.com/ct/brookfield/full-service-grooming-brookfield-ct-784.html |
| Beyond The Flea | Danbury | Groomer | (203) 743-3474 | Yes | 2026-12-22 | http://beyondtheflea.com/ |
| Central Bark Danbury | Danbury | Groomer | (203) 616-5144 | Yes | 2026-12-22 | https://www.centralbarkusa.com/danbury/dog-grooming/ |
| Petco Danbury | Danbury | Groomer | (203) 748-0120 | Card only | 2026-12-22 | https://stores.petco.com/ct/danbury/full-service-grooming-danbury-ct-3743.html |
| The Natural Dog Salon | Danbury | Groomer | (203) 744-9421 | Yes | 2026-12-22 | http://www.naturaldogsalon.com/ |
| Wags Danbury Grooming | Danbury | Groomer | (203) 744-9247 | Yes | 2026-12-22 | https://wagsdaycamp.com/grooming/ |
| Woof Gang Danbury | Danbury | Groomer | (203) 404-0054 | Yes | 2026-12-22 | https://woofgangbakery.com/pages/locations/danbury |
| Choice Pet Darien | Darien | Self serve wash | (475) 328-9610 | Card only | 2026-12-22 | https://choicepet.com/location/darien |
| Choice Pet Fairfield | Fairfield | Self serve wash | (203) 334-4242 | Yes | 2026-12-22 | https://choicepet.com/location/fairfield |
| Dogfather Fairfield | Fairfield | Groomer | (475) 330-3372 | Yes | 2026-12-22 | https://dogfathergrooming.com/fairfield-salon-online-booking/ |
| Pet Pantry Fairfield | Fairfield | Self serve wash | (203) 900-1235 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |
| Petco Fairfield | Fairfield | Groomer | (203) 255-7770 | Card only | 2026-12-22 | https://stores.petco.com/ct/fairfield/full-service-grooming-fairfield-ct-3727.html |
| Dogfather Mobile Grooming | Fairfield County | Mobile | (203) 907-3626 | Yes | 2026-12-22 | https://dogfathergrooming.com/mobile-dog-grooming/ |
| H. Williams Mobile Pet Spa | Fairfield County | Mobile | (203) 900-7704 | Yes | 2026-12-22 | https://hwilliamsmobilepet.com/ |
| Lucky Dog Mobile Groomers Fairfield | Fairfield County | Mobile | (203) 745-2000 | Yes | 2026-12-22 | https://luckydogmobilegroomers.com/fairfield-county-ct/ |
| Jauja Pet Greenwich | Greenwich | Groomer | (203) 952-3287 | Yes | 2026-12-22 | https://www.jaujapet.com/ |
| K9 Studio | Greenwich | Groomer | (203) 557-3696 | Yes | 2026-12-22 | https://k9doggroomers.com/ |
| Continental Dog Grooming Salon | Monroe | Groomer | (203) 445-8083 | Yes | 2026-12-22 | https://continentaldoggrooming.com/ |
| FurEver Zen | Monroe | Groomer | (203) 590-3092 | Yes | 2026-12-22 | https://fureverzengrooming.com/ |
| Haus of Dog | Monroe | Groomer | (203) 880-5746 | Yes | 2026-12-22 | https://hausofdogct.com/ |
| Pet Pantry New Canaan | New Canaan | Self serve wash | (203) 801-0444 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |
| Groomer Has It | Newtown | Groomer | (203) 304-9540 | Yes | 2026-12-22 | https://groomerhasitct.com/ |
| Neon Dog | Norwalk | Groomer | (203) 807-4303 | Yes | 2026-12-22 | https://www.theneondog.com/ |
| PetSmart Norwalk | Norwalk | Groomer | (203) 854-1772 | Card only | 2026-12-22 | https://stores.petsmart.com/ct/norwalk/norwalk/grooming |
| Petco Norwalk | Norwalk | Groomer | (203) 840-0331 | Card only | 2026-12-22 | https://stores.petco.com/ct/norwalk/full-service-grooming-norwalk-ct-752.html |
| Strawberry Hill Groom and Board | Norwalk | Groomer, Self serve wash | (203) 846-8592 | Yes | 2026-12-22 | https://groomandboard.com/services/dog-wash |
| The Bark Club | Norwalk | Groomer | (203) 354-4491 | Yes | 2026-12-21 | https://www.thebarkclubct.com/ |
| Choice Pet Ridgefield | Ridgefield | Self serve wash | (203) 244-5025 | Card only | 2026-12-22 | https://choicepet.com/location/ridgefield |
| Treated Groom Spa | Ridgefield | Groomer | (203) 733-0579 | Yes | 2026-12-22 | https://treatsdogcompany.com/pages/treated-groom-spa |
| Pet Pantry Riverside | Riverside | Self serve wash | (203) 344-9295 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |
| Choice Pet Shelton | Shelton | Self serve wash | (203) 513-2103 | Card only | 2026-12-22 | https://choicepet.com/location/shelton |
| Doggie Styles Shelton | Shelton | Groomer | (203) 929-0075 | Yes | 2026-12-22 | https://dogfathergrooming.com/doggie-styles-shelton/ |
| Pet Supplies Plus Shelton | Shelton | Self serve wash | (203) 926-8422 | Card only | 2026-12-22 | https://www.petsuppliesplus.com/store/ct/shelton/4214 |
| Doggie Depot | Stamford | Groomer | (203) 323-2008 | Yes | 2026-12-22 | https://www.doggiedepotstamford.com/contact |
| Groom to Bloom Dog Grooming | Stamford | Groomer | (475) 619-9786 | Yes | 2026-12-22 | https://www.groomtobloom.com/ |
| K9 Petz | Stamford | Groomer | (203) 359-2199 | Yes | 2026-12-22 | https://k9petz.com/ |
| Pawlor Fur Dogs | Stamford | Groomer | (203) 998-7733 | Yes | 2026-12-22 | https://www.pawlorfurdogs.com/ |
| PetSmart Stamford | Stamford | Groomer | (203) 353-9807 | Card only | 2026-12-22 | https://stores.petsmart.com/ct/stamford/stamford/grooming |
| Woof To Purrfection | Stamford | Groomer | (203) 219-2689 | Yes | 2026-12-22 | https://wooftopurr.com/ |
| Dogfather Stratford | Stratford | Groomer | (203) 612-1160 | Yes | 2026-12-22 | https://dogfathergrooming.com/stratford-salon-online-booking/ |
| Petco Stratford | Stratford | Groomer | (203) 378-9004 | Card only | 2026-12-22 | https://stores.petco.com/ct/stratford/full-service-grooming-stratford-ct-728.html |
| Choice Pet Trumbull | Trumbull | Self serve wash | (203) 220-8786 | Card only | 2026-12-22 | https://choicepet.com/location/trumbull |
| Pet Degree Trumbull | Trumbull | Groomer | (203) 268-2275 | Yes | 2026-12-22 | https://petdegreedogtraining.com/ |
| Wet Paws Dog Grooming | Trumbull | Groomer | (203) 665-0083 | Yes | 2026-12-22 | https://wetpawsdogrooming.com/ |
| Choice Pet Westport | Westport | Self serve wash | (203) 226-1111 | Card only | 2026-12-22 | https://choicepet.com/location/westport |
| Petco Westport | Westport | Groomer | (203) 418-9352 | Card only | 2026-12-22 | https://stores.petco.com/ct/westport/full-service-grooming-westport-ct-3787.html |
| Wash The Dog | Westport | Groomer, Self serve wash | (203) 557-9444 | Yes | 2026-12-21 | https://www.washthedogwestportct.com/ |
| Pet Pantry Wilton | Wilton | Self serve wash | (203) 761-0444 | Card only | 2026-12-21 | https://www.ppwpet.com/locations-hours |

## Left out

| Name | Why it was left out |
| --- | --- |
| 4 Paws Dog Grooming Yonkers | A browser retry on 2026-12-22 could not open the official website, so the listing was not added. |
| Doggie Do Stamford | A browser retry on 2026-12-22 could not open the official website, so the listing was not added. |
| The Cut Above Larchmont | thecutabovedoggrooming.com returned a site not found page in a browser check on 2026-12-22. |
| K9 Kutters and Kats Larchmont | k9kutters.com did not load, so facts could not be confirmed from the business site. |
| Cleaner Tails Bethel | cleanertails.com did not load, so facts could not be confirmed from the business site. |
| The Hairy Barker Darien | thehairybarker.com did not load in a browser retry on 2026-12-22, so facts could not be confirmed from the business site. |
| The Bougie Poodle Peekskill | Official site says the studio opens February 6, 2027, so it is not listed as open yet. |
| The Groom Room Ridgefield | Official homepage states grooming in Ridgefield and a phone, but no street address. |
| Choice Pet Stamford | Official store page does not list self wash baths or grooming. |
| Choice Pet Greenwich | Official store page does not list self wash baths or grooming. |
| Choice Pet Scarsdale | Official store page does not list self wash baths or grooming. |
| Pet Pantry Larchmont | Official locations page does not mark pet wash as available at Larchmont. |
| Pleasantville Grooming | The listed website redirected and returned a forbidden page in a browser check, so facts could not be confirmed. |
| The Pink Dogue Pet Salon | The listed website did not load in a browser check, so facts could not be confirmed. |
| Paws and Play Pet Resort salon | The salon page describes spa care for resort guests and lists two different phone numbers, so it was not added as a public groomer. |
| Professional Dog Grooming Greenwich | The website uses generic placeholder reviews and does not read as a verified local salon page. |
| Woof Gang Rye | The official Rye location page returned 404, so the store was not confirmed from the chain site. |
| Puparazzi Grooming | The listed website returned 404, so facts could not be confirmed. |
| Pamper 4 Paws Mount Vernon | pamper4paws.com did not load in a browser check on 2026-12-22, so facts could not be confirmed from the business site. |
| PetSmart Scarsdale | The official Scarsdale store page does not state that this location has a grooming salon, and the guessed grooming page returned a missing page. |
| The Grooming Spot Newtown | No official business website was found. Directory pages are not used as a source. |
| Petpura Mobile Pet Grooming | The official site says the mobile service is fully booked and not accepting new clients. |
| Choice Pet Southbury | Southbury is in New Haven County, outside Westchester County and Fairfield County. |

4 Paws Dog Grooming Yonkers and Doggie Do Stamford were retried in a real browser on 2026-12-22. The official sites did not open, so neither listing was added. Search snippets and directory pages were not used as a source.

## Fields omitted on purpose

- Ratings, reviews, rankings, and partnership claims are not shown.
- Mobile groomers and studios without a public street address have no map pin.
- Hours, prices, and services are omitted when the official page does not state them.
- No business photos or logos were used.
- Home based groomers are not described as working from a home, and no home street is published.

## Pages

- `/dog-groomers` hub with filters, near me, map, full listing cards, guidance, and sponsor block
- `/dog-groomers/westchester`
- `/dog-groomers/fairfield-county`
- `/dog-groomers/[slug]` for the 62 listings with shop specific detail pages
- `/self-serve-dog-wash` with 19 washes

## Health guidance

"What to ask before you book" cites the American Veterinary Medical Association vaccinations page: https://www.avma.org/resources-tools/pet-owners/petcare/vaccinations

## Tests

- `npx tsc --noEmit`: pass, no errors
- `npm run lint`: pass. ESLint reported no warnings or errors. `verify-local-content: ok (no internal phrases in rendered fields)`
- `npm run build`: pass. 302 static pages generated. Groomer detail routes: 62
- `/dog-groomers/petco-larchmont`, `/dog-groomers/petsmart-stamford`, and `/dog-groomers/choice-pet-southbury`: 404
- Sitemap contains 62 groomer detail URLs and no Petco, PetSmart, or Southbury detail URLs
- Detail titles use the colon and state pattern. `Dogfather Fairfield: Dog Groomer in Fairfield, CT` and `Central Bark Danbury: Dog Groomer in Danbury, CT`
- Browser at 1280 and 390: hub counts 40 and 53, Fairfield Greenwich note, Petco and PetSmart cards, and Dogfather title: pass

The earlier pass also ran typecheck, lint, build, and browser checks before these four fixes.

## Screenshots

- `/opt/cursor/artifacts/groomers_hub_counts_1280.png`
- `/opt/cursor/artifacts/groomers_hub_counts_390.png`
- `/opt/cursor/artifacts/groomers_fairfield_note_1280.png`
- `/opt/cursor/artifacts/groomers_petco_card_1280.png`
- `/opt/cursor/artifacts/groomers_petsmart_card_390.png`
- `/opt/cursor/artifacts/groomers_dogfather_title_1280.png`

- `/opt/cursor/artifacts/groomers_hub_1280.png`
- `/opt/cursor/artifacts/groomers_hub_390.png`
- `/opt/cursor/artifacts/groomers_westchester_1280.png`
- `/opt/cursor/artifacts/groomers_westchester_390.png`
- `/opt/cursor/artifacts/groomers_fairfield_greenwich_mobiles_1280.png`
- `/opt/cursor/artifacts/groomers_fairfield_greenwich_mobiles_390.png`
- `/opt/cursor/artifacts/groomers_wash_1280.png`
- `/opt/cursor/artifacts/groomers_wash_pet_pantry_card_1280.png`
- `/opt/cursor/artifacts/groomers_wash_pet_pantry_card_390.png`
- `/opt/cursor/artifacts/groomers_grooming_room_1280.png`
- `/opt/cursor/artifacts/groomers_grooming_room_390.png`
- `/opt/cursor/artifacts/groomers_strawberry_1280.png`
- `/opt/cursor/artifacts/groomers_strawberry_hours_390.png`
- `/opt/cursor/artifacts/groomers_neon_1280.png`
- `/opt/cursor/artifacts/groomers_pooch_parlor_1280.png`
- `/opt/cursor/artifacts/groomers_zip_search_1280.png`
- `/opt/cursor/artifacts/groomers_town_search_390.png`
- `/opt/cursor/artifacts/groomers_near_me_denied_390.png`

## Unresolved

- 4 Paws Yonkers and Doggie Do Stamford official sites still did not open in a browser retry, so they stay off the directory.
- Tarrytown and Somers have no verified fixed salon. Mobile groomers that list those towns are shown.
- Near me and town search rank shops that have a public street pin. Studios and mobile groomers without a pin are listed on the county pages.
- Do not merge or deploy to production until the owner approves.
