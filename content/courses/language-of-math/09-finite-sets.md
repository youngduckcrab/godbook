---
title: 유한집합과 세기
summary: 유한집합과 원소의 개수를 전단사로 엄밀하게 정하고, 비둘기집 원리와 개수의 유일성, 부분집합의 크기, 자연수의 집합이 무한집합이라는 것, 유한집합의 상의 크기를 증명한다.
concepts:
  - finite-set
  - adding-or-removing-an-element
  - pigeonhole-principle
  - number-of-elements-is-unique
  - subset-of-finite-set
  - natural-numbers-are-infinite
  - image-of-finite-set
---

앞의 단원들에서 "원소가 유한 개인 집합", "원소의 개수"라는 말은 일상의 뜻으로만 썼습니다. 이 단원은 그 말을 [[finite-set|전단사로 정의]]합니다. 집합이 원소를 $n$개 갖는다는 것은 $\{1, \dots, n\}$에서 그 집합으로의 전단사가 있다는 것입니다. 이 정의에서는 세는 순서나 방법이 달라져도 같은 수가 나오는지가 증명할 일이 됩니다. 그래서 단원의 앞쪽 네 항목은 그것을 향해 갑니다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼는]] 구성이 [[pigeonhole-principle|비둘기집 원리]]의 증명에 쓰이고, 비둘기집 원리가 [[number-of-elements-is-unique|개수가 하나로 정해진다는 것]]을 줍니다. 같은 항목에서 8단원이 전단사로 정한 "크기가 같다"와 원소의 개수가 유한집합에서 서로 어긋나지 않음도 확인합니다.

그다음 두 항목은 이 도구를 쓰는 첫 결과입니다. [[subset-of-finite-set|유한집합의 부분집합]]은 유한집합이고 개수가 더 작거나 같으며, $A \subseteq B$이고 $A \ne B$이면 더 작습니다. 이로부터 [[natural-numbers-are-infinite|자연수의 집합이 무한집합]]이라는 것, 그리고 자연수의 집합을 포함하는 집합과 가산 무한 집합이 모두 무한집합이라는 것이 나옵니다. 지금까지 "무한집합이다"를 증명할 도구가 없었던 자리에 쓸 수 있는 도구가 여기서 생깁니다.

[[image-of-finite-set|유한집합의 상]]은 같은 도구를 함수에 씁니다. 함수가 유한집합 $S$를 보낸 상 $f(S)$는 유한집합이고 원소의 개수가 $|S|$ 이하이며, 두 개수가 같은 것은 $f$가 $S$ 위에서 단사일 때입니다. 상의 원소마다 원상을 하나씩 고르지 않고, 부분집합의 크기와 같이 원소를 하나씩 빼는 귀납으로 증명합니다.
