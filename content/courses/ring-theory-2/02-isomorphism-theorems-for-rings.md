---
title: 환의 동형 정리와 대응 정리
summary: 아이디얼이 핵에 들어 있는 환 준동형이 몫환 위에 정하는 환 준동형, 환의 제2·제3 동형 정리, 몫환의 부분환과 아이디얼을 원래 환의 것과 짝짓는 대응 정리, 몫환의 극대 아이디얼과 소 아이디얼, ℤ/nℤ와 F[X]/fF[X]의 아이디얼을 다룬다.
concepts:
  - homomorphism-through-a-quotient-ring
  - second-isomorphism-theorem-for-rings
  - third-isomorphism-theorem-for-rings
  - correspondence-theorem-for-rings
  - ideals-of-a-quotient-ring
  - ideals-of-quotient-ring-examples
---

추상대수 강의의 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]는 환 준동형을 그 핵으로 나눈 몫환이 상과 동형이라는 정리였습니다. 이 단원은 군론 2 강의 1단원이 군에서 한 일을 환에서 합니다. 추상대수 강의 7단원 "환, 정역, 체"와 8단원 "아이디얼과 몫환", 군론 2 강의 1단원의 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]과 제2·제3 동형 정리, 군의 작용과 실로우 정리 강의 5단원의 [[subgroups-of-a-quotient-group|몫군의 부분군]], 다항식환과 체 강의 2단원 "다항식환"과 3단원 "체 위의 다항식의 기약성"을 먼저 읽는다고 가정합니다. 환의 덧셈군은 아벨군이므로 아이디얼은 덧셈군의 정규부분군이고 몫환의 덧셈은 몫군의 덧셈입니다. 그래서 덧셈에 관한 부분은 군에서 보인 것을 그대로 쓰고, 곱셈에 관한 부분만 새로 확인합니다.

[[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]은 제1 동형 정리를 넓힌 것입니다. 아이디얼 $I$가 환 준동형의 핵에 들어 있기만 하면 그 준동형은 몫환 $R/I$ 위의 환 준동형을 하나로 정합니다. $I$가 핵 전체일 때가 제1 동형 정리의 동형사상입니다. 같은 방법으로 두 환의 아이디얼을 보존하는 환 준동형에서 두 몫환 사이의 환 준동형을 얻고, $I \subseteq J$인 두 아이디얼에서 $R/I$를 $R/J$로 보내는 전사인 환 준동형도 얻습니다.

[[second-isomorphism-theorem-for-rings|환의 제2 동형 정리]]는 부분환 $S$와 아이디얼 $I$에 대해 $S/(S \cap I) \cong (S + I)/I$라는 정리입니다. 여기서 $S$는 아이디얼이 아니어도 되고, $S + I$가 부분환이라는 것과 $(S + I)/I$가 $R/I$의 부분환 $\{s + I : s \in S\}$와 같은 환이라는 것도 진술에 둡니다. [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]는 $I \subseteq J$인 두 아이디얼에 대해 $(R/I)/(J/I) \cong R/J$라는 정리이고, 위의 전사인 환 준동형 $R/I \to R/J$를 씁니다. 둘 다 환 준동형을 하나 만들어 그 상과 핵을 구한 뒤 제1 동형 정리에 넣어 증명합니다.

[[correspondence-theorem-for-rings|환의 대응 정리]]는 $I$를 포함하는 $R$의 부분환과 $R/I$의 부분환을 $S$에서 $\pi_I(S)$로 가는 전단사로 하나씩 짝짓고, 이 짝짓기가 포함 관계와 아이디얼이라는 성질을 지킨다는 정리입니다. 그 준비로 환 준동형에 의한 부분환과 아이디얼의 역상, 전사인 환 준동형에 의한 아이디얼의 상을 다룹니다. 덧셈에 관한 부분은 군의 대응 정리인 몫군의 부분군을 그대로 씁니다. [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]은 대응 정리로 극대와 소라는 성질을 몫환과 원래 환 사이에서 옮깁니다. 극대는 포함 관계로, 소는 원소로 정의되어 있어서 둘 다 짝을 따라 그대로 옮겨 갑니다. 마지막의 [[ideals-of-quotient-ring-examples|몫환의 아이디얼의 예]]는 $\mathbb{Z}/n\mathbb{Z}$와 체 위의 $F[X]/fF[X]$의 아이디얼을 약수로 모두 적고, 그 가운데 극대 아이디얼과 소 아이디얼을 가립니다.
