import HorseChariot from "../../../assets/images/horseChariot";
import Logo from "../../../assets/images/logo";
import styles from "../../../page.module.scss";
import ArrowIcon from "../../../assets/images/arrowIcon";
import Image from "next/image";
import ReactMarkdown from 'react-markdown';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const JYOTIRLINGAS = [
  'somnath',
  'mallikarjuna',
  'mahakaleshwar',
  'omkareshwar',
  'kedarnath',
  'bhimashankar',
  'kashi-vishwanath',
  'trimbakeshwar',
  'vaidyanath',
  'nageshwar',
  'rameshwar',
  'grishneshwar'
];

export async function generateStaticParams() {
  return JYOTIRLINGAS.map((name) => ({
    name: name,
  }));
}

async function getJyotirlingaStory(name: string) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/stories/jyotirlinga/${name}`, {
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch story');
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching story:', error);
    return null;
  }
}

export default async function JyotirlingaPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const story = await getJyotirlingaStory(name);

  if (!story) {
    return (
      <div className={styles.page}>
        <div className={styles.main}>
          <div className={styles.content}>
            <div className={styles.english}>
              This Jyotirlinga story is not available yet. Please check back later.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <HorseChariot className={styles.horseChariot} />
        <div className={styles.content}>
          <div className={styles.verseNumber}>Jyotirlinga</div>
          <div className={styles.sanskrit}>
            {story.title}
          </div>
          <div>
            <ArrowIcon />
          </div>
          <div className={styles.english}>
            <ReactMarkdown>{story.content}</ReactMarkdown>
          </div>
        </div>
        <footer className={styles.footer}>
          <div className={styles.logo}>
            <Logo />
          </div>
          <div className={styles.contact}>
            <div className={styles["contact-mail"]}>
              hello.songofthesoul@gmail.com
            </div>
            <div className={styles.social}>
              <a href="https://www.instagram.com/songofthe.soul/" aria-label="Instagram">
                <Image
                  src="/instagram.png"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}