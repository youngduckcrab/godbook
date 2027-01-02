---
title: 선형 분류기와 마진
summary: 초평면으로 두 가지 라벨을 나누는 규칙과, 점들이 그 초평면에서 얼마나 떨어져 있는지를 재는 마진을 다룬다. 마진이 있으면 퍼셉트론이 적게 틀리고, 마진이 가장 큰 초평면이 하나로 정해지며, 보지 못한 자료에서 틀릴 확률의 한계에 공간의 차원이 나오지 않는다.
concepts:
  - linear-classifier-and-margin
  - perceptron-mistake-bound
  - maximal-margin-separator
  - margin-and-distance-to-convex-hull
  - soft-margin-support-vector-machine
  - rademacher-contraction-inequality
  - rademacher-complexity-of-linear-classes
  - margin-generalization-bound
---

두 무리의 점을 직선으로 나누는 방법은 대개 하나가 아닙니다. 점들 사이를 넉넉히 지나가는 직선도 있고, 어느 점을 스칠 듯이 지나가는 직선도 있습니다. 표본에서 틀린 개수만 세면 둘은 똑같습니다. 이 단원은 둘의 차이를 수로 재고, 그 수가 학습에서 무엇을 뜻하는지를 묻습니다.

[[linear-classifier-and-margin|선형 분류기와 마진]]에서 내적의 부호로 라벨을 정하는 규칙을 정의하고, 점과 경계 사이의 가장 작은 거리를 마진이라 부릅니다. 경계가 원점을 지나지 않아도 되는 경우는 좌표를 하나 더해 원점을 지나는 경우로 바꿉니다. 공간은 아무 내적공간이어도 됩니다.

마진이 있으면 무엇이 좋을까요? 첫 대답은 [[perceptron-mistake-bound|퍼셉트론의 실수 한계]]입니다. 틀린 점을 더하기만 하는 단순한 규칙이 점들의 크기와 마진의 비의 제곱보다 많이 틀리지 않습니다. 점이 몇 개인지, 차원이 얼마인지는 묻지 않습니다. 퍼셉트론은 나누는 벡터를 찾아 주지만 가장 좋은 벡터를 찾아 주지는 않습니다.

가장 좋은 것은 [[maximal-margin-separator|최대 마진 분리]]가 찾습니다. 마진을 가장 크게 하는 문제를 노름을 가장 작게 하는 문제로 바꾸면 답이 하나로 정해지고, 그 답은 주어진 점들의 일차결합입니다. 같은 문제를 그림으로 보면 [[margin-and-distance-to-convex-hull|마진과 볼록 껍질까지의 거리]]가 됩니다. 라벨을 곱한 점들의 볼록 껍질에서 원점에 가장 가까운 점이 답의 방향이고, 그 점을 만드는 데 쓰이는 것은 경계에 가장 가까운 점들뿐입니다.

실제 자료는 깨끗이 나뉘지 않는 일이 많습니다. [[soft-margin-support-vector-machine|부드러운 마진의 서포트 벡터 기계]]는 마진이 모자란 점에 벌을 매기고 벌과 노름의 합을 가장 작게 합니다. 이 문제에도 답이 꼭 하나 있고, 계수를 고르는 쌍대 문제가 그 답을 점들의 일차결합으로 적어 줍니다.

여기까지는 주어진 점들만의 이야기입니다. 남은 세 항목은 자료분포로 돌아갑니다. [[rademacher-contraction-inequality|라데마허 복잡도의 수축 부등식]]은 손실함수를 씌운 함수류의 복잡도를 씌우기 전의 것으로 막고, [[rademacher-complexity-of-linear-classes|선형함수의 라데마허 복잡도]]는 노름을 제한한 선형함수의 복잡도를 셈합니다. 두 결과를 이어 얻는 [[margin-generalization-bound|마진 한계]]는 표본에서 마진이 모자란 점의 비율로 보지 못한 자료에서 틀릴 확률을 누릅니다. 이 한계에도 차원이 없고, 퍼셉트론에서 본 크기와 마진의 비가 다시 나타납니다.
