---
title: 4차원의 에르미트 상수와 낮은 차원의 유니모듈러 격자
title_en: Hermite's Constant in Dimension Four and Unimodular Lattices in Small Dimensions
aliases: [γ₄, 4차원의 에르미트 상수, 6차원 이하의 유니모듈러 격자, 행렬식이 1 인 정수 이차형식, Hermite constant in dimension four, unimodular lattices of small rank, integral forms of determinant one]
kind: theorem
field: convex-geometry
msc: ["11H50", "11H06", "11E12"]
level: undergrad
summary: "4차원의 에르미트 상수는 √2 이고 근 격자 𝔏(D₄) 가 이 값을 갖는다. 6차원까지 에르미트 상수가 2 보다 작으므로 여부피가 1 인 정수 격자에는 길이가 1 인 벡터가 있고, 이것을 하나씩 떼어 내면 그런 격자는 모두 ℤⁿ 과 등거리 동치이다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, square-root-exists, matrix-product, dimension-of-subspace, hermite-constant, root-lattices-a-and-d, integral-and-unimodular-lattices, gram-matrix-of-a-lattice, invertible-matrix-over-a-domain, orthonormal-basis, positive-definite-matrix, mordell-inequality, hermite-constant-in-dimension-three]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "4절 Constructions, D_n 을 정한 뒤의 문단, p.11"
    checked: original
    note: "D₃, D₄, D₅ 가 격자 채우기 가운데 가장 좋다는 것이 증명되어 있다고 적고 다른 문헌을 가리킨다. 4 차원에서 이 문장은 (1)과 같은 뜻이다. 이 항목은 3 차원의 값과 모델 부등식에서 (1)을 얻는다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, 표의 h₈ = 1 (Mordell, 1938) 줄, p.7, 2.2절의 첫 문단, p.4"
    checked: original
    note: "h_n 은 n 차원의 짝수 유니모듈러 격자의 개수를 나타낸다. 2.2절은 짝수 유니모듈러 격자가 처음 나오는 차원이 8 이라고 적는다. 확인 질문 '$6$차원 이하의 유니모듈러 격자가 짝수 격자일 수 있는가?'의 답이 여기에 포함된다. 표는 8 차원의 이야기이고, (3)은 6 차원 이하에서 짝수라는 조건 없이 여부피가 1 인 정수 격자를 다룬다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.2절 Lattices over ℤ, Example 6.14 a), p.78"
    checked: original
    note: "행렬식이 1 이고 2 ≤ n ≤ 5 이면 (4/3)^{(n−1)/2} < 2 에서 최솟값이 1 이고, 가장 짧은 벡터가 직교로 떨어져 나가므로 양의 정부호인 격자는 표준기저가 생성하는 격자와 등거리 동치라고 적는다. (3)과 (4)의 n ≤ 5 인 경우이고 증명의 길도 같다. 이 항목은 (2)의 더 작은 한계를 써서 n = 6 까지 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\gamma_n$과 에르미트 불변량 $\gamma(\mathfrak{L})$은 [[hermite-constant|에르미트 상수]], $\mathfrak{L}(\mathrm{D}_4)$는 [[root-lattices-a-and-d|근 격자]], 유니모듈러 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]], 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 것이다. $GL_n(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다.

1. ($4$차원의 에르미트 상수) $\gamma_4 = \sqrt{2}$이고 $\gamma(\mathfrak{L}(\mathrm{D}_4)) = \gamma_4$이다.
2. ($5$차원과 $6$차원의 한계) $\gamma_5 \le 2^{2/3}$이고 $\gamma_6 \le 2^{5/6}$이다. 특히 $1 \le n \le 6$이면 $\gamma_n < 2$이다.
3. ($6$차원까지의 유니모듈러 격자) $1 \le n \le 6$이고 $\mathfrak{L}$이 $\mathbb{R}^n$의 유니모듈러 격자이면, $\mathbb{R}^n$의 [[orthonormal-basis|정규직교 기저]]인 $\mathfrak{L}$의 $\mathbb{Z}$-기저가 있다. 따라서 $\mathfrak{L}$은 $\mathbb{Z}^n$과 등거리 동치이다.
4. (행렬로 쓴 꼴) $1 \le n \le 6$이고 $A$가 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 대칭행렬이며 성분이 모두 정수이고 $\det A = 1$이면, $A = P^T P$인 $P \in GL_n(\mathbb{Z})$가 있다.
:::

:::english
Hermite's constant $\gamma_n$, the Hermite invariant $\gamma(\mathfrak{L})$, the root lattice $\mathfrak{L}(\mathrm{D}_4)$, unimodular lattices, isometry of lattices and $GL_n(\mathbb{Z})$ are as in the corresponding entries.

1. (Hermite's constant in dimension four) $\gamma_4 = \sqrt{2}$ and $\gamma(\mathfrak{L}(\mathrm{D}_4)) = \gamma_4$.
2. (Bounds in dimensions five and six) $\gamma_5 \le 2^{2/3}$ and $\gamma_6 \le 2^{5/6}$. In particular $\gamma_n < 2$ for $1 \le n \le 6$.
3. (Unimodular lattices up to dimension six) If $1 \le n \le 6$ and $\mathfrak{L}$ is a unimodular lattice in $\mathbb{R}^n$, then $\mathfrak{L}$ has a $\mathbb{Z}$-basis that is an orthonormal basis of $\mathbb{R}^n$. Hence $\mathfrak{L}$ is isometric to $\mathbb{Z}^n$.
4. (Matrix form) If $1 \le n \le 6$ and $A$ is a positive definite symmetric $n \times n$ matrix with integer entries and $\det A = 1$, then $A = P^T P$ for some $P \in GL_n(\mathbb{Z})$.
:::

## 직관

정수 격자에서는 길이의 제곱이 정수입니다. 그러니 가장 짧은 벡터의 길이의 제곱이 $2$보다 작다는 것만 알면 그 값은 $1$입니다. 여부피가 $1$이면 에르미트 상수가 곧 그 한계이고, $6$차원까지는 이 한계가 $2$보다 작습니다.

길이가 $1$인 벡터가 있으면 정수 격자는 그 방향과 수직인 방향으로 깨끗하게 나뉩니다. 남은 것은 차원이 하나 낮은 유니모듈러 격자입니다. 거기서 다시 길이가 $1$인 벡터를 떼어 냅니다. 끝까지 가면 서로 수직인 길이 $1$인 벡터들이 남고, 그것이 $\mathbb{Z}^n$입니다.

$7$차원에서 모델 부등식이 주는 한계는 꼭 $2$입니다. 길이의 제곱이 $2$인 경우를 막지 못하므로 같은 논법으로는 결론이 나오지 않습니다.

## 증명

:::idea
(1)과 (2)는 [[mordell-inequality|모델 부등식]]의 (1)에 [[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]를 넣은 것입니다. (3)은 길이가 $1$인 벡터를 하나씩 떼어 내는 귀납법입니다.
:::

:::hint
$\gamma_4^2 \le \gamma_3^3$의 오른쪽은 얼마입니까?
:::

:::proof
**1의 증명.** 모델 부등식의 (1)에 의해 $\gamma_4^2 \le \gamma_3^3 = 2$이므로 $\gamma_4 \le \sqrt{2}$이다. 근 격자의 (2)와 (3)에 의해 $\mathfrak{L}(\mathrm{D}_4)$의 여부피는 $2$이고 가장 짧은 벡터의 노름의 제곱은 $2$이므로 $\gamma(\mathfrak{L}(\mathrm{D}_4)) = 2 \cdot 2^{-1/2} = \sqrt{2}$이다. 따라서 $\gamma_4 = \sqrt{2}$이다.

**2의 증명.** 같은 부등식에 의해 $\gamma_5^3 \le \gamma_4^4 = 4$이므로 $\gamma_5 \le 2^{2/3}$이고, $\gamma_6^4 \le \gamma_5^5 \le 2^{10/3}$이므로 $\gamma_6 \le 2^{5/6}$이다. 두 지수가 $1$보다 작으므로 $\gamma_5$와 $\gamma_6$은 $2$보다 작다. 나머지는 $\gamma_1 = 1$, $\gamma_2 = \frac{2}{\sqrt{3}}$, $\gamma_3 = 2^{1/3}$, $\gamma_4 = \sqrt{2}$이다.

**3의 증명.** $0 \le k \le n$인 정수 $k$에 대한 귀납법으로 다음을 보인다. $W$가 $\mathbb{R}^n$의 $k$차원 부분공간이고 $M$이 $W$의 유니모듈러 격자이면, $W$의 정규직교 기저인 $M$의 $\mathbb{Z}$-기저가 있다. $k = 0$이면 빈 열이다.

$k \ge 1$이라 하자. $v$가 $M$의 가장 짧은 벡터이면 에르미트 상수의 (3)과 $\operatorname{covol}_W(M) = 1$에 의해 $0 < \lVert v \rVert^2 \le \gamma_k < 2$이다. $M$은 정수 격자이므로 $\lVert v \rVert^2$은 정수이고, 따라서 $\lVert v \rVert = 1$이다. 정수 격자, 짝수 격자, 유니모듈러 격자의 (5)에 의해 $U = \{x \in W : \langle x, v \rangle = 0\}$으로 두면 $M' = M \cap U$는 $U$의 격자이고 $M$은 $\{mv : m \in \mathbb{Z}\}$와 $M'$의 직교합이다. 그 항목의 (4)의 (ii)에 의해 $M'$은 유니모듈러 격자이고, $\dim U = k - 1$이다. 귀납 가정에 의해 $U$의 정규직교 기저인 $M'$의 $\mathbb{Z}$-기저가 있다. 같은 (4)의 (i)에 의해 그 앞에 $v$를 붙인 열은 $M$의 $\mathbb{Z}$-기저이고, $v$는 노름이 $1$이고 $U$와 직교하므로 이 열은 $W$의 정규직교 기저이다.

$k = n$으로 두면 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $u_1, \dots, u_n$이 $\mathbb{R}^n$의 정규직교 기저이다. 이 $\mathbb{Z}$-기저에 관한 $\mathfrak{L}$의 그람 행렬은 $I_n$이고 이것은 $\mathbb{Z}^n$의 그람 행렬이기도 하다. 격자의 그람 행렬의 (4)의 (ii)에 의해 $\mathfrak{L}$과 $\mathbb{Z}^n$은 등거리 동치이다.

**4의 증명.** 격자의 그람 행렬의 (3)에 의해 $A$를 그람 행렬로 갖는 $\mathbb{R}^n$의 격자 $\mathfrak{L}$이 있다. 정수 격자, 짝수 격자, 유니모듈러 격자의 (1)의 (iii)에 의해 $\mathfrak{L}$은 유니모듈러 격자이므로, (3)에 의해 $I_n$도 $\mathfrak{L}$의 그람 행렬이다. 격자의 그람 행렬의 (2)에 의해 $A = P^T I_n P = P^T P$인 $P \in GL_n(\mathbb{Z})$가 있다.
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬을 제곱의 합으로 쓰기]
$A = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$은 양의 정부호이고 행렬식이 $1$입니다. $P = \begin{pmatrix} 2 & 1 \\ 1 & 0 \end{pmatrix}$이면 $P^T P = A$이고 $\det P = -1$입니다. 이차형식으로 쓰면 $5x^2 + 4xy + y^2 = (2x + y)^2 + x^2$입니다.
:::

:::counterexample[행렬식이 1 이 아닌 정수행렬]
(4)에서 $\det A = 1$을 빼면 거짓입니다. $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$는 양의 정부호이고 성분이 정수이지만 행렬식이 $3$입니다. $A = P^T P$이고 $P$의 성분이 정수이면 $3 = (\det P)^2$이 되어야 하는데 그런 정수는 없습니다.
:::

## 확인 질문

:::check[$6$차원 이하의 유니모듈러 격자가 짝수 격자일 수 있는가?]
$n \ge 1$이면 없습니다. (3)에 의해 노름의 제곱이 $1$인 원소가 있고 $1$은 홀수입니다. 등거리 동치는 노름을 바꾸지 않으므로 $\mathbb{Z}^n$이 짝수 격자가 아니라는 말과 같습니다.
:::

:::check[$7$차원에서 모델 부등식이 주는 한계는 얼마이고, (3)의 증명은 어디에서 멈추는가?]
$\gamma_7^5 \le \gamma_6^6 \le 2^5$이므로 $\gamma_7 \le 2$입니다. 그러면 $\lVert v \rVert^2 \le 2$만 알 수 있어 $\lVert v \rVert = 1$이라고 말할 수 없습니다. 증명이 멈출 뿐이고, 이것만으로 $7$차원에서 (3)이 거짓이라는 결론이 나오지는 않습니다.
:::
