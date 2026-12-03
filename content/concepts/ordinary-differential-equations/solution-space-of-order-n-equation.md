---
title: n계 선형 방정식의 해 공간
title_en: The Solution Space of a Linear Equation of Order n
aliases: [n계 동차 선형 방정식의 해 공간, 해 공간의 차원, 초깃값 사상, 일반해, solution space of a linear equation of order n, dimension of the solution space, general solution]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "구간 I 위에서 동차 n계 선형 방정식의 해 전체 𝒩 이 실함수의 벡터공간의 부분공간이고, 해 f 를 도함수들을 늘어놓은 곡선으로 보내는 사상이 동반행렬의 해 공간과의 동형사상이며, 한 시각 t 에서 (f(t), …, f⁽ⁿ⁻¹⁾(t)) 를 읽는 초깃값 사상이 𝒩 에서 ℝⁿ 으로의 동형사상이라는 것을 보인다. 따라서 𝒩 은 n 차원이고, n 개의 해가 기저인지는 한 시각의 값으로 판정되며, 비동차 방정식의 해는 특수해 하나와 𝒩 의 원소의 합으로 하나씩 쓰인다."
requires: [interval, real-valued-function, real-function-space, vector-space, subspace, linear-map, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, dimension, isomorphism, isomorphism-and-bases, isomorphic-iff-equal-dimension, independent-and-spanning-bounds, derivative, derivative-of-power, higher-derivative, natural-logarithm, real-power, derivative-rules, differentiable-implies-continuous, continuity-of-sum-and-product, higher-order-equation-as-system, linear-system-existence-and-uniqueness, solution-space-of-linear-system, linear-equation-of-order-n]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.5절 Linear equations of order n, 식 (3.102), (3.103)과 그 사이의 문장 (p.87); 3.3절 Linear autonomous equations of order n, 식 (3.49), (3.50)과 그 사이의 문장 (p.74)"
    checked: original
    note: "출처는 (3.102)(p.87) 다음에 'Again the solutions form an n dimensional vector space since a solution is uniquely determined by the initial conditions (3.103)' 이라고 한 문장으로 적는다. 이 항목은 그 문장을 (3)의 초깃값 사상이 동형사상이라는 것으로 진술하고, 해를 도함수를 늘어놓은 곡선으로 보내는 사상 (2)와 선형 연립 방정식의 해 공간으로 증명한다. 출처 3.3절(p.74)도 상수계수 방정식 (3.49)에 대하여 같은 문장을 초깃값 (3.50)으로 적는다."
  - ref: lebl-diffyqs
    loc: "2.1절 Second-order linear ODEs, Theorem 2.1.3과 그 뒤의 예 (p.81); 2.3절 Higher-order linear ODEs, 2.3.1소절 Linear independence의 정의 (p.90), Theorem 2.3.3 (p.92), 2.3.2소절 첫 문단 (p.92); 2.5.1소절 Theorem 2.5.1 (p.104); 연습문제 2.1.5–2.1.6 (pp.82–83), 2.3.9 (p.94)"
    checked: original
    note: "출처 Theorem 2.1.3(p.81)은 연속인 p, q 의 (2.2)의 일차독립인 두 해 y₁, y₂ 가 있으면 다른 모든 해가 C₁y₁ + C₂y₂ 꼴이라 하고, Theorem 2.3.3(p.92)은 (2.4)의 n 개의 일차독립인 해로 같은 것을 진술한다. 출처는 두 정리 다음에 증명을 두지 않고, 두 정리의 진술에는 해가 정의된 구간이 없다. 이 항목은 (4)의 (iii)과 기저의 정의로 구간 I 위의 해에 대해 진술한다. 2.3.1소절(p.90)의 일차독립의 정의('the equation must hold for all x')는 선형대수 강의의 일차독립의 정의를 실함수의 벡터공간에 쓴 것과 같다. 2.3.2소절 첫 문단(p.92)의 'If the equation is n th -order, we need to find n linearly independent solutions' 는 dim 𝒩 = n 과 (4)의 (iii)에 해당한다. Theorem 2.5.1(p.104)은 일반해가 동차 방정식의 일반해와 특수해의 합이라 하고, (5)가 그것을 구간 I 위에서 진술한다. 예시 '$y'' - 6t^{-2}y = 0$의 해 공간'은 출처 2.1절(p.81)의 예 y″ − 2x⁻²y = 0 과 그 두 해 x², 1/x 와 같은 종류(오른쪽 계수만 다른 거듭제곱 해)이고, 그 방정식에 t² 을 곱한 t²y″ − 6y = 0 은 연습문제 2.1.5–2.1.6(pp.82–83)의 Euler's equations 의 꼴이다. 반례 '$t$와 $t^2$은 같은 2계 방정식의 해가 될 수 없다'의 두 함수는 출처 연습문제 2.3.9(p.94)가 일차독립을 묻는 x, x², x⁴ 가운데 두 개이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(출처 주장 표본: diffyqs Thm 2.3.2 뒤 증명 없음, Teschl (3.109)–(3.110) 원문 대조, n = 1 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$n$은 자연수이고 $I$는 [[interval|구간]]이다. 벡터공간, 부분공간, 선형사상, 동형사상, 일차결합과 생성, 일차독립, 기저, 차원은 [[vector-space]], [[subspace]], [[linear-map]], [[isomorphism]], [[linear-combination-and-span]], [[linear-independence]], [[basis]], [[dimension]]의 것이고, $\mathbb{R}^I$와 그 덧셈·스칼라배는 [[real-function-space|실숫값 함수의 공간]]의 것이다. $n$계 선형 방정식, 그 계수와 오른쪽, 동차, 딸린 동차 방정식, 해, 동반행렬 $C$는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 것이고, 도함수를 늘어놓은 곡선 $\Phi_f$는 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것이다. 곡선의 공간 $\mathcal{V}_I$, 해 공간 $S_A$, 사상 $\operatorname{ev}_t$는 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 것이다.

**해 공간.** $a_0, \dots, a_{n-1}$을 $0$부터 번호가 붙은 $n$개의 연속함수 $I \to \mathbb{R}$라 하자. $I$ 위에서 동차 $n$계 선형 방정식
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_0(t)y = 0
\end{aligned}
$$
의 해 전체의 집합을 $\mathcal{N}$으로 쓰고 이 방정식의 **해 공간**(solution space)이라 한다. $\mathcal{N} \subseteq \mathbb{R}^I$이다. 이 방정식의 동반행렬을 $C$라 하면 $S_C$는 동차 선형 연립 방정식 $x' = C(t)x$의 해 공간이다.

**초깃값 사상.** $f \in \mathcal{N}$을 $\Phi_f$로 보내는 함수 $\mathcal{N} \to \mathcal{V}_I$를 $\Phi$로 쓴다. $t \in I$일 때 $f \in \mathcal{N}$을 $\Phi_f(t) = \bigl(f(t), \dots, f^{(n-1)}(t)\bigr)$로 보내는 함수 $\mathcal{N} \to \mathbb{R}^n$을 $\Theta_t$로 쓰고 $t$에서의 **초깃값 사상**이라 한다.

다음이 성립한다. 아래에서 $a_0, \dots, a_{n-1}$, $\mathcal{N}$, $C$는 위와 같다.

1. (부분공간) $\mathcal{N}$은 $\mathbb{R}^I$의 부분공간이다. 따라서 $\mathcal{N}$은 $\mathbb{R}^I$의 연산을 제한한 것으로 벡터공간이고, 영벡터는 값이 $0$인 상수함수이다.
2. (연립 방정식의 해 공간과 동형) $f \in \mathcal{N}$이면 $\Phi_f \in S_C$이고, $\Phi$를 공역 $S_C$의 함수로 본 $\Phi : \mathcal{N} \to S_C$는 동형사상이다. 그 역사상은 $\varphi \in S_C$를 첫 성분 함수 $\varphi_1$로 보낸다. 특히 길이 $k \ge 0$인 $\mathcal{N}$의 열 $f_1, \dots, f_k$와 실수의 열 $c_1, \dots, c_k$에 대하여
   $$
   \begin{aligned}
   &\Phi_{c_1f_1 + \cdots + c_kf_k} \\
   &\quad = c_1\Phi_{f_1} + \cdots + c_k\Phi_{f_k}
   \end{aligned}
   $$
   이다.
3. (초깃값 사상) $t \in I$이면 $\Theta_t = \operatorname{ev}_t \circ \Phi$이고, $\Theta_t : \mathcal{N} \to \mathbb{R}^n$은 동형사상이다. 그 역사상은 $c \in \mathbb{R}^n$을 $I$ 위의 초깃값 문제 "동차 방정식, $y(t) = c_1$, …, $y^{(n-1)}(t) = c_n$"의 해로 보낸다. 따라서 $\mathcal{N}$은 유한차원이고 $\dim \mathcal{N} = n$이다.
4. (일차독립과 생성의 판정) $f_1, \dots, f_k$가 길이 $k \ge 0$인 $\mathcal{N}$의 열이라 하자.
   - (i) 다음 세 조건은 서로 같다. (a) $f_1, \dots, f_k$는 $\mathcal{N}$에서 일차독립이다. (b) 어떤 $t \in I$에서 $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$는 $\mathbb{R}^n$에서 일차독립이다. (c) 모든 $t \in I$에서 $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$는 일차독립이다.
   - (ii) $f_1, \dots, f_k$가 $\mathcal{N}$을 생성하는 것은 정확히 어떤 $t \in I$에서 $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$가 $\mathbb{R}^n$을 생성할 때이고, 그때 모든 $t \in I$에서 그렇다.
   - (iii) $k = n$이면, $f_1, \dots, f_n$이 $\mathcal{N}$의 기저인 것은 정확히 이 열이 일차독립일 때이고, 또 정확히 어떤 $t \in I$에서(그리고 그때 모든 $t \in I$에서) $\Phi_{f_1}(t), \dots, \Phi_{f_n}(t)$가 $\mathbb{R}^n$의 기저일 때이다. 이때 $I$ 위의 동차 방정식의 해는 모두 $c_1f_1 + \cdots + c_nf_n$ 꼴로 쓰이고, 그 계수의 열 $c_1, \dots, c_n$은 하나뿐이다.
5. (비동차 방정식의 해 전체) $g : I \to \mathbb{R}$가 연속함수이고 $f_p$가 $I$ 위에서 계수가 $a_0, \dots, a_{n-1}$이고 오른쪽이 $g$인 $n$계 선형 방정식의 해라 하자. 함수 $f : I \to \mathbb{R}$가 $I$ 위에서 그 방정식의 해인 것은 정확히 $f = f_p + h$인 $h \in \mathcal{N}$이 있을 때이고, 그런 $h$는 하나뿐이다.
:::

:::english
$n$ is a natural number and $I$ is an interval. Vector spaces, subspaces, linear maps, isomorphisms, linear combinations and spans, linear independence, bases and dimension are those of the corresponding entries, and $\mathbb{R}^I$ with its addition and scalar multiplication is that of the entry on spaces of real-valued functions. Linear equations of order $n$, their coefficients and right-hand sides, homogeneity, the associated homogeneous equation, solutions and the companion matrix $C$ are those of the entry on existence and uniqueness for linear equations of order $n$, and the curve of derivatives $\Phi_f$ is that of the entry on writing a higher-order equation as a first-order system. The space of curves $\mathcal{V}_I$, the solution space $S_A$ and the maps $\operatorname{ev}_t$ are those of the entry on the solution space of a linear system.

**The solution space.** Let $a_0, \dots, a_{n-1}$ be $n$ continuous functions $I \to \mathbb{R}$ indexed from $0$. The set of all solutions on $I$ of the homogeneous linear equation of order $n$
$$
\begin{aligned}
&y^{(n)} + a_{n-1}(t)y^{(n-1)} + \cdots \\
&\quad + a_0(t)y = 0
\end{aligned}
$$
is written $\mathcal{N}$ and called the **solution space** of this equation. We have $\mathcal{N} \subseteq \mathbb{R}^I$. If $C$ is the companion matrix of this equation, then $S_C$ is the solution space of the homogeneous linear system $x' = C(t)x$.

**Initial value maps.** The function $\mathcal{N} \to \mathcal{V}_I$ sending $f \in \mathcal{N}$ to $\Phi_f$ is written $\Phi$. For $t \in I$, the function $\mathcal{N} \to \mathbb{R}^n$ sending $f \in \mathcal{N}$ to $\Phi_f(t) = \bigl(f(t), \dots, f^{(n-1)}(t)\bigr)$ is written $\Theta_t$ and called the **initial value map** at $t$.

The following hold. Below, $a_0, \dots, a_{n-1}$, $\mathcal{N}$ and $C$ are as above.

1. (Subspace) $\mathcal{N}$ is a subspace of $\mathbb{R}^I$. Hence $\mathcal{N}$ is a vector space under the restricted operations of $\mathbb{R}^I$, and its zero vector is the constant function with value $0$.
2. (Isomorphic to the solution space of the system) If $f \in \mathcal{N}$, then $\Phi_f \in S_C$, and $\Phi$, regarded as a function with codomain $S_C$, is an isomorphism $\Phi : \mathcal{N} \to S_C$. Its inverse sends $\varphi \in S_C$ to its first component function $\varphi_1$. In particular, for a sequence $f_1, \dots, f_k$ of length $k \ge 0$ in $\mathcal{N}$ and a sequence of real numbers $c_1, \dots, c_k$,
   $$
   \begin{aligned}
   &\Phi_{c_1f_1 + \cdots + c_kf_k} \\
   &\quad = c_1\Phi_{f_1} + \cdots + c_k\Phi_{f_k}.
   \end{aligned}
   $$
3. (Initial value maps) If $t \in I$, then $\Theta_t = \operatorname{ev}_t \circ \Phi$, and $\Theta_t : \mathcal{N} \to \mathbb{R}^n$ is an isomorphism. Its inverse sends $c \in \mathbb{R}^n$ to the solution on $I$ of the initial value problem "the homogeneous equation, $y(t) = c_1$, …, $y^{(n-1)}(t) = c_n$". Hence $\mathcal{N}$ is finite-dimensional and $\dim \mathcal{N} = n$.
4. (Tests for independence and spanning) Let $f_1, \dots, f_k$ be a sequence of length $k \ge 0$ in $\mathcal{N}$.
   - (i) The following three conditions are equivalent. (a) $f_1, \dots, f_k$ are linearly independent in $\mathcal{N}$. (b) For some $t \in I$, $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$ are linearly independent in $\mathbb{R}^n$. (c) For every $t \in I$, $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$ are linearly independent.
   - (ii) $f_1, \dots, f_k$ span $\mathcal{N}$ exactly when $\Phi_{f_1}(t), \dots, \Phi_{f_k}(t)$ span $\mathbb{R}^n$ for some $t \in I$, and then this holds for every $t \in I$.
   - (iii) If $k = n$, then $f_1, \dots, f_n$ is a basis of $\mathcal{N}$ exactly when the sequence is linearly independent, and also exactly when $\Phi_{f_1}(t), \dots, \Phi_{f_n}(t)$ is a basis of $\mathbb{R}^n$ for some $t \in I$ (and then for every $t \in I$). In that case every solution on $I$ of the homogeneous equation can be written as $c_1f_1 + \cdots + c_nf_n$, and the sequence of coefficients $c_1, \dots, c_n$ is unique.
5. (All solutions of the nonhomogeneous equation) Let $g : I \to \mathbb{R}$ be a continuous function and let $f_p$ be a solution on $I$ of the linear equation of order $n$ with coefficients $a_0, \dots, a_{n-1}$ and right-hand side $g$. A function $f : I \to \mathbb{R}$ is a solution of that equation on $I$ exactly when $f = f_p + h$ for some $h \in \mathcal{N}$, and such an $h$ is unique.
:::

## 직관

$n$계 동차 선형 방정식의 해는 한 시각 $t$에서의 $n$개의 수 $f(t)$, $f'(t)$, …, $f^{(n-1)}(t)$로 하나로 정해집니다([[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)). 거꾸로 이 $n$개의 수는 무엇이든 될 수 있습니다. 그래서 해 전체는 "$n$개의 수를 고르는 방법"과 하나씩 맞고, 이 대응이 덧셈과 상수배를 지키므로 해 공간은 $\mathbb{R}^n$과 같은 모양, 곧 $n$차원입니다. 그 대응이 초깃값 사상 $\Theta_t$입니다.

해 공간은 무한히 많은 함수로 이루어져 있지만, 일차독립인지 생성하는지는 한 시각의 값만 보면 판정됩니다((4)). 이 판정은 해에 대한 것입니다. 아래 반례처럼 해가 아닌 함수들은 한 시각에서 도함수들을 늘어놓은 벡터가 일차종속이어도 함수로서는 일차독립일 수 있습니다. 해일 때는, 일차결합의 $\Phi$의 값이 한 시각에서 $0_{\mathbb{R}^n}$이면 (3)의 유일성에 의해 그 일차결합이 모든 시각에서 $0$인 함수입니다.

비동차 방정식의 해 전체는 해 공간이 아니라 그것을 옮긴 집합입니다. 해 하나 $f_p$를 알면 나머지는 모두 $f_p$에 동차 방정식의 해를 더한 것입니다((5)). 영함수는 비동차 방정식의 해가 아니므로 비동차 방정식의 해 전체는 벡터공간이 아닙니다.

## 증명

:::idea
해 $f$를 도함수를 늘어놓은 곡선 $\Phi_f$로 보내면 동반행렬의 연립 방정식의 해가 되고, 이 대응은 일차결합을 지키며 첫 성분을 읽는 것이 그 역이다. 그러면 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 결과가 동형사상을 따라 옮겨 온다.
:::

:::hint
(2)에서 $\Phi_{f + g} = \Phi_f + \Phi_g$는 고계 도함수의 합의 규칙을 성분마다 읽은 것입니다. 역사상이 첫 성분 함수라는 것은 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 (3)이 말합니다.
:::

:::hint
(4)의 (i)에서 동형사상 $\Phi$와 그 역사상이 일차독립인 열을 일차독립인 열로 보낸다는 것을 쓰면, $\mathcal{N}$에서의 일차독립은 $S_C$에서의 일차독립과 같습니다.
:::

:::proof
"고계 (n)"은 [[higher-derivative|고계 도함수]]의 번호, "바꾸기 (n)"은 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 번호, "n계 (n)"은 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 번호, "해 공간 (n)"은 [[solution-space-of-linear-system|선형 연립 방정식의 해 공간]]의 번호이다. $\mathcal{N}$의 원소는 $I$ 위의 해이므로 $n$번 미분가능하고, 고계 (2)에 의해 $n - 1$번 미분가능하여 $\Phi_f$가 정해진다. 오른쪽이 값이 $0$인 상수함수 $o$이므로 $0e_n = 0_{\mathbb{R}^n}$이고, n계 (1)의 연립 방정식은 $x' = C(t)x$이다.

**(1).** n계 (4)에 의해 $o$는 $I$ 위의 해이므로 $o \in \mathcal{N}$이다(S1). $f$, $g \in \mathcal{N}$이고 $\alpha$, $\beta$가 실수이면 n계 (4)를 오른쪽이 둘 다 $o$인 경우에 쓰면 $\alpha f + \beta g$는 오른쪽이 $\alpha o + \beta o = o$인 방정식, 곧 같은 동차 방정식의 $I$ 위의 해이므로 $\alpha f + \beta g \in \mathcal{N}$이다. $\alpha = \beta = 1$과 $\beta = 0$으로 (S2), (S3)을 얻는다. 따라서 $\mathcal{N}$은 부분공간이고, [[subspace|부분공간]]의 (P1)과 [[real-function-space|실숫값 함수의 공간]]의 (1)에 의해 나머지가 성립한다.

**(2).** $f \in \mathcal{N}$이면 n계 (2)의 (ii)에 의해 $\Phi_f$는 $I$ 위에서 $x' = C(t)x$의 해이므로 $\Phi_f \in S_C$이다.

선형성: $f$, $g \in \mathcal{N}$이고 $\lambda$가 실수라 하자. 고계 (6)에 의해 $k \le n - 1$에서 $(f + g)^{(k)} = f^{(k)} + g^{(k)}$이고 $(\lambda f)^{(k)} = \lambda f^{(k)}$이다. 따라서 모든 $t \in I$에서 $\Phi_{f + g}(t)$와 $\Phi_f(t) + \Phi_g(t)$는 자리마다 같고, $\Phi_{\lambda f}(t)$와 $\lambda\Phi_f(t)$도 그렇다. 곡선의 같음은 값의 같음이므로 $\Phi_{f + g} = \Phi_f + \Phi_g$, $\Phi_{\lambda f} = \lambda\Phi_f$이다. $S_C$의 연산은 $\mathcal{V}_I$의 연산을 제한한 것이므로(해 공간 (2)) $\Phi$는 선형사상이다.

전단사: $\varphi \in S_C$를 $\varphi_1$로 보내는 함수를 $\Psi$라 하자. $\varphi \in S_C$이면 바꾸기 (2)에 의해 $\varphi_1$은 $I$ 위에서 동차 방정식의 해이고 $\Phi_{\varphi_1} = \varphi$이므로 $\varphi_1 \in \mathcal{N}$이고 $\Phi(\Psi(\varphi)) = \varphi$이다. $f \in \mathcal{N}$이면 $\Phi_f$의 첫 성분 함수는 $f^{(0)} = f$이므로(고계 (1)) $\Psi(\Phi(f)) = f$이다. [[isomorphism|동형사상]]의 (1)에 의해 $\Phi$는 전단사이고 $\Psi = \Phi^{-1}$이다. 따라서 $\Phi$는 동형사상이다. 마지막 등식은 [[linear-map|선형사상]]의 (T5)이다.

**(3).** $f \in \mathcal{N}$이면 $\operatorname{ev}_t(\Phi(f)) = \Phi_f(t) = \Theta_t(f)$이므로 $\Theta_t = \operatorname{ev}_t \circ \Phi$이다. 해 공간 (3)에 의해 $\operatorname{ev}_t : S_C \to \mathbb{R}^n$은 동형사상이므로, 동형사상의 (4)에 의해 $\Theta_t$는 동형사상이다. $c \in \mathbb{R}^n$이고 $f = \Theta_t^{-1}(c)$이면 $f \in \mathcal{N}$이고 $\Phi_f(t) = c$이므로, $f$는 $I$ 위에서 초깃값 문제 "동차 방정식, $y(t) = c_1$, …, $y^{(n-1)}(t) = c_n$"의 해이다(n계 (3)의 (i)에 의해 그런 해는 하나뿐이다). [[dimension|차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고 $\dim \mathbb{R}^n = n$이며 [[isomorphism|동형사상]]의 (4)에 의해 $\mathbb{R}^n \cong \mathcal{N}$이므로, [[isomorphic-iff-equal-dimension|동형과 차원]]의 (1)에 의해 $\mathcal{N}$은 유한차원이고 $\dim \mathcal{N} = n$이다.

**(4).** $\Phi(f_j) = \Phi_{f_j}$이다. [[isomorphism-and-bases|동형사상과 기저]]의 (1)을 단사인 $\Phi$와 단사인 $\Phi^{-1}$([[isomorphism|동형사상]]의 (2))에 쓰면, $f_1, \dots, f_k$가 $\mathcal{N}$에서 일차독립인 것은 정확히 $\Phi_{f_1}, \dots, \Phi_{f_k}$가 $S_C$에서 일차독립일 때이다($\Phi^{-1}(\Phi_{f_j}) = f_j$이다). 같은 항목의 (2)를 전사인 $\Phi$와 $\Phi^{-1}$에 쓰면, $f_1, \dots, f_k$가 $\mathcal{N}$을 생성하는 것은 정확히 $\Phi_{f_1}, \dots, \Phi_{f_k}$가 $S_C$를 생성할 때이다. 같은 항목의 (3)에 의해 $f_1, \dots, f_n$이 기저인 것은 정확히 $\Phi_{f_1}, \dots, \Phi_{f_n}$이 $S_C$의 기저일 때이다. 이것들에 해 공간 (4)의 (i), (ii), (iii)을 $\varphi_j = \Phi_{f_j}$로 쓰면 (4)의 (i), (ii)와 (iii)의 첫 문장이 나온다. (iii)의 마지막 문장은 [[basis|기저]]의 정의이다.

**(5).** n계 (4)의 차의 판정에 의해 $f$가 해인 것은 정확히 $f - f_p$가 $I$ 위에서 딸린 동차 방정식의 해, 곧 $f - f_p \in \mathcal{N}$일 때이다. $h = f - f_p$이면 $f = f_p + h$이다. 거꾸로 $f = f_p + h$이고 $h \in \mathcal{N}$이면 $f - f_p = h \in \mathcal{N}$이므로 $f$는 해이다. $f = f_p + h = f_p + h'$이면 $\mathbb{R}^I$에서 양변에 $-f_p$를 더해 $h = h'$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$y'' - 6t^{-2}y = 0$의 해 공간]
$\mathbb{R}_{>0} = \{t \in \mathbb{R} : 0 < t\}$는 [[natural-logarithm|자연로그]]에서 본 대로 구간입니다. $\mathbb{R}_{>0}$ 위의 함수 $t^r$은 [[real-power|양수의 실수 거듭제곱]]의 것이고, $r$가 $0$ 이상인 정수이면 보통의 거듭제곱과 같습니다(그 항목의 (1)). 같은 항목의 (7)의 (ii)에 의해 $t^r$은 미분가능하고 도함수는 $rt^{r-1}$입니다. 이것을 두 번 쓰면([[derivative-rules|미분법]]의 (1)) $t^r$은 두 번 미분가능하고 이계도함수는 $r(r - 1)t^{r-2}$입니다.

$I = \mathbb{R}_{>0}$, $n = 2$, $a_1$은 값이 $0$인 상수함수, $a_0(t) = -6t^{-2}$이라 합니다. $a_0$은 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]에 의해 연속입니다. $f_1(t) = t^3$은 $f_1''(t) = 6t$이고 같은 항목의 (4)의 (ii)와 (1)에 의해 $6t^{-2}t^3 = 6t^1 = 6t$이므로 해이고, $f_2(t) = t^{-2}$는 $f_2''(t) = 6t^{-4}$이고 $6t^{-2}t^{-2} = 6t^{-4}$이므로 해입니다.

$t = 1$에서 $\Theta_1(f_1) = (1, 3)$, $\Theta_1(f_2) = (1, -2)$입니다. 이 두 벡터는 $\mathbb{R}^2$에서 일차독립입니다. $\alpha(1, 3) + \beta(1, -2) = (0, 0)$이면 $\alpha + \beta = 0$, $3\alpha - 2\beta = 0$이므로 $5\alpha = 0$이고 $\alpha = \beta = 0$입니다. [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^2 = 2$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (3)에 의해 이 두 벡터는 기저이고, (4)의 (iii)에 의해 $t^3$, $t^{-2}$는 $\mathcal{N}$의 기저입니다. $\mathbb{R}_{>0}$ 위의 해는 모두 $c_1t^3 + c_2t^{-2}$입니다.

초깃값 $y(1) = 0$, $y'(1) = 1$의 해를 찾으려면 $c_1(1, 3) + c_2(1, -2) = (0, 1)$을 풀면 됩니다. $c_1 + c_2 = 0$, $3c_1 - 2c_2 = 1$에서 $c_1 = 1/5$, $c_2 = -1/5$이므로 해는 $\frac{1}{5}(t^3 - t^{-2})$입니다.
:::

:::counterexample[$t$와 $t^2$은 같은 2계 방정식의 해가 될 수 없다]
$\mathbb{R}$ 위의 함수 $f_1(t) = t$와 $f_2(t) = t^2$을 봅니다. 둘 다 [[derivative-of-power|거듭제곱 함수의 미분]]에 의해 미분가능하고 $f_1' = 1$, $f_2'(t) = 2t$이므로 $n = 2$로 $\Phi_{f_1}(0) = (0, 1)$, $\Phi_{f_2}(0) = (0, 0)$입니다. $(0, 0)$이 들어 있으므로 이 두 벡터는 일차종속입니다([[linear-independence|일차독립]]의 (I1)).

그런데 $f_1$, $f_2$는 $\mathbb{R}^{\mathbb{R}}$에서 일차독립입니다. $\alpha t + \beta t^2$이 모든 $t$에서 $0$이면 $t = 1$과 $t = -1$을 넣어 $\alpha + \beta = 0$, $-\alpha + \beta = 0$이므로 $\alpha = \beta = 0$입니다.

그러므로 (4)의 (i)의 판정은 해가 아닌 함수에는 맞지 않습니다. 또 이 판정에 의해, $0$을 품는 구간 $I$와 그 위의 어떤 연속인 계수 $a_0$, $a_1$을 잡아도 $t$와 $t^2$을 $I$로 제한한 두 함수 $g_1$, $g_2$가 모두 $y'' + a_1(t)y' + a_0(t)y = 0$의 해일 수는 없습니다. [[higher-derivative|고계 도함수]]의 (5)에 의해 여전히 $\Phi_{g_1}(0) = (0, 1)$, $\Phi_{g_2}(0) = (0, 0)$이어서 일차종속이지만, $g_1$, $g_2$는 일차독립이기 때문입니다. 실제로 $I$는 [[interval]]의 (i), (ii)에 의해 $0$이 아닌 서로 다른 두 점 $s_1$, $s_2$를 품고(두 원소 가운데 하나가 $0$이면 다른 원소 $v$와 그 절반 $v/2$를 잡습니다), 모든 $t \in I$에서 $\alpha t + \beta t^2 = 0$이면 $t = s_1, s_2$에서 $s_i$로 나누어 $\alpha + \beta s_1 = 0 = \alpha + \beta s_2$이므로 $\beta(s_1 - s_2) = 0$, 곧 $\beta = 0$이고 $\alpha = 0$입니다. 두 함수는 [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 반례 '맨 앞 계수가 0이 되는 방정식'의 방정식 $t^2y'' - 2ty' + 2y = 0$을 만족하는데, 그 방정식은 $t = 0$에서 $t^2$으로 나눌 수 없습니다.
:::

## 확인 질문

:::check[3계 동차 방정식의 해 공간에서 해 넷은 일차독립일 수 있는가?]
그럴 수 없습니다. (3)에 의해 해 공간의 차원은 $3$이고, 차원이 $3$인 벡터공간에서 일차독립인 열의 길이는 $3$ 이하입니다([[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 (1)). 같은 항목의 (2)에 의해 해 둘은 해 공간을 생성할 수 없습니다.
:::

:::check[$y'' + y' = 0$의 $\mathbb{R}$ 위의 해 가운데 $y(0) = 2$, $y'(0) = 0$인 것은 무엇인가?]
값이 $2$인 상수함수 $f$는 [[derivative]]의 (1)에 의해 $f'$과 $f''$이 값이 $0$인 상수함수이므로 $\mathbb{R}$ 위의 해이고 $\Theta_0(f) = (2, 0)$입니다. (3)에 의해 $\Theta_0$은 동형사상이므로 $\Theta_0^{-1}(2, 0) = f$이고, 찾는 해는 이 상수함수 하나뿐입니다. 해를 하나 알아맞히면 초깃값 사상이 그것이 유일한 답임을 보증합니다.
:::
