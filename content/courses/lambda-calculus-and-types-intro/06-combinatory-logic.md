---
title: 조합 논리
summary: 변수를 묶지 않고 상수 둘과 적용만으로 계산하는 조합 논리를 다룬다. 약한 축약이 합류한다는 것과, 두 상수만으로 추상화가 하는 일을 흉내 낼 수 있다는 것을 증명한다. 그 등식을 대수의 말로 옮긴 조합 대수를 보고, 람다 항과 조합항을 서로 번역했을 때 무엇이 남고 무엇이 사라지는지 밝힌다.
concepts:
  - combinatory-term-and-weak-reduction
  - weak-reduction-is-confluent
  - bracket-abstraction
  - combinatory-algebra
  - combinatory-terms-and-lambda-terms
---

람다 항을 다룰 때 가장 손이 많이 간 것은 묶인 변수였습니다. 대입할 때마다 번호를 밀어 올리거나 새 이름을 찾아야 했습니다. 이 단원은 변수를 묶는 일을 아예 없애면 무엇이 남는지를 묻습니다. 1단원의 [[lambda-term|람다 항]]과 2단원의 [[church-rosser-theorem|처치–로서 정리]]까지를 바탕으로 읽을 수 있습니다.

[[combinatory-term-and-weak-reduction|조합항과 약한 축약]]은 추상화를 빼고 상수 $\mathbf{S}$와 $\mathbf{K}$를 넣은 항을 정합니다. $\mathbf{K}$는 둘째 인수를 버리고, $\mathbf{S}$는 셋째 인수를 앞의 둘에 나누어 줍니다. 대입이 쉬워진 덕분에 [[weak-reduction-is-confluent|약한 축약의 합류]]는 베타 축약에서와 같은 줄거리를 훨씬 짧게 되풀이합니다. 처치–로서 정리의 증명이 길게 느껴졌다면 이쪽을 읽고 돌아가 견주어 보는 것도 좋습니다.

상수 둘로 충분하다는 것이 이 단원의 중심입니다. [[bracket-abstraction|괄호 추상화]]는 변수가 든 식을, 그 변수의 값을 인수로 받는 조합항으로 바꿉니다. $\lambda$가 하던 일을 $\mathbf{S}$와 $\mathbf{K}$의 배치로 옮기는 것입니다. 다만 이 배치는 식의 겉모양을 따르므로, 계산하면 같아지는 두 식에서 서로 다른 조합항이 나올 수 있습니다. 이 틈이 마지막 항목까지 이어집니다.

[[combinatory-algebra|조합 대수]]는 같은 이야기를 대수의 말로 합니다. 연산 하나가 있는 집합에서 $\mathbf{K}$와 $\mathbf{S}$의 등식을 만족하는 두 원소가 있으면, 원소와 변수로 적을 수 있는 함수가 모두 원소 하나로 나타납니다. 그 대가로 원소가 둘 이상이면 연산은 교환법칙도 결합법칙도 만족하지 않고 집합은 무한해집니다. 이 항목만 [[binary-operation|이항연산]]과 [[operation-on-equivalence-classes|동치류 위의 연산]]을 씁니다.

[[combinatory-terms-and-lambda-terms|조합항과 람다 항의 번역]]은 두 계산을 견줍니다. 람다 항을 조합항으로 옮겼다가 되돌리면 베타 축약으로 처음의 항에 닿습니다. 그래서 닫힌 순수한 람다 항은 모두 $\mathsf{S}$와 $\mathsf{K}$를 적용으로 이은 항과 베타 동치입니다. 그러나 베타 동치인 두 람다 항의 번역이 약한 동치라는 보장은 없습니다. $\lambda$ 안쪽을 줄이는 규칙이 조합항에는 없기 때문입니다.
