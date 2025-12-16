import CategoryButton from './CategoryButton';

const Category = () => {
  return (
    <div className="bg-[#101829]">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 justify-center md:justify-around items-center py-5 px-4">
        <CategoryButton text="all" category={2} />
        <CategoryButton text="winter" category={3} />
        <CategoryButton text="weather" category={4} />
        <CategoryButton text="canva" category={5} />
        <CategoryButton text="laptop" category={1} />
        <CategoryButton text="quize" category={6} />
        <CategoryButton text="tv" category={7} />
      </div>
    </div>
  );
};

export default Category;
