import { test, expect } from '../Fixtures/MyFixture';

test('run', async ({ login, payment}) => {

  // ---------- LOGIN ----------
  await login.launch();

  await login.datafill(
    'Ajeeth',
    'ajeethkumar@gmail.com',
    '9876543456',
    '1/10, Road street, kanji post, Aritharimangalam village ,tiruvannamalai district'
  );


    await payment.launchone();
    await payment.datafillone(
    'Ajeeth',
    'ajeethkumar@gmail.com',
    '9876543456',
    '1/10, Road street, kanji post, Aritharimangalam village ,tiruvannamalai district'
  );

})








  
//   // ---------- PAYMENT ----------
//   await payment.launchone();

//   await payment.datafillone(
//     'Ajeeth',
//     'ajeethkumar@gmail.com',
//     '9876543456',
//     '1/10, Road street, kanji post, Aritharimangalam village ,tiruvannamalai district'
//   );

// });
