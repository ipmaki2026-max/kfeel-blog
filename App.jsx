export default function App() {
  return (
    <div className='text-center p-10'>
      <h1 className='text-5xl font-extrabold text-kfeelPurple'>K’feel.co 🍇</h1>
      <p className='mt-3 text-lg text-gray-700'>Postres naturales y gomitas artesanales elaboradas con kéfir y frutas.</p>
      <div className='mt-8 grid md:grid-cols-3 gap-6'>
        <div className='p-5 bg-kfeelGreen/20 rounded-2xl shadow'>
          <h2 className='font-bold text-kfeelGreen text-xl'>Misión</h2>
          <p>Ofrecer postres saludables que transformen momentos cotidianos en experiencias conscientes.</p>
        </div>
        <div className='p-5 bg-kfeelYellow/20 rounded-2xl shadow'>
          <h2 className='font-bold text-kfeelYellow text-xl'>Visión</h2>
          <p>Ser la marca favorita de las familias que buscan bienestar, sabor y propósito.</p>
        </div>
        <div className='p-5 bg-kfeelRed/20 rounded-2xl shadow'>
          <h2 className='font-bold text-kfeelRed text-xl'>Valores</h2>
          <p>Naturalidad, amor, responsabilidad y conexión con la naturaleza.</p>
        </div>
      </div>
    </div>
  );
}