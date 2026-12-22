---
title: 고르당 정리
title_en: Gordan's Theorem
aliases: [고르단 정리, 고르당의 양자택일 정리, 빌의 양자택일 정리, Gordan theorem, theorem of Ville]
kind: corollary
field: convex-geometry
msc: ["15A39", "52A20"]
level: undergrad
summary: m × n 행렬 A 에 대하여, Ax = 0, x ≥ 0 이고 영벡터가 아닌 x 가 있거나 Aᵀy 의 모든 성분이 양수인 y 가 있으며, 둘이 함께 성립하지는 않는다. 우변이 0 이라 해 x = 0 이 늘 있는 연립방정식에서 0 이 아닌 해를 묻는 파르카스 보조정리이다. 부등식 Ax ≤ 0 에 대한 꼴인 빌의 정리도 함께 증명하고, 해를 성분의 합이 1 이 되게 잡을 수 있음을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-vectors, maximum-of-finite-set, matrix, matrix-vector-product, transpose, standard-inner-product, componentwise-order-on-rn, farkas-lemma]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "4 The theorems of Gordan and Ville, 식 (20), (21), Proposition 4, p.9 (증명은 p.10 까지 이어진다); 5 The theorems of Stiemke and Loomis, Proposition 5, pp.11–12"
    checked: original
    note: "출처의 식 (20)이 (1), (21)이 (2)이다. Proposition 4 는 (20)과 (21)에서 서로를 얻는다. (20)에서 (21)은 여유 변수를 더해서, (21)에서 (20)은 등식을 두 부등식으로 써서 얻는다. 이 항목은 둘을 파르카스 보조정리에서 바로 얻는다. 0 이 아닌 해를 성분의 합이 1 이 되게 늘이거나 줄이는 것((3)의 (i))은 p.10 의 증명에 나온다('otherwise scale x so that x ∈ X'). Proposition 5 는 슈팀케의 정리에서 (20)을 얻는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]]이라 하자. $A^T$는 [[transpose|전치행렬]]이고, 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이며 영벡터는 $0$으로 쓴다. 특히 $u > 0$은 $u$의 모든 성분이 양수라는 뜻이다.

1. (고르당 정리) 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $Ax = 0$, $x \ge 0$, $x \ne 0$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $A^T y > 0$인 $y \in \mathbb{R}^m$이 있다.
2. (빌의 정리) 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $Ax \le 0$, $x \ge 0$, $x \ne 0$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $y \ge 0$이고 $A^T y > 0$인 $y \in \mathbb{R}^m$이 있다.
3. (크기를 맞추기) $\varepsilon > 0$인 실수 $\varepsilon$이 주어졌다고 하자.
   - (i) (1)의 (가)가 성립하면 거기서 $x$를 $x_1 + \cdots + x_n = 1$이 되게 잡을 수 있다. (2)의 (가)에서도 그렇다.
   - (ii) (1)의 (나)가 성립하면 거기서 $y$를 $A^T y$의 모든 성분이 $\varepsilon$ 이상이 되게 잡을 수 있다. (2)의 (나)에서도 그렇다.
:::

:::english
Let $m$, $n$ be natural numbers and $A$ an $m \times n$ matrix with transpose $A^T$. Between vectors $\le$ and $<$ refer to the componentwise order, and $0$ also denotes the zero vector. In particular $u > 0$ means that every component of $u$ is positive.

1. (Gordan's theorem) Exactly one of the following holds.
   - (a) There is $x \in \mathbb{R}^n$ with $Ax = 0$, $x \ge 0$ and $x \ne 0$.
   - (b) There is $y \in \mathbb{R}^m$ with $A^T y > 0$.
2. (Ville's theorem) Exactly one of the following holds.
   - (a) There is $x \in \mathbb{R}^n$ with $Ax \le 0$, $x \ge 0$ and $x \ne 0$.
   - (b) There is $y \in \mathbb{R}^m$ with $y \ge 0$ and $A^T y > 0$.
3. (Normalization) Let $\varepsilon > 0$ be a real number.
   - (i) If (a) of (1) holds, then $x$ there can be chosen with $x_1 + \cdots + x_n = 1$. The same is true for (a) of (2).
   - (ii) If (b) of (1) holds, then $y$ there can be chosen so that every component of $A^T y$ is at least $\varepsilon$. The same is true for (b) of (2).
:::

## 직관

연립방정식 $Ax = 0$에는 늘 $x = 0$이라는 해가 있으므로 "해가 있는가"는 물을 거리가 되지 못합니다. $x \ge 0$이면서 $0$이 아닌 해가 있는가를 물어야 합니다. 고르당 정리는 그 답을 $A$의 열들의 배치로 말해 줍니다. $A$의 열을 $a_1, \dots, a_n \in \mathbb{R}^m$이라 하면 (가)는 $0$ 이상이고 모두 $0$은 아닌 수들을 곱해 더해 영벡터를 만들 수 있다는 것이고, (나)는 모든 열과 양수의 내적을 갖는 $y$가 있다는 것입니다. 곧 열들이 원점을 지나는 평면(일반의 $m$에서는 $\{v : \langle v, y \rangle = 0\}$)의 한쪽 편에 경계를 피해 모두 모여 있거나, 아니면 서로를 상쇄할 수 있습니다.

(3)의 (i)로 계수의 합을 $1$로 맞추면 (가)는 원점이 열들의 가중 평균이라는 말이 됩니다. 열들이 한쪽 편에 모여 있으면 그 평균도 그쪽 편에 있으므로 원점일 수 없습니다. 이것이 두 조건이 함께 성립하지 않는 까닭입니다.

엄격한 부등식 $A^T y > 0$은 파르카스 보조정리가 다루는 꼴이 아닙니다. 그러나 우변이 $0$이라 $y$에 큰 양수를 곱해도 되므로, 모든 성분이 양수라는 것을 모든 성분이 $1$ 이상이라는 것으로 바꿀 수 있습니다. 증명은 이 한 걸음과 파르카스 보조정리로 이루어집니다.

## 증명

:::idea
$A^T y > 0$인 $y$가 있는 것은 $A^T y$의 모든 성분이 $1$ 이상인 $y$가 있는 것과 같다. 뒤의 것은 일차부등식계이므로, 해가 없으면 파르카스 보조정리가 증거 $x \ge 0$을 준다. 그 증거의 조건을 풀어 쓰면 (가)이다. $y \ge 0$을 더한 것이 빌의 정리이다.
:::

:::hint
$s \in \mathbb{R}^n$을 모든 성분이 $1$인 벡터라 하면, $(-A^T)y \le -s$의 해가 없다는 것에서 파르카스 보조정리의 (1)은 어떤 $x$를 줍니까? $\langle -s, x \rangle < 0$은 $x$에 대해 무엇을 말합니까?
:::

:::proof
$s \in \mathbb{R}^n$을 모든 $k$에서 $s_k = 1$인 벡터라 하자. $\langle s, x \rangle = x_1 + \cdots + x_n$이다. 성분별 순서의 번호를 "순서의 (5)"처럼 쓴다.

**(3)의 증명.** (i) $x \ge 0$이고 $x \ne 0$이라 하자. $s > 0$이므로 순서의 (5)의 (ii)에 의해 $\sigma = \langle s, x \rangle > 0$이다. $x' = \sigma^{-1}x$로 두면 $x' \ge 0$이고 $x' \ne 0$이며 $x'_1 + \cdots + x'_n = 1$이다. $Ax = 0$이면 $Ax' = \sigma^{-1}(Ax) = 0$이고, $Ax \le 0$이면 $Ax' \le 0$이다(순서의 (2)의 (ii)).

(ii) $A^T y > 0$이라 하자. $A^T y$의 성분은 유한 개이므로 그 최솟값 $\delta$가 있고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) $\delta > 0$이다. $y' = \varepsilon\delta^{-1}y$로 두면 $A^T y' = \varepsilon\delta^{-1}(A^T y)$의 모든 성분은 $\varepsilon\delta^{-1}\delta = \varepsilon$ 이상이다. $y \ge 0$이면 $y' \ge 0$이다.

**(1)의 증명.** 두 조건이 함께 성립한다고 하자. 그러면 [[standard-inner-product|표준내적]]의 (4)와 순서의 (5)의 (ii)에 의해
$$
0 = \langle Ax, y \rangle = \langle x, A^T y \rangle > 0
$$
이므로 모순이다.

(나)가 성립하지 않는다고 하자. 그러면 $A^T y \ge s$인 $y \in \mathbb{R}^m$은 없다. $s > 0$이기 때문이다. $A^T y \ge s$는 $(-A^T)y \le -s$와 같은 말이므로(순서의 (2)의 (iii)), [[farkas-lemma|파르카스 보조정리]]의 (1)을 $n \times m$ 행렬 $-A^T$와 우변 $-s$에 쓰면
$$
\begin{gathered}
x \ge 0, \quad (-A^T)^T x = -Ax = 0, \\
\langle -s, x \rangle < 0
\end{gathered}
$$
인 $x \in \mathbb{R}^n$이 있다. $Ax = 0$이고, $\langle s, x \rangle > 0$이므로 $x \ne 0$이다. 곧 (가)가 성립한다.

**(2)의 증명.** 두 조건이 함께 성립한다고 하자. $Ax \le 0$이고 $y \ge 0$이므로 순서의 (4)에 의해 $\langle Ax, y \rangle \le 0$이고, 순서의 (5)의 (ii)에 의해 $\langle x, A^T y \rangle > 0$이다. 두 수는 같으므로 모순이다.

(나)가 성립하지 않는다고 하자. 그러면 $(-A^T)y \le -s$이고 $y \ge 0$인 $y$가 없다. 파르카스 보조정리의 (3)에 의해 $x \ge 0$, $-Ax \ge 0$, $\langle -s, x \rangle < 0$인 $x \in \mathbb{R}^n$이 있다. $Ax \le 0$이고, $\langle s, x \rangle > 0$이므로 $x \ne 0$이다. 곧 (가)가 성립한다.
:::

## 예시와 반례

:::example[평면의 세 벡터 $(1, 0)$, $(-1, 1)$, $(-1, -2)$]
세 벡터를 열로 하는 행렬은 $A = \begin{pmatrix} 1 & -1 & -1 \\ 0 & 1 & -2 \end{pmatrix}$입니다. $x = (3, 2, 1)$이면
$$
\begin{aligned}
&3(1, 0) + 2(-1, 1) + (-1, -2) \\
&\quad = (0, 0)
\end{aligned}
$$
이므로 (1)의 (가)가 성립합니다. 합이 $1$이 되게 줄이면 $(\frac{1}{2}, \frac{1}{3}, \frac{1}{6})$입니다. 따라서 세 벡터와 모두 양수의 내적을 갖는 $y$는 없습니다. 직접 보면 $y_1 > 0$, $y_2 > y_1$, $-y_1 - 2y_2 > 0$인데 앞의 둘에서 $-y_1 - 2y_2 < 0$입니다.

셋째 벡터를 $(-1, 2)$로 바꾸면 $y = (1, 2)$에서 내적이 차례로 $1$, $1$, $3$이므로 (나)가 성립하고, $0$ 이상인 수를 곱해 더해 영벡터를 만드는 방법은 모두 $0$을 곱하는 것뿐입니다.
:::

:::example[고르당 정리의 (나)와 빌의 정리의 (나)가 갈리는 행렬]
$m = n = 1$이고 $A = \begin{pmatrix} -1 \end{pmatrix}$이면 $A^T y > 0$은 $-y_1 > 0$이므로 $y = -e_1$이 (1)의 (나)를 만족합니다. $y \ge 0$을 요구하면 이런 $y$가 없고, (2)에서는 (가)가 성립합니다. $x = e_1$이 $Ax = -e_1 \le 0$을 만족합니다.
:::

:::counterexample[두 열이 $(1, 0)$과 $(0, 0)$인 행렬]
이 $A$에서 $A^T y = (y_1, 0)$이므로 $y = (1, 0)$에서 $A^T y \ge 0$이고 $A^T y \ne 0$입니다. 그런데 $x = (0, 1)$은 $Ax = 0$, $x \ge 0$, $x \ne 0$을 만족합니다. (1)의 (나)에서 $A^T y > 0$을 "$A^T y \ge 0$이고 $A^T y \ne 0$"으로 약하게 바꾸면 두 조건이 함께 성립할 수 있습니다.
:::

## 확인 질문

:::check[$A$의 열 가운데 영벡터가 있으면 (1)의 어느 쪽이 성립합니까?]
(가)입니다. $k$번째 열이 영벡터이면 $x = e_k$가 $Ax = 0$, $x \ge 0$, $x \ne 0$을 만족합니다. $A^T y$의 $k$번째 성분은 늘 $0$이므로 (나)가 성립하지 않는 것도 바로 보입니다.
:::

:::check[$n = 1$일 때 (1)은 무엇을 말합니까?]
$A$의 열이 $a \in \mathbb{R}^m$ 하나입니다. (가)는 $a = 0$이라는 것이고($x_1 > 0$에서 $x_1a = 0$입니다), (나)는 $\langle a, y \rangle > 0$인 $y$가 있다는 것입니다. $a \ne 0$이면 $y = a$로 잡으면 되므로 정확히 하나가 성립합니다.
:::
