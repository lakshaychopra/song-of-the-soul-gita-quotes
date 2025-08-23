import HorseChariot from "../../assets/images/horseChariot";
import Logo from "../../assets/images/logo";
import styles from "../../page.module.scss";
import ArrowIcon from "../../assets/images/arrowIcon";
import Image from "next/image";
import ReactMarkdown from 'react-markdown';
import dbConnect from '@/utils/mongodb';
import Story from '@/models/Story';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function getRandomStory() {
  try {
    await dbConnect();
    
    const count = await Story.countDocuments({ type: 'general' });
    
    if (count === 0) {
      return null;
    }
    
    const random = Math.floor(Math.random() * count);
    const story = await Story.findOne({ type: 'general' }).skip(random).lean();
    
    // Convert to plain object
    return story ? JSON.parse(JSON.stringify(story)) : null;
  } catch (error) {
    console.error('Error fetching story:', error);
    return null;
  }
}

export default async function ShivaPuranaGeneral() {
  const story = await getRandomStory();

  if (!story) {
    return (
      <div className={styles.page}>
        <div className={styles.main}>
          <div className={styles.content}>
            <div className={styles.english}>
              No stories available at the moment. Please check back later.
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
          {/* <div className={styles.verseNumber}>Shiva Purana</div> */}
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