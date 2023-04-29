import {firestore} from "firebase-admin";
import * as admin from "firebase-admin";
import FirestoreDataConverter = firestore.FirestoreDataConverter;
import Article from "../Model/Article";
import Topic from "../Model/Topic";
import Trivia from "../Model/Trivia";

admin.initializeApp();

const converter = <T>() => ({
        toFirestore: (data: T) => data,
        fromFirestore: (snap: firestore.QueryDocumentSnapshot) => snap.data() as T
    }
) as FirestoreDataConverter<T>;

const dataPoint = <T>(path: string) => admin.firestore().collection(path).withConverter(converter<T>());




const db = {
    articles: dataPoint<Article>('articles'),
    topics: dataPoint<Topic>('topics'),
    trivias: dataPoint<Trivia>('trivias'),
}


export default db;
