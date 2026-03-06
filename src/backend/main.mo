import Map "mo:core/Map";
import Text "mo:core/Text";
import List "mo:core/List";
import Order "mo:core/Order";

actor {
  type Mood = {
    name : Text;
    emoji : Text;
  };

  type Song = {
    title : Text;
    artist : Text;
    youtubeUrl : Text;
  };

  module Mood {
    public func compare(mood1 : Mood, mood2 : Mood) : Order.Order {
      Text.compare(mood1.name, mood2.name);
    };
  };

  module Song {
    public func compare(song1 : Song, song2 : Song) : Order.Order {
      switch (Text.compare(song1.artist, song2.artist)) {
        case (#equal) { Text.compare(song1.title, song2.title) };
        case (order) { order };
      };
    };

    public func compareByTitle(song1 : Song, song2 : Song) : Order.Order {
      Text.compare(song1.title, song2.title);
    };
  };

  let moodSongsMap = Map.empty<Text, List.List<Song>>();
  let emojiMoodMap = Map.empty<Text, Mood>();

  do {
    let moods = [
      { name = "Happy"; emoji = "😃" },
      { name = "Sad"; emoji = "😢" },
      { name = "Angry"; emoji = "😡" },
      { name = "Relaxed"; emoji = "🧘" },
      { name = "Motivated"; emoji = "🚀" },
      { name = "Romantic"; emoji = "😍" },
      { name = "Chill"; emoji = "😎" },
    ];

    moods.forEach(
      func(mood) {
        emojiMoodMap.add(mood.emoji, mood);
      }
    );

    moodSongsMap.add(
      "Happy",
      List.fromArray<Song>([
        {
          title = "Happy";
          artist = "Pharrell Williams";
          youtubeUrl = "https://www.youtube.com/watch?v=ZbZSe6N_BXs";
        },
        {
          title = "Can't Stop the Feeling!";
          artist = "Justin Timberlake";
          youtubeUrl = "https://www.youtube.com/watch?v=ru0K8uYEZWw";
        },
        {
          title = "Uptown Funk";
          artist = "Mark Ronson ft. Bruno Mars";
          youtubeUrl = "https://www.youtube.com/watch?v=OPf0YbXqDm0";
        },
        {
          title = "Shake It Off";
          artist = "Taylor Swift";
          youtubeUrl = "https://www.youtube.com/watch?v=nfWlot6h_JM";
        },
        {
          title = "I Gotta Feeling";
          artist = "The Black Eyed Peas";
          youtubeUrl = "https://www.youtube.com/watch?v=uSD4vsh1zDA";
        },
      ])
    );

    moodSongsMap.add(
      "Sad",
      List.fromArray<Song>([
        {
          title = "Someone Like You";
          artist = "Adele";
          youtubeUrl = "https://www.youtube.com/watch?v=hLQl3WQQoQ0";
        },
        {
          title = "Let Her Go";
          artist = "Passenger";
          youtubeUrl = "https://www.youtube.com/watch?v=RBumgq5yVrA";
        },
        {
          title = "Stay With Me";
          artist = "Sam Smith";
          youtubeUrl = "https://www.youtube.com/watch?v=pB-5XG-DbAA";
        },
        {
          title = "Hurt";
          artist = "Johnny Cash";
          youtubeUrl = "https://www.youtube.com/watch?v=8AHCfZTRGiI";
        },
        {
          title = "Fix You";
          artist = "Coldplay";
          youtubeUrl = "https://www.youtube.com/watch?v=k4V3Mo61fJM";
        },
      ])
    );

    moodSongsMap.add(
      "Angry",
      List.fromArray<Song>([
        {
          title = "Break Stuff";
          artist = "Limp Bizkit";
          youtubeUrl = "https://www.youtube.com/watch?v=ZpUYjpKg9KY";
        },
        {
          title = "Killing In The Name";
          artist = "Rage Against The Machine";
          youtubeUrl = "https://www.youtube.com/watch?v=bWXazVhlyxQ";
        },
        {
          title = "Duality";
          artist = "Slipknot";
          youtubeUrl = "https://www.youtube.com/watch?v=6fVE8kSM43I";
        },
        {
          title = "Bodies";
          artist = "Drowning Pool";
          youtubeUrl = "https://www.youtube.com/watch?v=04F4xlWSFh0";
        },
        {
          title = "Smells Like Teen Spirit";
          artist = "Nirvana";
          youtubeUrl = "https://www.youtube.com/watch?v=hTWKbfoikeg";
        },
      ])
    );

    moodSongsMap.add(
      "Relaxed",
      List.fromArray<Song>([
        {
          title = "Weightless";
          artist = "Marconi Union";
          youtubeUrl = "https://www.youtube.com/watch?v=UfcAVejslrU";
        },
        {
          title = "Strawberry Swing";
          artist = "Coldplay";
          youtubeUrl = "https://www.youtube.com/watch?v=h3pJZSTQqIg";
        },
        {
          title = "Sunflower";
          artist = "Post Malone, Swae Lee";
          youtubeUrl = "https://www.youtube.com/watch?v=ApXoWvfEYVU";
        },
        {
          title = "Better Together";
          artist = "Jack Johnson";
          youtubeUrl = "https://www.youtube.com/watch?v=u57d4_b_YgI";
        },
        {
          title = "Budapest";
          artist = "George Ezra";
          youtubeUrl = "https://www.youtube.com/watch?v=VHrLPs3_1Fs";
        },
      ])
    );

    moodSongsMap.add(
      "Motivated",
      List.fromArray<Song>([
        {
          title = "Stronger";
          artist = "Kanye West";
          youtubeUrl = "https://www.youtube.com/watch?v=PsO6ZnUZI0g";
        },
        {
          title = "Eye of the Tiger";
          artist = "Survivor";
          youtubeUrl = "https://www.youtube.com/watch?v=btPJPFnesV4";
        },
        {
          title = "Lose Yourself";
          artist = "Eminem";
          youtubeUrl = "https://www.youtube.com/watch?v=_Yhyp-_hX2s";
        },
        {
          title = "Power";
          artist = "Little Mix ft. Stormzy";
          youtubeUrl = "https://www.youtube.com/watch?v=L-hM4WpogdE";
        },
        {
          title = "The Champion";
          artist = "Carrie Underwood ft. Ludacris";
          youtubeUrl = "https://www.youtube.com/watch?v=dil0FIeY_Es";
        },
      ])
    );

    moodSongsMap.add(
      "Romantic",
      List.fromArray<Song>([
        {
          title = "All of Me";
          artist = "John Legend";
          youtubeUrl = "https://www.youtube.com/watch?v=450p7goxZqg";
        },
        {
          title = "Perfect";
          artist = "Ed Sheeran";
          youtubeUrl = "https://www.youtube.com/watch?v=2Vv-BfVoq4g";
        },
        {
          title = "Thinking Out Loud";
          artist = "Ed Sheeran";
          youtubeUrl = "https://www.youtube.com/watch?v=lp-EO5I60KA";
        },
        {
          title = "Just the Way You Are";
          artist = "Bruno Mars";
          youtubeUrl = "https://www.youtube.com/watch?v=LjhCEhWiKXk";
        },
        {
          title = "Amazed";
          artist = "Lonestar";
          youtubeUrl = "https://www.youtube.com/watch?v=x-skFgrV59A";
        },
      ])
    );

    moodSongsMap.add(
      "Chill",
      List.fromArray<Song>([
        {
          title = "Sunflower";
          artist = "Post Malone, Swae Lee";
          youtubeUrl = "https://www.youtube.com/watch?v=ApXoWvfEYVU";
        },
        {
          title = "Location";
          artist = "Khalid";
          youtubeUrl = "https://www.youtube.com/watch?v=by3yRdlQvzs";
        },
        {
          title = "Ocean Eyes";
          artist = "Billie Eilish";
          youtubeUrl = "https://www.youtube.com/watch?v=viimfQi_pUw";
        },
        {
          title = "Redbone";
          artist = "Childish Gambino";
          youtubeUrl = "https://www.youtube.com/watch?v=Kp7eSUU9oy8";
        },
        {
          title = "Electric";
          artist = "Alina Baraz ft. Khalid";
          youtubeUrl = "https://www.youtube.com/watch?v=2L47n1dzrB0";
        },
      ])
    );
  };

  public query ({ caller }) func getAllMoods() : async [Mood] {
    emojiMoodMap.values().toArray().sort();
  };

  public query ({ caller }) func getSongsByMood(emoji : Text) : async [Song] {
    switch (emojiMoodMap.get(emoji)) {
      case (null) { [] };
      case (?mood) {
        switch (moodSongsMap.get(mood.name)) {
          case (null) { [] };
          case (?songs) {
            songs.values().toArray().sort();
          };
        };
      };
    };
  };
};
