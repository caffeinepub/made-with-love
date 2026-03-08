import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type LoveLetter = {
    id : Nat;
    title : Text;
    message : Text;
  };

  type GiftBox = {
    id : Nat;
    name : Text;
    loveLetterId : Nat;
  };

  let loveLetters = Map.fromIter<Nat, LoveLetter>([
    (
      1,
      {
        id = 1;
        title = "First Date Memories";
        message = "I'll never forget our first date. You made me laugh, smile, and feel butterflies. I cherish every moment with you.";
      },
    ),
    (
      2,
      {
        id = 2;
        title = "Forever Yours";
        message = "No matter where life takes us, my heart belongs to you. I promise to always love you and be by your side.";
      },
    ),
    (
      3,
      {
        id = 3;
        title = "Thank You";
        message = "Thank you for loving me, supporting me, and accepting me for who I am. You are my everything.";
      },
    ),
  ].values());

  let giftBoxes = Map.fromIter<Nat, GiftBox>([
    (
      1,
      {
        id = 1;
        name = "Red Velvet Box";
        loveLetterId = 1;
      },
    ),
    (
      2,
      {
        id = 2;
        name = "Golden Heart Box";
        loveLetterId = 2;
      },
    ),
    (
      3,
      {
        id = 3;
        name = "Silver Ribbon Box";
        loveLetterId = 3;
      },
    ),
  ].values());

  public query ({ caller }) func getAllLoveLetters() : async [LoveLetter] {
    loveLetters.values().toArray();
  };

  public query ({ caller }) func getAllGiftBoxes() : async [GiftBox] {
    giftBoxes.values().toArray();
  };

  public query ({ caller }) func getLoveLetterById(id : Nat) : async LoveLetter {
    switch (loveLetters.get(id)) {
      case (null) { Runtime.trap("LoveLetter with id " # id.toText() # " not found!") };
      case (?loveLetter) { loveLetter };
    };
  };

  public query ({ caller }) func getGiftBoxById(id : Nat) : async GiftBox {
    switch (giftBoxes.get(id)) {
      case (null) { Runtime.trap("GiftBox with id " # id.toText() # " not found!") };
      case (?giftBox) { giftBox };
    };
  };
};
