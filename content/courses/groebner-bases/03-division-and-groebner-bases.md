---
title: 나눗셈과 그뢰브너 기저
summary: 체 위의 여러 변수 다항식을 여러 다항식으로 나누는 나눗셈의 유일성과 계산법, 아이디얼에 대한 표준꼴, 그뢰브너 기저의 정의와 존재, 축소 그뢰브너 기저의 유일성, 딕슨 보조정리로 보이는 힐베르트 기저 정리, 몫환의 기저가 되는 표준 단항식을 다룬다.
concepts:
  - multivariate-division
  - multivariate-division-by-hand
  - normal-form-modulo-an-ideal
  - groebner-basis
  - reduced-groebner-basis
  - hilbert-basis-theorem-via-dickson
  - standard-monomials
---

이 단원은 1단원의 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]과 2단원 전체를 먼저 읽습니다. 특히 [[dickson-lemma|딕슨 보조정리]], [[monomial-orders-are-well-orderings|단항식 순서는 정렬 순서이다]], [[leading-exponent|선두 지수와 선두계수]]를 거듭 씁니다. 집합론 기초 강의의 [[transfinite-induction|초한 귀납법]], 환론 2 강의의 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]], 다항식환과 체 강의의 [[dimension-over-a-field|체 위의 차원]]도 씁니다. 이 단원의 계수환은 체이고, 단항식 순서는 항목마다 하나를 정해 둡니다.

한 변수의 나눗셈을 여러 변수로 옮기면 나누는 식도 여럿이 됩니다. [[multivariate-division|여러 다항식으로 나누는 나눗셈]]은 지수 벡터마다 그것을 지울 담당자를 하나씩 정해 두면 몫과 나머지가 정확히 하나로 정해진다는 정리입니다. 하나로 정해지기 때문에 나머지를 취하는 것이 선형이 됩니다. [[multivariate-division-by-hand|여러 다항식으로 나누는 계산법]]은 그 몫과 나머지를 손으로 구하는 절차입니다. 예를 계산해 보면 나누는 차례를 바꿀 때 나머지가 달라지고, 아이디얼에 속하는 다항식인데 나머지가 $0$이 아닌 일도 생깁니다.

[[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]은 나누는 식 대신 아이디얼을 봅니다. 아이디얼 $I$의 원소들의 선두 지수를 모두 모은 집합 $\operatorname{Lead}(I)$를 알면, 모든 다항식은 $I$의 원소를 빼서 $\operatorname{Lead}(I)$의 지수가 나타나지 않는 다항식으로 바꿀 수 있고 그 결과는 하나뿐입니다. 이 다항식이 $0$인지로 $I$에 속하는지를 알 수 있습니다. 남는 문제는 이것을 계산하는 일입니다.

[[groebner-basis|그뢰브너 기저]]는 두 이야기를 잇습니다. $I$의 원소의 유한 열 가운데 그 선두 지수들이 $\operatorname{Lead}(I)$ 전체를 덮는 것이 그뢰브너 기저이고, 그런 열로 나눈 나머지는 표준꼴과 같습니다. 딕슨 보조정리에 의해 모든 아이디얼에 그런 열이 있습니다. 영이 아닌 아이디얼에는 그뢰브너 기저가 여러 개 있지만 군더더기를 모두 없앤 [[reduced-groebner-basis|축소 그뢰브너 기저]]는 하나뿐이고, 그래서 두 아이디얼이 같은지를 비교하는 이름표가 됩니다.

[[hilbert-basis-theorem-via-dickson|딕슨 보조정리로 보이는 힐베르트 기저 정리]]는 그뢰브너 기저의 존재에서 바로 나오는 결과로, 환론 2 강의에서 계수환을 하나씩 넓혀 가며 보인 것을 다른 길로 다시 얻습니다. [[standard-monomials|표준 단항식과 몫환의 기저]]는 $\operatorname{Lead}(I)$ 밖에 남은 단항식이 몫환 $P/I$에서 기저 구실을 한다는 정리입니다. 지수 벡터의 격자에서 남은 자리를 세면 몫환의 차원을 알 수 있습니다.

이 단원의 정리들은 그뢰브너 기저가 있다는 것과 그것으로 무엇을 할 수 있는지를 말합니다. 주어진 생성원에서 그뢰브너 기저를 구하는 방법이나, 주어진 열이 그뢰브너 기저인지를 유한 번의 계산으로 알아내는 방법은 여기서 다루지 않습니다. 예에서는 한 변수의 다항식환으로 가는 준동형을 써서 그때그때 확인합니다.
