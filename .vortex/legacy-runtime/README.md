# Legacy runtime: Java Pet Store 1.3.2

Starts the legacy J2EE application for the acceptance suite. It is built from the legacy source with its own Ant build and runs on the J2EE 1.3.1 Reference Implementation (Java 1.4), whose embedded Cloudscape is the database. There is no separate database service.

## Start

```sh
cd .vortex/legacy-runtime
LEGACY_SOURCE=<path to legacy-source> LEGACY_DOWNLOADS=<path to downloads> docker compose up --build -d
docker compose ps    # "healthy" once the storefront answers
```

- `LEGACY_SOURCE` defaults to `../../legacy-source`. The legacy source lives in the `legacy-source/` folder of the branch `vortex/legacy-spec/sx-0001`, not on `dev`, so check it out beside this folder or point the variable at it.
- `LEGACY_DOWNLOADS` defaults to `./downloads`.
- `LEGACY_PORT` changes the published port (default 8000).

## URL the acceptance suite uses

`http://localhost:8000/petstore/` (storefront, context root `petstore`). The health check reads `/petstore/index.jsp`. The first start takes several minutes: the Ant build, the RI start, the setup (queues, users, `PetStoreDB`) and the EAR deploys.

## Not in the repository

The container needs three downloads, placed in the downloads folder under these names. None can be redistributed here:

- `j2sdkee-1_3_1.zip`: J2EE 1.3.1 Reference Implementation (Sun/Oracle archive download). It holds the application server, Cloudscape and the JMS provider.
- `j2sdk-1_4_2-linux.tar.gz`: Java 1.4.2 JDK for Linux (Oracle archive). The legacy code does not build on a later Java. The image is `linux/amd64`.
- `apache-ant-1.5.4.tar.gz`: Ant, which the legacy source does not ship (`src/lib/ant` is left out).

## Known limits

This file has not been run: the three downloads were not available when it was written, so the build, the setup and the deploy sequence follow `legacy-source/app/setup.xml` and `src/build.xml` and still need a first real run. Fix `run-legacy.sh` in the compose file if a step differs. No legacy source or new-system code is changed.
