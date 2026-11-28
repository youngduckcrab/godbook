---
title: 불변 부분공간과 직합 분해
summary: 블록 삼각행렬의 행렬식과 불변 부분공간에 맞춘 블록 꼴에서 특성다항식의 곱 공식을 얻고, 서로소인 다항식들에 대입한 사상의 핵으로 공간을 불변 부분공간들의 직합으로 나누는 핵의 분해를 증명한 뒤, 그것으로 대각화 가능이 최소다항식이 서로 다른 일차식들의 곱인 것과 같다는 판정과 대각화 가능한 사상의 제한을 다룬다.
concepts:
  - block-triangular-determinant
  - matrix-of-map-with-invariant-subspace
  - kernel-decomposition
  - diagonalizable-iff-minimal-polynomial-has-distinct-roots
  - restriction-of-diagonalizable-map
  - invariant-direct-sum-examples
---

[[block-triangular-determinant|블록 삼각행렬의 행렬식]]은 강의 "선형대수 2"의 행렬식만 쓰는 항목입니다. $n = g + h$일 때 $n \times n$ 행렬을 왼쪽 위 $g \times g$, 오른쪽 아래 $h \times h$ 등 네 블록으로 나누어 쓰는 법을 정하고, 왼쪽 아래 블록이 영행렬이면 행렬식이 대각선의 두 블록의 행렬식의 곱이라는 것을 첫째 열 전개와 귀납으로 증명합니다. 선형대수 2 의 [[determinant-with-leading-columns|처음 몇 열이 단위벡터의 배수인 행렬의 행렬식]]은 블록 위삼각행렬 가운데 왼쪽 위 블록이 단위행렬의 배수인 경우이고, 이 항목은 그 제한을 없앱니다. 특성다항식의 곱 공식과 블록끼리의 곱도 함께 증명합니다.

[[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]은 강의 "선형대수 3"에서 정의한 불변 부분공간과 제한한 사상을 씁니다. 기저를 $\{0\}$도 $V$도 아닌 불변 부분공간 $E$의 기저부터 늘어놓으면 행렬이 블록 위삼각행렬이 되고 왼쪽 위 블록이 $T|_E$의 행렬이므로, 앞 항목에 의해 $p_T$가 $p_{T|_E}$와 어떤 다항함수의 곱으로 쪼개집니다. 공간이 차원이 $1$ 이상인 불변 부분공간들의 일차독립인 합이면 $p_T$는 조각마다의 특성다항식의 곱이고, 대수적 중복도는 조각마다 더해집니다. 앞 항목의 블록으로 쓴 꼴을 쓰므로 그 다음에 읽습니다.

[[kernel-decomposition|서로소인 인수와 핵의 분해]]는 이 강의 3단원의 [[coprime-polynomials-and-bezout|베주 항등식]]을 선형사상에 대입한 것입니다. 서로소인 두 다항식 $f$, $g$에 대하여 $f(T)$의 핵과 $g(T)$의 핵은 원점에서만 만나고 그 합이 $(fg)(T)$의 핵이며, 둘씩 서로소인 여러 다항식에 대해서도 같습니다. 이 항목은 공간이 유한차원이라는 것을 쓰지 않고, 블록 꼴의 두 항목도 쓰지 않습니다. 앞의 두 항목이 불변 부분공간들의 직합이 주어졌을 때 행렬과 특성다항식이 어떻게 나뉘는지를 말한다면, 이 항목은 그런 직합을 다항식으로 만들어 냅니다.

[[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]은 핵의 분해를 서로 다른 일차식들에 쓴 것입니다. 사상이 대각화 가능인 것은 정확히 서로 다른 일차식들의 곱을 대입하면 영사상이 될 때이고, 그것은 최소다항식이 그런 곱인 것과 같습니다. 강의 "선형대수 2"의 [[diagonalizable-iff-split-and-multiplicities|대각화 가능의 판정: 인수분해와 중복도]]와 같은 사상들을 대각화 가능이라 한다는 것도 이 항목의 진술에 있습니다. [[restriction-of-diagonalizable-map|대각화 가능한 사상의 제한]]은 이 판정에서 바로 나오는 것으로, 대각화 가능한 사상을 차원이 $1$ 이상인 불변 부분공간으로 제한하면 다시 대각화 가능하고, 공간이 불변 부분공간들의 합이면 조각마다 확인해 판정할 수 있다는 것입니다. [[invariant-direct-sum-examples|핵의 분해의 예]]는 제곱이 단위행렬인 행렬, 제곱해도 그대로인 행렬, 대각화할 수 없는 $3 \times 3$ 행렬에서 분해를 계산합니다.
