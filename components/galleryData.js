const mediaItems = [
    // Season 2 (9 to 93)
    ...Array.from({ length: 85 }, (_, i) => {
      const num = i + 9; // Start from 9
      return {
        type: 'image',
        url: `https://res.cloudinary.com/dvlftpinj/image/upload/v1752778659/${num}.jpg`,
        thumbnail: `https://res.cloudinary.com/dvlftpinj/image/upload/v1752778659/${num}.jpg`,
        category: 'season2',
      };
    }),
  
    // Season 1 (1 to 8)
    ...Array.from({ length: 8 }, (_, i) => {
      const num = i + 1;
      return {
        type: 'image',
        url: `https://res.cloudinary.com/dvlftpinj/image/upload/v1752777412/${num}.jpg`,
        thumbnail: `https://res.cloudinary.com/dvlftpinj/image/upload/v1752777412/${num}.jpg`,
        category: 'season1',
      };
    }),
  ];
  
  export default mediaItems;
  