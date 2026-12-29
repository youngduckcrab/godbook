---
title: 공간의 유한 회전군
summary: 공간의 유한한 회전군을 모두 찾는다. 회전이 고정하는 구면의 점을 세어 등식 하나를 얻고, 그 해마다 군이 있다는 것과 켤레까지 하나뿐이라는 것을 나누어 증명한다. 순환 회전군과 이면체 회전군의 두 계열과 정사면체, 정팔면체, 정이십면체의 회전군이 전부이다.
concepts:
  - poles-of-a-rotation-group
  - pole-equation
  - cyclic-and-dihedral-rotation-groups
  - tetrahedral-rotation-group
  - octahedral-rotation-group
  - icosahedral-rotation-group
  - icosahedral-group-is-a5
  - uniqueness-of-polyhedral-rotation-groups
  - classification-of-finite-rotation-groups
  - finite-rotation-group-examples
---

평면에서는 유한한 회전군이 원소의 개수마다 하나뿐이었습니다. 공간에서는 회전마다 축이 다를 수 있습니다. 축이 여럿이면 군도 복잡해질 것 같은데, 실제로는 두 계열과 예외 셋이 전부입니다. 이 단원은 그것을 증명합니다.

출발점은 세는 일입니다. 항등원이 아닌 회전은 단위구면의 두 점을 고정합니다. 이 점들을 [[poles-of-a-rotation-group|회전극]]이라 부르고, 회전과 회전극의 짝을 두 번 세면 군의 위수와 회전극의 위수 사이의 등식이 나옵니다. 군을 잊고 [[pole-equation|이 등식의 자연수 해]]만 구하면 두 계열과 예외 셋이 남습니다. 여기까지는 가능한 숫자의 목록일 뿐입니다. 숫자마다 군이 정말 있는지, 있다면 하나뿐인지는 따로 답해야 합니다.

두 계열은 평면에서 이미 만났습니다. 평면의 직교행렬을 공간에 세우면 거울이 반바퀴 회전으로 바뀌고, [[cyclic-and-dihedral-rotation-groups|순환 회전군과 이면체 회전군]]이 됩니다. 이 항목은 존재와 유일을 한꺼번에 다룹니다. 예외 셋은 먼저 있다는 것부터 보입니다. [[tetrahedral-rotation-group|정사면체 회전군]]은 네 점의 짝치환이고, [[octahedral-rotation-group|정팔면체 회전군]]은 부호를 붙여 축을 바꾸는 행렬 가운데 회전인 것입니다. [[icosahedral-rotation-group|정이십면체 회전군]]은 눈으로 보이지 않는 72도 회전을 행렬로 적어 확인합니다. 이 군이 교대군 $A_5$와 [[icosahedral-group-is-a5|동형이라는 것]]은 회전극으로 원소를 센 결과입니다.

남은 것은 [[uniqueness-of-polyhedral-rotation-groups|유일성]]입니다. 회전극 한 점에서 나머지를 바라보면 점들이 몇 무리로 갈라지고, 그 배치가 하나로 정해집니다. 이것을 모두 모으면 [[classification-of-finite-rotation-groups|유한 회전군의 분류]]가 됩니다. 유한한 회전군에서는 켤레라는 기하의 말과 동형이라는 대수의 말이 같다는 것도 따라 나옵니다.

마지막 항목은 분류를 거꾸로 씁니다. [[finite-rotation-group-examples|각기둥과 각뿔과 직육면체]]의 회전 대칭을 구할 때, 더 큰 군이 숨어 있지 않은지를 목록과 견주어 가려냅니다. 이렇게 해서 목록의 군이 모두 실제 도형에서 나타나는 것을 확인합니다.
