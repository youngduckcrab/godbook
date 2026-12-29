---
title: 격자의 기저, 쌍대 격자, 그람 행렬
summary: 부분공간에 놓인 격자와 그 여부피를 정하고, 부분공간의 열에 맞춘 ℤ-기저를 만든다. 쌍대 격자와 그람 행렬로 격자를 다른 말로 옮기고, 단면과 사영의 여부피를 구한 뒤 정수 격자·짝수 격자·유니모듈러 격자와 근 격자를 살핀다.
concepts: [lattice-in-a-subspace, basis-adapted-to-sublattice-flag, dual-lattice, gram-matrix-of-a-lattice, sections-and-projections-of-a-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d, lattice-examples]
---

[[lattice-in-rn|ℝⁿ 의 격자]]는 이미 배운 말입니다. 수체의 정수환을 공간에 펼쳐 놓을 때 나왔고, 거기서는 격자의 부피에 해당하는 여부피만 알면 되었습니다. 이 단원은 격자 자체를 들여다봅니다. 같은 격자를 정하는 $\mathbb{Z}$-기저는 많으므로, 무엇이 격자의 성질이고 무엇이 $\mathbb{Z}$-기저를 고른 방법의 흔적인지를 가르는 것이 단원 전체의 일입니다.

첫 두 항목은 격자를 부분공간으로 자르는 일을 다룹니다. 평면이나 직선 위에 남은 점들도 그 부분공간에서 보면 격자이므로, 먼저 [[lattice-in-a-subspace|부분공간의 격자]]와 그 여부피를 정합니다. 다음으로 [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]에서, 격자의 원소로 생성되는 부분공간으로 자른 것의 $\mathbb{Z}$-기저가 전체의 $\mathbb{Z}$-기저로 늘어난다는 것을 증명합니다. 단면과 사영의 여부피를 구하는 증명이 이 사실에서 시작합니다.

가운데 세 항목은 격자를 다른 말로 옮깁니다. [[dual-lattice|쌍대 격자]]는 격자의 모든 점과의 내적이 정수인 벡터들을 모은 것이고, 격자를 평행한 층으로 써는 방법을 기록합니다. [[gram-matrix-of-a-lattice|격자의 그람 행렬]]은 격자를 양의 정부호 이차형식으로 바꾸어 줍니다. 격자를 돌리거나 뒤집어도 그람 행렬은 그대로이고, $\mathbb{Z}$-기저를 바꾸면 이차형식의 변수가 정수행렬로 바뀝니다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]에서는 여부피가 밑넓이와 높이의 곱처럼 나뉜다는 것과, 그 높이가 쌍대 격자의 벡터의 길이로 정해진다는 것을 봅니다.

마지막 세 항목에서는 특별한 격자를 만납니다. 내적이 모두 정수인 [[integral-and-unimodular-lattices|정수 격자]] 가운데 쌍대 격자와 같은 것이 유니모듈러 격자입니다. [[root-lattices-a-and-d|근 격자]] $\mathfrak{L}(\mathrm{A}_n)$과 $\mathfrak{L}(\mathrm{D}_n)$은 고전형 근계가 만드는 짝수 격자이고, [[lattice-examples|격자의 예]]는 $\mathbb{Z}^n$과 육각 격자처럼 손으로 계산할 수 있는 것들을 모았습니다. 이 항목의 끝에 있는 $\mathbb{Z}^2$의 길고 거의 나란한 $\mathbb{Z}$-기저도 눈여겨보면 좋습니다. 격자는 같아도 $\mathbb{Z}$-기저에 따라 짧은 벡터를 찾기가 쉽기도 하고 어렵기도 합니다.
