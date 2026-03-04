let colegio={nombre:"mega",
    direccion:"la paz",
    telefono:24243232,
    estudiantes:[{nombre:"ana",
        apellido:"cano",
        grado:10,
        materia:[{nombrem:"fisica",
            nombrep:"jairo",
            nota:4.9},
            {nombrem:"quimica",
                nombrep:"jaio",
                nota:4.0},
                {nombrem:"trigonometria",
                    nombrep:"jair",
                    nota:3.0}]}]};
let suma=0;
colegio.estudiantes.forEach((ce)=>{
    ce.materia.forEach((cem)=>{
        suma=suma+cem.nota;
    })
})
prom=suma/3;
console.log(prom);
