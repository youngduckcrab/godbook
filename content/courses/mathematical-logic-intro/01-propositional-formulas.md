---
title: 명제 논리식
summary: 기호열과 이어 붙이기, 가산 알파벳 위의 기호열의 부호, 규칙에 대해 닫힌 가장 작은 부분집합과 형성열을 정의하고, 그것으로 명제 논리식의 집합을 폴란드 표기의 기호열로 정의한다. 논리식이 한 가지로만 읽힌다는 것을 무게로 증명하고, 유일하게 읽히는 닫힘 위의 재귀 정리로 논리식 위의 함수(연결사의 개수, 부분논리식, 나오는 변수)를 정의한다.
concepts:
  - string-of-symbols
  - strings-over-countable-alphabet-are-countable
  - closure-under-operations
  - propositional-formula
  - formation-sequence
  - unique-readability-of-propositional-formulas
  - recursion-on-uniquely-readable-closure
  - recursion-on-propositional-formulas
  - subformula-and-occurring-variables
---

논리식에 관한 정리를 증명하려면 먼저 논리식이 무엇인지를 집합으로 정해야 합니다. 이 단원은 그 바탕을 놓습니다. [[string-of-symbols|기호열]]은 알파벳의 원소를 유한 개 늘어놓은 것, 곧 $\{1, \dots, n\}$에서 알파벳으로의 함수입니다. 두 기호열을 이어 붙이는 연산, 앞부분, 기호가 나오는 횟수를 정의하고, 기호열을 맨 끝 기호로 쪼개는 방법이 하나뿐이라는 것에서 기호열에 대한 재귀를 얻습니다.

[[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열 전체는 가산]]은 짝짓기 함수로 기호열마다 자연수 하나를 대응시킵니다. 알파벳이 가산이면 기호열 전체도 가산이고, 알파벳이 공집합이 아니면 기호열 전체에 자연수로 번호를 매길 수 있습니다.

[[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]은 집합론 기초 1단원의 함수에 대한 닫힘을 전제가 여럿인 규칙으로 넓힙니다. 출발점을 포함하고 규칙을 적용해도 밖으로 나가지 않는 부분집합 전체의 교집합이 닫힘이고, 그 위에서 귀납법을 쓸 수 있습니다. 같은 집합을 아래에서 쌓아 올리는 그림이 형성열입니다.

이 셋을 모아 [[propositional-formula|명제 논리식]]을 정의합니다. 기호는 정수의 순서쌍이고, 논리식은 원자 논리식에서 출발해 연결사를 앞에 붙이는 연산에 대해 닫힌 가장 작은 기호열의 집합입니다. 화면에서는 $(A \land B)$처럼 괄호 표기로 적지만, 그것은 기호열 $\land A B$를 적는 방법입니다.

논리식은 아래에서 쌓아 올릴 수도 있습니다. [[formation-sequence|명제 논리식의 형성열]]은 각 항이 원자이거나 앞의 항에 연결사를 붙여 얻은 것인 논리식의 목록이고, 기호열이 논리식인 것은 정확히 그것으로 끝나는 형성열이 있을 때입니다.

[[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]]는 논리식을 한 가지로만 읽을 수 있다는 정리입니다. 원자에 $-1$, 부정에 $0$, 두 자리 연결사에 $1$을 주는 무게로 보면 논리식 전체의 무게는 $-1$이고 그 진앞부분의 무게는 $0$ 이상이어서, 논리식이 끝나는 자리가 하나로 정해집니다. 괄호 없이 연결사를 가운데에 쓰는 표기에서는 이것이 성립하지 않습니다.

[[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]는 연산에 대한 닫힘이 유일하게 읽히면, 출발점에서의 값과 재료의 값에서 결과의 값을 정하는 규칙으로 그 위의 함수가 정확히 하나 정해진다는 일반 정리입니다. 자연수 위의 재귀 정리가 그 특별한 경우이고, 뒤 단원의 항과 1차 논리식 위의 재귀도 이 정리로 얻습니다. [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]는 이것을 논리식에 맞춘 꼴이며, 연결사의 개수를 그 첫 예로 정의합니다.

마지막으로 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]를 재귀로 정의합니다. 부분논리식의 집합은 유한하고 원소가 $2 \cdot (\text{연결사의 개수}) + 1$개 이하이며, 재귀로 정한 나오는 변수의 집합은 기호열에 실제로 적혀 있는 명제 변수 전체와 같습니다.
