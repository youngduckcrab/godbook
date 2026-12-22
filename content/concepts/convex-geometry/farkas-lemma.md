---
title: 파르카스 보조정리
title_en: Farkas' Lemma
aliases: [파카스 보조정리, 파르카시 보조정리, 일차부등식계의 양자택일 정리, Farkas lemma, theorem of the alternative]
kind: theorem
field: convex-geometry
msc: ["15A39", "52A20"]
level: undergrad
summary: 일차부등식계 Ax ≤ b 의 해가 없는 것은 정확히 y ≥ 0, Aᵀy = 0, ⟨b, y⟩ < 0 인 y 가 있을 때이다. 부등식에 0 이상인 수를 곱해 더해 거짓인 부등식을 만들 수 있다는 뜻이다. x ≥ 0 인 해를 찾는 연립방정식 Ax = b 와 부등식계 Ax ≤ b 에 대한 꼴, 부호 조건이 없는 연립방정식의 꼴도 함께 푸리에–모츠킨 소거로 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, matrix, matrix-vector-product, matrix-product, transpose, system-of-linear-equations, standard-inner-product, rn-identifications-and-concatenation, stochastic-matrix, componentwise-order-on-rn, polyhedron, fourier-motzkin-elimination]
proof: full
sources:
  - ref: nathanson-polytopes-farkas
    loc: "4. Convex cones, Theorem 5 (Farkas lemma), pp.7–8"
    checked: original
    note: "출처의 Theorem 5 는 n × p 행렬 W 와 b ∈ ℝⁿ 에 대해 y ≥ 0 이고 Wy = b 인 y 가 있다는 것과, vᵗW 의 모든 성분이 0 이하이고 vᵗb > 0 인 v 가 있다는 것 가운데 정확히 하나가 성립한다는 것이다. v 의 부호를 바꾸면 이 항목의 (2)이다. 출처는 유한생성인 볼록 뿔이 {x : Ax ≤ 0} 의 꼴이라는 바일의 정리(Theorem 4)를 거쳐 증명하고, 바일의 정리를 다면체의 사영에 관한 Theorem 1(소거)로 증명한다. 이 항목은 소거에서 (1)을 바로 얻고 (3)을 거쳐 (2)를 얻는다. 출처 p.8 의 증명은 AW 의 모든 열이 0 이하라는 것에서 'the m × h matrix AW is nonnegative' 라고 적는데, 앞 문장과 그 뒤의 vᵗW ≤ 0 에 맞는 말은 nonpositive 이고 W 의 열의 개수는 p 이다."
  - ref: von-stengel-zero-sum-lp-duality
    loc: "3 The Lemma of Farkas and LP duality, Proposition 1 과 증명, 식 (13)–(15), pp.7–8; 5 The theorems of Stiemke and Loomis, Lemma 1, 식 (22), p.10; 6 The minimax theorem and LP duality, Proposition 6–8, pp.14–15; 10 Minimally infeasible sets of inequalities, Theorem 10 과 (15)의 증명, pp.26–27"
    checked: original
    note: "출처의 식 (15), (13), (14)가 차례로 이 항목의 (1), (2), (3)이고, Lemma 1 의 식 (22)가 (4)이다((22)는 조건을 yᵀb ≠ 0 으로 적는다. y 의 부호를 바꾸면 < 0 으로 할 수 있다). 출처의 Proposition 1 은 (13)–(15) 가운데 하나에서 나머지를 얻는 것을 보인다. (13)에서 (14)는 여유 변수를 더해서, (14)에서 (13)은 등식을 두 부등식으로 써서, (14)에서 (15)는 x 를 0 이상인 두 벡터의 차로 써서, (15)에서 (14)는 x ≥ 0 을 부등식으로 더해서 얻는다. 이 항목이 (2)와 (3)을 (1)에서 얻는 방법은 뒤의 것과 같은 종류이다. 'theorems of the alternative' 라는 말도 p.8 에 있다. (4)의 증명은 출처의 계수(rank)를 쓰는 증명과 다르다. 출처 10절은 (15)를 다른 길로도 증명한다. 어느 부등식을 빼도 해가 생기는 불가능한 계에서는 부등식을 모두 등식으로 바꾼 계도 불가능하다는 것(Theorem 10)을 보이고 Lemma 1 을 쓴다. p.27 은 소거로 (15)를 얻는 길도 문장으로 설명하며, 이 항목의 증명이 소거의 길이다. Proposition 6–8 은 파르카스 보조정리와 터커의 보조정리가 서로에게서 나온다는 것이고, 이 항목은 터커의 보조정리를 다루지 않는다."
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Lemma 3.11, pp.30–31; Proposition 3.12, p.31; Lemma 3.13, pp.31–32; Lemma 3.14, p.32; 4.4 Fourier-Motzkin Elimination and Cones, Lemma 4.24, pp.64–65"
    checked: original
    note: "출처의 Lemma 3.13(Farkas Lemma, Version II)이 (2)와, Lemma 3.14(Version III)가 (1)과 같은 진술이다. 출처는 닫힌 볼록 뿔에 관한 분리 정리(Proposition 3.12)를 A 의 열들이 생성하는 볼록 뿔에 써서 Lemma 3.13 을 얻고, 여유 변수를 더하고 부호 제한이 없는 변수를 0 이상인 두 변수의 차로 바꾸어 Lemma 3.14 를 얻는다. Lemma 3.11(Version I)은 해의 성분의 합이 1 이라는 조건을 더한 것이고, Lemma 4.24(Version IV)는 볼록 껍질과 볼록 뿔의 합에 관한 것이다. 이 항목은 둘을 싣지 않는다."
  - ref: kager-farkas-closed-cones
    loc: "Farkas' lemma, p.1; 증명, p.2"
    checked: original
    note: "출처의 Farkas' lemma 는 b 가 {Ax : x 의 성분이 0 이상} 에 들거나, 모든 열과의 내적이 0 이상이고 ⟨b, y⟩ < 0 인 y 가 있거나 둘 가운데 정확히 하나라는 것으로 (2)와 같다. 증명은 이 볼록 뿔이 닫혀 있다는 Lemma 와 b 에서 가장 가까운 점으로 한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$이라 하자. $A^T$는 [[transpose|전치행렬]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, 벡터 사이의 $\le$와 $\ge$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이며 영벡터는 $0$으로 쓴다. 다음 네 쌍의 조건에서, 쌍마다 (가)와 (나) 가운데 정확히 하나가 성립한다.

1. (일차부등식계)
   - (가) $Ax \le b$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $y \ge 0$, $A^T y = 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있다.
2. (연립방정식의 음이 아닌 해)
   - (가) $Ax = b$이고 $x \ge 0$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $A^T y \ge 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있다.
3. (일차부등식계의 음이 아닌 해)
   - (가) $Ax \le b$이고 $x \ge 0$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $y \ge 0$, $A^T y \ge 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있다.
4. (연립방정식)
   - (가) $Ax = b$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $A^T y = 0$, $\langle b, y \rangle < 0$인 $y \in \mathbb{R}^m$이 있다.
:::

:::english
Let $m$, $n$ be natural numbers, $A$ an $m \times n$ matrix and $b \in \mathbb{R}^m$. $A^T$ is the transpose, $\langle \cdot, \cdot \rangle$ the standard inner product, $\le$ and $\ge$ between vectors refer to the componentwise order, and $0$ also denotes the zero vector. In each of the following four pairs, exactly one of the conditions (a) and (b) holds.

1. (System of linear inequalities)
   - (a) There is $x \in \mathbb{R}^n$ with $Ax \le b$.
   - (b) There is $y \in \mathbb{R}^m$ with $y \ge 0$, $A^T y = 0$ and $\langle b, y \rangle < 0$.
2. (Nonnegative solutions of a system of equations)
   - (a) There is $x \in \mathbb{R}^n$ with $Ax = b$ and $x \ge 0$.
   - (b) There is $y \in \mathbb{R}^m$ with $A^T y \ge 0$ and $\langle b, y \rangle < 0$.
3. (Nonnegative solutions of a system of inequalities)
   - (a) There is $x \in \mathbb{R}^n$ with $Ax \le b$ and $x \ge 0$.
   - (b) There is $y \in \mathbb{R}^m$ with $y \ge 0$, $A^T y \ge 0$ and $\langle b, y \rangle < 0$.
4. (System of equations)
   - (a) There is $x \in \mathbb{R}^n$ with $Ax = b$.
   - (b) There is $y \in \mathbb{R}^m$ with $A^T y = 0$ and $\langle b, y \rangle < 0$.
:::

## 직관

부등식계에 해가 있다는 것은 해 하나를 보여 주면 확인됩니다. 해가 없다는 것은 무엇을 보여 주면 될까요? 부등식 몇 개에 $0$ 이상인 수를 곱해 더했더니 변수가 모두 사라지고 $0 \le -1$ 같은 거짓말이 남았다면 해가 있을 수 없습니다. 그 곱한 수들의 목록이 (1)의 $y$입니다. $A^T y = 0$은 변수가 사라진다는 것이고, $\langle b, y \rangle < 0$은 남은 수가 음수라는 것입니다. 파르카스 보조정리는 해가 없을 때 이런 증거가 늘 있다고 말합니다.

증거의 꼴은 원래 문제의 꼴을 따라 바뀝니다. 부등식 $Ax \le b$에 곱하는 수는 $0$ 이상이어야 하지만 등식 $Ax = b$에 곱하는 수는 부호를 가리지 않습니다. 또 $x$에 부호 조건이 없으면 $x$의 계수는 정확히 $0$이 되어야 하지만, $x \ge 0$을 알고 있으면 계수가 $0$ 이상이기만 해도 왼쪽이 $0$ 이상이라 모순에 이릅니다. 표로 정리하면 다음과 같습니다.

| | $x$에 조건 없음 | $x \ge 0$ |
|---|---|---|
| $Ax \le b$ | (1) $y \ge 0$, $A^T y = 0$ | (3) $y \ge 0$, $A^T y \ge 0$ |
| $Ax = b$ | (4) $A^T y = 0$ | (2) $A^T y \ge 0$ |

(2)는 기하로도 읽힙니다. $x \ge 0$일 때 $Ax$는 $A$의 열들에 $0$ 이상인 수를 곱해 더한 벡터입니다. (2)는 $b$가 그런 벡터이거나, 아니면 원점을 지나는 평면(일반의 $m$에서는 $\{v : \langle v, y \rangle = 0\}$) 하나가 모든 열을 한쪽(경계 포함)에 두고 $b$를 다른 쪽에 떼어 놓는다는 말입니다. 이 그림에서 출발해 $b$에서 가장 가까운 점과 분리 정리로 증명하는 길도 있습니다. 그 길에서는 열들에 $0$ 이상인 수를 곱해 더한 벡터 전체가 닫힌집합이라는 것을 따로 보여야 합니다. 여기서는 소거를 쓰므로 거리나 닫힌집합이 나오지 않습니다.

## 증명

:::idea
(1)은 모든 변수를 없애는 행렬 $M$에서 바로 나온다. 해가 없으면 $Mb \ge 0$이 아니므로 $Mb$의 어떤 성분이 음수이고, 그 자리의 $M$의 행이 $y$이다. (2), (3), (4)는 조건을 $\le$ 하나로 모아 적어 (1)을 쓰고, 얻은 $y$를 조각으로 나누어 읽는다.
:::

:::hint
두 조건이 함께 성립할 수 없다는 쪽은 $\langle Ax, y \rangle = \langle x, A^T y \rangle$를 두 가지로 어림하면 됩니다. (1)에서는 왼쪽이 $\langle b, y \rangle$ 이하이고 오른쪽이 $0$입니다.
:::

:::hint
(2)에서 $Ax = b$, $x \ge 0$은 $Ax \le b$, $(-A)x \le -b$, $(-I_n)x \le 0$입니다. 세 덩어리에 곱하는 수를 $p$, $q$, $w$라 하면 $A^T p - A^T q - w = 0$입니다. $y = p - q$로 두어 보세요.
:::

:::proof
**함께 성립하지 않는다.** 모든 $x \in \mathbb{R}^n$과 $y \in \mathbb{R}^m$에서 $\langle Ax, y \rangle = \langle x, A^T y \rangle$이다(표준내적의 (4)). 성분별 순서의 (4)를 "순서의 (4)"로 쓴다. 각 쌍에서 (가)의 $x$와 (나)의 $y$가 함께 있다고 하자.

- (1)에서는 $Ax \le b$이고 $y \ge 0$이므로 순서의 (4)에 의해 $0 = \langle x, A^T y \rangle = \langle Ax, y \rangle \le \langle b, y \rangle < 0$이다.
- (2)에서는 $x \ge 0$이고 $A^T y \ge 0$이므로 순서의 (4)에 의해 $0 \le \langle x, A^T y \rangle = \langle Ax, y \rangle = \langle b, y \rangle < 0$이다.
- (3)에서는 $0 \le \langle x, A^T y \rangle = \langle Ax, y \rangle \le \langle b, y \rangle < 0$이다.
- (4)에서는 $0 = \langle x, A^T y \rangle = \langle Ax, y \rangle = \langle b, y \rangle < 0$이다.

네 경우 모두 $0 < 0$을 주므로 모순이다.

이제 쌍마다 (가)가 성립하지 않으면 (나)가 성립함을 보인다.

**(1)의 증명.** $Ax \le b$의 해가 없다고 하자. [[fourier-motzkin-elimination|푸리에–모츠킨 소거]]의 (3)에 의해 $M \ge O$이고 $MA = O$이며, $Ax \le b$의 해가 있는 것이 정확히 $Mb \ge 0$일 때인 $q \times m$ 행렬 $M$이 있다. 해가 없으므로 $(Mb)_i < 0$인 $i \in \{1, \dots, q\}$가 있다. $y \in \mathbb{R}^m$을 $M$의 $i$번째 행이라 하자. $M \ge O$이므로 $y \ge 0$이다. 표준내적의 (3)에 의해 $\langle b, y \rangle = (Mb)_i < 0$이다. 또 $k \in \{1, \dots, n\}$에 대하여, 같은 (3)과 [[matrix-product|행렬의 곱]]의 정의에 의해
$$
\begin{aligned}
(A^T y)_k &= \langle \mathbf{a}_k, y \rangle = (M\mathbf{a}_k)_i \\
&= (MA)_{i,k} = 0
\end{aligned}
$$
이다. 따라서 $A^T y = 0$이다.

**(3)의 증명.** (가)의 조건은 [[polyhedron|다면체]]의 (2)의 (ii), (iii)에 의해
$$
\begin{pmatrix} A \\ -I_n \end{pmatrix} x \le b \frown 0
$$
이다. 이것의 해가 없으면 (1)에 의해, 이 행렬의 전치행렬을 곱하면 $0$이 되고 $b \frown 0$과의 내적이 음수인 $0$ 이상의 벡터가 있다. 그 벡터를 $y \frown w$ ($y \in \mathbb{R}^m$, $w \in \mathbb{R}^n$)로 쓰면([[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (i)) 순서의 (7)에 의해 $y \ge 0$이고 $w \ge 0$이다. 다면체의 (1)의 (iv)에 의해 $A^T y + (-I_n)^T w = A^T y - w = 0$이고, 이어 붙인 벡터의 (4)의 (iii)에 의해 $\langle b, y \rangle + \langle 0, w \rangle = \langle b, y \rangle < 0$이다. 따라서 $A^T y = w \ge 0$이다.

**(2)의 증명.** (가)의 조건은 다면체의 (2)의 (ii), (iii)에 의해 $\begin{pmatrix} A \\ -A \end{pmatrix} x \le b \frown (-b)$, $x \ge 0$이다. 이것의 해가 없으면 (3)에 의해 $p, q \in \mathbb{R}^m$이 있어 $p \frown q \ge 0$이고, 다면체의 (1)의 (iv)와 이어 붙인 벡터의 (4)의 (iii)에 의해
$$
\begin{gathered}
A^T p - A^T q \ge 0, \\
\langle b, p \rangle - \langle b, q \rangle < 0
\end{gathered}
$$
이다($(-A)^T = -A^T$는 전치행렬의 (1)이다). $y = p - q$로 두면 $A^T y \ge 0$이고 $\langle b, y \rangle < 0$이다.

**(4)의 증명.** (가)의 조건은 $\begin{pmatrix} A \\ -A \end{pmatrix} x \le b \frown (-b)$이다. 해가 없으면 (1)에 의해 $p, q \in \mathbb{R}^m$이 있어 $p \frown q \ge 0$, $A^T p - A^T q = 0$, $\langle b, p \rangle - \langle b, q \rangle < 0$이다. $y = p - q$로 두면 $A^T y = 0$이고 $\langle b, y \rangle < 0$이다.
:::

## 예시와 반례

:::example[평면의 부등식 세 개로 만드는 거짓인 부등식]
$x_1 + x_2 \le 2$, $-2x_1 + x_2 \le -5$, $-x_2 \le -1$을 봅시다. 차례로 $2$, $1$, $3$을 곱해 더하면 왼쪽은 $(2 - 2)x_1 + (2 + 1 - 3)x_2 = 0$이고 오른쪽은 $4 - 5 - 3 = -4$입니다. $0 \le -4$는 거짓이므로 해가 없습니다. (1)의 말로는
$$
A = \begin{pmatrix} 1 & 1 \\ -2 & 1 \\ 0 & -1 \end{pmatrix}
$$
이고 $b = (2, -5, -1)$이며 $y = (2, 1, 3)$입니다. $x_2 \ge 1$에서 첫째 부등식은 $x_1 \le 1$을, 둘째 부등식은 $x_1 \ge 3$을 주므로 서로 어긋난다는 것을 직접 볼 수도 있습니다.
:::

:::example[같은 $A$와 $b$에 네 꼴을 써 보기]
$A = \begin{pmatrix} 1 & 1 \end{pmatrix}$이고 $b = -e_1$, 곧 값이 $-1$ 하나인 $\mathbb{R}^1$의 벡터라 합시다. $x_1 + x_2 = -1$에는 $(-1, 0)$과 같은 해가 있으므로 (1)과 (4)에서는 (가)가 성립합니다. $x \ge 0$을 요구하면 $x_1 + x_2 \ge 0$이라 해가 없고, $y = e_1$이 (2)와 (3)의 (나)를 만족합니다. $A^T y = (1, 1) \ge 0$이고 $\langle b, y \rangle = -1$입니다. 이 $y$는 $A^T y \ne 0$이므로 (1)이나 (4)의 증거는 아닙니다.
:::

:::counterexample[$x_1 < 0$, $-x_1 < 0$처럼 엄격한 부등식으로 된 계]
$x \in \mathbb{R}^1$에 대한 $x_1 < 0$, $-x_1 < 0$은 해가 없습니다. $A$의 두 행을 $1$과 $-1$, $b = (0, 0)$으로 두고 (1)의 (나)를 찾으면 $A^T y = 0$인 $y \ge 0$은 $y = (s, s)$ ($s \ge 0$)인데 $\langle b, y \rangle = 0$이므로 (나)는 성립하지 않습니다. $\le$로 바꾼 $Ax \le b$에는 해 $x = 0$이 있어 정리와 어긋나지 않습니다. 엄격한 부등식이 섞인 계에는 이 정리를 그대로 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)의 (나)에서 $y \ge 0$이라는 조건을 빼면 정리가 깨지는 예를 드세요.]
$n = 1$이고 부등식이 $x_1 \le 0$, $x_1 \le 1$인 계를 봅시다. $A$의 두 행은 모두 $1$이고 $b = (0, 1)$입니다. $y = (1, -1)$이면 $A^T y = 0$이고 $\langle b, y \rangle = -1 < 0$이지만, 이 계에는 해 $x = 0$이 있습니다. 둘째 부등식에 음수를 곱하면 부등호의 방향이 뒤집히므로 두 식을 더한 $0 \le -1$은 정당하지 않습니다.
:::

:::check[$b \ge 0$이면 (1)의 두 조건 가운데 어느 것이 성립합니까?]
(가)가 성립합니다. $x = 0$이면 $Ax = 0 \le b$입니다. (나)가 성립하지 않는 것도 직접 보입니다. $y \ge 0$이고 $b \ge 0$이면 성분별 순서의 (4)에 의해 $\langle b, y \rangle \ge 0$입니다.
:::
