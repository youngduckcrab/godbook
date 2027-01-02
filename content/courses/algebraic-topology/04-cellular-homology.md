---
title: 세포 호몰로지
summary: 공을 유한 번 붙여 만든 공간을 정의하고, 세포마다 기저가 하나씩인 작은 사슬 복합체로 특이 호몰로지를 구한다. 경계 사상을 사상도로 읽는 공식을 얻어 사영공간, 렌즈공간, 변을 붙인 다각형의 호몰로지를 구하고, 세포의 수의 교대합이 호모토피 불변량임을 보인다.
concepts:
  - finite-cw-complex
  - homology-of-skeleta
  - cellular-homology
  - cellular-boundary-formula
  - homology-of-projective-spaces
  - homology-of-lens-spaces
  - polygon-quotients-and-their-homology
  - euler-characteristic-of-a-finite-cw-complex
---

앞의 세 단원에서 특이 호몰로지의 성질을 얻고 구면의 호몰로지와 사상도를 구했습니다. 새 공간을 만날 때마다 절제와 완전열을 처음부터 쓰면 계산이 길어집니다. 이 단원에서는 그 일을 한 번만 해 두고, 그다음부터는 유한한 행렬 계산으로 호몰로지를 구합니다.

다루는 공간은 [[finite-cw-complex|유한 CW 복합체]]입니다. 점 몇 개에서 시작해 선분, 원판, 공을 차례로 붙여 만든 공간입니다. 세포가 유한 개라고 정했으므로 공간은 콤팩트하고, 위상에 관한 확인이 짧게 끝납니다. 단체 복합체의 실현, 구면, 두 복합체의 곱이 모두 여기에 듭니다.

차원이 같은 세포들을 붙일 때 호몰로지가 바뀌는 곳은 차수 하나와 그 이웃뿐입니다. [[homology-of-skeleta|뼈대의 상대 호몰로지]]가 이 말을 정확히 하고, 세포마다 생성원을 하나씩 정해 줍니다. 이 생성원들로 만든 사슬 복합체의 호몰로지가 특이 호몰로지와 같다는 것이 [[cellular-homology|세포 호몰로지]] 정리입니다. 단체 사슬 복합체는 그 특별한 경우입니다.

남은 일은 경계 사상을 구하는 것입니다. [[cellular-boundary-formula|세포 경계 공식]]은 그 계수가 구면 사이의 함수의 사상도라고 말합니다. 낮은 차원에서는 더 쉬워서, 선분의 경계는 끝점에서 시작점을 뺀 것이고 원판의 경계는 둘레를 따라가며 지나는 선분을 센 것입니다.

공식을 세 종류의 공간에 씁니다. [[homology-of-projective-spaces|사영공간]]에서는 대척 사상의 사상도가, [[homology-of-lens-spaces|렌즈공간]]에서는 회전이 항등함수와 호모토픽하다는 것이 계수를 정합니다. [[polygon-quotients-and-their-homology|변을 붙인 다각형]]에서는 낱말의 글자를 세면 됩니다. 마지막 계산에서는 거꾸로, 유한생성 아벨군을 차수마다 정해 주고 그것을 호몰로지로 갖는 공간을 만듭니다.

끝으로 [[euler-characteristic-of-a-finite-cw-complex|오일러 지표]]를 봅니다. 세포의 수는 세포 구조마다 다르지만 그 교대합은 공간만으로 정해집니다. 유한 피복에서는 이 수가 장수만큼 곱해지므로, 계산 한 줄로 어떤 피복이 없다는 것을 알 수 있습니다.
