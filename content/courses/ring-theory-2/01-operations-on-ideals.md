---
title: 아이디얼의 연산과 중국인의 나머지 정리
summary: 단위원을 갖는 가환환에서 유한 개의 원소로 생성한 아이디얼과 유한 개의 아이디얼의 합과 교집합, 두 아이디얼의 곱을 정의하고, 합이 환 전체인 서로소인 아이디얼의 성질을 다룬다. 환의 직곱을 정의하고, 서로소인 아이디얼에 대한 몫환이 몫환들의 직곱과 동형이라는 환의 중국인의 나머지 정리를 증명한다.
concepts:
  - ideal-generated-by-finitely-many-elements
  - product-of-ideals
  - comaximal-ideals
  - direct-product-of-rings
  - chinese-remainder-theorem-for-rings
  - chinese-remainder-theorem-for-rings-examples
---

추상대수 강의에서 아이디얼, 주 아이디얼 $aR$, 두 아이디얼의 교집합과 합을 정의했습니다. 이 단원은 아이디얼끼리의 연산을 넓힙니다. 추상대수 강의 7단원 "환, 정역, 체"와 8단원 "아이디얼과 몫환", 군의 작용과 실로우 정리 강의 1단원의 [[finite-product-in-a-group|군의 유한 곱]], 다항식환과 체 강의 1단원의 [[finite-sums-in-a-ring|환의 유한 합]]과 2단원 "다항식환", 선형대수 4 강의 3단원의 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]], 군론 2 강의 3단원의 [[finite-direct-product|여러 군의 직곱]]과 [[direct-product-of-cyclic-groups|순환군의 직곱]], 정수론 입문 강의의 [[chinese-remainder-theorem|중국인의 나머지 정리]]를 먼저 읽는다고 가정합니다. 이 단원의 환은 모두 단위원을 갖는 가환환입니다.

[[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]] $a_1R + \cdots + a_nR$는 주 아이디얼을 원소 여러 개로 넓힌 것이고, 생성원을 모두 품는 가장 작은 아이디얼입니다. 이 "가장 작다"는 성질 하나로 생성원의 열을 이어 붙이는 것, 전사인 환 준동형으로 옮기는 것을 보이고, 유한 개의 아이디얼의 합과 교집합도 같은 자리에서 다룹니다. 유한생성 아이디얼이라는 말도 여기서 정합니다.

[[product-of-ideals|아이디얼의 곱]] $IJ$는 두 아이디얼의 원소끼리의 곱을 유한 개 더한 것 전체입니다. 원소끼리의 곱만 모으면 덧셈에 닫혀 있지 않을 수 있어서 합까지 넣어야 한다는 것을 $\mathbb{Z}[X]$의 예로 보입니다. 곱은 늘 교집합 $I \cap J$에 들어가고, 소 아이디얼은 곱을 품으면 인수 하나를 품습니다.

[[comaximal-ideals|서로소인 아이디얼]]은 합이 환 전체인 두 아이디얼입니다. 정수와 체 위의 다항식에서는 원소의 서로소와 같은 뜻이고, 서로소인 두 아이디얼의 곱은 교집합과 같습니다. 한 아이디얼이 여러 아이디얼과 각각 서로소이면 그 교집합과도 서로소라는 것을 귀납으로 보입니다.

[[direct-product-of-rings|환의 직곱]]은 두 환을 나란히 놓고 덧셈과 곱셈을 성분마다 하는 환입니다. 덧셈군은 군의 직곱 그대로이고, 가역원은 성분이 모두 가역원인 원소이며, 단위원을 갖는 두 환의 직곱은 늘 영인자를 가집니다. 유한 개의 환의 직곱도 군론 2 강의의 여러 군의 직곱 위에 곱셈을 얹어 정합니다.

[[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]는 서로소인 두 아이디얼 $I$, $J$에 대하여 $R/(I \cap J)$가 $R/I \times R/J$와 동형이라는 것입니다. $1 = a + b$로 쪼개 해를 $x = rb + sa$로 직접 쓰고, 쌍마다 서로소인 유한 개의 아이디얼로는 귀납으로 넓힙니다. [[chinese-remainder-theorem-for-rings-examples|환의 중국인의 나머지 정리의 예]]는 이것을 정수와 체 위의 다항식에 써서 $\mathbb{Z}_{mn} \cong \mathbb{Z}_m \times \mathbb{Z}_n$, 오일러 피 함수의 곱셈성, 두 점에서 값을 맞추는 다항식을 얻습니다.
