export type User = {

    "_id": string,
    "name": string,
    "username": string,
    "email": string,
    "dateOfBirth": string,
    "gender": string,
    "photo": string,
    "cover": string,
    "bookmarks": Array<string>,
    "followers": Array<string>,
    "following": Array<string>,
    "createdAt": string,
    "followersCount": number,
    "followingCount": number,
    "bookmarksCount": number,
    "id": string

}

export type ProfileInfoItemProps = {
  label: string;
  value: string;
};

export type SuggestedUser = {
  _id: string;
  name: string;
  username: string;
  photo: string;
  followersCount: number;
  mutualFollowersCount: number;

};