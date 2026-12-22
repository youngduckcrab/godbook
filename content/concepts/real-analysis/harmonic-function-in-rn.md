---
title: ℝⁿ 의 조화함수
title_en: Harmonic Functions in Euclidean Space
aliases: [조화함수, 라플라스 방정식, 방사형 조화함수, harmonic function, Laplace equation, radial harmonic function]
kind: definition
field: real-analysis
msc: ["31B05", "35J05"]
level: undergrad
summary: "라플라시안이 모든 점에서 0 인 함수를 조화함수라 한다. 그래디언트의 유량 형식이 닫혔다는 말과 같고, 직선 위에서는 일차식이다. 원점까지의 거리만으로 정해지는 조화함수를 차원마다 모두 찾는다."
requires: [real-number-arithmetic, real-valued-function, interval, square-root-exists, derivative, derivative-and-monotonicity, higher-derivative, natural-logarithm, real-power, matrix, transpose, orthogonal-matrix, standard-basis, standard-inner-product, norm-in-inner-product-space, sum-over-a-finite-set, double-sum-interchange, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, partial-derivative, chain-rule-for-total-derivative, second-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, mean-value-property-of-harmonic-functions, closed-and-exact-forms, vector-fields-and-forms]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "7.1절 Harmonic functions, Definition 7.1.1 (p.165), 라플라시안의 각주 (p.166), 정상 온도를 말하는 첫 문단 (p.165), Definition 7.1.5 뒤의 문단 (p.167), Exercise 7.1.2, Exercise 7.1.4, Exercise 7.1.6 (p.168); 7.2.2 소절 Mean-value property, 첫 문단 (p.177)"
    checked: original
    note: "Definition 7.1.1 은 평면의 열린집합에서 두 번 연속미분가능하고 라플라시안이 0 인 실숫값 함수를 조화함수라 한다. 각주는 라플라시안을 아무 n 의 ℝⁿ 에서도 같은 식으로 정하고 조화함수가 모든 차원에 있다고 적는다. (4)는 7.2.2 소절의 첫 문단이 말하는 것으로, 그 문단은 한 변수의 조화함수가 일차식 Ax + B 라고 한다. Exercise 7.1.4 는 평면에서 정칙함수를 먼저 합성해도 조화함수라는 것을 묻는다. (3)의 (ii)는 닮음만 합성하는 대신 차원에 제한이 없다. 직관이 드는 정상 온도는 7.1절의 첫 문단에도 있다. Exercise 7.1.2 의 b) 의 함수 xy 는 예시 '이차식의 라플라시안'의 x₁x₂ 와 같은 식이다. 원점을 뺀 평면에서 log|z| 가 조화함수라는 것(p.167)은 (5)의 n = 2 인 경우에 든다. Exercise 7.1.6 은 정칙함수의 절댓값의 제곱이 조화함수이면 그 정칙함수가 상수임을 묻고, 반례 '조화함수의 제곱이 조화함수가 아닌 경우'와 같은 종류의 물음이다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, 연습문제 5.4.9, 5.4.10, 5.4.12 의 (b), trench_real_analysis.tex:25414–25424, 25429–25433, 25445–25454"
    checked: original
    note: "극좌표로 쓴 평면의 라플라시안을 연습문제로 묻는다. 각에 따르지 않는 함수이면 그 식은 (5)의 식에서 n = 2 인 것이다. 연습문제 5.4.10 은 a_u = b_v, a_v = −b_u 인 사상 (a, b)를 먼저 합성하면 f_xx + f_yy 에 a_u² + a_v² 이 곱해진다는 것을 묻고, 5.4.12 의 (b)는 (u + v, u − v)를 먼저 합성한 경우를 묻는다. 뒤의 것은 (3)의 (ii)에서 n = 2, λ = √2 인 경우와 같은 식이다."
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Example 10.6.6 (p.132), Exercise 10.6.7 의 a) (p.133)"
    checked: original
    note: "Example 10.6.6 은 평면의 조화함수를 같은 식으로 정의한다. Exercise 10.6.7 의 a) 는 원점까지의 거리의 로그가 조화함수임을 묻고, 이것은 (5)의 n = 2 인 경우에 든다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $U$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. 두 번 연속미분가능과 $\partial_i\partial_i u$는 [[second-partial-derivatives|이계 편도함수]], $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$, 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**조화함수.** 함수 $u : U \to \mathbb{R}$가 $U$ 위의 **조화함수**(harmonic function)라는 것은 정확히 $u$가 두 번 연속미분가능하고 $U$의 모든 점에서
$$
\operatorname{lap} u = \sum_{i=1}^{n} \partial_i\partial_i u = 0
$$
일 때이다.

다음이 성립한다.

1. (평면에서) $n = 2$이면 이 뜻의 조화함수는 [[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]의 조화함수와 같다.
2. (벡터장과 형식으로) $u : U \to \mathbb{R}$가 두 번 연속미분가능하면 다음 셋은 서로 같다.
   - (가) $u$는 $U$ 위의 조화함수이다.
   - (나) $U$의 모든 점에서 $\operatorname{div}(\operatorname{grad} u) = 0$이다.
   - (다) ${\operatorname{fl}_{\operatorname{grad} u}}$는 $U$ 위의 [[closed-and-exact-forms|닫힌 형식]]이다.
3. (새 조화함수 만들기)
   - (i) $u$, $w$가 $U$ 위의 조화함수이고 $\alpha$, $\beta$가 실수이면 $\alpha u + \beta w$는 $U$ 위의 조화함수이다. $U$에 포함되는 열린집합으로 $u$를 제한한 함수도 조화함수이다. $a \in \mathbb{R}^n$이고 $\alpha$가 실수이면 $x$에서의 값이 $\alpha + \langle a, x \rangle$인 함수는 $\mathbb{R}^n$ 위의 조화함수이다.
   - (ii) $Q$가 $n \times n$ [[orthogonal-matrix|직교행렬]], $\lambda$가 실수, $b \in \mathbb{R}^n$이고 $\psi(y) = \lambda Qy + b$라 하자. $V = \{y \in \mathbb{R}^n : \psi(y) \in U\}$는 열린집합이고, $u : U \to \mathbb{R}$가 두 번 연속미분가능하면 $u \circ \psi : V \to \mathbb{R}$도 그러하며 $V$의 모든 점 $y$에서
     $$
     \begin{aligned}
     &\operatorname{lap}(u \circ \psi)(y) \\
     &\quad = \lambda^2(\operatorname{lap} u)(\psi(y))
     \end{aligned}
     $$
     이다. 따라서 $u$가 조화함수이면 $u \circ \psi$도 조화함수이다.
4. ($n = 1$) $I$가 열린구간이고 $U = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$이면, $u : U \to \mathbb{R}$가 조화함수인 것은 정확히 실수 $\alpha$, $\beta$가 있어 모든 $t \in I$에서 $u(te_1) = \alpha + \beta t$일 때이다.
5. (방사형 함수) $\varphi : (0, \infty) \to \mathbb{R}$가 두 번 미분가능하고 $\varphi''$이 연속이며, $x \in \mathbb{R}^n - \{0\}$에서 $u(x) = \varphi(\lVert x \rVert)$라 하자. $u$는 두 번 연속미분가능하고, $\rho = \lVert x \rVert$로 쓰면
   $$
   \begin{aligned}
   \operatorname{grad} u(x) &= \varphi'(\rho)\rho^{-1}x, \\
   \operatorname{lap} u(x) &= \varphi''(\rho) \\
   &\quad + (n - 1)\rho^{-1}\varphi'(\rho)
   \end{aligned}
   $$
   이다. $u$가 조화함수인 것은 정확히 실수 $\alpha$, $\beta$가 있어 모든 $\rho > 0$에서
   $$
   \begin{aligned}
   \varphi(\rho) &= \alpha + \beta\rho^{2-n} & &(n \ne 2), \\
   \varphi(\rho) &= \alpha + \beta\ln\rho & &(n = 2)
   \end{aligned}
   $$
   일 때이다. 특히 $n = 3$이면 $\lVert x \rVert^{-1}$은 $\mathbb{R}^3 - \{0\}$ 위의 조화함수이고 그 그래디언트는 $-\lVert x \rVert^{-3}x$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open. A function $u : U \to \mathbb{R}$ is **harmonic** on $U$ if it is twice continuously differentiable and $\operatorname{lap} u = \sum_{i=1}^{n} \partial_i\partial_i u = 0$ at every point of $U$.

1. (In the plane) For $n = 2$ this is the notion of a harmonic function used for the mean value property on circles.
2. (In terms of vector fields and forms) For a twice continuously differentiable $u$ the following are equivalent: (a) $u$ is harmonic on $U$; (b) $\operatorname{div}(\operatorname{grad} u) = 0$ at every point of $U$; (c) ${\operatorname{fl}_{\operatorname{grad} u}}$ is a closed form on $U$.
3. (New harmonic functions) (i) If $u$, $w$ are harmonic on $U$ and $\alpha$, $\beta$ are real, then $\alpha u + \beta w$ is harmonic on $U$. Restrictions of $u$ to open subsets of $U$ are harmonic. For $a \in \mathbb{R}^n$ and real $\alpha$, the function $\alpha + \langle a, x \rangle$ is harmonic on $\mathbb{R}^n$. (ii) Let $Q$ be an $n \times n$ orthogonal matrix, $\lambda$ real, $b \in \mathbb{R}^n$ and $\psi(y) = \lambda Qy + b$. Then $V = \{y \in \mathbb{R}^n : \psi(y) \in U\}$ is open, and if $u$ is twice continuously differentiable, so is $u \circ \psi$, with $\operatorname{lap}(u \circ \psi)(y) = \lambda^2(\operatorname{lap} u)(\psi(y))$ on $V$. Hence $u \circ \psi$ is harmonic if $u$ is.
4. ($n = 1$) Let $I$ be an open interval and $U = \{te_1 : t \in I\}$. Then $u$ is harmonic if and only if there are real $\alpha$, $\beta$ with $u(te_1) = \alpha + \beta t$ for all $t \in I$.
5. (Radial functions) Let $\varphi : (0, \infty) \to \mathbb{R}$ be twice differentiable with $\varphi''$ continuous, and let $u(x) = \varphi(\lVert x \rVert)$ for $x \in \mathbb{R}^n - \{0\}$. Then $u$ is twice continuously differentiable and, with $\rho = \lVert x \rVert$, $\operatorname{grad} u(x) = \varphi'(\rho)\rho^{-1}x$ and $\operatorname{lap} u(x) = \varphi''(\rho) + (n - 1)\rho^{-1}\varphi'(\rho)$. The function $u$ is harmonic if and only if there are real $\alpha$, $\beta$ such that for all $\rho > 0$ we have $\varphi(\rho) = \alpha + \beta\rho^{2-n}$ (when $n \ne 2$) or $\varphi(\rho) = \alpha + \beta\ln\rho$ (when $n = 2$). In particular, for $n = 3$ the function $\lVert x \rVert^{-1}$ is harmonic on $\mathbb{R}^3 - \{0\}$, with gradient $-\lVert x \rVert^{-3}x$.
:::

## 직관

금속 덩어리의 온도가 더는 변하지 않는 상태를 떠올려 봅시다. 열은 뜨거운 쪽에서 차가운 쪽으로 흐르고, 그 흐름은 온도의 그래디언트를 따라갑니다. 온도가 변하지 않으려면 어느 작은 부분에서도 들어온 열과 나간 열이 같아야 합니다. 곧 그래디언트의 발산이 $0$입니다. (2)의 (나)가 이 말이고, 조화함수는 이런 온도 분포의 모형입니다.

직선 위에서 조화함수는 일차식입니다. 차원이 높아지면 더 많은 함수가 있습니다. 한 방향으로 위로 굽은 만큼 다른 방향으로 아래로 굽으면 되기 때문입니다. $x_1^2 - x_2^2$이 그런 예입니다.

원점에서 재는 거리만으로 정해지는 조화함수는 차원에 따라 모양이 다릅니다. 반지름이 $\rho$인 구면의 넓이는 $\rho^{n-1}$에 비례합니다. 구면을 지나는 흐름의 합이 반지름에 따라 바뀌지 않으려면 흐름의 세기 $\varphi'(\rho)$는 $\rho^{1-n}$에 비례해야 하고, 이것을 적분하면 (5)의 식이 됩니다. 평면에서만 로그가 나오는 것은 $\rho^{-1}$을 적분하기 때문입니다.

## 증명

:::idea
(5)는 $\operatorname{lap} u$에 $\rho^{n-1}$을 곱하면 한 함수의 도함수가 된다는 것을 쓴다. 나머지는 이계 편도함수의 계산이다.
:::

:::hint
- (3)의 (ii): $\partial_j(u \circ \psi)$를 $u$의 편도함수와 $Q$의 성분으로 적고, 한 번 더 미분한 뒤 $j$에 대하여 더한다. $QQ^T = I_n$이 어디에 쓰이는가?
- (5): $\psi(\rho) = \varphi'(\rho)\rho^{-1}$로 두면 $\partial_iu(x) = \psi(\lVert x \rVert)x_i$이다.
- (5): $\rho^{n-1}\varphi'(\rho)$를 미분해 본다.
:::

:::proof
**1의 증명.** 벡터장과 형식: 그래디언트, 컬, 발산의 (8)의 (iii)이다.

**2의 증명.** 같은 항목에서 $\operatorname{lap} u$는 $\operatorname{div}(\operatorname{grad} u)$로 정했으므로 (가)와 (나)는 같은 말이다. $u$가 두 번 연속미분가능하므로 $\operatorname{grad} u$는 연속미분가능한 벡터장이고, [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (7)에 의해 (나)와 (다)가 같다.

**3의 증명.** (i) 두 번 연속미분가능은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)에서 나온다. 이계 편도함수의 (3)에 의해 $\operatorname{lap}(\alpha u + \beta w) = \alpha\operatorname{lap} u + \beta\operatorname{lap} w = 0$이다. 열린 부분집합으로 제한해도 편도함수는 같다([[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)). $x$에서의 값이 $\alpha + \langle a, x \rangle$인 함수의 $i$번째 편도함수는 상수 $a_i$이므로 이계 편도함수는 모두 $0$이다(이계 편도함수의 (4)).

(ii) $\psi$는 모든 자연수 $k$에서 $k$번 연속미분가능하고(k번 연속미분가능한 사상의 규칙의 (1)) 연속이므로 $V$는 열린집합이다. 같은 항목의 (5)에 의해 $u \circ \psi$는 두 번 연속미분가능하다. $D\psi(y)$의 행렬은 $\lambda Q$이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 연속미분가능한 $g : U \to \mathbb{R}$와 $j \in \{1, \dots, n\}$에서
$$
\begin{aligned}
&\partial_j(g \circ \psi)(y) \\
&\quad = \lambda\sum_{i=1}^{n} Q_{i,j}\,\partial_ig(\psi(y))
\end{aligned}
$$
이다. $g = u$에 쓰고, 다시 $g = \partial_iu$에 쓰면
$$
\begin{aligned}
&\partial_j\partial_j(u \circ \psi)(y) \\
&= \lambda^2\sum_{i=1}^{n}\sum_{l=1}^{n} Q_{i,j}Q_{l,j} \\
&\qquad\qquad \cdot \partial_l\partial_iu(\psi(y))
\end{aligned}
$$
이다. $j$에 대하여 더하고 합의 순서를 바꾼다([[double-sum-interchange|이중 합의 순서 바꾸기]]). 직교행렬의 (2)의 (나)에 의해 $\sum_{j=1}^{n} Q_{i,j}Q_{l,j}$는 $QQ^T = I_n$의 $(i, l)$ 성분, 곧 $i = l$이면 $1$이고 $i \ne l$이면 $0$이므로, 남는 것은 $\lambda^2\sum_{i=1}^{n} \partial_i\partial_iu(\psi(y))$이다.

**4의 증명.** $f(t) = u(te_1)$로 정한 $f : I \to \mathbb{R}$를 생각한다. $u$가 조화함수이면 편도함수와 방향 미분계수의 (2)와 이계 편도함수의 (2)에 의해 $f$는 두 번 미분가능하고 $f'(t) = \partial_1u(te_1)$, $f''(t) = \partial_1\partial_1u(te_1) = 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $f'$은 어떤 상수 $\beta$이고, 같은 항목의 (2)에 의해 $f(t) - \beta t$는 상수이다. 거꾸로 $u(te_1) = \alpha + \beta t$이면 $u(x) = \alpha + \langle \beta e_1, x \rangle$이므로 (3)의 (i)에 의해 조화함수이다.

**5의 증명.** $W = \mathbb{R}^n - \{0\}$, $s(x) = \sum_{i=1}^{n} x_i^2$이라 하자. $W$는 열린집합이고 $W$에서 $s > 0$이다. $s$는 좌표 함수의 곱의 합이므로 두 번 연속미분가능하고 $\partial_is(x) = 2x_i$이다. $\lVert x \rVert = \sqrt{s(x)}$이고 [[real-power|양수의 실수 거듭제곱]]의 (3)과 (7)의 (ii)에 의해 $\sqrt{\cdot}$는 $(0, \infty)$에서 두 번 미분가능하고 둘째 도함수가 연속이며 도함수가 $2^{-1}(\sqrt{\cdot})^{-1}$이다. k번 연속미분가능한 사상의 규칙의 (6)에 의해 $\lVert x \rVert$는 $W$에서 두 번 연속미분가능하고 $i$번째 편도함수는 $\lVert x \rVert^{-1}x_i$이다. 같은 (6)을 $\varphi$와 $\lVert x \rVert$에 한 번 더 쓰면 $u$는 두 번 연속미분가능하고
$$
\partial_iu(x) = \varphi'(\rho)\rho^{-1}x_i
$$
이다. $\psi(\tau) = \varphi'(\tau)\tau^{-1}$로 두면 $\psi$는 미분가능하고 도함수 $\psi'(\tau) = \varphi''(\tau)\tau^{-1} - \varphi'(\tau)\tau^{-2}$은 연속이다. (6)과 곱의 미분법에 의해
$$
\partial_i\partial_iu(x) = \psi'(\rho)\rho^{-1}x_i^2 + \psi(\rho)
$$
이다. $i$에 대하여 더하면 $\sum_{i=1}^{n} x_i^2 = \rho^2$이므로
$$
\begin{aligned}
\operatorname{lap} u(x) &= \rho\,\psi'(\rho) + n\,\psi(\rho) \\
&= \varphi''(\rho) + (n - 1)\rho^{-1}\varphi'(\rho)
\end{aligned}
$$
이다.

모든 $\rho > 0$은 $\rho e_1 \in W$의 노름이므로, $u$가 조화함수인 것은 정확히 모든 $\rho > 0$에서 $\varphi''(\rho) + (n - 1)\rho^{-1}\varphi'(\rho) = 0$일 때이다. 양수 $\rho^{n-1}$을 곱하면 왼쪽은 $\rho^{n-1}\varphi'(\rho)$의 도함수이다. 따라서 도함수와 증가·감소의 (1)에 의해 이것은 어떤 실수 $\gamma$가 있어 모든 $\rho > 0$에서 $\varphi'(\rho) = \gamma\rho^{1-n}$이라는 말과 같다. $n \ne 2$이면 $\rho^{2-n}$의 도함수는 $(2 - n)\rho^{1-n}$이고(양수의 실수 거듭제곱의 (7)의 (ii)), $n = 2$이면 $\ln$의 도함수는 $\rho^{-1}$이다([[natural-logarithm|자연로그]]의 (2)). $\beta$를 $n \ne 2$이면 $\gamma(2 - n)^{-1}$, $n = 2$이면 $\gamma$로 두면, 도함수와 증가·감소의 (2)에 의해 $\varphi$는 진술의 식과 같다. 거꾸로 그 식의 도함수는 $\gamma\rho^{1-n}$ 꼴이다. $n = 3$, $\varphi(\rho) = \rho^{-1}$이면 $\varphi'(\rho)\rho^{-1} = -\rho^{-3}$이다.
:::

## 예시와 반례

:::example[이차식의 라플라시안]
$A$가 $(i, j)$ 성분이 $a_{i,j}$인 $n \times n$ 행렬이고 $u(x) = \langle Ax, x \rangle = \sum_{i,j} a_{i,j}x_ix_j$이면 $\partial_i\partial_iu = 2a_{i,i}$이므로 $\operatorname{lap} u$는 대각성분의 합의 $2$배인 상수입니다. 따라서 $u$가 조화함수인 것은 정확히 대각성분의 합이 $0$일 때입니다. $x_1^2 + x_2^2 - 2x_3^2$과 $x_1x_2$는 $\mathbb{R}^3$의 조화함수이고, $\lVert x \rVert^2$의 라플라시안은 $2n$이라 조화함수가 아닙니다.
:::

:::example[4차원의 방사형 조화함수]
$n = 4$이면 (5)에 의해 $\lVert x \rVert^{-2}$이 $\mathbb{R}^4 - \{0\}$ 위의 조화함수입니다. $\varphi(\rho) = \rho^{-2}$에서 $\varphi''(\rho) = 6\rho^{-4}$이고 $3\rho^{-1}\varphi'(\rho) = -6\rho^{-4}$이라 더하면 $0$입니다. $\alpha + \beta\rho^{-2}$에서 $\beta \ne 0$이면 $\rho$가 작아질 때 절댓값이 얼마든지 커집니다. 그래서 이 꼴의 함수 가운데 원점까지 연속으로 넓힐 수 있는 것은 상수함수뿐입니다.
:::

:::counterexample[조화함수의 제곱이 조화함수가 아닌 경우]
$x_1$은 조화함수이지만 $x_1^2$의 라플라시안은 $2$입니다. (3)은 일차결합에 관한 말이고 곱에 관한 말이 아닙니다. 두 번 연속미분가능한 $u$에서 $\operatorname{lap}(u^2) = 2u\operatorname{lap} u + 2\lVert \operatorname{grad} u \rVert^2$이므로, $u$가 조화함수일 때 $u^2$도 조화함수인 것은 정확히 $\operatorname{grad} u = 0$일 때입니다.
:::

:::counterexample[3차원의 식을 평면에 쓴 함수]
$\mathbb{R}^2 - \{0\}$에서 $u(x) = \lVert x \rVert^{-1}$이면 (5)에서 $n = 2$로 두어 $\operatorname{lap} u = 2\rho^{-3} - \rho^{-3} = \rho^{-3}$입니다. 이 값은 어느 점에서도 $0$이 아닙니다. $\lVert x \rVert^{-1}$이 조화함수라는 말에는 차원이 $3$이라는 것이 쓰입니다.
:::

## 확인 질문

:::check[한 좌표만 두 배로 늘여도 조화함수로 남는가?]
그렇지 않을 수 있습니다. $u(x) = x_1^2 - x_2^2$은 $\mathbb{R}^2$의 조화함수이지만 $\psi(x) = (x_1, 2x_2)$를 먼저 하면 $x_1^2 - 4x_2^2$이 되고 라플라시안은 $2 - 8 = -6$입니다. (3)의 (ii)의 $\psi$는 모든 방향을 같은 비로 늘입니다. 그래서 이계 편도함수의 합이 통째로 $\lambda^2$배가 됩니다.
:::

:::check[n = 1 일 때 (5)의 함수는 원점의 양쪽에서 어떤 일차식인가?]
$\varphi(\rho) = \alpha + \beta\rho$이고 $u(te_1) = \alpha + \beta|t|$입니다. $t > 0$에서는 $\alpha + \beta t$, $t < 0$에서는 $\alpha - \beta t$이므로 두 열린구간에서 저마다 (4)의 꼴입니다. $\mathbb{R}^1 - \{0\}$의 조화함수가 모두 이런 것은 아닙니다. 두 구간에서 서로 관계없는 일차식을 잡아도 되기 때문입니다.
:::
