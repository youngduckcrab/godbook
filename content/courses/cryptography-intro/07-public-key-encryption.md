---
title: 공개 열쇠 암호
summary: 비밀을 미리 나누지 않은 두 사람이 쓰는 암호를 정의하고, 이산로그와 소인수분해에 관계된 문제가 어렵다는 가정에서 그 안전성을 끌어낸다. 이산로그를 구하는 두 방법과 RSA 함수, 라빈 함수를 함께 다룬다.
concepts:
  - public-key-encryption
  - diffie-hellman-problems
  - elgamal-chosen-plaintext-security
  - pohlig-hellman-algorithm
  - collision-method-for-discrete-logarithms
  - rsa-function
  - trapdoor-permutation-encryption
  - rabin-function-and-factoring
  - goldwasser-micali-encryption
---

지금까지의 암호는 두 사람이 열쇠를 미리 나누어 가진다고 가정했습니다. 이 단원에서는 만난 적이 없는 두 사람이 엿듣는 사람 앞에서 비밀을 주고받는 방법을 다룹니다. [[public-key-encryption|공개 열쇠 암호 체계]]가 그 정의입니다. 공격자도 암호화하는 열쇠를 가지고 있으므로 암호화에는 무작위가 있어야 하고, 안전성은 언제나 공격자의 크기를 제한할 때만 성립합니다.

첫째 갈래는 순환군입니다. [[diffie-hellman-problems|이산로그와 디피–헬먼 문제의 난이도]]에서 세 가지 문제를 견주고, 그 가운데 가장 강한 가정에서 [[elgamal-chosen-plaintext-security|엘가말 암호의 안전성]]을 증명합니다. 가정이 그럴듯하려면 군을 잘 골라야 합니다. [[pohlig-hellman-algorithm|폴리그–헬먼 알고리즘]]은 원소의 개수가 작은 소수들의 곱인 군에서 이산로그를 구하고, [[collision-method-for-discrete-logarithms|충돌로 이산로그 구하기]]는 소수 위수의 군에서도 원소의 개수의 제곱근쯤이면 된다는 것을 보입니다.

둘째 갈래는 두 소수의 곱을 법으로 하는 계산입니다. [[rsa-function|RSA 함수]]는 두 소수를 알면 되돌리는 방법을 얻는 순열입니다. 이런 순열이 있으면 [[trapdoor-permutation-encryption|뒷문이 있는 순열로 만든 암호]]처럼 하드코어 비트로 원문을 가릴 수 있습니다. [[rabin-function-and-factoring|라빈 함수와 소인수분해]]에서는 지수가 2 이면 제곱근을 찾는 방법이 곧 소인수를 찾는 방법이 된다는 것을 증명합니다. 마지막으로 [[goldwasser-micali-encryption|골드와서–미칼리 암호]]는 제곱인지 아닌지를 그대로 글자로 씁니다. 여기서는 암호의 안전성과 문제의 어려움이 거의 같은 말입니다.

이 단원의 안전성은 모두 엿듣기만 하는 공격자에 대한 것입니다. 엘가말 암호와 골드와서–미칼리 암호에서는 암호문을 고쳐 원문을 고칠 수 있다는 것도 함께 보입니다.
