---
title: 이계 편도함수
title_en: Second-Order Partial Derivatives
aliases: [이계 편미분, 혼합 편도함수, 두 번 연속미분가능, 두 번 연속미분가능한 함수, C² 함수 (다변수), second partial derivative, mixed partial derivative, twice continuously differentiable]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 U 위의 실숫값 함수 g 의 ℓ번째 편도함수가 p 를 품는 열린집합의 모든 점에서 있을 때, 그 편도함수의 m번째 편도함수를 이계 편도함수 ∂ₘ∂ℓg(p) 로 쓴다(ℓ번째 변수로 먼저 편미분한다). 모든 편도함수와 이계 편도함수가 U 위에서 있고 g 와 함께 연속이면 g 를 두 번 연속미분가능하다고 한다. 이 값이 고른 열린집합에 무관하다는 것, 선 위의 함수의 미분, 합과 상수배, 편도함수가 상수일 때를 증명한다.
requires: [real-number-arithmetic, interval, derivative, open-ball, open-set-in-metric-space, metric-space-examples, continuous-map, euclidean-metric-on-rn, continuity-of-maps-into-rn, partial-derivative]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.6절 Higher order derivatives, 첫 부분과 Definition 8.6.1 (p.60)"
    checked: original
    note: "출처(p.60)는 열린집합 U ⊂ ℝⁿ 위의 f : U → ℝ 에서 ∂f/∂x_ℓ 이 U 의 모든 점에 있으면 그 함수의 x_m 에 대한 편도함수를 ∂²f/∂x_m∂x_ℓ 로 쓰고, 기호 f_{x_ℓ x_m} 은 미분의 순서를 바꿔 적는다고 경고한다. Definition 8.6.1(p.60)은 k계까지의 모든 편도함수가 있고 연속인 함수를 C^k 함수라 한다. 이 항목의 ∂_m∂_ℓ g 는 출처의 ∂²f/∂x_m∂x_ℓ 과 같은 순서이고, ∂_ℓ g 가 U 전체가 아니라 p 를 품는 열린집합 V 위에서만 있어도 정의하며, 그 값이 V 에 무관하다는 것을 (1)로 증명한다. '두 번 연속미분가능'은 출처의 C² 함수(두 계까지의 모든 편도함수가 있고 연속)와 같은 조건에 g 자신의 연속을 더한 것이다. 출처 Definition 8.6.1 은 g 자신이 연속인지를 따로 적지 않는다. 출처는 C² 라는 기호를 쓰지만 이 항목은 기호를 두지 않는다. 출처는 세 번 이상의 편도함수와 C^k 도 정의하지만 이 항목은 두 번까지만 둔다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, 고계 편도함수의 기호 문단과 Example 5.3.3, trench_real_analysis.tex:22657–22700; Theorem 5.3.4, tex:22861–22890; 연습문제 5.3.6, tex:23771–23772"
    checked: original
    note: "출처(tex:22657–22677)는 f_{x_i} 가 집합 D 의 모든 점에 있을 때 그 함수의 x_j 에 대한 편도함수를 ∂²f/∂x_j∂x_i = f_{x_i x_j} 로 쓰고 r계 편도함수를 같은 꼴로 정한다. 출처의 f_{x_i x_j} 는 이 항목의 ∂_j∂_i f 이다. 출처 Theorem 5.3.4(tex:22861)는 'f and all its partial derivatives of order ≤ r are continuous' 라는 가정을 쓰고, 이 항목의 '두 번 연속미분가능'은 그 r = 2 인 가정과 같은 꼴이다. 예시 'x₁x₁x₂ 의 이계 편도함수'는 출처 Example 5.3.3(tex:22679: 3x²y³ + xy 의 모든 이계 편도함수를 계산한다)과 같은 발상이고, 출처 연습문제 5.3.6(다항식 x² + 3xyz + 2xy 등의 모든 이계 편도함수)과 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(반례의 두 혼합 편도함수 값 0, 1 을 손으로 다시 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 편도함수 $\partial_j g$, "$\partial_j g(p)$가 있다", 방향 미분계수와 그 성질의 번호는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$의 부분집합에는 부분공간 거리([[metric-space-examples]]의 (1), (3))를 준다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합, $g : U \to \mathbb{R}$는 함수, $\ell, m \in \{1, \dots, n\}$이다.

**이계 편도함수.** $V \subseteq U$가 열린집합이고 $V$의 모든 점에서 $\partial_\ell g$가 있다고 하자. 그러면 편도함수 $\partial_\ell g : V \to \mathbb{R}$가 있다. $p \in V$에서 이 함수의 $m$번째 편도함수 $\partial_m(\partial_\ell g)(p)$가 있으면 그것을 $\partial_m \partial_\ell g(p)$로 쓰고 $g$의 $p$에서의 **이계 편도함수**(second-order partial derivative)라 한다. 먼저 $\ell$번째 변수로, 다음에 $m$번째 변수로 편미분한 것이고, 기호는 $g$에 가까운 $\partial_\ell$부터 적용한다. 아래 (1)에 의해 이 수는 $V$를 어떻게 잡든 같다. "$\partial_m \partial_\ell g(p)$가 있다"는 그런 $V$가 있고 이 편도함수가 있다는 뜻이며, $\partial_\ell g$가 $p$를 품는 어떤 열린집합의 모든 점에서 있지 않으면 이 기호를 쓰지 않는다. $\ell \ne m$인 $\partial_m \partial_\ell g(p)$를 **혼합 편도함수**(mixed partial derivative)라 한다. $A \subseteq U$의 모든 점에서 $\partial_m \partial_\ell g$가 있으면, $x \in A$에서의 값이 $\partial_m \partial_\ell g(x)$인 함수 $\partial_m \partial_\ell g : A \to \mathbb{R}$를 생각한다.

**두 번 연속미분가능.** $g$가 $U$ 위에서 **두 번 연속미분가능하다**(twice continuously differentiable)는 것은 정확히 모든 $\ell, m \in \{1, \dots, n\}$에서 $\partial_\ell g$와 $\partial_m \partial_\ell g$가 $U$의 모든 점에서 있고, $g$와 모든 $\partial_\ell g : U \to \mathbb{R}$, 모든 $\partial_m \partial_\ell g : U \to \mathbb{R}$가 연속일 때이다.

다음이 성립한다.

1. (고른 열린집합에 무관하다) $V$, $V'$이 $U$에 포함된 열린집합이고 $V$와 $V'$의 모든 점에서 $\partial_\ell g$가 있으며 $p \in V$, $p \in V'$이라 하자. 함수 $\partial_\ell g : V \to \mathbb{R}$의 $m$번째 편도함수가 $p$에서 있는 것은 정확히 함수 $\partial_\ell g : V' \to \mathbb{R}$의 그것이 $p$에서 있을 때이고, 이때 둘은 같다.
2. (선 위의 함수의 미분) $V \subseteq U$가 열린집합이고 $V$의 모든 점에서 $\partial_\ell g$가 있다고 하자. $a \in \mathbb{R}^n$이고 $I$가 구간이며 모든 $\tau \in I$에서 $a + \tau e_m \in V$라 하자. $\psi(\tau) = \partial_\ell g(a + \tau e_m)$로 정한 실함수 $\psi : I \to \mathbb{R}$와 $\tau_0 \in I$에 대하여, $\partial_m \partial_\ell g(a + \tau_0 e_m)$가 있으면 $\psi$는 $\tau_0$에서 미분가능하고 $\psi'(\tau_0) = \partial_m \partial_\ell g(a + \tau_0 e_m)$이다.
3. (합과 상수배) $h : U \to \mathbb{R}$이고 $c$가 실수이며, $V \subseteq U$가 열린집합이고 $V$의 모든 점에서 $\partial_\ell g$와 $\partial_\ell h$가 있다고 하자. 그러면 $V$의 모든 점에서 $\partial_\ell (g + h)$와 $\partial_\ell (cg)$가 있다. $p \in V$에서 $\partial_m \partial_\ell g(p)$와 $\partial_m \partial_\ell h(p)$가 있으면
   $$
   \begin{aligned}
   \partial_m \partial_\ell (g + h)(p) &= \partial_m \partial_\ell g(p) \\
   &\quad + \partial_m \partial_\ell h(p), \\
   \partial_m \partial_\ell (cg)(p) &= c\,\partial_m \partial_\ell g(p)
   \end{aligned}
   $$
   이다. 여기서 $g + h$와 $cg$는 [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 함수이다.
4. (편도함수가 상수일 때) $V \subseteq U$가 열린집합이고 $V$의 모든 점에서 $\partial_\ell g$가 있으며 함수 $\partial_\ell g : V \to \mathbb{R}$가 상수함수이면, 모든 $m \in \{1, \dots, n\}$과 모든 $x \in V$에서 $\partial_m \partial_\ell g(x) = 0$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the euclidean metric. Open sets are as in the entry on open sets in metric spaces, and partial derivatives $\partial_j g$, "$\partial_j g(p)$ exists", directional derivatives and the numbering of their properties are as in the entry on partial derivatives and directional derivatives. Continuity is as in the entry on continuous maps between topological spaces, $\mathbb{R}$ carries the standard metric, and subsets of $\mathbb{R}^n$ carry the subspace metric ((1), (3) of the entry on examples of metric spaces). Below, $U$ is an open subset of $\mathbb{R}^n$, $g : U \to \mathbb{R}$ is a function, and $\ell, m \in \{1, \dots, n\}$.

**Second-order partial derivatives.** Let $V \subseteq U$ be open and suppose $\partial_\ell g$ exists at every point of $V$. Then there is the partial derivative $\partial_\ell g : V \to \mathbb{R}$. If the $m$th partial derivative $\partial_m(\partial_\ell g)(p)$ of this function exists at $p \in V$, it is written $\partial_m \partial_\ell g(p)$ and called a **second-order partial derivative** of $g$ at $p$. One first differentiates partially with respect to the $\ell$th variable and then with respect to the $m$th, and the symbol applies $\partial_\ell$, the one nearer to $g$, first. By (1) below this number is the same however $V$ is chosen. "$\partial_m \partial_\ell g(p)$ exists" means that such a $V$ exists and this partial derivative exists; the symbol is not used unless $\partial_\ell g$ exists at every point of some open set containing $p$. $\partial_m \partial_\ell g(p)$ with $\ell \ne m$ is called a **mixed partial derivative**. If $\partial_m \partial_\ell g$ exists at every point of $A \subseteq U$, we consider the function $\partial_m \partial_\ell g : A \to \mathbb{R}$ whose value at $x \in A$ is $\partial_m \partial_\ell g(x)$.

**Twice continuously differentiable.** $g$ is **twice continuously differentiable** on $U$ exactly when, for all $\ell, m \in \{1, \dots, n\}$, $\partial_\ell g$ and $\partial_m \partial_\ell g$ exist at every point of $U$, and $g$, every $\partial_\ell g : U \to \mathbb{R}$ and every $\partial_m \partial_\ell g : U \to \mathbb{R}$ are continuous.

The following hold.

1. (Independence of the chosen open set) Let $V$, $V'$ be open sets contained in $U$ such that $\partial_\ell g$ exists at every point of $V$ and of $V'$, and let $p \in V$, $p \in V'$. The $m$th partial derivative of the function $\partial_\ell g : V \to \mathbb{R}$ exists at $p$ exactly when that of the function $\partial_\ell g : V' \to \mathbb{R}$ exists at $p$, and then the two are equal.
2. (Derivatives of functions on a line) Let $V \subseteq U$ be open with $\partial_\ell g$ existing at every point of $V$. Let $a \in \mathbb{R}^n$ and let $I$ be an interval with $a + \tau e_m \in V$ for every $\tau \in I$. For the real function $\psi : I \to \mathbb{R}$ given by $\psi(\tau) = \partial_\ell g(a + \tau e_m)$ and $\tau_0 \in I$: if $\partial_m \partial_\ell g(a + \tau_0 e_m)$ exists, then $\psi$ is differentiable at $\tau_0$ and $\psi'(\tau_0) = \partial_m \partial_\ell g(a + \tau_0 e_m)$.
3. (Sums and scalar multiples) Let $h : U \to \mathbb{R}$, let $c$ be a real number, and let $V \subseteq U$ be open with $\partial_\ell g$ and $\partial_\ell h$ existing at every point of $V$. Then $\partial_\ell (g + h)$ and $\partial_\ell (cg)$ exist at every point of $V$. If $\partial_m \partial_\ell g(p)$ and $\partial_m \partial_\ell h(p)$ exist at $p \in V$, then
   $$
   \begin{aligned}
   \partial_m \partial_\ell (g + h)(p) &= \partial_m \partial_\ell g(p) \\
   &\quad + \partial_m \partial_\ell h(p), \\
   \partial_m \partial_\ell (cg)(p) &= c\,\partial_m \partial_\ell g(p).
   \end{aligned}
   $$
   Here $g + h$ and $cg$ are the functions of (5) of the entry on partial derivatives and directional derivatives.
4. (When a partial derivative is constant) If $V \subseteq U$ is open, $\partial_\ell g$ exists at every point of $V$, and the function $\partial_\ell g : V \to \mathbb{R}$ is constant, then $\partial_m \partial_\ell g(x) = 0$ for every $m \in \{1, \dots, n\}$ and every $x \in V$.
:::

## 직관

편도함수 $\partial_\ell g$는 점마다 수 하나를 주므로 그 자체가 다시 여러 변수의 함수입니다. 그 함수를 한 번 더 편미분한 것이 이계 편도함수입니다. 한 변수 함수의 도함수를 다시 미분해 이계도함수를 얻는 것과 같은 일을 변수의 번호를 둘 골라서 하는 셈입니다.

다만 편도함수는 열린집합 위의 함수에만 정의했으므로, $\partial_\ell g$를 한 번 더 편미분하려면 $\partial_\ell g$가 $p$의 둘레 전체에서 있어야 합니다. 둘레를 어떻게 잡든 결과가 같다는 것이 (1)이고, 이것은 편도함수가 $p$ 가까이의 값만 본다는 것([[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii))에서 나옵니다.

변수의 순서가 둘이므로 $\partial_m \partial_\ell g(p)$와 $\partial_\ell \partial_m g(p)$는 서로 다른 정의입니다. 이 사이트는 $\partial_m \partial_\ell g$를 "$\partial_\ell$을 먼저 적용한다"로 읽습니다. 둘이 언제 같은지는 혼합 편도함수의 대칭에 관한 정리가 다루고, 같지 않은 예도 있습니다.

## 성질의 증명

:::proof
"편미분 (n)"은 [[partial-derivative|편도함수와 방향 미분계수]]의 번호이다.

**(1).** $V$, $V'$이 열린집합이고 $p$를 품으므로 열린집합의 정의에 의해 $B(p, \rho_1) \subseteq V$, $B(p, \rho_2) \subseteq V'$인 양수 $\rho_1$, $\rho_2$가 있다. $\rho = \min\{\rho_1, \rho_2\}$로 두면 $\rho > 0$이고 [[open-ball]]의 (2)에 의해 $W = B(p, \rho)$는 $V$와 $V'$에 포함된다. $W$는 열린집합이다. $y \in W$이면 [[open-ball]]의 (3)에 의해 $B(y, s) \subseteq W$인 $s > 0$이 있기 때문이다. 함수 $\partial_\ell g : V \to \mathbb{R}$를 $W$로 제한한 것과 $\partial_\ell g : V' \to \mathbb{R}$를 $W$로 제한한 것은 둘 다 $y \in W$에서의 값이 $\partial_\ell g(y)$인 같은 함수 $\partial_\ell g : W \to \mathbb{R}$이다. 편미분 (1)의 (iii)을 $V$ 위의 함수와 그 열린 부분집합 $W$에 쓰면, $\partial_\ell g : V \to \mathbb{R}$의 $m$번째 편도함수가 $p$에서 있는 것은 정확히 $\partial_\ell g : W \to \mathbb{R}$의 그것이 $p$에서 있을 때이고 두 값은 같다. $V'$에 대해서도 같으므로 결론이 나온다.

**(2).** 편미분 (2)를 열린집합 $V$ 위의 함수 $\partial_\ell g : V \to \mathbb{R}$와 $w = e_m$에 쓴다. (1)에 의해 $\partial_m \partial_\ell g(a + \tau_0 e_m)$이 있으면 그것은 이 $V$로 계산한 값과 같으므로, 그 함수의 $a + \tau_0 e_m$에서의 $m$번째 편도함수가 있고 정의에 의해 그 값이 $\partial_m \partial_\ell g(a + \tau_0 e_m)$이다.

**(3).** $x \in V$이면 편미분 (5)에 의해 $\partial_\ell (g + h)(x) = \partial_\ell g(x) + \partial_\ell h(x)$이고 $\partial_\ell (cg)(x) = c\,\partial_\ell g(x)$이다. 따라서 함수 $\partial_\ell (g + h) : V \to \mathbb{R}$는 함수 $\partial_\ell g$와 $\partial_\ell h : V \to \mathbb{R}$의 합이고, $\partial_\ell (cg) : V \to \mathbb{R}$는 $\partial_\ell g : V \to \mathbb{R}$의 $c$배이다. 편미분 (5)를 열린집합 $V$ 위의 이 함수들과 방향 $e_m$에 쓰면 결론이 나온다.

**(4).** 편미분 (6)의 (i)을 열린집합 $V$ 위의 상수함수 $\partial_\ell g$에 쓰면, 모든 $x \in V$에서 $\partial_m(\partial_\ell g)(x) = 0$이다.
:::

## 예시와 반례

:::example[x₁x₁x₂ 의 이계 편도함수]
$g(x) = x_1 x_1 x_2$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$를 생각합니다. 좌표 함수를 $c_1$, $c_2$라 하면 $g = (c_1 c_1) c_2$입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (6)의 (ii)에 의해 $\partial_1 c_1 = 1$, $\partial_1 c_2 = 0$, $\partial_2 c_1 = 0$, $\partial_2 c_2 = 1$이고, 그 (5)의 곱의 규칙을 두 번 쓰면 모든 $x \in \mathbb{R}^2$에서
$$
\begin{aligned}
\partial_1 g(x) &= 2 x_1 x_2, \\
\partial_2 g(x) &= x_1 x_1
\end{aligned}
$$
입니다. $\mathbb{R}^2$는 열린집합이므로([[open-set-in-metric-space]]의 (1)) 함수 $\partial_1 g = 2(c_1 c_2)$와 $\partial_2 g = c_1 c_1$에 같은 규칙과 상수배의 규칙을 다시 쓰면
$$
\begin{aligned}
\partial_1 \partial_1 g(x) &= 2x_2, \\
\partial_2 \partial_1 g(x) &= 2x_1, \\
\partial_1 \partial_2 g(x) &= 2x_1, \\
\partial_2 \partial_2 g(x) &= 0
\end{aligned}
$$
입니다. 이 함수에서는 두 혼합 편도함수가 같습니다. $g$와 이 편도함수들은 모두 좌표 함수와 상수함수의 합과 곱이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, $g$는 $\mathbb{R}^2$ 위에서 두 번 연속미분가능합니다.
:::

:::remark[출처들의 기호]
두 출처는 이 항목의 $\partial_m \partial_\ell g$를 $\dfrac{\partial^2 g}{\partial x_m \partial x_\ell}$로 쓰고, 아래첨자 기호로는 $g_{x_\ell x_m}$으로 씁니다. 아래첨자 기호는 먼저 미분하는 변수를 앞에 적으므로 적는 순서가 이 항목의 기호와 반대입니다.
:::

## 확인 질문

:::check[$\mathbb{R}^3$에서 $g(x) = x_1 x_2 x_3$로 정한 $g$의 $\partial_3 \partial_1 g(x)$는?]
$x_2$입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱의 규칙과 (6)의 (ii)에 의해 모든 $x$에서 $\partial_1 g(x) = x_2 x_3$이고, 같은 규칙으로 함수 $\partial_1 g$의 셋째 편도함수는 $x_2$입니다.
:::

:::check[$g(x) = 3x_1 - 5x_2 + 7$로 정한 $g : \mathbb{R}^2 \to \mathbb{R}$의 이계 편도함수는?]
네 개 모두 모든 점에서 $0$입니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 $\partial_1 g$는 값이 $3$인 상수함수이고 $\partial_2 g$는 값이 $-5$인 상수함수이므로, (4)에 의해 $\partial_m \partial_\ell g(x) = 0$입니다.
:::
