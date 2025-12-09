import database from "@/database/DATABASE";
import styles from "./page.module.css";
import Button from "@/components/button/button";

export default async function Home() {
  const sql = "SELECT * FROM mangas";
  const responseDB = await database.query(sql);

  return (
    <div className={styles.page}>
      <Button label="Favoritos" link="/favoritos" />

      <h1 className={styles.title}>Lista de Mangás</h1>

      {responseDB.rows.map((item) => (
        <div className={styles.card}>
          <div className={styles.cardConteiner}>
            <img src={item.capa} className={styles.capaimg} />

            <div className={styles.cardtexto}>
              <h3 className={styles.cardnome}>{item.name}</h3>
              <h4 className={styles.cardgenero}>{item.genero}</h4>
              <p className={styles.sinopse}>{item.sinopse}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
