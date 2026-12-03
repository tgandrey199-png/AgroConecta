
export const esquemas = {
    Roles: [
        "IDRol",
        "Nombre_rol",
        "Descripcion",
        "Estado"
    ],

    Roles_usuario: [
        "ID_Rol_Usuario",
        "IDUsuario",
        "IDRol"
    ],

    Usuario: [
        "IDUsuario",
        "Nombre_usuario",
        "Correo",
        "Contraseña",
        "Telefono",
        "Fecha_registro",
        "Ultimo_acceso",
        "Estado_cuenta"
    ],

    administrador: [
        "IDAdministrador",
        "IDUsuario"
    ],

    supervisor: [
        "IDSupervisor",
        "IDUsuario"
    ],

    Clientes: [
        "IDClientes",
        "Nombre_comprador",
        "Telefono",
        "Correo",
        "Calle",
        "Num_calle",
        "Colonia",
        "CP",
        "Fecha_registro",
        "IDTipo_comprador",
        "IDUsuario"
    ],

    Tipo_Comprador: [
        "IDTipo_comprador",
        "Nombre_tipo",
        "Descripcion",
        "Estado"
    ],

    Localidades: [
        "IDLocalidad",
        "Nombre_comunidad",
        "Municipio",
        "Codigo_postal",
        "Latitud",
        "Longitud",
        "Estado_comunidad"
    ],

    Agricultores: [
        "IDAgricultor",
        "Nombre",
        "Ap",
        "Am",
        "Telefono",
        "Correo",
        "Calle",
        "Num_calle",
        "Colonia",
        "Fecha_registro",
        "IDUsuario",
        "IDLocalidad"
    ],

    Recomendaciones: [
        "IDRecomendacion",
        "Tipo_recomendacion",
        "Descripcion",
        "Fecha_generacion",
        "Nivel_prioridad",
        "Justificacion",
        "Estado",
        "IDAgricultor"
    ],

    Evaluaciones: [
        "IDEvaluacion",
        "Calificacion",
        "Comentarios",
        "Fecha_evaluacion",
        "Estado_registro",
        "IDPedido"
    ],

    Pedidos: [
        "IDPedido",
        "Fecha_pedido",
        "Fecha_entrega_solicitada",
        "Calle_entrega",
        "Num_calle_entrega",
        "Colonia_entrega",
        "CP_entrega",
        "Importe_total",
        "Estado_pedido",
        "Observaciones",
        "Precio_unitario",
        "IDClientes"
    ],

    Entregas: [
        "IDEntrega",
        "Fecha_programada",
        "Fecha_real",
        "Responsable",
        "Tipo_transporte",
        "Costo_transporte",
        "Estado_entrega",
        "IDPedido"
    ],

    Pagos: [
        "IDPago",
        "Fecha_pago",
        "Monto",
        "Metodo_pago",
        "Referencia_operacion",
        "Estado_pago",
        "IDPedido"
    ],

    Condiciones_Climaticas: [
        "IDCondicion",
        "Fecha",
        "Hora",
        "Temperatura",
        "Humedad",
        "Cantidad_precipitacion",
        "Velocidad_viento",
        "Observaciones",
        "IDTerreno"
    ],

    Consumo_Agua: [
        "IDRiego",
        "Fecha_riego",
        "Hora_inicio",
        "Duracion_minutos",
        "Litros_utilizados",
        "Tipo_riego",
        "Observaciones",
        "IDTerreno"
    ],

    Terrenos: [
        "IDTerreno",
        "Nombre_terreno",
        "Superficie_hectareas",
        "Tipo_suelo",
        "Sistema_riego",
        "Latitud",
        "Longitud",
        "Estado_terreno",
        "IDAgricultor",
        "IDLocalidad"
    ],

    Publicaciones: [
        "IDPublicacion",
        "Cantidad_disponible",
        "Precio_unitario",
        "Fecha_publicacion",
        "Fecha_vencimiento",
        "Descripcion",
        "Estado_publicacion",
        "IDAgricultor",
        "IDProducto"
    ],

    Productos: [
        "IDProducto",
        "Nombre_producto",
        "Descripcion",
        "Unidad_medida",
        "Temporada_produccion",
        "Estado",
        "IDCategoria"
    ],

    Historial_Precios: [
        "IDPrecio",
        "Fecha_registro",
        "Precio_minimo",
        "Precio_maximo",
        "Precio_promedio",
        "Unidad_medida",
        "IDProducto"
    ],

    Tipo_Cultivo: [
        "IDTipo_cultivo",
        "Nombre_cultivo",
        "Descripcion",
        "Temporada_siembra",
        "Duracion_ciclo",
        "Estado_registro"
    ],

    Categoria_Producto: [
        "IDCategoria",
        "Nombre_categoria",
        "Descripcion",
        "Estado"
    ],

    Inventario: [
        "IDInventario",
        "Cantidad_disponible",
        "Cantidad_reservada",
        "Fecha_actualizacion",
        "Estado_inventario",
        "IDProducto"
    ],

    Cultivos: [
        "IDCultivo",
        "Fecha_siembra",
        "Fecha_estimada_cosecha",
        "Superficie_sembrada",
        "Cantidad_semillas",
        "Estado_cultivo",
        "IDTerreno",
        "IDTipo_cultivo"
    ],

    Incidencias: [
        "IDIncidencia",
        "Fecha_reporte",
        "Tipo_incidencia",
        "Descripcion_problema",
        "Nivel_gravedad",
        "Estado_atencion",
        "Observaciones",
        "IDCultivo"
    ],

    Cosechas: [
        "IDCosecha",
        "Fecha_cosecha",
        "Cantidad_obtenida",
        "Unidad_medida",
        "Calidad_producto",
        "Cantidad_perdida",
        "Observaciones",
        "IDCultivo"
    ],

    Insumos: [
        "IDInsumo",
        "Nombre_insumo",
        "Tipo_insumo",
        "Unidad_medida",
        "Descripcion",
        "Costo_unitario",
        "Estado"
    ],

    Insumo_Cultivo: [
        "IDAplicacion",
        "Fecha_aplicacion",
        "Cantidad_utilizada",
        "Costo_total",
        "Observaciones",
        "IDCultivo",
        "IDInsumo"
    ]
};
