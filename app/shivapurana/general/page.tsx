import HorseChariot from "../../assets/images/horseChariot";
import Footer from "@/app/components/footer";
import styles from "../../page.module.scss";
import ArrowIcon from "../../assets/images/arrowIcon";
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
          <Footer closingLine="ॐ नमः शिवाय" />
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
        <Footer closingLine="ॐ नमः शिवाय" />
      </div>
    </div>
  );
}