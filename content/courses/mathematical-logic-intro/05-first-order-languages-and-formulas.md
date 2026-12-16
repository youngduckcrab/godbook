---
title: 1차 언어와 논리식
summary: 양화사, 같음 기호, 변수, 매개 상수와 자리수가 부호에 적힌 함수 기호·관계 기호를 정수의 순서쌍으로 정하고, 1차 언어를 함수 기호와 관계 기호의 집합으로 정의한다. 항과 1차 논리식을 폴란드 표기의 기호열로 정의하고, 무게로 유일한 읽기를 증명한 뒤 유일하게 읽히는 닫힘 위의 재귀 정리로 항과 논리식 위의 재귀를 얻는다. 그 재귀로 자유변수와 문장, 닫힌 항의 대입을 정의하고, 논리식과 문장 전체가 가산임을 보인다.
concepts:
  - first-order-language
  - term-and-first-order-formula
  - unique-readability-of-first-order-formulas
  - recursion-on-terms-and-formulas
  - free-variables-and-sentences
  - substitution-of-closed-terms
  - formulas-of-countable-language-are-countable
---

이 단원은 1단원의 도구를 1차 논리에 씁니다. 1단원의 [[propositional-formula|명제 논리식]], [[unique-readability-of-propositional-formulas|명제 논리식의 유일한 읽기]], [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]를 먼저 읽습니다. 2–4단원은 쓰지 않습니다.

[[first-order-language|1차 언어]]는 명제 논리의 기호에 양화사 $\forall$, $\exists$, 같음 기호 $\doteq$, 변수 $x_1, x_2, \dots$, 매개 상수 $\mathfrak{a}_1, \mathfrak{a}_2, \dots$를 더하고, 함수 기호와 관계 기호를 정수의 순서쌍으로 미리 정해 둡니다. 함수 기호와 관계 기호의 집합이 언어이고, 기호가 자기 자리수를 부호에 담고 있습니다. 매개 상수는 어떤 언어에도 속하지 않고, 언어 $L$에 매개 상수를 모두 더한 것을 $L(\mathfrak{a})$로 씁니다. 모든 기호가 $\Sigma = \mathbb{Z} \times \mathbb{Z}$의 원소이므로 모든 언어는 가산이고, 이 강의는 가산 언어만 다룹니다.

[[term-and-first-order-formula|항과 1차 논리식]]은 명제 논리식과 같은 방법으로 정의합니다. 항은 변수에서 출발해 함수 기호를 앞에 붙이는 연산에 대해 닫힌 가장 작은 기호열의 집합이고, 1차 논리식은 관계 기호와 같음 기호로 만든 원자 논리식에서 출발해 연결사와 $\forall x$, $\exists x$를 앞에 붙이는 연산에 대해 닫힌 가장 작은 집합입니다. 변수가 나오지 않는 항이 닫힌 항이며, 상수 기호와 매개 상수에서 함수 기호만으로 만든 항이 정확히 그것입니다.

[[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]는 기호마다 "받는 덩어리의 수 빼기 1"을 무게로 주어, 항과 논리식의 무게가 $-1$이고 그 진앞부분의 무게가 $0$ 이상임을 보입니다. 그래서 항 몇 개를 이어 붙인 기호열은 한 가지로만 쪼개지고, 항과 논리식은 각각 한 가지 꼴로, 한 가지 방법으로만 읽힙니다.

[[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]는 유일한 읽기와 1단원의 일반 재귀 정리로, 변수나 원자 논리식에서의 값과 성분의 값에서 전체의 값을 얻는 규칙으로 항과 논리식 위의 함수를 정합니다. 양화사의 규칙은 묶는 변수를 함께 받습니다. 그 예로 연결사와 양화사의 개수와 부분논리식을 정의하고, 한 기호열이나 유한 개의 기호열에 나오지 않는 매개 상수가 번호가 충분히 크면 늘 있다는 것을 보입니다.

[[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]은 그 재귀로 정의합니다. 원자 논리식에서는 나오는 변수를 모두 모으고, $\forall x$와 $\exists x$에서는 $x$를 빼서 자유변수의 집합 $\operatorname{FV}(A)$를 정하고, 자유변수가 없는 논리식을 문장이라 합니다. 같은 변수가 한 논리식 안에서 묶이기도 하고 자유롭기도 할 수 있으므로, 자유변수는 나오는 변수와 다를 수 있습니다.

[[substitution-of-closed-terms|닫힌 항의 대입]] $A(t/x)$는 자유롭게 나오는 $x$에만 닫힌 항 $t$를 넣습니다. 닫힌 항만 넣으므로 넣은 항의 변수가 양화사에 묶이는 일이 없고, 자유변수의 집합은 $\operatorname{FV}(A) - \{x\}$가 됩니다. 대입은 연결사와 양화사의 개수를 바꾸지 않습니다. 매개 상수를 대입한 $A(\mathfrak{a}/x)$도 이 꼴입니다.

[[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]은 항, 논리식, 문장 전체가 가산이고 닫힌 항을 뺀 넷은 가산 무한이라는 것입니다. 닫힌 항은 언어에 따라 없거나 유한 개일 수 있지만, 매개 상수를 더한 $L(\mathfrak{a})$에서는 문장 전체와 닫힌 항 전체가 늘 가산 무한이어서 전단사 $\mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 있습니다.
