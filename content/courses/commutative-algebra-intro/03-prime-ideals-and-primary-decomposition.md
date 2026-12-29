---
title: 소 아이디얼과 준소 분해
summary: 극대 조건으로 소 아이디얼을 찾는 방법들을 익히고, 가군의 연관 소 아이디얼을 정의한다. 이어서 아이디얼을 준소 아이디얼의 교집합으로 나누는 라스커–뇌터 정리를 증명하고, 분해에서 무엇이 하나로 정해지고 무엇이 정해지지 않는지 가린다.
concepts:
  - prime-ideals-avoiding-a-multiplicative-set
  - minimal-prime-ideals
  - prime-avoidance
  - associated-prime-ideal
  - prime-filtration-of-a-module
  - primary-ideal
  - existence-of-primary-decomposition
  - uniqueness-of-primary-decomposition
  - primary-decomposition-examples
---

정수 $n \ge 2$는 소수의 거듭제곱의 곱입니다. 아이디얼로 적으면 $n\mathbb{Z}$는 $p^e\mathbb{Z}$ 꼴의 아이디얼 유한 개의 교집합입니다. 이 단원은 극대 조건을 갖는 환의 진아이디얼에서 이 문장이 얼마나 살아남는지 알아봅니다. 답은 "분해는 언제나 있고, 나오는 소 아이디얼은 정해지지만, 조각까지 모두 정해지지는 않는다"입니다.

먼저 소 아이디얼을 찾는 방법을 갖춥니다. [[prime-ideals-avoiding-a-multiplicative-set|곱셈에 닫힌 집합을 피하는]] 아이디얼 가운데 극대인 것은 소 아이디얼이고, 이것에서 아이디얼의 근기가 소 아이디얼의 교집합이라는 사실이 나옵니다. [[minimal-prime-ideals|극소 소 아이디얼]]은 그 교집합에 정말로 필요한 것만 남긴 것이고, 유한 개입니다. [[prime-avoidance|소 아이디얼 회피]]는 방향이 반대인 도구로, 유한 개의 소 아이디얼을 한꺼번에 피하는 원소를 찾아 줍니다.

다음 두 항목은 가군을 다룹니다. [[associated-prime-ideal|연관 소 아이디얼]]은 가군의 원소 하나를 소멸시키는 스칼라 전체로 나타나는 소 아이디얼입니다. 유한생성 가군은 $R/P$ 꼴의 조각을 [[prime-filtration-of-a-module|유한 번 쌓아]] 만들 수 있고, 그래서 연관 소 아이디얼은 유한 개입니다. 앞 단원의 분수환이 여기서 처음 쓰입니다. 소 아이디얼 하나의 바깥을 분모로 삼으면 극소 소 아이디얼이 연관 소 아이디얼임을 볼 수 있습니다.

소수의 거듭제곱의 자리에 들어가는 것은 [[primary-ideal|준소 아이디얼]]입니다. 소 아이디얼의 거듭제곱과 비슷하지만 같지 않고, 두 쪽 모두에 어긋나는 예가 있습니다. 준소 아이디얼을 쓰면 [[existence-of-primary-decomposition|준소 분해의 존재]]를 극대 조건만으로 증명할 수 있습니다.

[[uniqueness-of-primary-decomposition|준소 분해의 유일성]]은 연관 소 아이디얼과 준소 분해를 잇습니다. 분해에 나오는 근기는 정확히 $R/I$의 연관 소 아이디얼이므로 분해를 어떻게 잡아도 같습니다. 준소 성분은 근기가 극소일 때 하나로 정해집니다. 마지막 [[primary-decomposition-examples|준소 분해의 예]]에서는 극소가 아닌 자리의 성분이 여러 가지일 수 있음을 직접 계산합니다.
