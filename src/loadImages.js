import architecture1 from './images/architecture/What-Is-a-Template.jpg';

const loadImages = (folder) => {
  const images = {
    architecture: [architecture1],
  };

  return images[folder] || [];
};

const loadArchitectureImages = () => {
  return loadImages('architecture');
};


export { loadImages, loadArchitectureImages };