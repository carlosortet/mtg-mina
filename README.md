# MTG Mina

Simulador de selección y desgaste de dientes de excavadora para minería y construcción. Ejercicio piloto de 498advance, independiente de MTG (Metalogenia).

Selecciona uno de los 13 países o parte de un escenario de mina. Elige el material, las toneladas objetivo, la excavadora, la fijación y el diente. Revisa el plan y compara las alternativas para el mismo trabajo.

Las cifras de vida útil, tiempos, riesgos y costes son estimaciones editables. Confirma la compatibilidad del labio y los componentes con el fabricante antes de comprar. Consulta el [apartado de método y fuentes](https://mtg-mina.carlos-ortet.workers.dev/estudio.html) para conocer los supuestos.

[Abrir simulador](https://mtg-mina.carlos-ortet.workers.dev/) · [Probar el aviso de desprendimiento](https://mtg-mina.carlos-ortet.workers.dev/?demo=sensor)

En **Fijación** puedes simular GET DETECTION con TWINMET o VEEMET desde la talla 190. La tarifa y las probabilidades de llegada a trituradora son hipótesis editables. La alerta de prueba no añade incidentes ni costes. Durante la simulación, los desprendimientos completos se reflejan en la escena y en el registro.

## Ejecución local

Desde la carpeta del proyecto ejecuta `python3 -m http.server 8080` y abre http://localhost:8080/ en un navegador con JavaScript. No requiere claves de acceso ni servicios de cálculo externos. Hay una vista isométrica para dispositivos sin WebGL.

## Créditos

- Los autores, enlaces y licencias de las fotografías de países y minas se detallan en [fotos.js](fotos.js) y en el visor de la aplicación.
- Las fichas y los dibujos de producto enlazan los catálogos y las páginas de los fabricantes. Las marcas e imágenes de producto pertenecen a sus titulares.
- [Three.js y OrbitControls](vendor/three/LICENSE.txt) se distribuyen bajo licencia MIT. [Raleway](fonts/OFL.txt) se distribuye bajo SIL Open Font License.

## Flota y compras

En **Mi cazo y mi flota** puedes importar una máquina JSON a partir del ejemplo descargable y guardar fichas por ID en el navegador. La imagen de placa solo se previsualiza. El enlace omite identificadores, ofertas, mediciones de campo y tarifas introducidas. Conserva los presupuestos mediante la impresión del informe antes de recargar la página.

La comparación permite indicar el equipo instalado en A y una alternativa en B, registrar las referencias por posición y valorar energía, conversión, consumo de repuestos y stock. Los cálculos de operación y contrato se encuentran en `operacion.js` y `contrato.js`. Las fichas de proveedor requieren confirmación documental. Una clasificación por peso o un perfil por analogía nunca acredita que una punta se pueda montar.
