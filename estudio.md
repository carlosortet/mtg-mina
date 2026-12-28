# Estudio técnico del diente de excavadora

Referencias complementarias de MTG consultadas para el estudio del diente y el montaje. Folletos de VEEMET 2022, VEEMET RS 2025, COMET 2022, TWINMET, PROMET y Digging Insights 2026. Instrucciones de seguridad GEN.2.2.1 y soldadura GEN.3.3.1. El apartado sobre el configurador se basa en su interfaz pública. Para los conceptos generales se consultaron los artículos de Wikipedia sobre cazo, excavadora, abrasión y recargue duro.

**D** = dato publicado · **S** = supuesto del simulador, para sustituir por datos de campo.

## 1. Qué es y qué protege
- Los dientes, adaptadores y protectores (GET, *Ground Engaging Tools*) son las piezas de desgaste que van atornilladas o soldadas al labio del cazo. Protegen el cazo en las zonas de contacto con el terreno (Wikipedia *Bucket*). Un cazo de limpieza va sin dientes. El cazo de uso general (GP) los lleva para trabajar en roca (Wikipedia *Excavator*).
- Las partes son la punta (el diente), el adaptador (la nariz, soldada o mecánica al labio), el sistema de fijación (pasador o retén), los protectores entre dientes, los protectores laterales y los *wear caps* (D, catálogos).

## 2. Qué cambia al elegir un diente
| Variable | De qué depende | Qué publica MTG |
|---|---|---|
| Durabilidad | Acero (dureza contra tenacidad), masa de desgaste del diseño y abrasividad del terreno | Aceros con "binomio dureza-tenacidad" maximizado por un bajo nivel de impurezas (D). El desgaste es sobre todo abrasivo. La rotura viene por impacto o fatiga (D, página *steels*). La ley de Archard da el volumen desgastado: Q = K·W·L/H (Wikipedia *Abrasion*) |
| Peligrosidad | Sistema de fijación y forma de hacer el cambio | Con pasador a martillo, golpear el pasador causa proyecciones, de ahí las gafas ANSI Z87.1 y el resto del EPI (D, GEN.2.2.1). Todos los sistemas MTG van sin martillo (D) |
| Tiempo de reemplazo | Sistema, herramienta y talla | VEEMET: cambio en dos pasos con una herramienta de montaje. COMET: dos pasos con un destornillador plano (D). MTG no publica minutos: el simulador usa 1,5–3 min por diente MTG y 10 con martillo (S) |
| Afilado / penetración | Geometría autoafilable contra diente que se redondea | "Los diseños autoafilables garantizan … alto nivel de penetración a lo largo de su vida útil" (D). En el modelo, el diente MTG pierde un 10–12 % de penetración a lo largo de su vida y el convencional un 50 % (S) |

Otros factores que también entran:
- **Estabilidad del encaje.** Según la [ficha de VEEMET](https://mtgcorp.com/es/construction/veemet), la nariz es un 5 % más esbelta y el área de contacto un 80 % mayor. La [ficha de COMET](https://mtgcorp.com/es/construction/comet) compara las orejetas del adaptador con KINGMET y declara un área de contacto media un 30 % mayor. Más contacto significa menos deformación plástica, menos holgura y menos pérdidas (D).
- **Resistencia del pasador.** MTG declara que el anclaje VEEMET es un 52 % más resistente al doblado del pasador (D).
- **Reversibles.** Los dientes COMET y TWINMET, y los intermedios TWINMET, se pueden girar: se aprovecha más material (D). El protector lateral PROMET tiene un ratio de material de desgaste del 70 % (D).
- **Indicadores de desgaste.** Los *wear caps* VEEMET los llevan para cambiar en el momento justo (D). El umbral de retirada de los dientes se configura por separado en el simulador.
- **Pérdida de un diente.** Digging Insights detecta el desprendimiento en menos de 3 s, con alerta visual y acústica, y permite intervenir para reducir el riesgo de que la pieza llegue a la trituradora. La probabilidad residual es un supuesto del ejercicio.
- **Soldadura del adaptador o del labio.** Precalentar a 175 °C como mínimo y no pasar de 250 °C. Sumar 25 °C si hace menos de 5 °C o hay humedad (D, GEN.3.3.1).

## 3. Sistemas MTG (todos sin martillo, D)
| Sistema | Máquina | Rasgos |
|---|---|---|
| COMET | Excavadoras de 1,5–15 t | Dientes reversibles, fusible, se desmonta con destornillador, contacto +30 % |
| STARMET | Obra y minería. El filtro de 1–250 t es una hipótesis del simulador | Encaje con autoapriete, diseños Coal (C) e Impacto (I) |
| VEEMET (y RS) | Excavadoras de 15–250 t, cargadoras de 20–250 t | Encaje en V, contacto +80 %, pasador +52 %, cambio en dos pasos, wear caps con indicador |
| TWINMET | Minería de 250–1.000 t (TM1 250–400, TM3 350–500, TM5/6 450–700, TM7 650–1.000), palas de cables y dragalinas | 2 o 3 piezas según la talla y el montaje. Dientes reversibles. El labio fundido es un 4 % más delgado y un 5 % más ligero y admite un 19 % más de carga según MTG. |
| KINGMET / RIPMET / PROMET | Generación anterior, bulldozer / ripper, protectores | — |

## 4. Puntuaciones MTG para excavadoras
Revisión del 2026-12-28. Se cotejaron los círculos llenos y los medios puntos de las tablas de [Construcción y Canteras 2025](https://mtgcorp.com/es/construction) y [Minería 2024](https://mtgcorp.com/es/mining/twinmet). Cada ficha enlaza la página del PDF que corresponde al perfil. La tabla de cargadoras se excluye.

La lectura sigue el orden penetración / abrasión / impacto. Los máximos de MTG son **3 puntos, 3 puntos y 4 puntos**. Se conservan sin reescalar. Los códigos comunes de una misma familia coinciden en ambas ediciones.

- **VEEMET** (obra p. 19 y minería p. 27) · E 2/2,5/2 · EV 2,5/2/2 · EX 2/3/3 · PR 2,5/1/4 · V 3/1/1 · W 3/1,5/2. Solo en obra aparecen F 2/2/2 y U 2/2/2.
- **STARMET** (obra p. 21 y minería p. 29) · C 3/0,5/1 · EX 2/3/2 · I 1/1/4 · P 2,5/1/3 · U 2/2/2 · V 3/1/1 · W 3/1,5/2. En obra figura E1 2,5/2,5/2. En minería figuran E 2,5/2,5/2 y EXX 1/3/2.
- **COMET** (obra p. 25) · F 2/2,5/2 · L 2/1,5/3 · U 2/2/2 · V 3/1/1 · W 3/1,5/1.
- **TWINMET** (minería p. 23) · E 2/2,5/2 · EX 1,5/3/3 · PR 2,5/1,5/4 · V 3/1/1 · I 3/1,5/4 · P 2,5/2/2 · U 2/2/2 · W 3/1/2. La disponibilidad depende de la talla y el intermedio.

**Interpretación.** Los perfiles y la exigencia estimada de los 13 materiales comparten la escala 3/3/4. Cada eje del radar llega al máximo de su magnitud. La abrasión máxima de arena y grava, granito, skarn y hematita es 3. La penetración máxima del terreno congelado es 3. El esfuerzo de corte y la severidad de desgaste son parámetros físicos supuestos independientes que conservan la carga del modelo previo. La regla de encaje, los umbrales de aviso y la conversión a horas, producción y riesgo son hipótesis. Un punto adicional carece de equivalencia física demostrada. Para tomar decisiones de compra hay que calibrar el modelo en el mismo frente.

**Correcciones.** Se rectificaron 11 perfiles de los 31 de MTG. Afectan a VEEMET E, EV y W, STARMET C, E, E1, EXX, P y W, y COMET L y W. Los valores de TWINMET se conservaron. Los resultados calculados con las versiones anteriores deben recalcularse con las mismas condiciones.

## 5. El configurador MTG (configurator.mtgcorp.com)
Su flujo, leído del JS público:
1. Tipo de máquina, fabricante y modelo, o bien el GET ya instalado.
2. Sistema y talla. Se elige HD o STD y la talla de GET, de 5 a 500.
3. Tipo de terreno.
4. Diseño de diente, con la puntuación de penetración, abrasión e impacto, las dimensiones y el peso.

Los resultados vienen de `GET /api/app/machine-terrains/machine-terrain-results?ToothSize&MTGSystemId&MachineTypeID&TerrainId`, y la API exige iniciar sesión (OAuth). Por eso la tabla terreno → diseño de MTG no se puede leer sin cuenta.

**En el simulador se define el trabajo antes de elegir el equipo.** Se eligen país o mina, material y toneladas. Después se eligen excavadora, fijación y perfil. La puntuación de encaje es propia. El filtro por toneladas de máquina nunca certifica el montaje.

## 6. Cómo validar una comparación en campo
- Horas de vida reales por diseño y terreno, para calibrar `vida` en `model.js`.
- Minutos reales de cambio por sistema y talla.
- Tasas de pérdida y rotura por hora activa, medidas por separado a partir de los partes de incidentes y horas de exposición.
- Precio por talla.
- Energía por tonelada con cada geometría, medida a igual carga, material y ángulo de giro al inicio, a mitad de vida y antes de retirar el juego.
- Ensayos entre fabricantes con la misma máquina, condiciones de trabajo y criterio de retirada. Registrar geometría, talla, adaptador y cambios de labio para distinguir sustitución directa y conversión.


## 7. Interpretación de las campañas
Las nueve referencias describen frentes a cielo abierto. Las cifras de planta y las flotas publicadas dan contexto histórico. Un frente representa una sola excavadora con disponibilidad continua de camiones. La duración, densidad suelta, exigencias del material, condiciones atmosféricas y maquinaria equivalente son parámetros del ejercicio. No se modelan el acarreo completo, colas, limitación del motor por altitud ni la producción de toda la mina.
- La masa por pasada se calcula multiplicando volumen del cazo por factor de llenado y densidad suelta. Se limita por la carga neta si se conoce, el espacio disponible en la caja y el objetivo pendiente. Una palada parcial consume un ciclo completo.
- El relevo por caja completa suma 35 s por defecto, ajustables. No se añade después del objetivo. Para mantenimiento se libera el frente con la carga parcial y la maniobra se incluye en la parada.
- La vida del juego se mide en horas activas de corte. El modelo multiplica el desgaste de cada posición por 0,85 + 0,4 × u², donde u es la distancia al centro normalizada entre 0 y 1. La primera esquina que llegue al umbral determina el cambio completo. Los valores del perfil son ilustrativos.
- El coste se calcula con el desgaste consumido de los juegos, incluidos los cambios y la parte usada del último, más máquina con operador durante corte, espera y mantenimiento, detección si se contrata y daños esperados en trituradora. La comparación contractual suma los portes de piezas y la conversión declarada. Las lesiones se presentan por separado.
- Los incidentes del registro se sortean para la escena. El coste y los minutos no programados se calculan con valores esperados en todas las alternativas. El riesgo de lesiones no procede de tasas medidas por marca. Ninguna cifra sustituye una evaluación de seguridad.
- Las fichas estiman t/h con dientes nuevos y coste de desgaste por 1.000 t para un juego completo. La comparación A/B integra la evolución del filo, los cambios y la última carga de la campaña. El precio de equilibrio suma al precio unitario de B la diferencia de coste total de A menos B dividida entre las puntas consumidas por B. El resultado depende de los supuestos de ambas ofertas.
- El motor usa el clima medio de cada país para comparar a igualdad de condiciones. A ×10 se muestra cada ciclo. En velocidades superiores se muestran maniobras representativas. El registro del gráfico reúne hasta cuatro juegos recientes con muestras cada 100 ciclos y antes y después de cada parada.

## 8. Comparación de fabricantes
ESCO publica perfiles del sistema Ultralok para excavadoras de 6 a 75 t. El ejercicio incluye S, A, AP, P, T, R y H. Bradken publica tres familias Zenith Plate Lip para excavadoras hidráulicas, EP, EPL y EHD, y cita unos dos minutos por punta. La agrupación de 140 a 800 t para Zenith sirve para explorar las máquinas mineras del simulador. Hay que confirmar cada aplicación.
Las puntuaciones de ESCO, Bradken y Cat se asignan por analogía de perfil. Los precios, tasas de fallo, retención de filo y vida en servicio se deben contrastar mediante ensayos con material, pala, turno y criterio de retirada comparables. Los valores de catálogo de MTG tampoco equivalen a horas de trabajo. La talla TWINMET se aproxima por peso. Las gamas se solapan y se debe confirmar el labio instalado. El catálogo de minería recoge un labio TM3 de cinco posiciones para PC4000. Para la R 9800 se usan seis como hipótesis de trabajo.

**Sensibilidad de la comparación.** La frecuencia de pérdida por 100.000 horas activas de una punta parte de 40 para el genérico a martillo y 4 para VEEMET. Esta diferencia es una hipótesis editable en cada oferta. Las páginas de vendedores aportan referencias comerciales y no acreditan el precio negociado en mina. El intervalo de €/t cruza escenarios de oferta y tarifa con dos costes de daño en trituradora, cero y el configurado. La prueba de sensibilidad modifica una hipótesis cada vez y mide su efecto sobre la diferencia de costes A menos B. Las variaciones no se suman porque pueden solaparse.

## 9. Fotografías y producción nacional
Las fichas de país muestran una explotación representativa y una estadística nacional independiente. La cuota divide la producción minera nacional estimada de 2024 entre el total mundial redondeado del mismo producto y año en [USGS Mineral Commodity Summaries 2025](https://pubs.usgs.gov/publication/mcs2025). La ficha enlaza la tabla usada. La foto ampliada identifica al autor, la licencia y el original.
Los datos de cada explotación sirven de contexto. El frente, la selección de maquinaria, las cargas, el clima y la campaña son ejercicios editables. El clima usa el perfil genérico del país. Las imágenes no determinan propiedades del material.

## 10. Carga, maniobras y detección
La ficha de máquina estima la carga nominal al 90 % de llenado. El plan usa el llenado calculado con el perfil del diente. En ambos casos manda el menor valor entre masa por volumen, límite neto introducido y espacio disponible en el camión. El límite es opcional y debe proceder de la configuración real. El tiempo de maniobra adicional suma horas de máquina sin aumentar el desgaste.
Se puede fijar una condición meteorológica para toda la campaña en lugar de la media del país. Los factores de ritmo son hipótesis. No se infieren precipitaciones ni humedad del material a partir del mes.
MTG documenta sensores de campo magnético en las narices, con alerta de desprendimiento en menos de 3 s. El ejercicio permite simular VEEMET de talla 190 o superior y TWINMET preparado para MFS. La selección no certifica el montaje.
El riesgo de llegada a trituradora se aplica por incidente. Como ejemplo se usa un 70 % sin detección y un 5 % con detección para pérdidas completas. Los fragmentos conservan el riesgo base. Con riesgo base cero se anula la exposición a trituradora tanto para las pérdidas como para los fragmentos. La tarifa de detección sigue contando si se ha contratado. Ambos porcentajes son supuestos y deben contrastarse con registros de planta. Los sensores no alteran las tasas de pérdida, rotura ni lesión.
El saldo de detección es el daño esperado evitado menos la tarifa por las horas totales de máquina. El coste horario de equilibrio divide el daño esperado evitado entre esas horas. La tarifa inicial es cero por falta de cotización. Las búsquedas y falsas alarmas no generan paradas adicionales en el modelo.

## 11. Expediente del equipo y compras
- Las dos configuraciones de Komatsu usan las capacidades estándar, anchos y número de dientes de las fichas [PC3000-11](https://www.komatsu.eu/en/excavators/mining-excavators/pc3000-11) y [PC5500-11](https://www.komatsu.eu/en/excavators/mining-excavators/pc5500-11). La altura máxima de descarga no garantiza la holgura al alcance de trabajo. Para acreditar la carga hacen falta las tablas de la variante instalada. La capacidad neta ya descuenta los equipos considerados por el fabricante. Si solo existe masa bruta se resta una vez la masa equipada y las demás masas indicadas por el usuario.
- Las clases de servicio permiten identificar el cazo. La geometría, protecciones, masa y límites se documentan aparte. Una máquina importada se mantiene en el navegador. Los costes de referencia por peso son supuestos iniciales y admiten tarifas de campo.
- [Nemisys para placa](https://www.global.weir/globalassets/resources/product-pdfs/nemisys/esco-nemisys-tooth-system-for-plate-lip-excavators.pdf) muestra la sección N90S y compara juegos de cinco posiciones. [Nemisys para fundición](https://www.global.weir/globalassets/resources/product-pdfs/nemisys/esco-nemisys-cast-lip-systems-for-mining-excavators-face-shovels-and-dragline-buckets.pdf) identifica familias S, SW, R y V y narices por servicio. [Cat Advansys PEDJ0339-03](https://s7d2.scene7.com/is/content/Caterpillar/CM20190503-4aafa-f8880) cubre excavadoras 311 a 390. Las abreviaturas de Cat y el intervalo de peso son orientativos. Los ensayos individuales del fabricante no se trasladan al coste comparado.
- El catálogo MTG de minería de 2024 recoge TWINMET en las páginas 21–25, VEEMET en la 27 y STARMET en la 29. Las familias se filtran por aplicación. El folleto COMET de 2022 distingue las tallas 5, 8, 10 y 15. Para TWINMET se muestran cierres de ejemplo PSE. Confirma la versión de retén, si está incluida en el conjunto, y los adaptadores centrales y esquineros antes de pedir. Las posiciones se numeran mirando el frente del cazo. El dibujo carece de escala de fabricación.
- En la comparación del contrato el desembolso inicial considera un primer juego completo, desembolsos únicos y coste de parada. Se supone un juego nuevo al empezar cada alternativa. Se consume una fracción del último juego hasta el umbral y se conserva el resto como valor residual teórico. La parada inicial emplea la tarifa horaria de máquina. El suministro se calcula con demanda diaria independiente, plazo fijo y un margen de 1,645 desviaciones típicas de la demanda acumulada. Valida esta aproximación si se piden juegos enteros y los cambios son discontinuos.
- El contador del periodo da consumo por tonelada pesada y consumo horario para estimar un turno. El modo por fases distribuye las horas activas, añade las maniobras al giro y contabiliza espera y parada a sus tasas propias. En electricidad, los kW medios por horas dan kWh. La tarifa inclusiva mantiene la lectura y evita un segundo cargo. La intensidad del ensayo A/B es la media de tres ventanas de igual tonelaje y solo se usa con condiciones emparejadas declaradas. Los extremos de vida, minutos y precio se evalúan conjuntamente en tres escenarios por oferta. La banda es una sensibilidad determinista.
