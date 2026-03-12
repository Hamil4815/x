export default {
  async fetch(request, env, ctx) {
    // 1. Extraemos datos de la URL (ej: ?nombre=TuNombre)
    const { searchParams } = new URL(request.url);
    const nombre = searchParams.get('nombre') || "Desconocido";

    // 2. Lógica de servidor: Calculamos algo en el momento
    const fechaServidor = new Date().toLocaleString('es-ES', { timeZone: 'UTC' });
    const numeroSuerte = Math.floor(Math.random() * 100);

    // 3. Construimos la respuesta "inteligente"
    const data = {
      mensaje: `Hola ${nombre}, esta respuesta fue generada en el servidor.`,
      servidor_info: {
        hora_utc: fechaServidor,
        numero_del_dia: numeroSuerte,
        ubicacion_proceso: "Cloudflare Edge Node"
      },
      status: "success"
    };

    // 4. Devolvemos el JSON con las cabeceras correctas
    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' },
    });
  },
};