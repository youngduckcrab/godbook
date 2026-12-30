---
title: LLL
summary: 격자의 ℤ-기저를 짧고 거의 직교하는 것으로 바꾸는 LLL 축소를 정의하고, 알고리즘이 끝난다는 것과 맞바꾸는 횟수, 도중에 나오는 수의 크기를 어림한다. 그것으로 정수 형식의 류가 유한함을 보이고 가까운 격자점, 동시 근사, 정수 관계를 계산한다.
concepts:
  - gram-schmidt-of-a-lattice-basis
  - size-reduction
  - lll-reduced-basis
  - lll-algorithm
  - sizes-of-numbers-in-lll
  - finitely-many-classes-of-integral-forms
  - nearest-plane-algorithm
  - applications-of-lll
---

민코프스키의 정리는 격자에 짧은 벡터가 있다고 말하지만 어디에 있는지는 알려 주지 않습니다. 이 단원은 찾는 방법을 다룹니다. 가장 짧은 벡터를 정확히 찾는 대신, 얼마나 긴지를 차원만으로 어림할 수 있는 꽤 짧은 벡터를 찾습니다.

도구는 [[gram-schmidt-of-a-lattice-basis|그람–슈미트 열]]입니다. 격자의 $\mathbb{Z}$-기저를 차례로 직교하게 만든 벡터들은 격자의 원소가 아닐 때가 많지만, 그 노름을 곱하면 여부피이고 그 가운데 가장 작은 것이 짧은 벡터의 길이를 아래에서 받쳐 줍니다. 좋은 $\mathbb{Z}$-기저란 이 노름이 뒤로 갈수록 급히 줄지 않는 것입니다.

그런 기저는 두 가지 일을 번갈아 하여 얻습니다. [[size-reduction|크기 줄이기]]는 뒤의 벡터에서 앞의 벡터의 정수배를 빼어 옆으로 치우친 것을 바로잡습니다. 이웃한 두 벡터의 차례를 바꾸는 쪽이 이로우면 맞바꿉니다. 더 할 일이 없는 기저가 [[lll-reduced-basis|LLL 축소 기저]]이고, 되풀이하는 절차가 [[lll-algorithm|LLL 알고리즘]]입니다. 이 절차가 끝난다는 것은 맞바꿀 때마다 $\frac{3}{4}$배보다 작아지는 양을 찾아 증명합니다. 정수 격자에서는 횟수도 어림할 수 있고, [[sizes-of-numbers-in-lll|도중에 나오는 수의 크기]]도 지나치게 커지지 않습니다.

뒤의 세 항목은 이것을 씁니다. [[finitely-many-classes-of-integral-forms|정수 형식의 류의 유한성]]은 계산이 아니라 증명에 쓰는 예입니다. 크기와 행렬식을 정하면 격자의 종류가 유한 개라는 것을 LLL 축소 기저가 있다는 사실만으로 얻습니다. [[nearest-plane-algorithm|가까운 평면 알고리즘]]은 주어진 점에 가까운 격자점을 찾습니다. 마지막 [[applications-of-lll|응용]]에서는 문제에 맞추어 격자를 만드는 법을 봅니다. 여러 실수를 분모가 같은 분수로 어림하고, 근삿값에서 다항식을 알아내고, 수를 두 제곱수의 합으로 씁니다.
