---
title: ℝⁿ 의 열방정식
title_en: The Heat Equation in n Space Variables
aliases: [n차원 열방정식, 여러 공간 변수의 열방정식, 확산방정식, 확산계수, 원기둥의 포물 경계, heat equation in several variables, diffusion equation, diffusivity, parabolic boundary of a cylinder]
kind: definition
field: partial-differential-equations
msc: ["35K05", "35B06"]
level: grad
summary: 공간 변수가 n 개인 열방정식과 그 고전적 해를 정한다. 해는 평행이동, 직교변환, 공간을 λ 배 시간을 λ² 배 하는 변환으로 해가 되고, 한 변수 해의 곱도 해이다. 시간을 뒤집으면 해가 아니게 되고, 시각에 따르지 않는 해는 조화함수이다. 원기둥의 포물 경계도 정한다.
requires: [partial-differential-equation, linear-change-of-variables-in-pde, harmonic-function-in-rn, orthogonal-matrix, second-partial-derivatives, partial-derivative, vector-fields-and-forms, interior-and-closure, heine-borel-in-rn, euclidean-metric-on-rn, open-set-in-metric-space, continuous-map, composition-of-continuous-maps, cosine-and-sine, exponential-function, derivative-rules, finite-sum-of-reals, separated-solutions-of-the-heat-equation, maximum-principle-for-the-heat-equation]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장의 첫머리, heat.tex:1–42; One Dimensional Heat (Diffusion) Equation 소절의 성질 목록, heat.tex:57–78; Higher Dimensional Heat Equation 절, heat.tex:315 부터; Maximum Principle 절의 정리, heat.tex:967–973; Addendum 절, heat.tex:1793–1800"
    checked: original
    note: "출처는 장의 첫머리에서 ℝⁿ 의 열린집합 Ω 위의 ∂u/∂t − c²Δu = 0 을 적고, 뒤의 절에서 c = 1 인 코시 문제를 다룬다. 평행이동, 일차결합, 크기 바꾸기 (x, t) ↦ (√a x, at) 로 해가 해로 간다는 것은 n = 1 에서 증명 없이 목록으로 적고, t 를 −t 로 바꾸면 방정식이 달라진다는 것은 Addendum 에 적는다. 포물 경계에 해당하는 집합은 약한 최대 원리의 진술에 이름 없이 나온다. 번호 붙은 성질의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. $x \in \mathbb{R}^n$은 처음 $n$개의 좌표이고 $t$는 마지막 좌표이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 열린집합은 [[open-set-in-metric-space]], 연속은 [[continuous-map|위상공간 사이의 연속함수]], 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]], 두 번 거듭한 편도함수는 [[second-partial-derivatives|이계 편도함수]]의 것이다. $\mathbb{R}^{n+1}$의 열린집합 위의 함수 $u$에서 마지막 변수에 대한 편도함수를 $\partial_tu$로 쓰고, $x$만의 라플라시안을
$$
\operatorname{lap} u = \sum_{j=1}^{n} \partial_j\partial_ju
$$
로 쓴다. $t$를 고정하여 $x$만의 함수로 보면 이것은 [[vector-fields-and-forms|벡터장과 형식]]의 라플라시안이다.

**열방정식.** $G$가 $\mathbb{R}^{n+1}$의 열린집합이고 $F : G \to \mathbb{R}$가 함수이며 $\kappa > 0$이라 하자. 함수 $u : G \to \mathbb{R}$가 $G$에서 방정식
$$
\partial_tu = \kappa\operatorname{lap} u + F
$$
의 **해**라는 것은 정확히, $u$가 연속이고 $1 \le i, j \le n$인 모든 $i$, $j$에서 $\partial_ju$, $\partial_i\partial_ju$와 $\partial_tu$가 $G$의 모든 점에서 있고 $G$에서 연속이며 이 등식이 $G$의 모든 점에서 성립할 때이다. 곧 [[partial-differential-equation|편미분방정식과 고전적 해]]의 뜻으로 빈 열, $(j)$, $(n+1)$, $(i, j)$를 목록으로 하는 고전적 해이다. $\kappa$를 **확산계수**(diffusivity), $F$를 **열원**(source)이라 한다. $F = 0$이고 $\kappa = 1$인 방정식 $\partial_tu = \operatorname{lap} u$를 **열방정식**(heat equation)이라 한다.

**포물 경계.** $\Omega$가 공집합이 아닌 유계 열린집합 $\Omega \subseteq \mathbb{R}^n$이고 $T > 0$이라 하자. $\overline{\Omega}$는 [[interior-and-closure|내부와 폐포]]의 폐포이고 $\partial\Omega = \overline{\Omega} - \Omega$로 쓴다. 집합
$$
(\overline{\Omega} \times \{0\}) \cup (\partial\Omega \times [0, T])
$$
를 원기둥 $\overline{\Omega} \times [0, T]$의 **포물 경계**(parabolic boundary)라 한다.

다음이 성립한다. (2), (3)에서 $u : G \to \mathbb{R}$는 $G$에서 $\partial_tu = \kappa\operatorname{lap} u + F$의 해이다.

1. ($n = 1$) $n = 1$이면 위의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (i)의 열방정식의 해와 같은 것이고, 그 항목의 계수 $k$가 여기의 $\kappa$이다. $\Omega = (a, b)$이면 포물 경계는 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 $\Gamma$이다.
2. (**대칭**) 다음 $v$는 $(x, t)$를 보낸 점이 $G$에 드는 $(x, t)$ 전체의 열린집합에서 해이다.
   - (i) $P$가 $n \times n$ [[orthogonal-matrix|직교행렬]], $b \in \mathbb{R}^n$, $c \in \mathbb{R}$이고 $v(x, t) = u(Px + b, t + c)$이면, $v$는 $\partial_tv = \kappa\operatorname{lap} v + F(Px + b, t + c)$의 해이다.
   - (ii) $\lambda \ne 0$이고 $v(x, t) = u(\lambda x, \lambda^2t)$이면, $v$는 $\partial_tv = \kappa\operatorname{lap} v + \lambda^2F(\lambda x, \lambda^2t)$의 해이다.
3. (**확산계수 맞추기**) $v(x, t) = u(x, t/\kappa)$는 $(x, t/\kappa) \in G$인 $(x, t)$ 전체의 열린집합에서 $\partial_tv = \operatorname{lap} v + \kappa^{-1}F(x, t/\kappa)$의 해이다. 거꾸로 $v$가 $\partial_tv = \operatorname{lap} v$의 해이면 $v(x, \kappa t)$는 $\partial_tu = \kappa\operatorname{lap} u$의 해이다.
4. (**곱**) $1 \le j \le n$마다 $u_j$가 $\mathbb{R}^2$의 열린집합 $G_j$에서 $n = 1$인 방정식 $\partial_tu_j = \kappa\partial_1\partial_1u_j$의 해이면
   $$
   \begin{aligned}
   &w(x, t) \\
   &= u_1(x_1, t)\,u_2(x_2, t) \cdots u_n(x_n, t)
   \end{aligned}
   $$
   는 모든 $j$에서 $(x_j, t) \in G_j$인 $(x, t)$ 전체의 열린집합에서 $\partial_tw = \kappa\operatorname{lap} w$의 해이다.
5. (**시간을 뒤집을 수 없다**) $u(x, t) = e^{-t}\sin x_1$은 $\mathbb{R}^{n+1}$에서 열방정식의 해이지만 $u(x, -t) = e^t\sin x_1$은 아니다. 일반으로 $u$가 $\partial_tu = \operatorname{lap} u$의 해이면 $v(x, t) = u(x, -t)$는 $\partial_tv = -\operatorname{lap} v$를 만족하고, $v$가 열방정식의 해인 것은 정확히 $v$의 정의역에서 $\operatorname{lap} v = 0$일 때이다.
6. (**정상해**) $\Omega \subseteq \mathbb{R}^n$이 열린집합, $I$가 공집합이 아닌 열린구간, $h : \Omega \to \mathbb{R}$가 함수이고 $\Omega \times I$에서 $u(x, t) = h(x)$라 하자. $u$가 $\partial_tu = \kappa\operatorname{lap} u$의 해인 것은 정확히 $h$가 $\Omega$의 [[harmonic-function-in-rn|조화함수]]일 때이다.
7. (포물 경계의 성질) 위의 $\Omega$, $T$에서 $\overline{\Omega} \times [0, T]$와 그 포물 경계는 $\mathbb{R}^{n+1}$의 콤팩트 부분집합이고, 포물 경계에 들지 않는 $\overline{\Omega} \times [0, T]$의 점 전체는 $\Omega \times (0, T]$이다.
:::

:::english
Let $n$ be a natural number. Points of $\mathbb{R}^{n+1}$ are written $(x, t)$, where $x \in \mathbb{R}^n$ consists of the first $n$ coordinates and $t$ is the last one. Both $\mathbb{R}^n$ and $\mathbb{R}^{n+1}$ carry the Euclidean metric. Open sets, continuity, partial derivatives and second partial derivatives are those of their entries. For a function $u$ on an open subset of $\mathbb{R}^{n+1}$ we write $\partial_tu$ for the partial derivative in the last variable and $\operatorname{lap} u = \sum_{j=1}^{n} \partial_j\partial_ju$ for the Laplacian in $x$ only. For fixed $t$ this is the Laplacian of the entry on vector fields and forms.

**The heat equation.** Let $G$ be open in $\mathbb{R}^{n+1}$, let $F : G \to \mathbb{R}$ be a function and let $\kappa > 0$. A function $u : G \to \mathbb{R}$ is a **solution** of $\partial_tu = \kappa\operatorname{lap} u + F$ on $G$ exactly when $u$ is continuous, the derivatives $\partial_ju$, $\partial_i\partial_ju$ ($1 \le i, j \le n$) and $\partial_tu$ exist at every point of $G$ and are continuous on $G$, and the equation holds at every point of $G$. That is, $u$ is a classical solution in the sense of the entry on partial differential equations, with the list consisting of the empty sequence, $(j)$, $(n+1)$ and $(i, j)$. We call $\kappa$ the **diffusivity** and $F$ the **source**. The equation $\partial_tu = \operatorname{lap} u$, with $F = 0$ and $\kappa = 1$, is the **heat equation**.

**The parabolic boundary.** Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set and $T > 0$. Let $\overline{\Omega}$ be the closure and write $\partial\Omega = \overline{\Omega} - \Omega$. The set $(\overline{\Omega} \times \{0\}) \cup (\partial\Omega \times [0, T])$ is called the **parabolic boundary** of the cylinder $\overline{\Omega} \times [0, T]$.

The following hold. In (2) and (3), $u : G \to \mathbb{R}$ is a solution of $\partial_tu = \kappa\operatorname{lap} u + F$ on $G$.

1. ($n = 1$) For $n = 1$ the solutions above are the solutions of the heat equation in (5)(i) of the entry on partial differential equations, and the coefficient $k$ there is $\kappa$ here. If $\Omega = (a, b)$, the parabolic boundary is the set $\Gamma$ of the entry on the maximum principle for the heat equation.
2. (Symmetries) Each of the following functions $v$ is a solution on the open set of all $(x, t)$ that are sent into $G$.
   - (i) If $P$ is an orthogonal $n \times n$ matrix, $b \in \mathbb{R}^n$, $c \in \mathbb{R}$ and $v(x, t) = u(Px + b, t + c)$, then $v$ solves $\partial_tv = \kappa\operatorname{lap} v + F(Px + b, t + c)$.
   - (ii) If $\lambda \ne 0$ and $v(x, t) = u(\lambda x, \lambda^2t)$, then $v$ solves $\partial_tv = \kappa\operatorname{lap} v + \lambda^2F(\lambda x, \lambda^2t)$.
3. (Normalising the diffusivity) The function $v(x, t) = u(x, t/\kappa)$ solves $\partial_tv = \operatorname{lap} v + \kappa^{-1}F(x, t/\kappa)$ on the open set of all $(x, t)$ with $(x, t/\kappa) \in G$. Conversely, if $v$ solves $\partial_tv = \operatorname{lap} v$, then $v(x, \kappa t)$ solves $\partial_tu = \kappa\operatorname{lap} u$.
4. (Products) For $1 \le j \le n$ let $u_j$ solve the equation $\partial_tu_j = \kappa\partial_1\partial_1u_j$ with $n = 1$ on an open set $G_j \subseteq \mathbb{R}^2$. Then $w(x, t) = u_1(x_1, t)\,u_2(x_2, t) \cdots u_n(x_n, t)$ solves $\partial_tw = \kappa\operatorname{lap} w$ on the open set of all $(x, t)$ with $(x_j, t) \in G_j$ for every $j$.
5. (Time cannot be reversed) The function $u(x, t) = e^{-t}\sin x_1$ solves the heat equation on $\mathbb{R}^{n+1}$, but $u(x, -t) = e^t\sin x_1$ does not. In general, if $u$ solves $\partial_tu = \operatorname{lap} u$, then $v(x, t) = u(x, -t)$ satisfies $\partial_tv = -\operatorname{lap} v$, and $v$ solves the heat equation exactly when $\operatorname{lap} v = 0$ on the domain of $v$.
6. (Steady solutions) Let $\Omega \subseteq \mathbb{R}^n$ be open, $I$ a nonempty open interval, $h : \Omega \to \mathbb{R}$ a function, and $u(x, t) = h(x)$ on $\Omega \times I$. Then $u$ solves $\partial_tu = \kappa\operatorname{lap} u$ exactly when $h$ is a harmonic function on $\Omega$.
7. (Properties of the parabolic boundary) For $\Omega$ and $T$ as above, $\overline{\Omega} \times [0, T]$ and its parabolic boundary are compact subsets of $\mathbb{R}^{n+1}$, and the points of $\overline{\Omega} \times [0, T]$ not in the parabolic boundary form the set $\Omega \times (0, T]$.
:::

## 직관

$\operatorname{lap} u$의 부호는 한 점의 온도가 둘레의 평균보다 높은지 낮은지를 말해 줍니다. 열방정식은 둘레보다 차가운 점은 데워지고 뜨거운 점은 식는다는 말이고, 얼마나 빨리 그러는지를 정하는 수가 $\kappa$입니다.

시간은 한 번, 공간은 두 번 미분하므로 공간을 $\lambda$배로 늘이면 시간은 $\lambda^2$배로 늘여야 방정식이 그대로입니다((2)의 (ii)). 거리 $L$만큼 열이 퍼지는 데 걸리는 시간이 $L^2$에 비례한다는 말의 수학적인 내용이 이것입니다. 거리가 두 배면 네 배 기다려야 합니다.

시간의 방향은 바꿀 수 없습니다((5)). 평행이동과 회전은 방정식을 그대로 두지만, $t$의 부호를 바꾸면 차가운 점이 더 차가워지는 방정식이 됩니다. 그래서 처음과 나중은 구실이 다르고, 원기둥의 경계 가운데 조건을 줄 곳은 바닥과 옆면입니다. 뚜껑 $t = T$는 방정식이 값을 정해 주는 곳이라 포물 경계에 넣지 않습니다.

## 증명

:::idea
모두 편도함수의 계산이다. 좌표마다 배율을 곱하는 변환은 변수 바꾸기의 일반 공식에서, 직교변환은 시각을 고정한 라플라시안의 회전 불변성에서 나온다.
:::

:::hint
(4)에서 $x_j$로 미분할 때 바뀌는 인수는 몇 개인가? $t$로 미분할 때는?
:::

:::proof
**1의 증명.** $n = 1$이면 목록은 빈 열, $(1)$, $(2)$, $(1, 1)$이고 $\partial_t = \partial_2$, $\operatorname{lap} u = \partial_1\partial_1u$이다. 이것은 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (i)의 목록과 방정식이다. $\Omega = (a, b)$이면 $\overline{\Omega} = [a, b]$, $\partial\Omega = \{a, b\}$이므로 포물 경계는 $t = 0$이거나 $x = a$이거나 $x = b$인 점 전체이다.

**2의 증명.** $(x, t)$를 $(Px + b, t + c)$나 $(\lambda x, \lambda^2t)$로 보내는 사상은 연속이므로 $G$의 역상은 열린집합이고, 그 사상과 연속함수의 합성은 연속이다([[composition-of-continuous-maps|연속함수의 합성]]의 (1)).

(i) $\partial_tv(x, t) = (\partial_tu)(Px + b, t + c)$이다. $t$를 고정하자. $y$에서의 값이 $u(y, t + c)$인 함수는 $(y, t + c) \in G$인 $y$ 전체의 열린집합에서 두 번 연속미분가능하다. [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (1)에 의해 $v$의 $x$에 대한 편도함수는 있고
$$
\begin{aligned}
&\partial_jv(x, t) \\
&\ = \sum_{i=1}^{n} P_{ij}\,(\partial_iu)(Px + b, t + c), \\
&\partial_k\partial_jv(x, t) \\
&\ = \sum_{i=1}^{n}\sum_{l=1}^{n} P_{ij}P_{lk} \\
&\qquad \cdot (\partial_l\partial_iu)(Px + b, t + c)
\end{aligned}
$$
이므로 $(x, t)$의 함수로 연속이다. [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)를 $\lambda = 1$로 쓰면 $\operatorname{lap} v(x, t) = (\operatorname{lap} u)(Px + b, t + c)$이다. $u$의 방정식을 점 $(Px + b, t + c)$에서 쓰면 $v$의 방정식이 된다.

(ii) 일차 변수 바꾸기의 (2)에 의해 $v$의 목록에 있는 편도함수는 모두 있고 연속이며
$$
\begin{aligned}
\partial_tv(x, t) &= \lambda^2(\partial_tu)(\lambda x, \lambda^2t), \\
\partial_i\partial_jv(x, t) &= \lambda^2(\partial_i\partial_ju)(\lambda x, \lambda^2t)
\end{aligned}
$$
이다. $u$의 방정식을 $(\lambda x, \lambda^2t)$에서 쓰고 $\lambda^2$을 곱한다.

**3의 증명.** 일차 변수 바꾸기의 (2)를 $t$에만 $\kappa^{-1}$을 곱하는 변환에 쓰면 $\partial_tv(x, t) = \kappa^{-1}(\partial_tu)(x, t/\kappa)$이고 $x$에 대한 편도함수는 $u$의 것을 $(x, t/\kappa)$에서 계산한 것이다. 따라서
$$
\begin{aligned}
&\partial_tv(x, t) \\
&\ = \kappa^{-1}\bigl(\kappa\operatorname{lap} u + F\bigr)(x, t/\kappa) \\
&\ = \operatorname{lap} v(x, t) + \kappa^{-1}F(x, t/\kappa)
\end{aligned}
$$
이다. 거꾸로는 $t$에 $\kappa$를 곱하는 변환에 같은 공식을 쓴다.

**4의 증명.** 정의역은 $(x, t)$를 $(x_j, t)$로 보내는 연속사상에 의한 $G_j$의 역상 유한 개의 교집합이므로 열린집합이다. $x_j$는 $j$번째 인수에만 나온다. 그래서 $w$의 편도함수 $\partial_jw$, $\partial_i\partial_jw$는 인수 $u_j(x_j, t)$와 $u_i(x_i, t)$를 그 편도함수로 바꾼 곱이고 연속이다. 특히 $\partial_j\partial_jw$는 $j$번째 인수를 $\partial_1\partial_1u_j(x_j, t)$로 바꾼 곱이다. 곱의 미분법([[derivative-rules|미분법 공식]])에 의해 $\partial_tw$는 $j$번째 인수를 $\partial_tu_j(x_j, t)$로 바꾼 곱을 $j = 1, \dots, n$에 대해 더한 것이고 연속이다. $\partial_tu_j = \kappa\partial_1\partial_1u_j$이므로 그 합은 $\kappa\sum_j \partial_j\partial_jw = \kappa\operatorname{lap} w$이다.

**5의 증명.** $u = e^{-t}\sin x_1$이면 $\partial_tu = -u$이고 $\partial_1\partial_1u = -u$이며 $j \ge 2$에서 $\partial_ju = 0$이므로 $\partial_tu = \operatorname{lap} u$이다. 일반의 해 $u$에서 $v(x, t) = u(x, -t)$의 편도함수는 일차 변수 바꾸기의 (2)에 의해 있고 연속이며 $\partial_tv(x, t) = -(\partial_tu)(x, -t) = -(\operatorname{lap} u)(x, -t) = -\operatorname{lap} v(x, t)$이다. 그래서 $v$가 열방정식의 해인 것은 정확히 $-\operatorname{lap} v = \operatorname{lap} v$, 곧 $\operatorname{lap} v = 0$일 때이다. $v = e^t\sin x_1$이면 $\operatorname{lap} v = -e^t\sin x_1$이고 이것은 $x_1 = \pi/2$에서 $0$이 아니다.

**6의 증명.** $u$가 해이면 $I$의 한 점 $t$를 고정하여 $h$의 편도함수 $\partial_jh$, $\partial_i\partial_jh$가 있고 연속임을 얻고, $\partial_tu = 0$이므로 $\kappa\operatorname{lap} h = 0$이다. $\kappa > 0$이므로 $h$는 조화함수이다. 거꾸로 $h$가 조화함수이면 두 번 연속미분가능하므로 $u$의 편도함수가 모두 있고 연속이며 $\partial_tu = 0 = \kappa\operatorname{lap} u$이다.

**7의 증명.** $\overline{\Omega}$는 닫힌집합이고, $\Omega$를 포함하는 닫힌 공에 포함되므로 유계이다. 그래서 $(x, t)$를 $x$와 $t$로 보내는 연속사상의 역상으로 $\overline{\Omega} \times [0, T]$는 $\mathbb{R}^{n+1}$의 닫힌집합이고 유계이다. $\partial\Omega = \overline{\Omega} \cap (\mathbb{R}^n - \Omega)$도 닫힌집합이므로 포물 경계는 닫힌집합 두 개의 합집합이고 유계이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 둘 다 콤팩트이다. $\overline{\Omega} \times [0, T]$의 점 $(x, t)$가 포물 경계에 들지 않는 것은 정확히 $t \ne 0$이고 $x \notin \partial\Omega$일 때, 곧 $0 < t \le T$이고 $x \in \Omega$일 때이다.
:::

## 예시와 반례

:::example[정사각형 모양으로 출렁이는 온도]
$n = 2$이고 $a$, $b$가 실수일 때
$$
u(x, t) = e^{-(a^2 + b^2)t}\sin(ax_1)\sin(bx_2)
$$
는 $\mathbb{R}^3$에서 열방정식의 해입니다. [[separated-solutions-of-the-heat-equation|열방정식의 변수분리해]] $e^{-a^2t}\sin(ax_1)$과 $e^{-b^2t}\sin(bx_2)$를 곱한 것이므로 (4)에서 바로 나옵니다. $a = b = 1$이면 $u$는 $e^{-2t}$로 줄어듭니다. 한 방향으로만 출렁이는 $e^{-t}\sin x_1$보다 빨리 사라지는 것은 골과 마루가 두 방향에서 섞이기 때문입니다.
:::

:::example[열원이 있는 방정식의 정상 온도]
$n$차원 공의 안쪽 $\lVert x \rVert < 1$에서 $\kappa = 1$이고 $F = 1$이면 $u(x, t) = (1 - \lVert x \rVert^2)/(2n)$이 시각에 따르지 않는 해입니다. $\partial_j\partial_j\lVert x \rVert^2 = 2$이므로 $\operatorname{lap} u = -1$이고 $\partial_tu = 0 = -1 + 1$입니다. 고르게 데우는 공의 온도는 가운데에서 $1/(2n)$이고 둘레에서 $0$입니다. 열원이 있으면 정상해는 조화함수가 아니라 푸아송 방정식의 해입니다.
:::

:::counterexample[합은 되고 곱은 안 되는 같은 변수의 두 해]
(4)의 곱은 인수마다 공간 변수가 달라야 합니다. $n = 1$에서 $u_1 = u_2 = x$는 해이지만 $u_1u_2 = x^2$은 $\partial_tu = 0$, $\partial_1\partial_1u = 2$여서 해가 아닙니다. 같은 변수를 나누어 가지면 $\partial_1\partial_1(u_1u_2)$에 $2\,\partial_1u_1\,\partial_1u_2$가 더 생깁니다.
:::

## 확인 질문

:::check[확산계수가 4인 물체의 시각 1의 온도는 확산계수가 1인 물체의 어느 시각의 온도인가?]
시각 $4$의 온도입니다. $v$가 $\partial_tv = \operatorname{lap} v$의 해이면 $v(x, 4t)$가 $\partial_tu = 4\operatorname{lap} u$의 해이고((3)), 두 함수의 처음 온도는 같습니다.
:::

:::check[원기둥의 뚜껑에 있는 점 가운데 포물 경계에 드는 것은 어느 것인가?]
뚜껑 $\overline{\Omega} \times \{T\}$의 점 가운데 $x \in \partial\Omega$인 것입니다. 옆면 $\partial\Omega \times [0, T]$이 $t = T$를 포함하기 때문입니다. $x \in \Omega$인 점 $(x, T)$는 포물 경계에 들지 않습니다((7)).
:::
