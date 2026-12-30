import { defineDatabaseDriver } from "@genius/workspace-plugin-sdk";

export default defineDatabaseDriver({
	driver: "node-postgres",
	load: () => import("pg"),
});
