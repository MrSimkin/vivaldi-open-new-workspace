// Read-only presentation of observed failures; never infer disk or antivirus state.
export function describeListFailure(code, language) {
  const es = language !== "en";
  const messages = {
    BRIDGE_UNAVAILABLE: es ? "No se pudo contactar con el puente ONW. No se ha comprobado su instalación." : "ONW bridge could not be reached. Its installation has not been checked.",
    BRIDGE_TIMEOUT: es ? "El puente ONW no respondió a tiempo. La causa no está confirmada." : "ONW bridge did not respond in time. The cause is unconfirmed.",
    BRIDGE_RESPONSE_INVALID: es ? "Respuesta del puente no válida. Puede haber incompatibilidad; no se confirma su causa." : "Invalid bridge response. Incompatibility is possible; the cause is unconfirmed.",
    CATALOG_UNAVAILABLE: es ? "No se pudo leer el catálogo de Workspaces." : "Could not read the Workspace catalog.",
    CATALOG_INVALID: es ? "El catálogo de Workspaces no pudo validarse." : "Workspace catalog could not be validated.",
    INVALID_SNAPSHOT: es ? "Los datos de Workspaces no pudieron validarse." : "Workspace data could not be validated.",
    INVALID_CATALOG: es ? "El catálogo de Workspaces no pudo validarse." : "Workspace catalog could not be validated.",
    INVALID_WINDOWS: es ? "Los datos de ventanas no pudieron validarse." : "Window data could not be validated.",
    API_UNAVAILABLE: es ? "La API requerida no está disponible." : "The required API is unavailable.",
    READ_FAILED: es ? "No se pudo leer la información de Vivaldi." : "Vivaldi information could not be read.",
    READ_TIMEOUT: es ? "La lectura de Vivaldi no respondió a tiempo." : "Vivaldi read timed out.",
    BRIDGE_REJECTED: es ? "El puente rechazó la consulta." : "The bridge rejected the query."
  };
  if (typeof code === "string" && Object.hasOwn(messages, code)) return `${messages[code]} (${code})`;
  return es ? "No se pudo consultar Vivaldi. La causa no está confirmada. (LIST_FAILED)" : "Could not query Vivaldi. The cause is unconfirmed. (LIST_FAILED)";
}
