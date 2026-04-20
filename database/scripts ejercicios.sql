--tabla 1: cliente
--tabla 2: clientetipoidentificacion
--tabla 3: operaciones

--===== EJERCICIO 1
--1.	Para el caso se necesita actualizar los tipos de identificación de la Tabla 1 
--con los datos de tipo Identificación de la Tabla 2 ya que el tipo de identificación en la Tabla 1 tiene datos incorrectos.
update cli
set cli.tipoIdentificacion = cti.tipoIdentificacion from Cliente cli 
inner join ClienteTipoIdentificación cti on cti.identificacionCliente = cli.identificacionCliente

--====== EJERCICIO 2 =====
--2.	Obtener la operación de mayor mora por cliente y devolver el numero de operaciones que tiene cada cliente  
WITH OperacionesRanked AS 
(
	SELECT 
		CodigoCliente,
		Operacion,
		Mora,
		ROW_NUMBER() OVER(
			PARTITION BY CodigoCliente
			ORDER BY Mora desc
		) as rn,
		COUNT(*) OVER (
			PARTITION by CodigoCliente
		)  AS total_operaciones
	FROM Operaciones
)
SELECT 
	CodigoCliente,
	Operacion,
	Mora,
	total_operaciones
FROM 
OperacionesRanked
where rn=1

-- ==== EJERCICIO 3
-- -3.	Cambiar el estado de las operaciones con más de 15 días de mora únicamente a los clientes con pasaporte a inactivo 

update op
set Estado = 'inactivo'
from Operaciones op
inner join cliente cli on op.CodigoCliente = cli.codigoCliente
where op.mora > 15 and cli.tipoIdentificacion ='PA'
and op.Estado = 'Mora'
