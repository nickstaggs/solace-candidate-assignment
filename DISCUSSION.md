## .env
* I think this could go either way but its probably fine to keep the .env file rather the including it in the .gitignore but I would be sure to inject environment specific postgres urls with appropriate usernames/passwords
* same goes for the username and password in the docker compose file

## Removing static data option

* I removed all of the code relating to using the static data instead of the database. It becomes a bit cumbersome to support the filtering/sorting/pagination for the mock data and if one really needs to use mock data not from a database one can use something like mockoon and change the url the frontend uses for the api via some kind of config

## What I would do if I had more time
* format phone numbers (xxx)xxx-xxxx
* Refactor
    * backend
        * move pagination into its own module to be reused or find a library to implement it
    * frontend
        * move to a container-view pattern for better testability of the presentation layer
        * move request into its own module to isolate the functionality
* tests
    * Add tests 
        * quite a few unit tests to both the frontend and backend portions
        * fewer integration tests i.e. api tests
        * a couple e2e tests to tests main happy path flows
    * I think a lot of the refactoring would make this more testable
* use debounce in search to not send a request after each letter is typed or deleted in order to reduce requests being made
* Add search for specialties
* update sorting to not be so clunky
    * somethings probably dont need sort like names and city
    * Sorting by degree in a way that actually sorts by the level of educational attainment