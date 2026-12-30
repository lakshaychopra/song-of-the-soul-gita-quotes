import HorseChariot from "../../../assets/images/horseChariot";
import Footer from "@/app/components/footer";
import styles from "../../../page.module.scss";
import ArrowIcon from "../../../assets/images/arrowIcon";
import ReactMarkdown from 'react-markdown';
import dbConnect from '@/utils/mongodb';
import Story from '@/models/Story';
import { JYOTIRLINGAS } from '@/utils/jyotirlingas';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateStaticParams() {
  return JYOTIRLINGAS.map((name) => ({
    name: name,
  }));
}

async function getJyotirlingaStory(name: string) {
  try {
    await dbConnect();
    
    const story = await Story.findOne({ 
      type: 'jyotirlinga', 
      jyotirlingaName: name 
    }).lean();
    
    return story ? JSON.parse(JSON.stringify(story)) : null;
  } catch (error) {
    console.error('Error fetching jyotirlinga story:', error);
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
        <Footer closingLine="ॐ नमः शिवाय" />
      </div>
    </div>
  );
}