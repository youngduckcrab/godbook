---
title: 라그랑주 역학과 제약
summary: 라그랑주 방정식을 처음 값 문제로 정의하고 좌표를 바꾸어도 꼴이 같음을 증명한다. 곡면처럼 다양체에 매인 운동을 정의해 구속력을 구하고 해가 모든 시각에서 있을 조건을 정하며, 좌표를 잡으면 구속력 없이 풀 수 있음을 보인다. 대칭에서 보존량을 얻고, 나타나지 않는 좌표를 소거해 문제를 줄인다.
concepts:
  - natural-lagrangian
  - coordinate-invariance-of-lagrange-equations
  - constrained-motion
  - constraint-force-and-existence
  - constrained-motion-in-local-coordinates
  - symmetry-of-constrained-motion
  - cyclic-coordinates-and-reduction
---

첫 단원의 뉴턴 방정식은 직교좌표로 적은 것이고, 질점에 작용하는 힘을 모두 안다고 가정했습니다. 진자를 풀려면 두 가지가 다 불편합니다. 자연스러운 좌표는 각이고, 막대가 추를 당기는 힘은 미리 알 수 없습니다. 이 단원은 두 불편을 차례로 없앱니다.

먼저 [[natural-lagrangian|자연 라그랑지언과 라그랑주 방정식]]에서 운동에너지와 퍼텐셜 에너지만으로 운동방정식을 적습니다. 변분법에서 두 끝점을 고정하고 얻은 방정식과 같은 것을, 여기서는 처음 자리와 처음 속도를 주고 풉니다. 질량 행렬이 자리에 따라 달라져도 처음 상태가 운동을 하나로 정하고 에너지가 보존됩니다. 이 방정식의 장점은 [[coordinate-invariance-of-lagrange-equations|좌표를 바꾸어도 꼴이 같다]]는 것입니다. 그 증명에서 얻는 항등식은 새 좌표의 수가 더 적은 경우까지 다루고, 이것이 제약을 푸는 열쇠가 됩니다.

다음은 제약입니다. [[constrained-motion|매인 운동]]은 다양체 위에 머물면서 모르는 힘이 접공간에 수직인 운동으로 정의합니다. 물리의 원리를 받아들이는 것이 아니라 무엇을 풀 것인지를 정하는 것입니다. 다양체가 방정식으로 주어지면 [[constraint-force-and-existence|구속력을 자리와 속도의 식으로]] 풀어낼 수 있고, 매인 운동이 하나로 정해지며 언제 모든 시각에서 있는지도 알 수 있습니다. 구속력에 관심이 없으면 [[constrained-motion-in-local-coordinates|국소 좌표]]를 잡아 라그랑주 방정식을 세웁니다. 앞의 항등식에 따르면 두 길은 같은 운동을 줍니다. 구속력은 직교좌표의 식에서는 승수로 보이고, 국소 좌표의 식에서는 사라집니다.

마지막 두 항목은 방정식을 다 풀지 않고 아는 것을 늘립니다. 다양체와 에너지를 그대로 두는 변환이 있으면 [[symmetry-of-constrained-motion|그 방향의 운동량이 보존]]됩니다. 구면 진자를 연직축 둘레로 돌리는 것이 본보기입니다. 대칭을 좌표 하나로 나타낼 수 있으면 [[cyclic-coordinates-and-reduction|그 좌표를 소거해]] 변수가 하나 적은 문제로 줄일 수 있습니다. 이때 보존량의 값을 라그랑지언에 그대로 넣으면 부호가 틀린 식이 나옵니다. 왜 틀리는지, 무엇을 빼야 하는지를 증명에서 확인하기를 권합니다.
