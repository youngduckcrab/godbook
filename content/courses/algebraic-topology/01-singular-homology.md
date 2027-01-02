---
title: 특이 호몰로지
summary: 표준 단체에서 공간으로 가는 모든 연속함수로 사슬 복합체를 만들어 임의의 위상공간의 호몰로지를 정의한다. 한 점으로 줄어드는 공간의 뿔 작용소와 모형 사슬의 기법으로 사슬 호모토피를 식으로 주어 호모토피 불변성을 증명하고, 0차와 1차 호몰로지를 경로 성분과 기본군으로 구한다.
concepts:
  - singular-simplex-and-chain-complex
  - singular-homology
  - singular-homology-and-path-components
  - cone-operator-on-convex-sets
  - natural-chain-operators
  - homotopy-invariance-of-singular-homology
  - first-singular-homology-and-fundamental-group
---

단체 호몰로지는 공간을 단체로 나누어 놓고 시작합니다. 나눌 수 있는 공간이어야 하고, 나누는 방법에 따라 달라지지 않는다는 것을 따로 증명해야 합니다. 이 단원은 나누는 일을 없앱니다. [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]는 표준 단체에서 공간으로 가는 연속함수를 모두 모아 사슬 복합체를 만듭니다. [[singular-homology|특이 호몰로지]]는 그 호몰로지이고, 위상동형인 공간의 호몰로지가 동형이라는 것이 정의에서 바로 나옵니다.

대신 계산이 어려워집니다. 사슬군이 크기 때문에 정의만으로 얻는 것은 적습니다. 맨 먼저 얻는 것은 [[singular-homology-and-path-components|경로 성분]]입니다. $0$차 호몰로지는 경로 성분의 집합 위의 자유 가군이고, 높은 차수의 호몰로지도 경로 성분마다 따로 볼 수 있습니다.

가운데의 두 항목은 도구입니다. [[cone-operator-on-convex-sets|뿔 작용소]]는 볼록집합이나 한 점으로 줄어드는 공간에서 순환마다 그것을 경계로 갖는 사슬을 식으로 줍니다. [[natural-chain-operators|모형 사슬로 정하는 자연스러운 작용소]]는 표준 단체에서 한 번 정한 것을 모든 공간으로 옮기는 기법입니다. 둘을 함께 쓰면 "경계가 되는 사슬을 고른다"는 말을 무한히 되풀이하지 않고도 사슬 호모토피를 만들 수 있습니다. 세분과 곱공간의 사슬에서 이 기법을 다시 씁니다.

[[homotopy-invariance-of-singular-homology|호모토피 불변성]]은 이 단원의 중심 정리입니다. 단체와 구간의 곱을 아핀 단체로 나누어 사슬 호모토피를 한 줄의 식으로 적습니다. 그 결과 호모토픽한 함수는 같은 준동형을 유도하고, 축약가능한 공간의 축약 호몰로지는 모두 $0$입니다.

[[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]은 앞 강의의 기본군과 이 강의를 잇습니다. 경로연결인 공간이면 어떤 공간이든 $1$차 호몰로지는 기본군을 교환자 부분군으로 나눈 것입니다. 원의 $1$차 호몰로지가 여기서 처음 나옵니다. 더 높은 차수의 구면은 공간을 조각으로 나누는 다음 단원의 정리가 있어야 구할 수 있습니다.
