import { CustomOptions } from "@/app/lib/definitions";
export const ERROR_MESSAGES = {
  errorCodeList: {
    INVALID_CREDENTIALS: "Credenciales inválidas.",
    USER_NOT_FOUND: "Usuario no encontrado.",
    TOKEN_EXPIRED: "Token expirado.",
    INVALID_TOKEN: "Token inválido.",
    USER_INACTIVE: "Usuario inactivo.",
    PERMISSION_DENIED: "Permiso denegado.",
    UNKNOWN_ERROR: "Error desconocido.",
    INSERT_FAILED: "No se pudo guardar.",
    UPDATE_FAILED: "No se pudo actualizar.",
    DELETE_FAILED: "No se pudo eliminar.",
    EMAIL_ALREADY_REGISTERED: "El correo ya está registrado.",
    CREDENTIALS_NOT_MATCH: "Datos incorrectos.",
    TOO_MANY_REQUESTS: "Demasiados intentos.",
    MISSING_USER_ID: "Falta el ID de usuario.",
    MISSING_NAME: "Falta el nombre.",
    MISSING_LASTNAME: "Falta el apellido.",
    MISSING_EMAIL: "Falta el correo.",
    MISSING_PASSWORD: "Falta la contraseña.",
    MISSING_ROLE: "Falta el rol.",
    MISSING_STATUS: "Falta el estado del usuario.",
    MISSING_POSITION: "Falta el cargo.",
    MISSING_AMOUNT: "Falta el monto.",
    INVALID_EMAIL_FORMAT: "Correo inválido.",
    INVALID_PASSWORD_FORMAT: "Contraseña inválida.",
    INVALID_ROLE: "Rol inválido.",
    INVALID_USER_ID: "ID de usuario inválido.",
    AMOUNT_NOT_NUMBER: "El monto debe ser un número.",
    TOKENS_NOT_GENERATED: "No se generaron los tokens.",
    NO_TOKEN_PROVIDED: "Falta el token.",
    INVALID_TOKEN_USER: "Token no válido para este usuario.",
    INVALID_BEARER_TOKEN: "Token de acceso inválido.",
    VALIDATE_TOKEN_ERROR: "No se pudo validar el token.",
    UNAUTHORIZED_RANK: "No tienes permisos.",
    USER_NOT_ACTIVE: "Usuario inactivo.",

    // * errores de las delegaciones
    MISSING_STATE_ID: "Falta el ID del estado.",
    INVALID_STATE_ID: "ID del estado inválido.",
    STATE_NOT_FOUND: "Estado no encontrado.",
    STATES_NOT_FOUND: "No se encontraron estados.",
    MUNICIPALITIES_NOT_FOUND: "No se encontraron municipios.",

    MISSING_DELEGATION_ID: "Falta el ID de la delegación.",
    MISSING_DELEGATION_NAME: "Falta el nombre de la delegación.",
    MISSING_MUNICIPALITY: "Falta el municipio.",
    MISSING_STATE: "Falta el estado.",
    MISSING_PHARMACY: "Falta la farmacia.",
    MISSING_STATE_NAME: "Falta el nombre del estado.",
    MISSING_MUNICIPALITY_NAME: "Falta el nombre del municipio.",

    INVALID_DELEGATION_ID: "ID de delegación inválido.",
    INVALID_DELEGATION_NAME: "Nombre de delegación inválido.",
    INVALID_MUNICIPALITY: "Municipio inválido.",
    INVALID_STATE: "Estado inválido.",
    INVALID_PHARMACY: "Farmacia inválida.",

    DELEGATION_ACCESS_DENIED: "Acceso denegado a la delegación.",
    DELEGATION_MISMATCH: "La delegación no corresponde al usuario.",
    ADMIN_ROLE_RESTRICTED: "Restringido para administradores.",
    DELEGATION_NOT_FOUND: "Delegación no encontrada.",

    // * errores de las guardias
    MISSING_GUARD_ID: "Falta el ID de guardia.",
    MISSING_GUARD_CHIEF: "Falta el jefe de guardia.",
    MISSING_DATE: "Falta la fecha.",
    STATE_NOT_ALLOWED: "Acción no permitida para el estado de la guardia.",

    INVALID_GUARD_ID: "ID de guardia inválido.",
    INVALID_GUARD_CHIEF: "Jefe de guardia inválido.",
    INVALID_DATE: "Fecha inválida.",

    USER_NOT_GUARD_CHIEF: "No eres jefe de guardia.",
    DATE_EXPIRED: "La fecha ya expiró.",
    GUARD_ALREADY_EXISTS: "La guardia ya existe.",
    CHECKLIST_AMBULANCE_NOT_FOUND: "Checklist de ambulancia no encontrado.",
    AMBULANCE_WITHOUT_SUPPLIES: "La ambulancia no tiene insumos asignados.",
    AMBULANCE_SUPPLIES_BELOW_MINIMUM:
      "La ambulancia no tiene suficientes insumos.",

    SHIFT_NOT_FOUND: "Turno no encontrado.",

    // * errores de los reportes de insumos
    SUPPLY_REPORT_NOT_FOUND: "Reporte de insumos no encontrado.",
    INVALID_REPORT_ITEM_ID: "ID de insumo en pedido inválido.",

    // * errores de los reportes de ambulancia
    AMBULANCE_EXISTS: "La ambulancia ya existe.",
    AMBULANCE_NOT_FOUND: "Ambulancia no encontrada.",
    INVALID_AMBULANCE_ID: "ID de ambulancia inválido.",

    // * errores de los insumos de farmacia
    QUANTITY_NOT_EXIST: "Cantidad solicitada no disponible en farmacia.",

    // * errores de los checklists
    KM_NOT_GREATER_THAN_CURRENT:
      "Los kilómetros no pueden ser menores que los actuales.",
    MISSING_KM: "Falta el kilometraje.",
    INVALID_KM: "El kilometraje debe ser un número.",
    INVALID_DELIVERER_ID: "Entregador inválido.",
    INVALID_RECIPIENT_ID: "Receptor inválido.",
    CHECKLIST_SUPPLY_NOT_FOUND: "Insumo de checklist no encontrado.",
  },
  get(code: string): string {
    return (
      this.errorCodeList[code as keyof typeof this.errorCodeList] ||
      this.errorCodeList.UNKNOWN_ERROR
    );
  },
} as const;

export const ROLE_MANAGER = {
  roleCatalog: [
    { id: 0, value: "", label: "Seleccione un rol" },
    { id: 1, value: "general_admin", label: "Administrador General" },
    { id: 2, value: "admin", label: "Administrador" },
    { id: 3, value: "head_guard", label: "Jefe de Guardia" },
    { id: 4, value: "vehicle_operator", label: "Operador de Ambulancia" },
    { id: 5, value: "paramedical", label: "Paramédico" },
  ],

  adminRoles() {
    return new Set<(typeof this.roleCatalog)[number]["value"]>([
      "general_admin",
      "admin",
    ]);
  },

  roleLabels() {
    return this.roleCatalog.reduce(
      (acc, role) => {
        acc[role.value] = role.label;
        return acc;
      },
      {} as Record<string, string>,
    );
  },

  getLabel(role?: string | null): string {
    const normalized = (role || "").trim();
    if (!normalized) return "Sin rol";

    return this.roleLabels()[normalized] || normalized;
  },

  getOptionByValue(role?: string | null): CustomOptions | undefined {
    const normalized = (role || "").trim();
    if (!normalized) return undefined;

    return this.roleCatalog.find((option) => option.value === normalized);
  },

  isAdmin(role?: string | null): boolean {
    const normalized = (
      role || ""
    ).trim() as (typeof this.roleCatalog)[number]["value"];
    return this.adminRoles().has(normalized);
  },

  isSuperUser(role?: string | null): boolean {
    const normalized = (
      role || ""
    ).trim() as (typeof this.roleCatalog)[number]["value"];
    return normalized === "general_admin";
  },

  isHeadGuard(role?: string | null): boolean {
    const normalized = (
      role || ""
    ).trim() as (typeof this.roleCatalog)[number]["value"];
    return normalized === "head_guard";
  },

  accessChlAmbulance(
    role?: string,
    accessOtherRoles: (typeof this.roleCatalog)[number]["value"][] = [],
  ): boolean {
    if (!role) return false;

    const normalized =
      role.trim() as (typeof this.roleCatalog)[number]["value"];
    return new Set(["vehicle_operator", ...accessOtherRoles]).has(normalized);
  },

  accessChlSupplies(
    role?: string,
    accessOtherRoles: (typeof this.roleCatalog)[number]["value"][] = [],
  ): boolean {
    if (!role) return false;

    const normalized =
      role.trim() as (typeof this.roleCatalog)[number]["value"];
    return new Set(["paramedical", ...accessOtherRoles]).has(normalized);
  },

  selectOptions() {
    return this.roleCatalog;
  },
} as const;

export const NAVLINKS = {
  adminLinks: [
    { name: "Inicio", href: "/dashboard", icon: "Home" },
    { name: "Usuarios", href: "/dashboard/users", icon: "UserGroup" },
    {
      name: "Delegaciones",
      href: "/dashboard/delegations",
      icon: "BuildingOffice",
    },
    {
      name: "Ambulancias",
      href: "/dashboard/ambulances",
      icon: "Truck",
    },
    {
      name: "Guardias",
      href: "/dashboard/guards",
      icon: "ShieldCheck",
    },
    {
      name: "Insumos",
      href: "",
      icon: "ArchiveBoxArrowDown",
      sublinks: [
        {
          name: "Farmacias",
          href: `/dashboard/supplies/pharmacies`,
          icon: "ArchiveBox",
        },
        {
          name: "Ambulancias",
          href: `/dashboard/supplies/ambulances`,
          icon: "Truck",
        },
      ],
    },
    {
      name: "Pedidos",
      href: "/dashboard/orders",
      icon: "InboxArrowDown",
    },
    {
      name: "Preguntas",
      href: "/dashboard/questions",
      icon: "ClipboardDocument",
    },
    {
      name: "Logs",
      href: "/dashboard/logs",
      icon: "DocumentText",
    },
  ],
  clientLinks: [
    { name: "Inicio", href: "/", icon: "Home" },
    {
      name: "Guardias",
      href: "/history/guards",
      icon: "ShieldCheck",
    },
    {
      name: "Checklist",
      href: "/history/checklists",
      icon: "ClipboardDocumentCheck",
    },
    {
      name: "Pedidos",
      href: "/history/orders",
      icon: "InboxArrowDown",
    },
  ],
} as const;

export const FILE_UPLOAD = {
  MAX_FILE_SIZE: 3 * 1024 * 1024, // 3 MB
  ACCEPTED_FILE_TYPES: ["image/jpeg", "image/png", "application/pdf"],
  typeOfFile(typeFile: string): boolean {
    return this.ACCEPTED_FILE_TYPES.includes(
      typeFile as (typeof this.ACCEPTED_FILE_TYPES)[number],
    );
  },
} as const;

export const TABLE_HEADERS = {
  users: [
    { id: 0, label: "Nombre" },
    { id: 1, label: "Apellidos" },
    { id: 2, label: "Correo" },
    { id: 3, label: "Rol" },
    { id: 4, label: "Estado" },
    { id: 5, label: "Registro" },
  ],
  ambulances: [
    { id: 0, label: "Numero" },
    { id: 1, label: "Marca" },
    { id: 2, label: "Modelo" },
    { id: 3, label: "Delegación" },
  ],
  delegations: [
    { id: 0, label: "Estado" },
    { id: 1, label: "Municipio" },
    { id: 2, label: "Fecha de Registro" },
  ],
  guards: [
    { id: 0, label: "Jefe de Guardia" },
    { id: 1, label: "Fecha" },
    { id: 2, label: "Ambulancias" },
    { id: 3, label: "Estado" },
  ],
  questions: [
    { id: 0, label: "Pregunta" },
    { id: 1, label: "Categoría" },
    { id: 2, label: "Subcategoría" },
    { id: 3, label: "Tipo de Respuesta" },
  ],
  orders: [
    { id: 0, label: "Fecha" },
    { id: 1, label: "Ambulancia" },
    { id: 2, label: "Estado" },
    { id: 3, label: "Notas" },
  ],
  orderDetails: [
    { id: 0, label: "Insumo" },
    { id: 1, label: "Especificación" },
    { id: 2, label: "Reportado" },
    { id: 3, label: "Pedido" },
  ],
  logs: [
    { id: 0, label: "Fecha" },
    { id: 1, label: "Usuario" },
    { id: 2, label: "Entidad" },
    { id: 3, label: "Acción" },
    { id: 4, label: "Descripción" },
    { id: 5, label: "Afectado" },
  ],
  ambulanceSupplies: [
    { id: 0, label: "Categoría" },
    { id: 1, label: "Especificación" },
    { id: 2, label: "Área" },
    { id: 3, label: "Fecha de Caducidad" },
    { id: 4, label: "Cantidad" },
    { id: 5, label: "Cantidad Mínima" },
    { id: 6, label: "Fecha de entrada" },
  ],
  pharmacySupplies: [
    { id: 0, label: "Categoría" },
    { id: 1, label: "Especificación" },
    { id: 2, label: "Fecha de Caducidad" },
    { id: 3, label: "Cantidad" },
    { id: 4, label: "Fecha de entrada" },
  ],
  checklists: [
    { id: 0, label: "Ambulancia" },
    { id: 1, label: "Fecha" },
    { id: 2, label: "Estado" },
    { id: 3, label: "Notas" },
  ],
} as const;

export const STYLES = {
  inputFocus: "focus:border-rose-300 focus:ring-4 focus:ring-rose-100",
  boxShadow: "shadow-[0_20px_45px_-30px_rgba(244,63,94,0.45)]",
  table: "w-full text-left text-sm text-slate-600",
  mainTable:
    "relative mt-7 overflow-hidden rounded-[26px] border border-white/80 bg-white/90 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur-sm",
  headerTable:
    "bg-slate-100/80 text-xs uppercase tracking-[0.08em] text-slate-600",
  rowTable: "border-b border-slate-200 transition-colors hover:bg-slate-50/70",
  buttonTableAction:
    "inline-flex h-8 w-8 items-center justify-center rounded-lg border",
} as const;

export const CHECKLIST_RESPONSE_TYPES = {
  text: "Texto",
  bool: "S/N",
  option: "Opciones",
  bool_option: "S/N y Opciones",
  bool_text: "S/N y Texto",
  option_text: "Opciones y Texto",
  bool_option_text: "S/N, Opciones y Texto",
} as const;

export type CHECKLIST_RESPONSE_TYPE = keyof typeof CHECKLIST_RESPONSE_TYPES;

const ITEMS_PER_PAGE_DEFAULT = 6 as const;
export const PAGINATION_ITEMS = {
  ITEMS_PER_PAGE_DEFAULT,
  ITEMS_PER_PAGE: Number(
    process.env.NEXTITEMS_PER_PAGE ?? ITEMS_PER_PAGE_DEFAULT,
  ),
} as const;
