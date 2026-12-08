---
title: 준동형과 몫가군
summary: 덧셈과 스칼라배를 보존하는 R-가군 준동형과 동형사상을 정의하고, 핵과 상이 부분가군이며 단사인 것이 핵이 영부분가군인 것과 같다는 것을 보인다. R 과 Rⁿ 에서 나가는 준동형이 생성원의 값으로 정해진다는 것을 보고, 부분가군으로 나눈 몫군 위에 스칼라배를 주어 몫가군과 그 표준 준동형을 만든다. 군의 세 동형 정리와 대응 정리를 가군으로 옮기고, 한 원소가 생성한 순환 가군이 R 을 그 원소의 소멸 아이디얼로 나눈 몫과 동형이라는 것을 보인다.
concepts:
  - module-homomorphism
  - kernel-and-image-of-module-homomorphism
  - module-homomorphism-examples
  - quotient-module
  - first-isomorphism-theorem-for-modules
  - second-and-third-isomorphism-theorems-for-modules
  - correspondence-theorem-for-modules
  - cyclic-module-and-annihilator
---

1단원 [[module|가군]], [[submodule|부분가군]], [[generated-submodule|생성한 부분가군과 유한생성 가군]]과, 추상대수 강의의 [[group-homomorphism|군 준동형]], [[quotient-group|몫군]], [[quotient-ring|몫환]]을 먼저 읽는다고 가정합니다. 이 단원의 환 $R$는 모두 단위원을 갖는 가환환입니다.

[[module-homomorphism|가군 준동형과 동형사상]]은 덧셈과 스칼라배를 보존하는 함수입니다. 덧셈을 보존하므로 덧셈군의 군 준동형이고, 거기에 스칼라배 조건이 하나 붙습니다. 체 위에서는 선형사상과 같고, $\mathbb{Z}$-가군과 $\mathbb{Z}_n$-가군에서는 스칼라배 조건이 저절로 성립해 군 준동형과 같습니다. 동형사상은 전단사인 준동형이고, 그 역함수도 준동형입니다. 환 준동형과 달리 $1$을 $1$로 보낼 것을 요구하지 않으므로 모든 값이 영원인 영 준동형도 준동형입니다.

[[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]은 준동형이 지우는 것과 닿는 곳이 부분가군이라는 것을 보입니다. 부분가군의 상과 역상도 부분가군이고, 단사인지는 핵 하나만 보면 압니다. 생성원의 상은 상을 생성하므로, 유한생성 가군의 상은 유한생성이고 동형사상은 유한생성을 보존합니다. 상은 합과 스칼라배 $rN$은 보존하지만 교집합은 보존하지 않을 수 있습니다.

[[module-homomorphism-examples|가군 준동형의 예]]는 스칼라 $a$를 곱하는 사상과, $R$와 $R^n$에서 나가는 준동형을 다룹니다. $R$에서 나가는 준동형은 $1$에서의 값으로, $R^n$에서 나가는 준동형은 $e_1, \dots, e_n$에서의 값으로 정해지고, 그 값은 마음대로 정할 수 있습니다. $\mathbb{Z}_n$에서 $\mathbb{Z}_m$으로 가는 준동형은 $[1]_n$의 값이 $n$배 하면 영원이 되어야 한다는 제약을 받으며, 그 조건을 셈으로 구합니다.

[[quotient-module|몫가군]]은 부분가군 $N$으로 나눈 몫군 $M/N$ 위에 $r(x + N) = rx + N$으로 스칼라배를 준 것입니다. $N$이 스칼라배에 닫혀 있다는 것이 이 스칼라배를 대표에 무관하게 만듭니다. 표준 준동형 $\pi_N$은 핵이 $N$인 전사 준동형이고, 유한생성 가군의 몫은 유한생성입니다. $R$ 자신을 아이디얼 $I$로 나눈 몫은 몫환 $R/I$와 같은 덧셈을 갖는 순환 가군이고, 진아이디얼 $I$의 원소가 모두 영원으로 보내는 몫은 $R/I$ 위의 가군이 됩니다.

[[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]는 부분가군 $N$을 영원으로 보내는 준동형이 몫가군 $M/N$을 거쳐 간다는 것에서 시작합니다. $N$을 핵 전체로 잡으면 $M/\operatorname{Ker} \varphi$가 상과 동형이 됩니다. 덧셈군의 동형은 군의 제1 동형 정리가 이미 주므로, 가군에서 새로 확인할 것은 스칼라배 하나입니다. 같은 항목은 두 몫가군 사이의 준동형과, 부분가군 $P$의 상 $\pi_N(P)$가 몫가군 $(P + N)/N$이라는 것도 진술합니다.

[[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]는 $N/(N \cap P) \cong (N + P)/P$와, $N \subseteq P$일 때 $(M/N)/(P/N) \cong M/P$입니다. 둘 다 제1 동형 정리를 알맞은 전사 준동형에 쓰면 나오고, 동형사상은 군의 정리의 것과 같은 함수입니다. [[correspondence-theorem-for-modules|가군의 대응 정리]]는 $N$을 포함하는 부분가군과 $M/N$의 부분가군이 상과 원상으로 하나씩 짝지어지며, 이 짝짓기가 포함 관계와 합과 교집합을 지킨다는 것입니다. $N$을 포함하지 않는 부분가군 $P$의 상은 $P + N$의 상과 같습니다.

[[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]은 원소 $x$를 영원으로 보내는 스칼라 전체 $\operatorname{Ann}_R(x)$와 가군 전체를 영원으로 보내는 스칼라 전체 $\operatorname{Ann}_R(M)$을 정의합니다. 둘 다 아이디얼이고, $r$를 $rx$로 보내는 준동형에 제1 동형 정리를 쓰면 $Rx \cong R/\operatorname{Ann}_R(x)$가 됩니다. 그래서 순환 가군은 정확히 $R/I$ 꼴과 동형인 가군이고, 그 $I$는 가군의 소멸 아이디얼로 정해집니다. 아벨군에서 위수가 유한한 원소의 소멸 아이디얼은 그 위수의 배수 전체입니다.
