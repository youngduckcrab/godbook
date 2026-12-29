---
title: 쌍대 격자의 연속 최소
title_en: Successive Minima of the Dual Lattice
aliases: [연속 최소와 쌍대 격자, 쌍대 격자의 연속 최소의 아래쪽 한계, successive minima and the dual lattice, transference inequality, transference lower bound]
kind: theorem
field: convex-geometry
msc: ["11H06", "11H50"]
level: undergrad
summary: "격자의 i 번째 연속 최소와 쌍대 격자의 n + 1 − i 번째 연속 최소의 곱은 1 이상이다. 격자와 쌍대 격자가 함께 촘촘할 수는 없다는 뜻이다. 두 격자의 첫째 연속 최소의 곱은 n 이하이다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, nth-root, linear-combination-and-span, linear-independence, dimension-of-subspace, independent-and-spanning-bounds, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, orthogonal-complement, lattice-in-rn, dual-lattice, lattice-examples, successive-minima, minkowski-bound-for-shortest-vector]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절, Lemma(쌍대 격자의 가장 짧은 벡터와 λ_d)와 증명과 그 뒤의 예, chapter04-dual-fourier.tex:225–255"
    checked: original
    note: "(1)에서 i = n 인 경우 λ₁*·λ_d ≥ 1 을 증명한다. 쌍대 격자의 가장 짧은 벡터는 기저 v_1, …, v_d 모두와 직교할 수 없다는 것과 코시–슈바르츠 부등식을 쓴다. 이 항목은 벡터 하나 대신 쌍대 격자의 일차독립인 벡터 n + 1 − i 개에 같은 논법을 쓴다. 뒤의 예는 대각선 성분이 1 과 M 인 격자에서 등호가 성립한다는 것이고, 예시 '직사각 격자에서의 등호'가 이것을 넓힌 것이다. 같은 절의 첫 Example(167–183)의 대각선 성분이 1 과 3 인 격자는 반례 '같은 번호끼리 곱하면'의 격자이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 연습문제 6(b), chapter04-dual-fourier.tex:945–952"
    checked: original
    note: "λ₁·λ₁* ≤ d 를 보이는 문제가 있다. (2)와 같은 부등식이다."
  - ref: peikert-lattices-in-cryptography
    loc: "9강 Properties of the Dual Lattice 소절의 마지막 Claim, src/lec09 - Fourier, Gaussians.tex:145–153"
    checked: original
    note: "(2)와 같은 부등식을 증명한다. 격자와 쌍대 격자에 λ₁ ≤ √n·(행렬식)^{1/n} 을 쓰고 두 행렬식의 곱이 1 이라는 것을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]], 연속 최소 $\lambda_i(\mathfrak{L})$은 [[successive-minima|연속 최소]]의 것이다.

1. (아래쪽 한계) $1 \le i \le n$이면 $\lambda_i(\mathfrak{L})\,\lambda_{n+1-i}(\mathfrak{L}^{*}) \ge 1$이다.
2. (첫째 연속 최소) $\lambda_1(\mathfrak{L})\,\lambda_1(\mathfrak{L}^{*}) \le n$이다.
:::

:::english
$n$ is a natural number and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. The dual lattice $\mathfrak{L}^{*}$ and the successive minima $\lambda_i(\mathfrak{L})$ are as in the corresponding entries.

1. (Lower bound) If $1 \le i \le n$, then $\lambda_i(\mathfrak{L})\,\lambda_{n+1-i}(\mathfrak{L}^{*}) \ge 1$.
2. (First minima) $\lambda_1(\mathfrak{L})\,\lambda_1(\mathfrak{L}^{*}) \le n$.
:::

## 직관

쌍대 격자의 점 $w \ne 0$은 격자를 평행한 층으로 썹니다. $\mathfrak{L}$의 점은 모두 $\langle x, w \rangle$가 정수인 초평면 위에 있고, 이웃한 층의 간격은 $\frac{1}{\lVert w \rVert}$입니다. $w$가 짧으면 층의 간격이 넓습니다. $\langle x, w \rangle \ne 0$인 격자점은 원점을 지나는 층을 벗어나야 하므로 길이가 층의 간격 이상입니다. 그런데 일차독립인 격자점 $n$개를 모으면 그 가운데 적어도 하나는 이 층을 벗어납니다. 따라서 한쪽 격자에 짧은 벡터가 있으면 다른 쪽 격자의 $n$번째 연속 최소는 그만큼 커야 합니다.

번호가 $i$와 $n + 1 - i$로 짝지어지는 까닭은 차원에 있습니다. $i$차원 부분공간과 직교하는 벡터들은 $n - i$차원만 차지하므로, 일차독립인 $n + 1 - i$개의 벡터가 모두 거기에 들어갈 수는 없습니다.

## 증명

:::idea
$\mathfrak{L}$에서 $i$개, $\mathfrak{L}^{*}$에서 $n + 1 - i$개의 짧은 벡터를 잡으면 서로 직교하지 않는 짝이 있습니다. 그 내적은 $0$이 아닌 정수입니다.
:::

:::hint
$0$이 아닌 정수의 절댓값은 $1$ 이상입니다. 코시–슈바르츠 부등식을 쓰십시오.
:::

:::proof
**1의 증명.** [[successive-minima|연속 최소]]의 (3)의 (i)과 (1)의 (v)에 의해, $\mathfrak{L}$의 일차독립인 열 $v_1, \dots, v_n$과 $\mathfrak{L}^{*}$의 일차독립인 열 $w_1, \dots, w_n$이 있어 모든 $k$에서 $\lVert v_k \rVert = \lambda_k(\mathfrak{L})$, $\lVert w_k \rVert = \lambda_k(\mathfrak{L}^{*})$이다. $E = \operatorname{span}(v_1, \dots, v_i)$라 하면 $\dim E = i$이고 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $\dim E^{\perp} = n - i$이다. [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 1에 의해 $w_1, \dots, w_{n+1-i}$가 모두 $E^{\perp}$에 들 수는 없다. 따라서 직교 여공간의 (1)에 의해 $\langle v_a, w_b \rangle \ne 0$인 $a \in \{1, \dots, i\}$와 $b \in \{1, \dots, n + 1 - i\}$가 있다. 쌍대 격자의 정의에 의해 $\langle v_a, w_b \rangle$는 정수이므로 절댓값이 $1$ 이상이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 연속 최소의 (2)의 (i)에 의해
$$
\begin{aligned}
1 &\le |\langle v_a, w_b \rangle| \le \lVert v_a \rVert \lVert w_b \rVert \\
&= \lambda_a(\mathfrak{L})\,\lambda_b(\mathfrak{L}^{*}) \\
&\le \lambda_i(\mathfrak{L})\,\lambda_{n+1-i}(\mathfrak{L}^{*})
\end{aligned}
$$
이다.

**2의 증명.** [[minkowski-bound-for-shortest-vector|격자의 가장 짧은 벡터의 한계]]의 (2)를 두 격자에 쓰고 [[nth-root|n제곱근]]의 (4)와 쌍대 격자의 (2)를 쓰면
$$
\begin{aligned}
&\lambda_1(\mathfrak{L})\,\lambda_1(\mathfrak{L}^{*}) \\
&\quad \le n\,\sqrt[n]{\operatorname{covol}(\mathfrak{L})\operatorname{covol}(\mathfrak{L}^{*})} \\
&\quad = n
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[직사각 격자에서의 등호]
$0 < a_1 \le \cdots \le a_n$이고 $\mathfrak{L}$이 $a_1 e_1, \dots, a_n e_n$이 정하는 격자이면 $\lambda_i(\mathfrak{L}) = a_i$입니다. $\mathfrak{L}^{*}$는 $a_1^{-1}e_1, \dots, a_n^{-1}e_n$이 정하고 크기의 순서가 뒤집히므로 $\lambda_{n+1-i}(\mathfrak{L}^{*}) = a_i^{-1}$입니다. 모든 $i$에서 (1)의 등호가 성립합니다.
:::

:::example[육각 격자]
$L$이 $\mathbb{R}^2$의 육각 격자이고 가장 짧은 벡터의 노름이 $c$이면 $\lambda_1(L) = \lambda_2(L) = c$이고, [[lattice-examples|격자의 예]]의 (3)에 의해 $L^{*}$도 육각 격자이며 $\lambda_1(L^{*}) = \lambda_2(L^{*}) = \frac{2}{\sqrt{3}\,c}$입니다. 곱은 $\frac{2}{\sqrt{3}} \approx 1.155$로 (1)의 $1$과 (2)의 $2$ 사이에 있습니다.
:::

:::counterexample[같은 번호끼리 곱하면]
$\lambda_i(\mathfrak{L})\,\lambda_i(\mathfrak{L}^{*}) \ge 1$은 거짓일 수 있습니다. $e_1$과 $3e_2$가 정하는 격자에서 $\lambda_1(\mathfrak{L}) = 1$이고 $\lambda_1(\mathfrak{L}^{*}) = \frac{1}{3}$이므로 곱은 $\frac{1}{3}$입니다. (1)이 말하는 것은 $\lambda_1(\mathfrak{L})\,\lambda_2(\mathfrak{L}^{*}) = 1$과 $\lambda_2(\mathfrak{L})\,\lambda_1(\mathfrak{L}^{*}) = 1$입니다.
:::

## 확인 질문

:::check[$\mathfrak{L}^{*} = \mathfrak{L}$이면 (1)에서 무엇을 얻는가?]
$\lambda_i(\mathfrak{L})\,\lambda_{n+1-i}(\mathfrak{L}) \ge 1$입니다. 특히 $n$이 홀수이면 가운데 번호 $i = \frac{n+1}{2}$에서 $\lambda_i(\mathfrak{L}) \ge 1$입니다.
:::

:::check[(1)에서 $\lambda_n(\mathfrak{L}) \ge \frac{1}{n}\lambda_1(\mathfrak{L})$을 얻을 수 있는가? 이것은 새로운 정보인가?]
$i = n$일 때의 (1)은 $\lambda_n(\mathfrak{L}) \ge \lambda_1(\mathfrak{L}^{*})^{-1}$이고 (2)는 $\lambda_1(\mathfrak{L}^{*})^{-1} \ge \frac{1}{n}\lambda_1(\mathfrak{L})$이므로 얻을 수 있습니다. 그러나 정의에서 이미 $\lambda_n(\mathfrak{L}) \ge \lambda_1(\mathfrak{L})$이므로 새로운 정보는 아닙니다.
:::
