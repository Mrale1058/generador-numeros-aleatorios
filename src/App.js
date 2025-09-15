import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('lineal');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Generador de Números Aleatorios</h1>
        <h2>Métodos No Congruenciales</h2>
      </header>
      
      <div className="tabs">
        <button 
          className={activeTab === 'lineal' ? 'active' : ''} 
          onClick={() => setActiveTab('lineal')}
        >
          Algoritmo Lineal
        </button>
        <button 
          className={activeTab === 'multiplicativo' ? 'active' : ''} 
          onClick={() => setActiveTab('multiplicativo')}
        >
          Algoritmo Congruencial Multiplicativo
        </button>
      </div>
      
      <main className="main-content">
        {activeTab === 'lineal' ? <Lineal /> : <Multiplicativo />}
      </main>
    </div>
  );
}

// Componente para el método lineal
function Lineal() {
  const [formData, setFormData] = useState({
    Xo: '',
    a: '',
    c: '',
    m: '',
    decimales: '4'
  });
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarDatos = () => {
    const { Xo, a, c, m, decimales } = formData;
    
    if (!Xo || !a || !c || !m || !decimales) {
      setError('Todos los campos son obligatorios');
      return false;
    }
    
    if (isNaN(Xo) || isNaN(a) || isNaN(c) || isNaN(m) || isNaN(decimales)) {
      setError('Todos los valores deben ser numéricos');
      return false;
    }
    
    if (parseInt(m) <= 0) {
      setError('El valor de m debe ser mayor que 0');
      return false;
    }
    
    if (parseInt(decimales) < 0 || parseInt(decimales) > 10) {
      setError('El número de decimales debe estar entre 0 y 10');
      return false;
    }
    
    setError('');
    return true;
  };

  const calcular = () => {
    if (!validarDatos()) return;
    
    const Xo = parseInt(formData.Xo);
    const a = parseInt(formData.a);
    const c = parseInt(formData.c);
    const m = parseInt(formData.m);
    const decimales = parseInt(formData.decimales);
    
    const resultadosTemp = [];
    let xi = Xo;
    let cicloDetectado = false;
    let valoresUnicos = new Map(); // Usamos Map para almacenar el índice de cada valor
    
    // Agregar el valor inicial
    valoresUnicos.set(xi, 0);
    
    for (let i = 0; i < m * 2; i++) { // Límite para evitar bucles infinitos
      const aXiMasC = a * xi + c;
      const modResult = aXiMasC % m;
      const ri = modResult / (m - 1);
      
      const resultado = {
        i: i,
        xiAnterior: xi,
        aXiMasC: aXiMasC,
        modResult: modResult,
        ri: ri.toFixed(decimales)
      };
      
      resultadosTemp.push(resultado);
      
      // Verificar si se repite el valor
      if (valoresUnicos.has(modResult) && i > 0) {
        const cicloInicio = valoresUnicos.get(modResult);
        // Agregar una fila adicional para mostrar el inicio del ciclo
        resultadosTemp.push({
          i: i + 1,
          xiAnterior: modResult,
          aXiMasC: 'Ciclo',
          modResult: `Repite X${cicloInicio}`,
          ri: '-',
          esCiclo: true
        });
        cicloDetectado = true;
        break;
      }
      
      valoresUnicos.set(modResult, i + 1);
      xi = modResult;
    }
    
    setResultados(resultadosTemp);
  };

  const limpiar = () => {
    setFormData({
      Xo: '',
      a: '',
      c: '',
      m: '',
      decimales: '4'
    });
    setResultados([]);
    setError('');
  };

  return (
    <div className="method-container">
      <h2>Algoritmo Lineal</h2>
      
      <div className="form-container">
        <div className="input-group">
          <label>Xo (Semilla):</label>
          <input 
            type="number" 
            name="Xo" 
            value={formData.Xo} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>a (Multiplicador):</label>
          <input 
            type="number" 
            name="a" 
            value={formData.a} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>c (Incremento):</label>
          <input 
            type="number" 
            name="c" 
            value={formData.c} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>m (Módulo):</label>
          <input 
            type="number" 
            name="m" 
            value={formData.m} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>Decimales:</label>
          <input 
            type="number" 
            name="decimales" 
            value={formData.decimales} 
            onChange={handleChange} 
            min="0"
            max="10"
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <div className="button-group">
          <button onClick={calcular} className="btn calcular">Calcular</button>
          <button onClick={limpiar} className="btn limpiar">Limpiar</button>
        </div>
      </div>
      
      {resultados.length > 0 && (
        <div className="resultados">
          <h3>Resultados</h3>
          <table>
            <thead>
              <tr>
                <th>i</th>
                <th>Xi-1</th>
                <th>(a*Xi-1+C)</th>
                <th>(a*Xi-1+C) mod m</th>
                <th>ri = Xi/(m-1)</th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((item, index) => (
                <tr key={index} className={item.esCiclo ? 'ciclo' : (index > 0 && item.modResult === resultados[0].modResult ? 'ciclo' : '')}>
                  <td>{item.i}</td>
                  <td>{item.xiAnterior}</td>
                  <td>{item.aXiMasC}</td>
                  <td>{item.modResult}</td>
                  <td>{item.ri}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {resultados.length > 1 && resultados.some(item => item.esCiclo) && (
            <div className="ciclo-info">
              <p>Se detectó un ciclo. El valor {resultados.find(item => item.esCiclo).modResult} se repite porque en el método congruencial lineal, la secuencia es determinista y limitada por el módulo m ({formData.m}). Cuando un valor Xi se repite, la secuencia comienza a ciclarse, generando los mismos números en el mismo orden.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Componente para el método multiplicativo
function Multiplicativo() {
  const [formData, setFormData] = useState({
    Xo: '',
    k: '',
    metodoA: '3+8k',
    P: '',
    g: '',
    decimales: '4'
  });
  const [resultados, setResultados] = useState([]);
  const [error, setError] = useState('');
  const [moduloM, setModuloM] = useState(null); // Nuevo estado para almacenar m

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validarDatos = () => {
    const { Xo, k, P, g, decimales } = formData;
    
    if (!Xo || !k || !decimales) {
      setError('Xo, k y decimales son obligatorios');
      return false;
    }
    
    if (isNaN(Xo) || isNaN(k) || isNaN(decimales) || (P && isNaN(P)) || (g && isNaN(g))) {
      setError('Todos los valores deben ser numéricos');
      return false;
    }
    
    if (P && g) {
      setError('Solo debe ingresar P o g, no ambos');
      return false;
    }
    
    if (!P && !g) {
      setError('Debe ingresar P o g');
      return false;
    }
    
    if (parseInt(decimales) < 0 || parseInt(decimales) > 10) {
      setError('El número de decimales debe estar entre 0 y 10');
      return false;
    }
    
    setError('');
    return true;
  };

  const calcular = () => {
    if (!validarDatos()) return;
    
    const Xo = parseInt(formData.Xo);
    const k = parseInt(formData.k);
    const decimales = parseInt(formData.decimales);
    let a;
    
    // Calcular a según el método seleccionado
    if (formData.metodoA === '3+8k') {
      a = 3 + 8 * k;
    } else {
      a = 5 + 8 * k;
    }
    
    // Calcular m (2^g) si se proporciona g
    let m;
    if (formData.g) {
      const gVal = parseInt(formData.g);
      m = Math.pow(2, gVal);
    } else {
      // Calcular g a partir de P si se proporciona P
      const P = parseInt(formData.P);
      const gVal = Math.log(P) / Math.log(2) + 2;
      m = Math.pow(2, Math.floor(gVal));
    }
    
    setModuloM(m); // Guardar m en el estado
    
    const resultadosTemp = [];
    let xi = Xo;
    let valoresUnicos = new Map(); // Usamos Map para almacenar el índice de cada valor
    
    // Agregar el valor inicial
    valoresUnicos.set(xi, 0);
    
    for (let i = 0; i < m * 2; i++) { // Límite para evitar bucles infinitos
      const aXi = a * xi;
      const modResult = aXi % m;
      const ri = modResult / (m - 1);
      
      const resultado = {
        i: i,
        xiAnterior: xi,
        aXi: aXi,
        modResult: modResult,
        ri: ri.toFixed(decimales)
      };
      
      resultadosTemp.push(resultado);
      
      // Verificar si se repite el valor
      if (valoresUnicos.has(modResult) && i > 0) {
        const cicloInicio = valoresUnicos.get(modResult);
        // Agregar una fila adicional para mostrar el inicio del ciclo
        resultadosTemp.push({
          i: i + 1,
          xiAnterior: modResult,
          aXi: 'Ciclo',
          modResult: `Repite X${cicloInicio}`,
          ri: '-',
          esCiclo: true
        });
        break;
      }
      
      valoresUnicos.set(modResult, i + 1);
      xi = modResult;
    }
    
    setResultados(resultadosTemp);
  };

  const limpiar = () => {
    setFormData({
      Xo: '',
      k: '',
      metodoA: '3+8k',
      P: '',
      g: '',
      decimales: '4'
    });
    setResultados([]);
    setError('');
    setModuloM(null); // Limpiar el valor de m
  };

  return (
    <div className="method-container">
      <h2>Algoritmo Congruencial Multiplicativo</h2>
      
      <div className="form-container">
        <div className="input-group">
          <label>Xo (Semilla):</label>
          <input 
            type="number" 
            name="Xo" 
            value={formData.Xo} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>k:</label>
          <input 
            type="number" 
            name="k" 
            value={formData.k} 
            onChange={handleChange} 
          />
        </div>
        
        <div className="input-group">
          <label>Método para calcular a:</label>
          <select name="metodoA" value={formData.metodoA} onChange={handleChange}>
            <option value="3+8k">3 + 8k</option>
            <option value="5+8k">5 + 8k</option>
          </select>
        </div>
        
        <div className="input-group">
          <label>P (Período - Opcional):</label>
          <input 
            type="number" 
            name="P" 
            value={formData.P} 
            onChange={handleChange} 
            disabled={!!formData.g}
          />
        </div>
        
        <div className="input-group">
          <label>g (Opcional):</label>
          <input 
            type="number" 
            name="g" 
            value={formData.g} 
            onChange={handleChange} 
            disabled={!!formData.P}
          />
        </div>
        
        <div className="input-group">
          <label>Decimales:</label>
          <input 
            type="number" 
            name="decimales" 
            value={formData.decimales} 
            onChange={handleChange} 
            min="0"
            max="10"
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <div className="button-group">
          <button onClick={calcular} className="btn calcular">Calcular</button>
          <button onClick={limpiar} className="btn limpiar">Limpiar</button>
        </div>
      </div>
      
      {resultados.length > 0 && (
        <div className="resultados">
          <h3>Resultados</h3>
          <table>
            <thead>
              <tr>
                <th>i</th>
                <th>Xi-1</th>
                <th>(a*Xi)</th>
                <th>(a*Xi) mod m</th>
                <th>ri = Xi/(m-1)</th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((item, index) => (
                <tr key={index} className={item.esCiclo ? 'ciclo' : (index > 0 && item.modResult === resultados[0].modResult ? 'ciclo' : '')}>
                  <td>{item.i}</td>
                  <td>{item.xiAnterior}</td>
                  <td>{item.aXi}</td>
                  <td>{item.modResult}</td>
                  <td>{item.ri}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {resultados.length > 1 && resultados.some(item => item.esCiclo) && moduloM && (
            <div className="ciclo-info">
              <p>Se detectó un ciclo. El valor {resultados.find(item => item.esCiclo).modResult} se repite porque en el método congruencial multiplicativo, la secuencia es determinista y limitada por el módulo m ({moduloM}). Cuando un valor Xi se repite, la secuencia comienza a ciclarse, generando los mismos números en el mismo orden.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;