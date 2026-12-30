---
title: 사원수 대수와 노름 형식
summary: 제곱이 정해진 두 원소로 4차원 대수인 사원수 대수를 만들고, 그 노름이 변수가 넷인 이차형식이라는 것을 이용해 분류한다. 나눗셈환인지와 서로 동형인지를 이차형식과 힐베르트 기호로 판정하고, 4차원 중심 단순 대수가 모두 사원수 대수임을 보인 다음 실수, p진수, 유리수 위의 사원수 대수를 모두 구한다.
concepts:
  - quaternion-algebra
  - conjugation-and-reduced-norm
  - splitting-criterion-for-quaternion-algebras
  - isomorphism-of-quaternion-algebras
  - central-simple-algebras-of-dimension-four
  - tensor-product-of-quaternion-algebras
  - quaternion-algebras-over-local-fields
  - quaternion-algebras-over-the-rational-numbers
---

중심 단순 대수의 차원은 제곱수입니다. $1$차원인 것은 바탕 체뿐이므로 처음으로 새로운 것이 나오는 차원은 $4$입니다. 이 단원에서는 $4$차원의 경우를 끝까지 따라가며, 비가환 대수에 관한 물음이 이차형식에 관한 물음으로 바뀌는 것을 봅니다. 바탕 체의 표수는 $2$가 아니라고 합니다.

해밀턴의 사원수에서 $\mathbf{i}^2 = \mathbf{j}^2 = -1$의 두 $-1$을 다른 수로 바꾼 것이 [[quaternion-algebra|사원수 대수]]입니다. 관계식 세 개를 만족하는 두 원소만 찾으면 대수 전체가 정해집니다. 실수의 사원수와 $2 \times 2$ 행렬대수가 모두 이 가운데 있습니다. 복소수처럼 켤레를 정하고 원소에 켤레를 곱하면 바탕 체의 수가 나오는데, 이것이 [[conjugation-and-reduced-norm|노름]]입니다. 노름은 앞에서 체를 넓혀 정한 축소 노름과 같고, 네 계수의 이차형식이기도 합니다.

그래서 두 가지 물음을 이차형식으로 옮길 수 있습니다. [[splitting-criterion-for-quaternion-algebras|사원수 대수가 나눗셈환인가]] 하는 것은 노름 형식이 $0$이 아닌 원소에서 $0$이 되는가 하는 것이고, 힐베르트 기호가 그 답을 줍니다. [[isomorphism-of-quaternion-algebras|두 사원수 대수가 동형인가]] 하는 것은 두 노름 형식이 동치인가 하는 것입니다.

사원수 대수는 특별한 모양의 대수처럼 보이지만 [[central-simple-algebras-of-dimension-four|4차원 중심 단순 대수]]는 모두 사원수 대수입니다. 또 [[tensor-product-of-quaternion-algebras|사원수 대수의 텐서곱]]을 계산하면, 브라우어 군에서 사원수 대수의 류는 제곱하면 $1$이고 한쪽 계수의 곱을 류의 곱으로 옮긴다는 것을 알 수 있습니다.

마지막 두 항목은 체를 정해 놓고 답을 모두 적습니다. [[quaternion-algebras-over-local-fields|실수체와 p진수체]]에서는 나눗셈환인 사원수 대수가 하나씩뿐입니다. [[quaternion-algebras-over-the-rational-numbers|유리수체]]에서는 무한히 많지만, 실수체와 p진수체 가운데 어디에서 나눗셈환으로 남는지를 적으면 하나로 정해집니다. 그런 곳은 언제나 짝수 개이고, 짝수 개라면 어떻게 골라도 그에 맞는 대수가 있습니다.

첫 단원에서 왼쪽과 오른쪽을 구별하며 시작한 비가환환의 이론이, 여기서는 정수론의 힐베르트 기호와 곱 공식을 대수의 말로 다시 읽는 데까지 이르렀습니다.
