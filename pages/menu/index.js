import MenuPage from "../../components/templates/MenuPage";

const menu = ({ data }) => {
  return <MenuPage data={data} />;
};

export default menu;

export async function getStaticProps() {
  const res = await fetch("https://api-webfood-ten.vercel.app/data");
  const data = await res.json();
  return {
    props: { data },
  };
}
