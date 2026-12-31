---
title: 배정 문제와 열대 볼록성
summary: 열대 행렬식은 일을 나누어 맡기는 배정 문제의 가장 작은 비용이고, 퍼텐셜이 그 답의 증명서가 된다. 열대 특이 행렬을 행들이 한 열대 초평면 위에 놓이는 것으로 판정하고, 열대 볼록집합과 열대 볼록 껍질의 판정과 분리를 다룬다.
concepts:
  - tropical-determinant
  - potentials-for-the-assignment-problem
  - tropical-hyperplane
  - tropically-singular-matrix
  - tropically-convex-set
  - tropical-projection-and-separation
  - tropical-convexity-examples
---

행렬의 곱셈을 열대로 옮겼으니 이번에는 행렬식을 옮겨 볼 차례입니다. 행렬식의 정의에서 더하기를 최솟값으로, 곱하기를 더하기로 바꾸면 [[tropical-determinant|열대 행렬식]]이 되고, 이것은 사람들에게 일을 하나씩 맡길 때 드는 가장 적은 비용입니다. 부호를 옮길 수 없어 지워지는 항이 없는 대신, 가장 작은 항이 둘 이상이면 특이하다고 부릅니다.

가장 싼 배정을 찾았다고 할 때, 다른 배정을 모두 견주지 않고 그것을 확인할 방법이 있을까요? [[potentials-for-the-assignment-problem|배정 문제의 퍼텐셜]]이 그 증명서입니다. 행과 열에 수를 하나씩 주어 모든 비용의 아래에 놓이게 하고, 그 합이 배정의 비용과 같아지면 끝입니다. 이런 수가 언제나 있다는 것을 앞 단원의 최단 경로로 증명합니다.

기하는 [[tropical-hyperplane|열대 초평면]]에서 시작합니다. 일차식의 최솟값이 두 번 이상 나오는 점들의 집합이고, 평면에서는 한 점에서 세 방향으로 뻗은 반직선입니다. 점 $n - 1$개를 지나는 열대 초평면은 열대 소행렬식으로 바로 적을 수 있습니다. 그렇다면 점 $n$개가 한 초평면 위에 놓이는 때는 언제일까요? [[tropically-singular-matrix|열대 특이 행렬의 판정]]은 보통의 선형대수와 똑같이, 그 점들을 행으로 하는 행렬이 특이할 때라고 답합니다. 증명은 앞의 퍼텐셜과 클레이니 별을 함께 씁니다.

뒤의 세 항목은 볼록성을 다룹니다. [[tropically-convex-set|열대 볼록집합]]은 두 점의 열대 결합을 모두 품는 집합이고, 두 점을 잇는 열대 선분은 꺾은선입니다. 한 점이 주어진 점들의 열대 볼록 껍질에 드는지는 [[tropical-projection-and-separation|좌표마다 최댓값을 견주는 것]]으로 판정되고, 들지 않으면 열대 반공간으로 가를 수 있습니다. 보통의 볼록성에서 분리 정리가 하는 일을 여기서는 손으로 하는 계산이 대신합니다. [[tropical-convexity-examples|열대 행렬식과 볼록성의 예]]에서 이 판정법을 작은 행렬과 평면의 그림으로 써 봅니다.
