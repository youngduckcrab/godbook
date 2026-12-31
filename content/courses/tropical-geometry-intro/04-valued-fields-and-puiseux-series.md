---
title: 값매김 체와 퓌죄 급수
summary: 체의 원소의 크기를 재는 값매김을 정하고, 다항식의 계수를 값매김으로 바꾼 열대화에서 근의 값매김을 읽는다. 지수가 분수인 퓌죄 급수의 체를 만들고 이 체가 대수적으로 닫혀 있음을 증명한다.
concepts:
  - valuation-on-a-field
  - tropicalization-of-a-polynomial
  - valuations-of-roots
  - irreducibility-by-a-single-tropical-root
  - puiseux-series-field
  - lifting-coprime-factorizations
  - newton-puiseux-theorem
  - valuations-of-roots-examples
---

앞 단원까지 열대 다항식은 스스로 서 있는 대상이었습니다. 이 단원은 그것이 보통의 다항식과 어떻게 이어지는지를 봅니다. 다리가 되는 것은 [[valuation-on-a-field|체의 값매김]]입니다. 값매김은 곱을 합으로 바꾸고 합에서는 작은 쪽을 따라가므로, 체의 곱셈과 덧셈이 열대 곱셈과 열대 덧셈에 가까워집니다. 유리수가 소수 $p$로 몇 번 나누어떨어지는지를 세는 것이 가장 익숙한 예입니다.

다항식의 계수를 값매김으로 바꾸면 [[tropicalization-of-a-polynomial|열대화]]를 얻습니다. 곱의 열대화가 함수로서 합이 된다는 것이 핵심이고, 여기서 [[valuations-of-roots|열대 근이 근의 값매김과 같다]]는 정리가 나옵니다. 근을 구하지 않고 계수만 보고 근의 크기를 읽는 방법입니다. 같은 생각을 근 없이 인수의 차수에만 쓰면 아이젠슈타인 판정법을 넓힌 [[irreducibility-by-a-single-tropical-root|기약성 판정법]]이 됩니다.

열대 근마다 진짜 근이 있으려면 체가 대수적으로 닫혀 있어야 합니다. 그런 체 가운데 손으로 계산할 수 있는 것이 [[puiseux-series-field|퓌죄 급수체]]입니다. 지수가 분수이고 분모가 묶인 급수를 모은 체이고, 급수의 값매김은 가장 낮은 지수입니다. [[lifting-coprime-factorizations|서로소인 분해를 들어 올리는]] 정리로 다항식의 차수를 줄여 가면, 이 체가 대수적으로 닫혀 있다는 [[newton-puiseux-theorem|뉴턴–퓌죄 정리]]가 증명됩니다. 해석학의 수렴은 쓰지 않습니다.

마지막 [[valuations-of-roots-examples|예]]에서는 작은 다항식으로 열대 근과 근의 값매김을 견줍니다. 다음 단원에서는 변수가 여럿인 다항식으로 넘어갑니다. 그때 열대 근의 자리에 오는 것이 열대 초곡면이고, 이 단원의 정리는 그곳에서 카프라노프 정리의 증명에 쓰입니다.
