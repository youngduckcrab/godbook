---
title: 점성과 점성해
summary: 보존법칙에 작은 점성을 넣으면 해가 매끄러워지고, 점성을 없애면 엔트로피 해가 남는다는 것을 버거스 방정식의 공식으로 증명합니다. 같은 생각에서 미분가능하지 않은 함수가 해밀턴–야코비 방정식을 만족한다는 말을 점성해로 정하고, 안정성과 비교 원리와 유일성을 증명하며, 거리함수와 최적제어의 가치함수를 점성해로 다룹니다.
concepts:
  - cole-hopf-transformation
  - viscous-shock-profile
  - vanishing-viscosity-for-burgers-equation
  - viscosity-solution
  - stability-of-viscosity-solutions
  - comparison-principle-for-viscosity-solutions
  - hopf-lax-formula-and-viscosity-solutions
  - distance-function-and-the-eikonal-equation
  - hamilton-jacobi-bellman-equation
---

충격파는 수학이 만든 이상입니다. 실제의 흐름에는 작은 점성이 있어 값이 정말로 뛰지는 않습니다. 이 단원의 앞부분은 점성을 넣은 방정식을 풀고 점성을 없애면서, 엔트로피 해가 바로 그 극한이라는 것을 봅니다. 뒷부분은 점성을 직접 넣지 않고 그 극한이 가져야 할 성질만으로 해를 정합니다. 두 부분은 점성이라는 말로 이어지지만 쓰는 도구가 다르므로 따로 읽어도 됩니다.

[[cole-hopf-transformation|콜–호프 변환]]은 점성을 넣은 버거스 방정식을 열방정식으로 바꿉니다. 비선형 방정식의 해를 적분 하나로 적을 수 있는 드문 경우입니다. 출발점의 빠르기를 무게로 평균한 식을 눈여겨보십시오. 지수에 나오는 함수가 앞 단원의 호프–랙스 공식에서 최솟값을 잡던 바로 그 함수입니다.

[[viscous-shock-profile|점성 충격파]]는 충격파를 확대해서 봅니다. 모양을 바꾸지 않고 움직이는 해를 찾으면 일계 상미분방정식이 되고, 그것이 풀리는 조건은 유량함수의 그래프가 현의 한쪽에 있다는 것입니다. 올레이닉 조건이 어디서 오는지를 가장 짧게 보여 주는 계산이므로, 버거스 방정식의 경우를 손으로 풀어 보기 바랍니다.

[[vanishing-viscosity-for-burgers-equation|점성이 사라지는 극한]]이 앞의 둘을 모읍니다. 점성이 작으면 무게가 최소점에 몰리므로 콜–호프 변환의 평균은 랙스–올레이닉 공식의 값으로 갑니다. 증명은 적분한 함수를 먼저 견주고 나서 기울기로 내려옵니다. 마지막 항은 일반 유량함수에 대한 것으로, 점성 해의 극한이 있으면 엔트로피 부등식이 따라 나온다는 것만 말합니다.

여기서부터는 해밀턴–야코비 방정식입니다. [[viscosity-solution|점성해]]는 꺾인 점에서 미분 대신 위나 아래에서 닿는 매끄러운 함수의 기울기를 씁니다. 위에서 닿을 때와 아래에서 닿을 때 서로 다른 방향의 부등식을 요구하는 까닭을 예로 확인하십시오. [[stability-of-viscosity-solutions|점성해의 안정성]]은 이 정의가 왜 그 이름을 갖는지를 설명합니다. 작은 점성을 넣은 방정식의 해가 고르게 수렴하면 그 극한이 점성해입니다. 앞부분에서 버거스 방정식의 해를 적분한 함수가 고르게 수렴한 것을 여기에 이어 볼 수 있습니다.

[[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]는 단원에서 가장 중요한 증명입니다. 미분할 수 없는 두 함수를 견주려고 변수를 둘로 늘려 놓고 최대점을 봅니다. 엔트로피 해의 유일성에서 크루시코프의 방법이 한 일과 견주어 읽으면 좋습니다.

나머지 셋은 쓰임입니다. [[hopf-lax-formula-and-viscosity-solutions|호프–랙스 공식은 점성해이다]]는 앞 단원의 공식이 유일한 점성해라는 것을 확인합니다. [[distance-function-and-the-eikonal-equation|거리함수와 아이코날 방정식]]은 경계까지의 거리가 미분가능하지 않은 점을 가지면서도 한 방정식의 하나뿐인 해라는 것을 보입니다. [[hamilton-jacobi-bellman-equation|가치함수와 해밀턴–야코비–벨만 방정식]]은 최적제어로 나아갑니다. 가장 적은 비용을 출발점의 함수로 보면 그 함수가 점성해이고, 방정식을 풀면 좋은 제어를 읽어 낼 수 있습니다.
