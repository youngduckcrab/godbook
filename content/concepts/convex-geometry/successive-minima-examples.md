---
title: 연속 최소의 예
title_en: Examples of Successive Minima
aliases: [연속 최소를 이루는 벡터가 기저가 아닌 격자, 직사각 격자의 연속 최소, 민코프스키 둘째 정리의 등호, examples of successive minima, shortest independent vectors that are not a basis]
kind: proposition
field: convex-geometry
msc: ["11H06", "52C07"]
level: undergrad
summary: "직사각 격자의 연속 최소는 변의 길이를 크기 순서로 늘어놓은 것이다. 정수점과 모든 성분이 1/2 만큼 어긋난 점을 합친 격자는 차원이 5 이상이면 연속 최소를 길이로 갖는 ℤ-기저가 없다. 민코프스키의 둘째 정리의 두 한계에서 등호가 성립하는 볼록체도 적는다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, factorial, real-function-space, linear-combination-and-span, linear-independence, standard-basis, dimension-of-subspace, independent-and-spanning-bounds, norm-in-inner-product-space, subgroup, lagrange-theorem, determinant, determinant-of-triangular-matrix, closed-box-in-rn, jordan-measurable-set, norm-body, volume-of-norm-body, lattice-in-rn, successive-minima, minkowski-second-theorem]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절의 첫 예, chapter04-dual-fourier.tex:167–183"
    checked: original
    note: "대각선 성분이 1 과 3 인 평면의 격자에서 λ₁ = 1, λ₂ = 3 이라고 적는다. (1)의 특별한 경우이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 연습문제 4, chapter04-dual-fourier.tex:930–940"
    checked: original
    note: "(b)는 성분의 홀짝이 모두 같은 정수점의 격자(parity lattice)가 d ≥ 5 이면 노름이 λ_j 인 벡터들로 된 기저를 갖지 않음을 보이는 문제이다. 이 격자는 (2)의 격자를 2 배로 늘인 것이다. (a)는 2 차원에서는 그런 기저가 늘 있음을 보이는 문제이다."
  - ref: henk-successive-minima-and-lattice-points
    loc: "1절, Theorem 1.3 뒤의 문단 (p.2)"
    checked: original
    note: "ℤ^d 와 좌표축에 평행한 상자에서 둘째 정리의 등호가 성립한다고 적는다. (3)의 (i)이 이것이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Example 3.13 a), p.40"
    checked: original
    note: "ℝ⁵ 에서 (2)의 격자를 든다. 다섯 연속 최소가 모두 같고, e₁, …, e₄ 와 (1/2, …, 1/2) 로 된 민코프스키 축소 기저의 마지막 벡터는 그보다 길다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 격자, $\mathbb{Z}$-기저, 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자]], 대칭 볼록체와 연속 최소 $\lambda_i(K, \mathfrak{L})$, $\lambda_i(\mathfrak{L})$은 [[successive-minima|연속 최소]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고 $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다.

1. (직사각 격자) $0 < a_1 \le a_2 \le \cdots \le a_n$이고 $\mathfrak{L}$이 $a_1 e_1, \dots, a_n e_n$이 정하는 격자이면, 모든 $i$에서 $\lambda_i(\mathfrak{L}) = a_i$이다.
2. (연속 최소와 $\mathbb{Z}$-기저) $h = \frac{1}{2}(e_1 + \cdots + e_n)$이라 하고 $\mathfrak{L} = \mathbb{Z}^n \cup \{x + h : x \in \mathbb{Z}^n\}$이라 하자.
   - (i) $\mathfrak{L}$은 $\mathbb{R}^n$의 격자이고 $\operatorname{covol}(\mathfrak{L}) = \frac{1}{2}$이며, $e_1, \dots, e_{n-1}, h$는 그 $\mathbb{Z}$-기저이다.
   - (ii) $n \ge 4$이면 모든 $i$에서 $\lambda_i(\mathfrak{L}) = 1$이다.
   - (iii) $n = 4$이면 $e_1, e_2, e_3, h$는 노름이 모두 $1$인 $\mathfrak{L}$의 $\mathbb{Z}$-기저이다.
   - (iv) $n \ge 5$이면 노름이 $1$인 $\mathfrak{L}$의 원소는 $e_1, -e_1, \dots, e_n, -e_n$뿐이고, 모든 $i$에서 $\lVert b_i \rVert = \lambda_i(\mathfrak{L})$인 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1, \dots, b_n$은 없다.
3. (둘째 정리의 등호) $\lambda_i = \lambda_i(K, \mathbb{Z}^n)$으로 쓴다.
   - (i) $0 < c_1, \dots, c_n$이고 $K = \{x \in \mathbb{R}^n : \text{모든 } k \text{에서 } |x_k| \le c_k\}$이면 $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) = 2^n$이다.
   - (ii) $K = \{x \in \mathbb{R}^n : |x_1| + \cdots + |x_n| \le 1\}$이면 모든 $i$에서 $\lambda_i = 1$이고 $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) = \dfrac{2^n}{n!}$이다.
:::

:::english
$n$ is a natural number. Lattices, $\mathbb{Z}$-bases, the covolume, symmetric convex bodies, successive minima and $\operatorname{vol}$ are as in the corresponding entries, and $e_1, \dots, e_n$ is the standard basis.

1. (Rectangular lattices) If $0 < a_1 \le a_2 \le \cdots \le a_n$ and $\mathfrak{L}$ is the lattice determined by $a_1 e_1, \dots, a_n e_n$, then $\lambda_i(\mathfrak{L}) = a_i$ for every $i$.
2. (Successive minima and $\mathbb{Z}$-bases) Let $h = \frac{1}{2}(e_1 + \cdots + e_n)$ and $\mathfrak{L} = \mathbb{Z}^n \cup \{x + h : x \in \mathbb{Z}^n\}$.
   - (i) $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$ with $\operatorname{covol}(\mathfrak{L}) = \frac{1}{2}$, and $e_1, \dots, e_{n-1}, h$ is a $\mathbb{Z}$-basis of it.
   - (ii) If $n \ge 4$, then $\lambda_i(\mathfrak{L}) = 1$ for every $i$.
   - (iii) If $n = 4$, then $e_1, e_2, e_3, h$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$ consisting of vectors of norm $1$.
   - (iv) If $n \ge 5$, then the only elements of $\mathfrak{L}$ of norm $1$ are $e_1, -e_1, \dots, e_n, -e_n$, and there is no $\mathbb{Z}$-basis $b_1, \dots, b_n$ of $\mathfrak{L}$ with $\lVert b_i \rVert = \lambda_i(\mathfrak{L})$ for every $i$.
3. (Equality in the second theorem) Write $\lambda_i = \lambda_i(K, \mathbb{Z}^n)$.
   - (i) If $0 < c_1, \dots, c_n$ and $K = \{x \in \mathbb{R}^n : |x_k| \le c_k \text{ for every } k\}$, then $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) = 2^n$.
   - (ii) If $K = \{x \in \mathbb{R}^n : |x_1| + \cdots + |x_n| \le 1\}$, then $\lambda_i = 1$ for every $i$ and $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) = \dfrac{2^n}{n!}$.
:::

## 직관

연속 최소를 구할 때는 두 가지를 보입니다. 그 크기에서 일차독립인 격자점 $i$개를 실제로 보여 주고, 더 작은 크기의 격자점은 모두 $i - 1$차원 부분공간에 들어 있음을 확인합니다. (1)과 (3)의 증명이 모두 이 꼴입니다.

(2)는 연속 최소가 $\mathbb{Z}$-기저의 길이가 아니라는 것을 보여 줍니다. $h$는 정육면체의 한가운데에 놓인 점입니다. 차원이 높아질수록 정육면체의 대각선은 길어지므로, 한가운데의 점은 꼭짓점에서 점점 멀어집니다. $4$차원에서는 그 거리가 한 변의 길이와 꼭 같고, $5$차원부터는 더 깁니다. 그래서 $5$차원부터 가장 짧은 벡터들은 모두 $\mathbb{Z}^n$ 안에 있어서 한가운데의 점을 만들지 못합니다.

## 증명

:::idea
성분의 크기만 보면 됩니다. (2)에서 $\{x + h\}$에 드는 점의 성분은 모두 $\frac{1}{2}$에 정수를 더한 수이므로 절댓값이 $\frac{1}{2}$ 이상입니다.
:::

:::hint
$\lambda_i \ge t$를 보이려면, 크기가 $t$보다 작은 격자점이 모두 차원이 $i - 1$ 이하인 부분공간에 든다는 것을 보이면 됩니다.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]], "연속 최소 ($n$)"은 [[successive-minima]]의 번호이다. 다음을 거듭 쓴다.

(가) $\mathfrak{L}$이 격자, $K$가 대칭 볼록체, $t > 0$이라 하자. $\lVert x \rVert_K \le t$인 일차독립인 $\mathfrak{L}$의 점 $i$개가 있으면 $\lambda_i(K, \mathfrak{L}) \le t$이다. $\lVert x \rVert_K < t$인 모든 $x \in \mathfrak{L}$이 차원이 $i - 1$ 이하인 한 부분공간에 들면 $\lambda_i(K, \mathfrak{L}) \ge t$이다. 앞은 정의와 연속 최소 (1)의 (iii)이다. 뒤는 $\lambda_i(K, \mathfrak{L}) < t$이면 그 부분공간에 일차독립인 벡터 $i$개가 있게 되어 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 1과 어긋나기 때문이다.

**1의 증명.** $a_1 e_1, \dots, a_i e_i$는 일차독립이고 노름이 $a_i$ 이하이므로 $\lambda_i(\mathfrak{L}) \le a_i$이다. $x = m_1 a_1 e_1 + \cdots + m_n a_n e_n$($m_k \in \mathbb{Z}$)이고 $\lVert x \rVert < a_i$라 하자. $k \ge i$이면 $|m_k| a_k \le \lVert x \rVert < a_i \le a_k$이므로 $m_k = 0$이다. 따라서 $x \in \operatorname{span}(e_1, \dots, e_{i-1})$이고 (가)에 의해 $\lambda_i(\mathfrak{L}) \ge a_i$이다.

**2의 증명.** (i) 열이 $e_1, \dots, e_{n-1}, h$인 행렬은 위삼각행렬이고 대각선 성분이 $1, \dots, 1, \frac{1}{2}$이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 행렬식이 $\frac{1}{2}$이다. 격자 (1)의 (iii)에 의해 이 열들은 여부피가 $\frac{1}{2}$인 격자 $\mathfrak{L}'$의 $\mathbb{Z}$-기저이다. $\mathfrak{L}' = \mathfrak{L}$임을 보이자. $2h = e_1 + \cdots + e_n \in \mathbb{Z}^n$이므로 $\mathfrak{L}'$의 원소 $m_1 e_1 + \cdots + m_{n-1}e_{n-1} + mh$는 $m$이 짝수이면 $\mathbb{Z}^n$에, 홀수이면 $\{x + h : x \in \mathbb{Z}^n\}$에 든다. 거꾸로 $e_n = 2h - e_1 - \cdots - e_{n-1} \in \mathfrak{L}'$이므로 $\mathbb{Z}^n \subseteq \mathfrak{L}'$이고 $h \in \mathfrak{L}'$이므로 $\mathfrak{L} \subseteq \mathfrak{L}'$이다.

(ii)–(iv) $x \in \mathbb{Z}^n$이면 $x + h$의 모든 성분은 정수에 $\frac{1}{2}$을 더한 수이므로 절댓값이 $\frac{1}{2}$ 이상이고, $\lVert x + h \rVert \ge \frac{\sqrt{n}}{2}$이다. $\mathbb{Z}^n$의 $0$이 아닌 점의 노름은 $1$ 이상이고, 노름이 $1$이면 성분의 제곱의 합이 $1$이므로 $e_k$나 $-e_k$의 꼴이다.

$n \ge 4$이면 $\frac{\sqrt{n}}{2} \ge 1$이므로 $\mathfrak{L}$의 $0$이 아닌 점의 노름은 모두 $1$ 이상이다. $e_1, \dots, e_n$은 노름이 $1$이고 일차독립이므로 (가)에 의해 모든 $i$에서 $1 \le \lambda_1(\mathfrak{L}) \le \lambda_i(\mathfrak{L}) \le 1$이다. $n = 4$이면 $\lVert h \rVert = \frac{\sqrt{4}}{2} = 1$이므로 (i)에 의해 (iii)이 성립한다.

$n \ge 5$이면 $\frac{\sqrt{n}}{2} > 1$이므로 노름이 $1$인 $\mathfrak{L}$의 원소는 $\mathbb{Z}^n$에 있고, 위에서 본 $2n$개뿐이다. 이들의 정수 계수 일차결합은 모두 $\mathbb{Z}^n$에 드는데 $h \in \mathfrak{L}$은 $\mathbb{Z}^n$에 들지 않는다. 따라서 노름이 모두 $1$인 원소로 된 $\mathfrak{L}$의 $\mathbb{Z}$-기저는 없다.

**3의 증명.** (i) $K$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자]]의 (3)과 (5)에 의해 콤팩트이고 볼록이며 내부가 공집합이 아니고, 원점에 대해 대칭이다. 부피는 $2^n c_1 \cdots c_n$이다. $x \in tK$인 것은 정확히 모든 $k$에서 $|x_k| \le tc_k$일 때이다. $c_1, \dots, c_n$의 순서를 바꾼 $c_{\sigma(1)} \ge \cdots \ge c_{\sigma(n)}$을 잡고 $t_i = c_{\sigma(i)}^{-1}$로 두면 $t_1 \le \cdots \le t_n$이다. $\lVert e_{\sigma(k)} \rVert_K = t_k$이므로 (가)에 의해 $\lambda_i \le t_i$이다. $x \in \mathbb{Z}^n$이고 $\lVert x \rVert_K < t_i$이면 $k \ge i$일 때 $|x_{\sigma(k)}| \le \lVert x \rVert_K c_{\sigma(k)} < t_i c_{\sigma(i)} = 1$이므로 $x_{\sigma(k)} = 0$이다. 따라서 $x$는 $e_{\sigma(1)}, \dots, e_{\sigma(i-1)}$의 생성에 들고 $\lambda_i \ge t_i$이다. 그러므로 $\lambda_1 \cdots \lambda_n = (c_1 \cdots c_n)^{-1}$이고 부피와의 곱은 $2^n$이다.

(ii) $K$는 [[norm-body|절댓값의 합이 정하는 볼록체]]의 $\mathsf{X}_{n,0}(1)$이다. 그 항목의 (1)의 (ii)에 의해 콤팩트이고 볼록이며 원점에 대해 대칭이고, (1)의 (i)에 의해 반지름이 $\frac{1}{n}$인 공을 품으므로 내부가 공집합이 아니다. 그 항목의 (2)에 의해 $t > 0$일 때 $x \in tK$인 것은 정확히 $|x_1| + \cdots + |x_n| \le t$일 때이므로 $\lVert x \rVert_K = |x_1| + \cdots + |x_n|$이다. $0$이 아닌 정수점에서 이 값은 $1$ 이상이고 $\lVert e_k \rVert_K = 1$이므로 (가)에 의해 모든 $i$에서 $\lambda_i = 1$이다. [[volume-of-norm-body|절댓값의 합이 정하는 볼록체의 부피]]의 (1)에 의해 부피는 $\frac{2^n}{n!}$이다.
:::

## 예시와 반례

:::example[(2)의 격자의 낮은 차원]
$n = 3$이면 $\lVert h \rVert = \frac{\sqrt{3}}{2} < 1$이므로 $\lambda_1(\mathfrak{L}) = \frac{\sqrt{3}}{2}$입니다. $h$, $h - e_1$, $h - e_2$는 일차독립이고 노름이 모두 $\frac{\sqrt{3}}{2}$이므로 세 연속 최소가 모두 $\frac{\sqrt{3}}{2}$입니다. $n = 2$이면 $h$와 $h - e_1$이 서로 수직이고 노름이 $\frac{\sqrt{2}}{2}$이어서 $\mathfrak{L}$은 $45$도 기울어진 정사각 격자입니다.
:::

:::example[둘째 정리의 두 한계 사이]
$\mathbb{Z}^2$과 단위원판에서는 $\lambda_1 = \lambda_2 = 1$이고 넓이가 $\pi$이므로 [[minkowski-second-theorem|민코프스키의 둘째 정리]]의 가운데 값은 $\pi$입니다. 마름모에서는 $2$, 정사각형에서는 $4$입니다. 원판은 마름모를 품고 정사각형에 들어 있으며, 세 도형의 연속 최소는 모두 $1$입니다.
:::

## 확인 질문

:::check[(2)에서 $n \ge 5$일 때 $e_1, \dots, e_n$이 정하는 격자는 $\mathfrak{L}$에서 지표가 얼마인가?]
$\mathbb{Z}^n$의 여부피는 $1$이고 $\mathfrak{L}$의 여부피는 $\frac{1}{2}$이므로 격자의 (2)의 (i)에 의해 지표는 $2$입니다. 연속 최소를 길이로 갖는 일차독립인 벡터들은 $\mathfrak{L}$의 절반만 만들어 냅니다.
:::

:::check[(3)의 (i)에서 $K$를 길쭉하게 만들면 연속 최소는 어떻게 변하는가?]
$c_k$를 키우면 $e_k$ 방향의 배율 $c_k^{-1}$이 작아집니다. 부피는 $c_k$에 비례해 커지고 연속 최소의 곱은 같은 비율로 작아져서 둘의 곱은 그대로입니다.
:::
