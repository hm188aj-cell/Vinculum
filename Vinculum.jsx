import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { Menu, X, Send, Bell, MapPin, TrendingUp, Radio, Mail } from 'lucide-react';

const Vinculum = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { author: 'Investigador01', text: 'An谩lisis brillante sobre volatilidad en Medio Oriente', date: '2 horas' },
    { author: 'GeopoliticaLatin', text: 'Venezuela necesita m谩s cobertura. Bien visto.', date: '5 horas' }
  ]);

  // Datos de conflictos por regi贸n
  const conflictsByRegion = [
    { region: 'Latinoam茅rica', Militar: 3, Econ贸mico: 7, Tecnol贸gico: 5, Informaci贸n: 6, Diplom谩tico: 4 },
    { region: 'Asia', Militar: 8, Econ贸mico: 9, Tecnol贸gico: 9, Informaci贸n: 7, Diplom谩tico: 5 },
    { region: 'Medio Oriente', Militar: 9, Econ贸mico: 8, Tecnol贸gico: 6, Informaci贸n: 8, Diplom谩tico: 4 },
    { region: 'Europa', Militar: 7, Econ贸mico: 6, Tecnol贸gico: 7, Informaci贸n: 8, Diplom谩tico: 6 }
  ];

  // Volatilidad de conflictos en el tiempo
  const volatilityData = [
    { month: 'Ene', Latinoam茅rica: 4, Asia: 7, MedioOriente: 8, Europa: 5, Venezuela: 5, EEUU: 6, IA: 7 },
    { month: 'Feb', Latinoam茅rica: 4.2, Asia: 7.5, MedioOriente: 8.5, Europa: 5.5, Venezuela: 6, EEUU: 6.5, IA: 7.5 },
    { month: 'Mar', Latinoam茅rica: 4.5, Asia: 8, MedioOriente: 8.8, Europa: 6, Venezuela: 6.5, EEUU: 7, IA: 8 },
    { month: 'Abr', Latinoam茅rica: 4.8, Asia: 8.2, MedioOriente: 9, Europa: 6.5, Venezuela: 7, EEUU: 7.5, IA: 8.5 },
    { month: 'May', Latinoam茅rica: 5, Asia: 8.5, MedioOriente: 9.2, Europa: 7, Venezuela: 7.5, EEUU: 8, IA: 9 }
  ];

  // Distribuci贸n actual de conflictos
  const currentDistribution = [
    { name: 'Militar', value: 28, color: '#dc2626' },
    { name: 'Econ贸mico', value: 24, color: '#22c55e' },
    { name: 'Tecnol贸gico', value: 22, color: '#0ea5e9' },
    { name: 'Informaci贸n', value: 18, color: '#f59e0b' },
    { name: 'Diplom谩tico', value: 8, color: '#8b5cf6' }
  ];

  // Noticias agregadas
  const news = [
    { source: 'Reuters', headline: 'Tensiones aumentan en Estrecho de Ormuz', intensity: 9, category: 'Militar' },
    { source: 'Bloomberg', headline: 'BRICS planea alternativa a SWIFT', intensity: 8, category: 'Econ贸mico' },
    { source: 'CNN en Espa帽ol', headline: 'Venezuela enfrenta nuevo bloqueo tecnol贸gico', intensity: 7, category: 'Tecnol贸gico' },
    { source: 'Fox News', headline: 'IA China supera a occidentales en ciberseguridad', intensity: 8, category: 'Tecnol贸gico' },
    { source: 'Conspiracy Source', headline: 'Operaci贸n encubierta en 脕rea 51 revelada', intensity: 6, category: 'Informaci贸n' },
    { source: 'Reuters', headline: 'EEUU refuerza presencia en Asia-Pac铆fico', intensity: 7, category: 'Militar' }
  ];

  const handleAddComment = () => {
    if (comment.trim()) {
      setComments([...comments, { author: 'T煤', text: comment, date: 'Ahora' }]);
      setComment('');
    }
  };

  const handleSubscribe = () => {
    if (email) {
      alert(`隆Suscrito! Recibir谩s boletines en ${email}`);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans" style={{ fontFamily: "'Courier New', monospace" }}>
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-gradient-to-b from-black via-black to-transparent border-b border-green-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 animate-pulse"></div>
            <h1 className="text-3xl font-bold tracking-widest text-green-400">VINCULUM</h1>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {['dashboard', 'noticias', 'an谩lisis', 'contenido', 'podcast'].map(item => (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`capitalize text-sm tracking-wide transition ${
                  activeTab === item ? 'text-green-400 border-b-2 border-green-400' : 'text-gray-400 hover:text-green-400'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Mobile Menu */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-green-900/30 p-4 space-y-3">
            {['dashboard', 'noticias', 'an谩lisis', 'contenido', 'podcast'].map(item => (
              <button
                key={item}
                onClick={() => { setActiveTab(item); setMenuOpen(false); }}
                className="block w-full text-left capitalize text-gray-400 hover:text-green-400 py-2"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 space-y-8">
            {/* Hero Section */}
            <div className="border-l-4 border-green-500 pl-6 py-4 bg-gradient-to-r from-green-900/10 to-transparent">
              <h2 className="text-4xl font-bold mb-2">AN脕LISIS GEOPOL脥TICO EN TIEMPO REAL</h2>
              <p className="text-gray-400">Monitoreo de conflictos, tensiones y volatilidad global por regi贸n e intensidad</p>
              <div className="mt-4 flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500"></div>
                  <span className="text-sm text-gray-400">Actualizado cada 1 hora</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Conflictos Activos', value: '23', color: 'text-red-500' },
                { label: 'Volatilidad Promedio', value: '7.2/10', color: 'text-orange-500' },
                { label: 'Fuentes Monitoreadas', value: '150+', color: 'text-green-500' },
                { label: 'Predicci贸n Pr贸xima Semana', value: '+0.8', color: 'text-yellow-500' }
              ].map((metric, i) => (
                <div key={i} className="border border-green-900/50 p-4 bg-gradient-to-br from-black to-green-900/5 hover:border-green-500/50 transition">
                  <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                </div>
              ))}
            </div>

            {/* Gr谩ficas de Conflictos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Conflictos por Regi贸n */}
              <div className="border border-green-900/50 p-6 bg-black hover:border-green-500/30 transition">
                <h3 className="text-lg font-bold text-green-400 mb-4">CONFLICTOS POR REGI脫N</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={conflictsByRegion}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="region" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111827', border: '1px solid #16a34a' }}
                      cursor={{ fill: 'rgba(22, 163, 74, 0.1)' }}
                    />
                    <Legend />
                    <Bar dataKey="Militar" fill="#dc2626" />
                    <Bar dataKey="Econ贸mico" fill="#16a34a" />
                    <Bar dataKey="Tecnol贸gico" fill="#0ea5e9" />
                    <Bar dataKey="Informaci贸n" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Distribuci贸n Actual */}
              <div className="border border-green-900/50 p-6 bg-black hover:border-green-500/30 transition">
                <h3 className="text-lg font-bold text-green-400 mb-4">DISTRIBUCI脫N DE CONFLICTOS</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={currentDistribution} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}%`} outerRadius={100} dataKey="value">
                      {currentDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #16a34a' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Volatilidad en el Tiempo */}
            <div className="border border-green-900/50 p-6 bg-black hover:border-green-500/30 transition">
              <h3 className="text-lg font-bold text-green-400 mb-4">VOLATILIDAD DE CONFLICTOS - PROYECCI脫N 5 MESES</h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={volatilityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" domain={[0, 10]} />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #16a34a' }} />
                  <Legend />
                  <Line type="monotone" dataKey="Latinoam茅rica" stroke="#fbbf24" strokeWidth={2} dot={{ fill: '#fbbf24', r: 4 }} />
                  <Line type="monotone" dataKey="Asia" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', r: 4 }} />
                  <Line type="monotone" dataKey="MedioOriente" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626', r: 4 }} />
                  <Line type="monotone" dataKey="Europa" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} />
                  <Line type="monotone" dataKey="IA" stroke="#16a34a" strokeWidth={2} dot={{ fill: '#16a34a', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Mapa Regional */}
            <div className="border border-green-900/50 p-6 bg-black">
              <h3 className="text-lg font-bold text-green-400 mb-4">馃椇锔� MONITOREO REGIONAL ACTUAL</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { region: 'Latinoam茅rica', level: 5, status: '鈿狅笍 Moderado' },
                  { region: 'Asia', level: 8.5, status: '馃敶 Alto' },
                  { region: 'Medio Oriente', level: 9.2, status: '馃敶 Cr铆tico' },
                  { region: 'Europa', level: 7, status: '馃煛 Elevado' }
                ].map((r, i) => (
                  <div key={i} className="border border-green-900/30 p-4 bg-gradient-to-br from-green-900/5 to-transparent">
                    <p className="font-bold text-green-400 mb-2">{r.region}</p>
                    <div className="w-full bg-gray-800 rounded h-2 mb-2">
                      <div className="bg-green-500 h-2 rounded" style={{ width: `${r.level * 10}%` }}></div>
                    </div>
                    <p className="text-sm text-gray-400">{r.status} ({r.level}/10)</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Noticias Tab */}
        {activeTab === 'noticias' && (
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl font-bold text-green-400">AGREGADOR DE NOTICIAS GEOPOL脥TICAS</h2>
            <p className="text-gray-400">Reuters 鈥� Bloomberg 鈥� CNN en Espa帽ol 鈥� Fox News 鈥� Conspiracy Sources</p>
            
            <div className="space-y-4">
              {news.map((n, i) => (
                <div key={i} className="border-l-4 border-green-500 pl-4 py-4 bg-gradient-to-r from-green-900/10 to-transparent hover:from-green-900/20 transition">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-green-400 font-bold text-sm">{n.source}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      n.intensity >= 8 ? 'bg-red-900/50 text-red-300' :
                      n.intensity >= 6 ? 'bg-yellow-900/50 text-yellow-300' :
                      'bg-green-900/50 text-green-300'
                    }`}>
                      Intensidad: {n.intensity}/10
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{n.headline}</h3>
                  <span className="text-xs text-gray-500">Categor铆a: {n.category}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* An谩lisis Tab */}
        {activeTab === 'an谩lisis' && (
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl font-bold text-green-400">AN脕LISIS Y PREDICCIONES</h2>
            <div className="border border-green-900/50 p-6 bg-black space-y-4">
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-2">馃敭 PREDICCI脫N PR脫XIMOS 30 D脥AS</h3>
                <p className="text-gray-300 leading-relaxed">
                  Basado en an谩lisis de patrones geopol铆ticos, se proyecta un aumento de 0.8 puntos en la volatilidad global. 
                  Las tensiones en Asia (Strait de Taiwan) y Medio Oriente (Ormuz) son los principales catalizadores. 
                  La competencia tecnol贸gica US-China-IA seguir谩 escalando. Venezuela enfrenta presiones diplom谩ticas y econ贸micas crecientes.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-2">馃搳 FACTORES CLAVE</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>鈥� <strong>Militar:</strong> Conflictividad en Asia-Pac铆fico aumenta 15% YoY</li>
                  <li>鈥� <strong>Econ贸mico:</strong> Fragmentaci贸n de cadenas de suministro acelera desacoplamiento</li>
                  <li>鈥� <strong>Tecnol贸gico:</strong> IA militar y ciberseguridad se posiciona como arma decisiva</li>
                  <li>鈥� <strong>Informaci贸n:</strong> Operaciones de desinformaci贸n se sofistican</li>
                  <li>鈥� <strong>Venezuela:</strong> Bloqueos tecnol贸gicos intensificados</li>
                </ul>
              </div>
            </div>

            {/* Comentarios */}
            <div className="border border-green-900/50 p-6 bg-black space-y-4">
              <h3 className="text-lg font-bold text-green-400">馃挰 COMENTARIOS Y DEBATE</h3>
              {comments.map((c, i) => (
                <div key={i} className="border-l-2 border-green-900/50 pl-3 py-2">
                  <p className="font-bold text-green-300 text-sm">{c.author} 鈥� {c.date}</p>
                  <p className="text-gray-300 text-sm mt-1">{c.text}</p>
                </div>
              ))}
              <div className="pt-4 border-t border-green-900/30">
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="A帽ade tu an谩lisis..."
                  className="w-full bg-gray-900 border border-green-900/50 p-3 text-white text-sm rounded focus:border-green-500 focus:outline-none"
                  rows="3"
                />
                <button
                  onClick={handleAddComment}
                  className="mt-2 flex items-center gap-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded font-bold transition"
                >
                  <Send size={16} /> Comentar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contenido Propio Tab */}
        {activeTab === 'contenido' && (
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl font-bold text-green-400">TU CONTENIDO Y AN脕LISIS</h2>
            <p className="text-gray-400">Sube investigaciones, an谩lisis propios y episodios de podcast</p>

            <div className="border-2 border-dashed border-green-900/50 p-8 text-center rounded bg-gradient-to-b from-green-900/5 to-transparent">
              <p className="text-gray-400 mb-2">馃搧 Arrastra archivos aqu铆 o haz clic para subir</p>
              <button className="mt-4 bg-green-600 hover:bg-green-500 px-6 py-2 rounded font-bold transition">
                Cargar Contenido
              </button>
            </div>

            <div className="border border-green-900/50 p-6 bg-black space-y-4">
              <h3 className="text-lg font-bold text-green-400">TUS REDES SOCIALES</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { platform: '鈻讹笍 Rumble', url: '#' },
                  { platform: '馃摵 YouTube', url: '#' },
                  { platform: '馃幍 Spotify', url: '#' },
                  { platform: '馃摑 Substack', url: '#' },
                  { platform: '饾晱 Twitter/X', url: '#' },
                  { platform: '馃摳 Instagram', url: '#' },
                  { platform: '馃У Threads', url: '#' },
                  { platform: '馃帣锔� Podcast', url: '#' }
                ].map((s, i) => (
                  <a key={i} href={s.url} className="border border-green-900/50 p-3 text-center hover:border-green-500/50 hover:bg-green-900/10 transition rounded text-sm font-bold text-green-400">
                    {s.platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Podcast Tab */}
        {activeTab === 'podcast' && (
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl font-bold text-green-400">OUT OF THE BOARD EXPERIENCE / FREEDOM WARRIOR</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { ep: '#6', title: 'Muertes de Cient铆ficos: Propulsi贸n Nuclear y Defensa', duration: '2:45' },
                { ep: '#5', title: 'Operaci贸n Prato: La Verdad sobre Varginha', duration: '3:12' },
                { ep: '#4', title: 'Semiconductor Geopolitics: El Cartel del Silicio', duration: '2:58' },
                { ep: '#3', title: 'Trump y la Volatilidad del Orden Global', duration: '3:45' }
              ].map((ep, i) => (
                <div key={i} className="border border-green-900/50 p-4 bg-gradient-to-br from-green-900/10 to-transparent hover:border-green-500/50 transition">
                  <p className="text-green-400 font-bold text-sm mb-2">EPISODIO {ep.ep}</p>
                  <h3 className="font-bold mb-3">{ep.title}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Radio size={16} className="text-green-500" />
                      <span className="text-sm text-gray-400">{ep.duration}</span>
                    </div>
                    <button className="w-full bg-green-600 hover:bg-green-500 py-2 rounded font-bold transition text-sm">
                      鈻� Reproducir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Newsletter Footer */}
      <footer className="border-t border-green-900/30 bg-gradient-to-t from-black to-transparent mt-16 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="border border-green-900/50 p-8 bg-gradient-to-r from-green-900/10 to-transparent rounded mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Bell size={20} className="text-green-500" />
              <h3 className="text-xl font-bold text-green-400">SUSCR脥BETE AL BOLET脥N</h3>
            </div>
            <p className="text-gray-400 mb-4">Recibe an谩lisis geopol铆tico directo en tu email. Sin spam, solo insights.</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="flex-1 bg-gray-900 border border-green-900/50 px-4 py-2 text-white rounded focus:border-green-500 focus:outline-none"
              />
              <button
                onClick={handleSubscribe}
                className="bg-green-600 hover:bg-green-500 px-6 py-2 rounded font-bold transition flex items-center gap-2"
              >
                <Mail size={16} /> Suscribir
              </button>
            </div>
          </div>

          <div className="text-center text-gray-500 text-sm">
            <p>VINCULUM 漏 2024 | An谩lisis Geopol铆tico Independiente</p>
            <p className="mt-2">Construido con IA. Datos actualizados cada 1 hora.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Vinculum;
