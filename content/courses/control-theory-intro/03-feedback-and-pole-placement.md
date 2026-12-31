---
title: 되먹임과 극배치
summary: 지금의 상태를 보고 입력을 정하는 되먹임으로 계의 고윳값을 옮긴다. 제어가능한 계에서는 특성다항식을 마음대로 정할 수 있음을 증명하고, 안정하게 만들 수 있는 조건을 찾는다. 상태를 다 재지 못할 때에는 관측기로 추정한 값을 대신 쓴다.
concepts:
  - state-feedback
  - controller-canonical-form
  - heymann-lemma
  - pole-placement-theorem
  - stabilizability-and-detectability
  - luenberger-observer
  - separation-principle-for-observers
  - pole-placement-examples
---

지금까지의 입력은 시각의 함수로 미리 정해 둔 것이었습니다. 이 단원의 입력은 지금의 상태를 보고 정합니다. $u = Kx$로 두면 방정식은 $x' = (A + BK)x$가 되고, $K$를 골라 이 행렬의 고윳값을 옮기는 것이 목표입니다. [[state-feedback|상태 되먹임]]은 먼저 되먹임이 바꾸지 못하는 것을 확인합니다. 입력이 닿지 않던 부분은 되먹임을 넣어도 그대로입니다.

그 부분이 없으면 나머지는 모두 바꿀 수 있습니다. 입력이 하나일 때는 [[controller-canonical-form|제어기 표준형]]으로 좌표를 바꾸면 되먹임이 특성다항식의 계수를 하나씩 옮기는 것이 눈에 보입니다. 입력이 여럿일 때는 [[heymann-lemma|하이만의 보조정리]]로 입력 하나인 경우로 줄입니다. 둘을 합친 것이 [[pole-placement-theorem|극배치 정리]]입니다. 계가 제어가능한 것은 되먹임으로 특성다항식을 마음대로 정할 수 있는 것과 같습니다. 해를 $0$으로 보내는 것만이 목적이라면 조건은 더 약해도 됩니다. [[stabilizability-and-detectability|안정화가능성과 검출가능성]]은 닿지 않는 부분과 보이지 않는 부분이 스스로 사라지기만 하면 충분하고, 또 그래야만 한다는 것을 보입니다.

되먹임 $Kx$를 계산하려면 상태를 모두 알아야 합니다. 출력만 잴 수 있다면 [[luenberger-observer|루엔버거 관측기]]로 상태를 추정합니다. 관측기의 이득을 고르는 일은 전치한 계에서 되먹임을 고르는 일과 같으므로 앞의 정리를 그대로 씁니다. 추정값을 참값인 것처럼 되먹임에 넣어도 되는지는 따로 물어야 할 문제이고, [[separation-principle-for-observers|분리 원리]]가 된다고 답합니다. 전체의 고윳값은 되먹임의 것과 관측기의 것을 합친 것입니다.

마지막 항목 [[pole-placement-examples|극배치와 관측기의 예]]에서는 이중 적분기와 세운 막대에서 이득을 손으로 구합니다. 되먹임의 부호를 $u = Kx$로 쓰므로 안정하게 만드는 이득의 성분이 음수로 나오는 일이 많습니다. 다른 책의 $u = -Kx$와 견줄 때에는 부호를 바꾸어 읽으면 됩니다.
