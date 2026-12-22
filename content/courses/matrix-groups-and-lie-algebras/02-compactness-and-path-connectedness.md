---
title: 콤팩트성과 경로연결성
summary: 행렬군이 콤팩트인지, 그리고 원소끼리 군 안의 연속 경로로 이을 수 있는지를 군마다 따진다. 회전군, 유니터리 군, 복소 일반선형군과 특수선형군은 경로연결이고, 직교군과 실일반선형군은 행렬식의 부호에 따라 두 조각으로 나뉜다. 연결인 행렬군은 단위행렬에 가까운 원소만으로 생성된다.
concepts:
  - compactness-of-matrix-groups
  - rotation-group-is-path-connected
  - unitary-groups-are-path-connected
  - components-of-real-general-linear-group
  - complex-linear-groups-are-path-connected
  - neighborhood-generates-connected-matrix-group
---

앞 단원에서 행렬의 군에 거리를 주었습니다. 이 단원은 그 군들의 모양을 봅니다. 물음은 둘입니다. 군이 한없이 뻗어 나가는가, 그리고 군이 한 덩어리인가?

첫째 물음에는 [[compactness-of-matrix-groups|행렬군의 콤팩트성]]이 답합니다. 행렬군이 콤팩트인 것은 행렬 전체의 공간에서 닫혀 있고 유계일 때입니다. 직교행렬과 유니터리 행렬은 노름이 크기에 따라 하나로 정해져 있어 $\operatorname{O}(n)$, $\operatorname{SO}(n)$, $\operatorname{U}(n)$, $\operatorname{SU}(n)$은 콤팩트입니다. 일반선형군은 콤팩트가 아니고, 특수선형군은 $1 \times 1$일 때만 콤팩트입니다.

둘째 물음은 네 항목에 걸쳐 따집니다. 방법은 모두 같습니다. 군의 원소를 하나 잡고 단위행렬까지 가는 연속 경로를 식으로 적습니다. [[rotation-group-is-path-connected|회전군의 경로연결성]]은 한 평면 안에서만 도는 회전을 정하고, 그것으로 첫째 열을 표준기저의 첫 벡터로 옮긴 뒤 크기를 하나씩 줄입니다. [[unitary-groups-are-path-connected|유니터리 군의 경로연결성]]은 대각화한 뒤 각을 $0$까지 줄입니다. $\operatorname{SU}(n)$에서는 각의 합을 $0$으로 맞추어 도중에도 행렬식을 $1$로 지킵니다.

[[components-of-real-general-linear-group|실일반선형군의 두 경로 성분]]은 극분해로 회전군의 결과를 옮겨 씁니다. 실행렬의 행렬식은 $0$을 지나지 않고 부호를 바꿀 수 없으므로 $GL_n(\mathbb{R})$는 두 조각입니다. [[complex-linear-groups-are-path-connected|복소 일반선형군과 복소 특수선형군의 경로연결성]]에서는 사정이 다릅니다. 복소수인 행렬식은 $0$을 돌아서 갈 수 있으므로 $GL_n(\mathbb{C})$는 한 조각입니다. 두 항목을 나란히 놓고 같은 행렬 $\operatorname{diag}(-1, 1)$이 어디까지 갈 수 있는지 견주어 봅시다.

마지막으로 [[neighborhood-generates-connected-matrix-group|연결 행렬군은 단위행렬의 근방으로 생성된다]]는 한 덩어리라는 것이 군에서 무엇을 뜻하는지 말합니다. 연결인 행렬군의 원소는 모두 단위행렬에 가까운 원소 유한 개의 곱입니다. 그래서 단위행렬 가까이에서 알아낸 것으로 군 전체를 말할 수 있습니다.
