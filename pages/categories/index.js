import CategoriesPage from "../../components/templates/CategoriesPage";

export async function getStaticProps() {
  const res = await fetch("https://api-webfood-ten.vercel.app/data");
  const data = await res.json();

  return {
    props: {
      allData: data,
    },
  };
}

export default function Categories({ allData }) {
  return <CategoriesPage allData={allData} />;
}
