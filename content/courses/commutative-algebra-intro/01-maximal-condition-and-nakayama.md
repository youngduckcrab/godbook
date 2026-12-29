---
title: 극대 조건과 나카야마 보조정리
summary: 부분가군의 모음마다 극대 원소가 있다는 극대 조건을 정의하고, 다항식환과 유한생성 가군이 그것을 물려받음을 보인다. 이어서 유한생성 가군의 자기준동형이 모닉 관계식을 만족함을 소거법으로 증명하고, 나카야마 보조정리와 전사 자기준동형에 관한 정리를 얻는다.
concepts:
  - maximal-condition-on-submodules
  - permanence-of-the-maximal-condition
  - hilbert-basis-theorem-for-the-maximal-condition
  - countable-noetherian-ring-has-the-maximal-condition
  - monic-relation-of-an-endomorphism
  - nakayama-lemma
  - surjective-endomorphism-of-a-finitely-generated-module
---

$\mathbb{Z}$에서는 자연수의 가장 작은 원소를 잡아 많은 것을 증명합니다. 일반 가환환의 아이디얼에는 크기를 재는 자연수가 없습니다. 그 대신 "조건을 만족하는 아이디얼 가운데 더 키울 수 없는 것"을 잡을 수 있으면 비슷한 논법을 쓸 수 있습니다. [[maximal-condition-on-submodules|극대 조건]]은 그런 것이 언제나 있다는 조건입니다. 이 조건을 갖는 환에서는 모든 아이디얼이 유한생성이고, 진아이디얼마다 그것을 포함하는 극대 아이디얼이 있습니다.

조건이 쓸모 있으려면 많은 환이 그것을 가져야 합니다. [[permanence-of-the-maximal-condition|극대 조건의 유전]]은 부분가군, 몫가군, 유한생성 가군, 몫환이 조건을 물려받음을 보이고, [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]는 다항식환이 물려받음을 보입니다. 체와 $\mathbb{Z}$에서 출발해 부정원을 붙이고 아이디얼로 나누면 이 강의가 주로 다루는 환이 나옵니다. 환론 2 강의의 뇌터 환과 어떤 관계인지 궁금한 독자를 위해 [[countable-noetherian-ring-has-the-maximal-condition|가산인 경우]]를 따로 적었습니다. 뒤에서 쓰이지 않으므로 건너뛰어도 됩니다.

나머지 세 항목은 극대 조건 없이 가군이 유한생성이라는 것만 씁니다. 생성원이 유한 개이면 자기준동형은 생성원 사이의 유한 개의 식으로 적힙니다. [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]은 그 식들에서 생성원을 하나씩 없애 다항식 하나로 줄입니다. 아이디얼과 가군의 곱 $IM$도 여기서 정합니다.

이 관계식을 항등함수에 쓰면 [[nakayama-lemma|나카야마 보조정리]]가 나옵니다. $IM = M$이면 $M$이 거의 $0$이라는 정리이고, $M/IM$에서 찾은 생성원을 $M$으로 들어 올리는 데 쓰입니다. 같은 관계식을 $\varphi$ 자신을 곱하는 사상에 쓰면 [[surjective-endomorphism-of-a-finitely-generated-module|전사 자기준동형은 동형사상]]이라는 정리를 얻습니다. 그 결과로 어느 가환환 위에서든 $R^m \cong R^n$이면 $m = n$입니다.
