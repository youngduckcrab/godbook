---
title: 전미분의 예
title_en: Examples of Total Derivatives
aliases: [노름의 제곱의 전미분, 내적의 전미분, 노름은 원점에서 미분가능하지 않다, examples of total derivatives]
kind: proposition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝⁿ 위의 노름의 제곱 ‖x‖² 의 전미분은 h 를 2⟨p, h⟩ 로 보내고, 두 벡터를 이어 붙인 점에서의 내적 ⟨x, y⟩ 의 전미분은 h ⌢ k 를 ⟨q, h⟩ + ⟨p, k⟩ 로 보낸다. 노름 ‖x‖ 은 원점에서 전미분가능하지 않다. 미분가능한 사상 f 에 대해 ‖f(x)‖² 의 전미분은 h 를 2⟨f(p), Df(p)h⟩ 로 보낸다."
requires: [order-properties-of-reals, absolute-value, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, rn-identifications-and-concatenation, open-set-in-metric-space, operator-norm-examples, total-derivative, differentiation-rules-in-rn, chain-rule-for-total-derivative]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.2절 8.2.1소절 Norms, 점곱의 정의와 그 뒤 문단 (p.20); 8.3절 8.3.5소절 연습문제 8.3.2 (p.43), 8.3.12 (p.45)"
    checked: original
    note: "(3)은 출처 연습문제 8.3.2(p.43: √(x² + y²) 로 정한 f : ℝ² → ℝ 가 원점에서 미분가능하지 않음을 보여라)를 일반 ℝⁿ 에서 진술하고 증명한 것이다. (2)의 사상은 출처(p.20)가 점곱을 정의하고 'it is bilinear' 라고 적는 그 사상을 이어 붙인 벡터 위의 함수로 본 것이다. (4)는 출처 연습문제 8.3.12(p.45: 모든 t 에서 ‖f(t)‖ = 1 이면 f′(t) · f(t) = 0)가 곡선에서 쓰는 ‖f‖² 의 미분과 같은 계산을 열린집합 위의 사상에 대해 진술한 것이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, 연습문제 5.3.1 (c), 5.3.3 (d), 5.3.16 (c), 5.3.18 (d), trench_real_analysis.tex:23708–23756, 23874–23882, 23891–23905"
    checked: original
    note: "(1)은 출처 연습문제 5.3.16 (c)(tex:23882: |X|² 이 모든 점에서 미분가능함을 정의로 보여라)와 같은 발상이다. 출처 연습문제 5.3.1 (c)(|X|² 의 방향 미분), 5.3.3 (d)(|X|⁴ 의 방향 미분), 5.3.18 (d)(|X|^{2r} 의 미분형식)도 노름의 거듭제곱을 미분한다. (4)는 이 가운데 |X|^{2r} 꼴과 달리 사상 f 와의 합성으로 진술한다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(특수형의 정의역 r = ρ(‖v‖ + 1)⁻¹ 의 경계 v = 0 대입, 뒤 단원 경로 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$, $m$은 자연수이다. $\mathbb{R}^n$ 등에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 미분가능, 전미분, 실숫값 함수의 미분가능과 그 벡터([[total-derivative|전미분]]의 (5)의 (ii))는 [[total-derivative|전미분]]의 것이고, 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이다.

1. (노름의 제곱) $x$에서의 값이 $\lVert x \rVert^2$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 모든 점 $p$에서 미분가능하고 그 벡터는 $2p$이다. 곧 모든 $h$에서 그 함수에 $e_1$을 곱한 사상의 전미분은 $h$를 $2\langle p, h \rangle e_1$로 보낸다.
2. (내적) $\mathbb{R}^{2n}$의 모든 원소는 $x, y \in \mathbb{R}^n$에 대하여 정확히 한 가지 방법으로 $x \frown y$로 쓰이고, $x \frown y$에서의 값이 $\langle x, y \rangle$인 함수 $\beta : \mathbb{R}^{2n} \to \mathbb{R}$가 있다. $\beta$는 모든 점 $p \frown q$에서 미분가능하고 그 벡터는 $q \frown p$이다. 곧 모든 $h, k \in \mathbb{R}^n$에서 그 벡터와 $h \frown k$의 내적은 $\langle q, h \rangle + \langle p, k \rangle$이다.
3. (노름) $x$에서의 값이 $\lVert x \rVert$인 함수 $\mathbb{R}^n \to \mathbb{R}$는 원점 $0_{\mathbb{R}^n}$에서 미분가능하지 않다.
4. (사상의 값의 노름의 제곱) $U$가 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^m$이 $p \in U$에서 미분가능하면, $x$에서의 값이 $\lVert f(x) \rVert^2$인 함수 $U \to \mathbb{R}$는 $p$에서 미분가능하고, 그 벡터 $b$는 모든 $h \in \mathbb{R}^n$에서 $\langle b, h \rangle = 2\langle f(p), Df(p)h \rangle$를 만족한다.
:::

:::english
Let $n$ and $m$ be natural numbers. Give $\mathbb{R}^n$ and the other spaces the standard inner product, its norm $\lVert \cdot \rVert$ and the euclidean metric. Differentiability, the total derivative, and differentiability of a real-valued function together with its vector ((5)(ii) of the total derivative entry) are as in the total derivative entry, and the concatenation $x \frown y$ is as before.

1. (Square of the norm) The function $\mathbb{R}^n \to \mathbb{R}$ whose value at $x$ is $\lVert x \rVert^2$ is differentiable at every point $p$, and its vector is $2p$. That is, the total derivative of that function times $e_1$ sends $h$ to $2\langle p, h \rangle e_1$.
2. (Inner product) Every element of $\mathbb{R}^{2n}$ can be written as $x \frown y$ with $x, y \in \mathbb{R}^n$ in exactly one way, and there is a function $\beta : \mathbb{R}^{2n} \to \mathbb{R}$ whose value at $x \frown y$ is $\langle x, y \rangle$. $\beta$ is differentiable at every point $p \frown q$, and its vector is $q \frown p$. That is, for all $h, k \in \mathbb{R}^n$ the inner product of that vector with $h \frown k$ is $\langle q, h \rangle + \langle p, k \rangle$.
3. (The norm) The function $\mathbb{R}^n \to \mathbb{R}$ whose value at $x$ is $\lVert x \rVert$ is not differentiable at the origin $0_{\mathbb{R}^n}$.
4. (Square of the norm of a map) If $U$ is an open subset of $\mathbb{R}^n$ and $f : U \to \mathbb{R}^m$ is differentiable at $p \in U$, then the function $U \to \mathbb{R}$ whose value at $x$ is $\lVert f(x) \rVert^2$ is differentiable at $p$, and its vector $b$ satisfies $\langle b, h \rangle = 2\langle f(p), Df(p)h \rangle$ for all $h \in \mathbb{R}^n$.
:::

## 직관

해석학 입문에서 $x^2$의 미분계수가 $2x$인 것처럼, 노름의 제곱 $\lVert x \rVert^2 = \langle x, x \rangle$의 전미분은 $h$를 $2\langle p, h \rangle$로 보냅니다. 내적은 두 자리 각각에 대해 선형이어서, 두 자리가 모두 조금 움직일 때의 변화는 "한 자리씩 움직인 변화의 합"에 두 변화의 내적 $\langle h, k \rangle$를 더한 것이고, 마지막 항은 움직인 거리의 제곱만큼 작습니다. 그래서 그 합이 전미분입니다.

노름 자체는 원점에서 뾰족합니다. 원점을 지나는 직선 위에서 보면 $\lVert te_1 \rVert = |t|$이어서, 해석학 입문의 $|t|$처럼 양쪽에서 기울기가 $1$과 $-1$로 다릅니다. 제곱하면 그 뾰족함이 사라져 미분가능해집니다.

## 증명

:::idea
(1), (2)는 오차를 직접 계산하면 $\lVert h \rVert^2$, $\langle h, k \rangle$이 남고, 이것은 움직인 거리의 제곱 이하이다. (3)은 직선 위의 두 방향을 넣어 벡터의 첫째 성분에 모순되는 두 부등식을 얻는다. (4)는 (1)과 연쇄법칙이다.
:::

:::hint
$\lVert p + h \rVert^2 = \lVert p \rVert^2 + 2\langle p, h \rangle + \lVert h \rVert^2$입니다.
:::

:::hint
(3)에서 벡터가 $c$라면 $h = te_1$과 $h = -te_1$에서 $|t - tc_1|$과 $|t + tc_1|$을 봅니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "절댓값 (n)"은 [[absolute-value|절댓값]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호, "이어 붙이기"는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)이다. $\mathbb{R}^n$은 [[open-set-in-metric-space|열린집합]]의 (1)에 의해 열린집합이다.

**(1).** $p, h \in \mathbb{R}^n$이면 노름 (5)에 의해 $\lVert p + h \rVert^2 - \lVert p \rVert^2 - \langle 2p, h \rangle = \lVert h \rVert^2$이다([[inner-product-space|내적과 내적공간]]의 조건 (ii)). $\varepsilon > 0$에 대하여 $\delta = \varepsilon$으로 두면 $\lVert h \rVert < \delta$에서 순서 (4)의 (iii)에 의해 $\lVert h \rVert^2 = \lVert h \rVert\lVert h \rVert \le \varepsilon\lVert h \rVert$이다. 전미분 (5)의 (ii)에 의해 이 함수는 $p$에서 미분가능하고 그 벡터는 $2p$이다.

**(2).** 앞 문장은 이어 붙이기의 (i)이고, 그래서 [[standard-inner-product|표준내적]]의 값으로 $\beta$가 정해진다. $p \frown q$와 $w = h \frown k$에 대하여, 이어 붙이기의 (ii)에 의해 $p \frown q + w = (p + h) \frown (q + k)$이고, 내적의 조건 (i), (ii)에 의해

$$
\begin{aligned}
&\langle p + h, q + k \rangle - \langle p, q \rangle \\
&\quad - \langle q, h \rangle - \langle p, k \rangle = \langle h, k \rangle
\end{aligned}
$$

이다. 이어 붙이기의 (iii)에 의해 $\langle q \frown p, h \frown k \rangle = \langle q, h \rangle + \langle p, k \rangle$이므로 위의 왼쪽은 $\beta(p \frown q + w) - \beta(p \frown q) - \langle q \frown p, w \rangle$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)와 이어 붙이기의 (iii)의 $\lVert h \rVert \le \lVert w \rVert$, $\lVert k \rVert \le \lVert w \rVert$에 의해 $|\langle h, k \rangle| \le \lVert h \rVert\lVert k \rVert \le \lVert w \rVert\lVert w \rVert$이다(순서 (11)의 (i)). $\delta = \varepsilon$이면 $\lVert w \rVert < \delta$에서 이것은 $\varepsilon\lVert w \rVert$ 이하이다. $\mathbb{R}^{2n}$의 모든 $w$는 이어 붙이기의 (i)에 의해 $h \frown k$ 꼴이므로, 전미분 (5)의 (ii)에 의해 $\beta$는 $p \frown q$에서 미분가능하고 그 벡터는 $q \frown p$이다.

**(3).** 이 함수를 $\nu$라 하고 원점에서 미분가능하다고 하자. 전미분 (5)의 (ii)의 벡터 $c$와, 그 조건을 $\varepsilon = \tfrac{1}{2}$에 쓴 $\delta$가 있다. $t = \delta/2$로 두면 $0 < t < \delta$이다(순서 (8)). 노름 (3), (8)과 절댓값 (1), (3)에 의해 $\lVert te_1 \rVert = \lVert -te_1 \rVert = t$이고, 표준내적의 (2)에 의해 $\langle c, \pm te_1 \rangle = \pm tc_1$이다. 그래서

$$
\begin{aligned}
|t - tc_1| &\le \tfrac{1}{2}t, \\
|t + tc_1| &\le \tfrac{1}{2}t
\end{aligned}
$$

이다. 절댓값 (4)에 의해 왼쪽은 $t|1 - c_1|$, $t|1 + c_1|$이고 $0 < t$이므로 순서 (6)의 (iv)에 의해 $|1 - c_1| \le \tfrac{1}{2}$, $|1 + c_1| \le \tfrac{1}{2}$이다. 절댓값 (6)과 순서 (2)의 (iii)에 의해 $2 = (1 - c_1) + (1 + c_1) \le |1 - c_1| + |1 + c_1| \le 1$인데, 이것은 $1 < 2$와 어긋난다(순서 (1)의 (i)). 따라서 $\nu$는 원점에서 미분가능하지 않다.

**(4).** (1)의 함수를 $\mathbb{R}^m$ 위에서 $\sigma$라 하면 $\sigma$는 $f(p)$에서 미분가능하고 그 벡터는 $2f(p)$이다. 모든 $x \in U$에서 $f(x) \in \mathbb{R}^m$이고 $\mathbb{R}^m$은 열린집합이므로, [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $\sigma \circ f$, 곧 $x$에서의 값이 $\lVert f(x) \rVert^2$인 함수는 $p$에서 미분가능하고 그 벡터 $b$는 모든 $h$에서 $\langle b, h \rangle = \langle 2f(p), Df(p)h \rangle = 2\langle f(p), Df(p)h \rangle$를 만족한다(내적의 조건 (ii)).
:::

## 예시와 반례

:::example[성분이 곱인 사상의 값의 노름의 제곱]
$f(x) = (x_1, x_1x_2)$인 $f : \mathbb{R}^2 \to \mathbb{R}^2$는 [[differentiation-rules-in-rn|전미분의 규칙]]의 (2), (4)에 의해 미분가능하고, $p = (1, 1)$에서 $[Df(p)]$의 행은 $(1, 0)$과 $(1, 1)$이므로 $Df(p)h = (h_1, h_1 + h_2)$입니다. $f(p) = (1, 1)$이므로 (4)에 의해 $\lVert f(x) \rVert^2$의 $p$에서의 벡터 $b$는 모든 $h$에서

$$
\begin{aligned}
\langle b, h \rangle &= 2\bigl(h_1 + (h_1 + h_2)\bigr) \\
&= 4h_1 + 2h_2
\end{aligned}
$$

를 만족하고, 그래서 $b = (4, 2)$입니다. 직접 쓰면 $\lVert f(x) \rVert^2 = x_1x_1 + x_1x_1x_2x_2$이고, 같은 규칙으로 구한 벡터 $(2x_1 + 2x_1x_2x_2,\ 2x_1x_1x_2)$에 $p$를 넣어도 $(4, 2)$입니다.
:::

:::counterexample[내적은 선형사상이 아니다]
$\beta(e_1 \frown e_1) = \langle e_1, e_1 \rangle = 1$이지만 $\beta(2(e_1 \frown e_1)) = \beta((2e_1) \frown (2e_1)) = 4$입니다. $4 \ne 2 \cdot 1$이므로 $\beta$는 선형사상이 아니고, (2)의 벡터 $q \frown p$도 점마다 다릅니다. 예를 들어 $e_1 \frown e_1$에서는 $e_1 \frown e_1$이고 $(2e_1) \frown (2e_1)$에서는 $(2e_1) \frown (2e_1)$입니다. 그래서 $\beta$의 전미분은 [[total-derivative|전미분]]의 (3)의 아핀 사상처럼 모든 점에서 같은 선형사상이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$에서 $\lVert x \rVert^2$의 $(1, 2, 2)$에서의 벡터와 그 노름은?]
(1)에 의해 벡터는 $2(1, 2, 2) = (2, 4, 4)$이고, 그 노름은 $\sqrt{4 + 16 + 16} = 6$입니다. [[operator-norm-examples|연산자 노름의 예]]의 (3)에 의해 $h$를 $\langle (2, 4, 4), h \rangle e_1$로 보내는 전미분의 연산자 노름도 $6$입니다.
:::

:::check[$\beta$의 벡터를 $p \frown p$ 꼴의 점에서 구하면?]
(2)에 의해 $q = p$이므로 벡터는 $p \frown p$입니다. 곧 그 벡터와 $h \frown k$의 내적은 $\langle p, h \rangle + \langle p, k \rangle = \langle p, h + k \rangle$입니다.
:::
