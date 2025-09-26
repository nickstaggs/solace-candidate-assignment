## .env
* I think this could go either way but its probably fine to keep the .env file rather the including it in the .gitignore but I would be sure to inject environment specific postgres urls with appropriate usernames/passwords
* same goes for the username and password in the docker compose file

* I removed all of the code relating to using the static data instead of the database. It becomes a bit cumbersome to support the filtering/sorting/pagination for the mock data and if one really needs to use mock data not from a database one can use something like mockoon and change the url the frontend uses for the api via some kind of config