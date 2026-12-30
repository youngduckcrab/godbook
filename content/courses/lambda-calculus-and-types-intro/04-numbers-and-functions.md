---
title: 수와 함수
summary: 수를 "거듭하기"로 나타내는 처치 숫자와 참·거짓, 짝, 고정점 결합자를 만들어 원시 재귀와 최소화를 람다 항으로 한다. 거꾸로 람다 항을 수로 옮겨 축약을 따라가는 부분 재귀 함수를 만들고, 람다 항으로 정의되는 부분함수가 정확히 부분 재귀 함수라는 것을 증명한다.
concepts:
  - church-numerals
  - booleans-and-pairs-as-lambda-terms
  - lambda-definable-function
  - primitive-recursive-functions-are-lambda-definable
  - fixed-point-combinators
  - head-reduction-of-a-numeral-test
  - partial-recursive-functions-are-lambda-definable
  - codes-of-lambda-terms
  - beta-equality-is-ce
  - lambda-definable-functions-are-partial-recursive
---

람다 계산에는 수도 덧셈도 없습니다. 그런데도 수에 대한 계산을 모두 할 수 있습니다. 이 단원은 그 말을 정확한 정리로 만듭니다. "계산할 수 있는 함수"의 뜻은 "계산 가능성과 불완전성 정리"에서 정한 부분 재귀 함수의 것을 그대로 씁니다.

먼저 재료를 만듭니다. [[church-numerals|처치 숫자]] $\overline{n}$은 받은 일을 $n$번 거듭하는 항입니다. 덧셈과 곱셈은 이 뜻을 그대로 옮기면 나옵니다. [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝]]은 고르는 항과 품었다가 건네는 항이고, 이것으로 숫자가 $0$인지에 따라 가르는 항 $\mathsf{Z}$와 앞의 수를 주는 항을 만듭니다.

[[lambda-definable-function|λ-정의 가능한 함수]]는 이 단원의 중심이 되는 정의입니다. 값이 있는 곳에서는 그 값의 처치 숫자가 나오고, 값이 없는 곳에서는 베타 정규형이 없어야 합니다. 뒤의 조건 때문에 조심할 일이 생깁니다. 버려지는 인수에 정규형이 없어도 전체에는 정규형이 있을 수 있어서, 정의역이 전체가 아닌 부분함수의 합성은 항을 겹쳐 쓰는 것으로 되지 않습니다. 모든 곳에서 값이 있는 [[primitive-recursive-functions-are-lambda-definable|원시 재귀 함수]]에서는 이 문제가 없습니다.

끝없이 찾는 일에는 되부르기가 필요합니다. [[fixed-point-combinators|고정점 결합자]]는 자기 자신이 나오는 방정식을 항으로 풀어 줍니다. [[head-reduction-of-a-numeral-test|숫자로 가르기의 머리 축약]]은 찾기의 한 단계가 머리 축약으로 다음 단계에 정확히 닿는다는 것을 보이고, 그래서 찾는 수가 없으면 정규형도 없습니다. 클리니 표준형 정리에 의해 부분 재귀 함수에는 찾기가 한 번이면 되므로 [[partial-recursive-functions-are-lambda-definable|모든 부분 재귀 함수가 λ-정의 가능합니다]]. 합성의 문제는 찾기를 한 군데에 몰아 피했습니다.

반대 방향에서는 람다 항을 수로 옮깁니다. [[codes-of-lambda-terms|람다 항의 부호]] 위에서는 대입이 원시 재귀 함수이고, [[beta-equality-is-ce|가장 왼쪽 축약의 한 걸음]]도 그렇습니다. 이 걸음을 되풀이하며 처치 숫자를 기다리는 것이 항을 실행하는 부분 재귀 함수입니다. 두 방향을 합하면 [[lambda-definable-functions-are-partial-recursive|λ-정의 가능한 부분함수와 부분 재귀 함수가 일치합니다]].
