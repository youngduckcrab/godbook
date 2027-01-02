---
title: 노이만 조건의 작은 구멍
summary: 평면의 푸아송 방정식에서 작은 원판을 도려내고 그 원에 노이만 조건을 줄 때의 위상미분을 증명한다. 구멍 바깥의 함수공간과 부등식을 세우고, 둥근 구멍을 비켜 가는 흐름을 나타내는 보정 함수로 해를 어림한 뒤, 변화가 구멍의 넓이에 2⟨grad u, grad q⟩ − fq − hu 를 곱한 것과 거의 같다는 것을 오차의 크기까지 적어 보인다.
concepts:
  - function-space-with-a-hole
  - inequalities-outside-a-small-disc
  - poisson-problem-with-a-neumann-hole
  - corrector-for-a-neumann-hole
  - estimate-of-the-neumann-corrector
  - topological-expansion-for-a-neumann-hole
  - compliance-with-a-neumann-hole
---

앞 단원에서는 해를 식으로 적을 수 있는 원판의 가운데에만 구멍을 냈습니다. 이제 영역은 평면의 유계 열린집합이면 어떤 모양이든 괜찮습니다. 그 안의 한 점에 작은 둥근 구멍을 내되, 그 점 가까이에서 하중이 매끄럽다는 것만 가정합니다. 구멍의 가장자리에는 열이 드나들지 않는다는 조건, 곧 노이만 조건을 줍니다. 먼저 해를 찾을 곳을 정합니다. [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 원소는 바깥 경계에서는 $0$이고 구멍의 원에서는 아무 조건도 받지 않습니다. 조건을 적지 않았는데 노이만 조건이 나오는 까닭은 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]에서 볼 수 있습니다.

작은 구멍을 다룰 때 가장 조심할 것은 구멍이 작아지면서 부등식의 상수가 커지는 일입니다. [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]은 구멍이 작아져도 푸앵카레 부등식의 상수가 그대로이고, 원 위의 값을 잴 때에는 $\ln(R/\varepsilon)$만큼만 커진다는 것을 보입니다. 이 로그가 단원 끝까지 오차에 따라다닙니다.

구멍 가까이에서 해는 어떻게 바뀔까요? 작은 구멍에서 보면 매끄러운 해는 거의 일차함수입니다. 그래서 일차함수 하나만 정확히 풀면 됩니다. [[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]는 고른 흐름이 둥근 기둥을 비켜 갈 때 생기는 흐름을 식으로 적은 것입니다. [[estimate-of-the-neumann-corrector|보정한 해의 어림]]은 구멍이 없는 해에 이 함수를 더하면 구멍을 낸 해와 거의 같다는 것을 상수까지 적어 증명합니다. 해의 기울기가 $0$이 아닌 자리에서는 남는 오차가 보정 함수보다 훨씬 작습니다.

이 단원의 중심은 그다음 정리입니다. [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]는 해로 정해지는 값의 변화가 구멍의 넓이 $\pi\varepsilon^2$에 $2\langle \operatorname{grad} u, \operatorname{grad} q \rangle - fq - hu$를 곱한 것과 거의 같다고 말합니다. 값을 어림하려고 구멍을 낸 방정식을 풀 필요는 없습니다. $u$와 $q$는 구멍이 없는 영역의 두 해입니다. 기울기의 항에 붙은 $2$ 가운데 하나는 도려낸 원판에서, 다른 하나는 비켜 가는 흐름에서 옵니다.

마지막으로 재는 무게를 하중과 같게 두어 [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]를 봅니다. 하중이 없는 자리에 낸 구멍은 컴플라이언스를 줄이지 못하지만, 하중이 있는 자리에서는 구멍이 하중까지 없애므로 줄어들 수도 있습니다. 반지름이 $R$인 고르게 누른 둥근 판에서는 가운데에서 $R/\sqrt{2}$만큼 떨어진 원이 두 경우를 나눕니다. 앞 단원의 셈과 견주어 보기 바랍니다.
