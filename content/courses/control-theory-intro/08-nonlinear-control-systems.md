---
title: 비선형 제어계
summary: 선형화로 비선형 제어계의 국소 제어가능성과 안정화를 가린다. 리 괄호로 새 방향을 만들어 표류항이 없는 제어계의 두 점을 잇고, 랴푸노프 함수로 되먹임을 만들며, 제어가능해도 매끄러운 되먹임으로 안정화할 수 없는 제어계가 있음을 증명한다.
concepts:
  - local-controllability-by-linearization
  - feedback-stabilization-by-linearization
  - lie-bracket-of-vector-fields
  - commutator-of-flows
  - chow-rashevskii-theorem
  - jurdjevic-quinn-theorem
  - brockett-necessary-condition
  - driftless-control-examples
---

앞의 단원들은 선형 제어계를 다루었습니다. 그런데 막대도 자동차도 방정식이 선형이 아닙니다. 이 단원은 두 가지를 묻습니다. 선형계에서 배운 것을 비선형 제어계에 어디까지 쓸 수 있는가? 그리고 선형화로는 보이지 않는 일에는 무엇이 있는가?

첫 물음의 답은 평형점의 가까이에서 얻습니다. 선형화가 제어가능하면 [[local-controllability-by-linearization|평형점에 가까운 두 상태를 이을 수 있고]], 선형화를 안정하게 만드는 되먹임 행렬은 [[feedback-stabilization-by-linearization|원래의 제어계도 안정하게 만듭니다]]. 두 정리 모두 거꾸로는 성립하지 않습니다. 선형화가 제어가능하지 않다고 해서 원래의 제어계도 그렇다고 말할 수는 없습니다.

선형화가 놓치는 것을 잡아내는 도구가 [[lie-bracket-of-vector-fields|벡터장의 리 괄호]]입니다. 두 벡터장을 앞으로, 다시 거꾸로 따라가면 [[commutator-of-flows|처음 점에서 조금 벗어나는데]], 그 방향이 괄호입니다. 이렇게 얻은 방향까지 합쳐 모든 방향이 나오면 어느 두 점도 이을 수 있다는 것이 [[chow-rashevskii-theorem|초–라솁스키 정리]]입니다. 증명에서는 괄호의 방향으로 직접 가지 않습니다. 닿는 점들이 낮은 차원의 조각에 갇혀 있다고 가정하면 괄호도 그 조각에 접해야 한다는 것을 씁니다. 이 정리에는 제어를 $0$으로 두면 멈추어 있다는 조건이 꼭 필요합니다.

갈 수 있다는 것과 안정하게 세울 수 있다는 것은 다릅니다. 제어가 없을 때 늘지 않는 에너지가 있으면 [[jurdjevic-quinn-theorem|에너지를 줄이는 되먹임]]을 만들 수 있습니다. 이 방법은 선형화가 안정화되지 않는 제어계에도 통할 때가 있습니다. 반대로 [[brockett-necessary-condition|브로킷의 필요조건]]은 매끄러운 되먹임으로는 안정하게 세울 수 없는 제어계를 찾아냅니다. 증명의 핵심은 구면을 구면 안에서 한 점으로 줄일 수 없다는 위상수학의 사실입니다.

마지막의 [[driftless-control-examples|표류항이 없는 제어계의 예]]에서 두 결론이 한 자리에 모입니다. 외바퀴는 어떤 자리와 방향으로도 옮길 수 있지만, 지금의 자리와 방향만 보고 매끄럽게 제어를 정하는 규칙으로는 한 자리에 점근 안정하게 세울 수 없습니다. 자동차 주차에 앞뒤로 오가는 계획이 필요한 까닭을 수학으로 본 셈입니다.
