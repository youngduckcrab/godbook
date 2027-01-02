---
title: 흐름을 따라가는 미분과 레이놀즈 수송 정리
title_en: The Derivative along a Flow and the Reynolds Transport Theorem
aliases: [레이놀즈 수송 정리, 수송 정리, 흐름을 따라가는 미분, 라그랑주 미분, 입자를 따라가는 미분, 부피를 보존하는 흐름, Reynolds transport theorem, derivative following the flow, convective derivative, volume-preserving flow]
kind: theorem
field: real-analysis
msc: ["26B15", "76A02"]
level: grad
summary: 움직이는 입자를 따라가며 잰 양의 변화율은 시간 미분과 속도 방향의 미분의 합이다. 흐름에 실려 가는 영역 위의 적분을 시각으로 미분하는 공식을 증명하고, 모든 영역의 부피가 그대로인 것은 정확히 속도의 발산이 0 일 때라는 것을 보인다.
requires: [incompressible-navier-stokes-equations, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, k-times-differentiable-inverse-function-theorem, chain-rule-for-total-derivative, symmetry-of-mixed-partial-derivatives, fundamental-matrix, liouville-formula, change-of-variables-theorem, image-of-jordan-measurable-set, properties-of-integral-over-jordan-sets, integral-over-a-jordan-measurable-set, jordan-measurable-set, bounded-convex-set-is-jordan-measurable, continuous-on-compact-is-uniformly-continuous, extreme-value-theorem-for-compact-spaces, mean-value-theorem, derivative-and-monotonicity, vector-fields-and-forms, open-set-in-metric-space, compact-space, injective-surjective-bijective, determinant, trace, interval]
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§3, 흐름 사상 (p.7); §5, 멈춘 부피의 질량과 식 (1) (p.9), 식 (1′)과 그 뒤의 설명 (p.10), 흐름 사상으로 다시 쓴 유도 (pp.12–13); §8, 넓이의 변화율과 비압축 (p.27, pp.30–31)"
    checked: original
    note: "출처는 흐름 사상 Φ(X, t) 로 입자를 따라가는 미분을 연쇄법칙으로 얻고, 함께 움직이는 부피 위의 밀도의 적분을 미분하는 공식을 'It can be shown that the following relation holds' 라고 하며 증명 없이 적는다. 이 항목의 (1), (3)에 해당한다. 멈춘 부피에서는 질량의 변화가 겉면을 지나는 흐름과 같다는 데서 연속방정식 (1)을 얻는다. 반례 '멈춰 있는 영역에 같은 공식을 쓰면'이 말하는 것과 같다. §8 은 작은 넓이의 변화율이 발산이라는 것과, 발산이 0 인 흐름이 부피를 보존한다는 것을 말한다. 이 항목의 (2), (4)에 해당한다. 야코비 행렬식의 방정식과 네 번호의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $U \subseteq \mathbb{R}^n$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $I$는 열린 [[interval|구간]]이다. $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 행렬식과 대각합은 [[determinant|행렬식]]과 [[trace|대각합]], 조르당 가측과 부피는 [[jordan-measurable-set|조르당 가측 집합과 부피]], 그 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $\operatorname{div}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이고 $x$에 대해서만 쓴다. 속도와 함수에 쓰는 $v \cdot \nabla g$와 행렬 $Dv$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 것이다.

**흐름.** $X : U \times I \to \mathbb{R}^n$이 두 번 연속미분가능하다고 하자. $X(a, t)$는 이름표가 $a$인 입자가 시각 $t$에 있는 자리이다. $(i, j)$ 성분이 $\partial X_i/\partial a_j$인 행렬을 $Y(a, t)$로 쓰고, 다음 두 가지를 가정한다.

- 시각 $t$마다 $a$를 $X(a, t)$로 보내는 사상은 [[injective-surjective-bijective|단사]]이다.
- 모든 $(a, t)$에서 $J(a, t) = \det Y(a, t) > 0$이다.

$W = \{(X(a, t), t) : a \in U,\ t \in I\} \subseteq \mathbb{R}^{n+1}$로 둔다. 이것은 열린집합이고, $a \in U$, $t \in I$에서
$$
u(X(a, t), t) = \partial_tX(a, t)
$$
인 $u : W \to \mathbb{R}^n$이 정확히 하나 있으며 $u$는 연속미분가능하다(증명의 첫 부분). $u$를 이 흐름의 **속도**라 한다. 연속미분가능한 $f : W \to \mathbb{R}$에 대하여 함수 $\partial_tf + u \cdot \nabla f$를 $f$의 **흐름을 따라가는 미분**이라 한다.

다음이 성립한다.

1. (**입자를 따라가며 잰 변화율**) $f : W \to \mathbb{R}$가 연속미분가능하면 모든 $a \in U$, $t \in I$에서
   $$
   \begin{aligned}
   &\frac{d}{dt}f(X(a, t), t) \\
   &\ = (\partial_tf + u \cdot \nabla f)(X(a, t), t)
   \end{aligned}
   $$
   이다.
2. (**부피가 늘어나는 비율**) 모든 $a \in U$, $t \in I$에서
   $$
   \begin{aligned}
   &\partial_tJ(a, t) \\
   &\ = (\operatorname{div} u)(X(a, t), t)\,J(a, t)
   \end{aligned}
   $$
   이다.
3. (**레이놀즈 수송 정리**) $K \subseteq U$가 [[compact-space|콤팩트]]이고 조르당 가측이며 $K_t = \{X(a, t) : a \in K\}$라 하자. $f : W \to \mathbb{R}$가 연속미분가능하면 $K_t$는 콤팩트이고 조르당 가측이며, $t$에서의 값이 $\int_{K_t} f(x, t)\,dx$인 함수 $I \to \mathbb{R}$는 미분가능하고
   $$
   \begin{aligned}
   &\frac{d}{dt}\int_{K_t} f(x, t)\,dx \\
   &\ = \int_{K_t} \bigl(\partial_tf + \operatorname{div}(fu)\bigr)(x, t)\,dx
   \end{aligned}
   $$
   이다.
4. (**부피를 보존하는 흐름**) 다음 두 조건은 서로 같다.
   - (i) $U$에 포함되는 콤팩트 조르당 가측 집합 $K$마다 $\operatorname{vol}(K_t)$는 $t$에 따르지 않는다.
   - (ii) $W$의 모든 점에서 $\operatorname{div} u = 0$이다.
:::

:::english
Let $n$ be a natural number, $U \subseteq \mathbb{R}^n$ a nonempty open set and $I$ an open interval. The notions of $k$ times continuously differentiable functions, determinant, trace, Jordan measurable sets, their volume and integrals over them are those of their entries. The divergence is that of the entry on vector fields and forms and acts in $x$ only. The notations $v \cdot \nabla g$ and $Dv$ are those of the entry on the incompressible Navier–Stokes equations.

**The flow.** Let $X : U \times I \to \mathbb{R}^n$ be twice continuously differentiable. Here $X(a, t)$ is the position at time $t$ of the particle with label $a$. Let $Y(a, t)$ be the matrix with $(i, j)$ entry $\partial X_i/\partial a_j$, and assume the following.

- For each time $t$ the map sending $a$ to $X(a, t)$ is injective.
- $J(a, t) = \det Y(a, t) > 0$ for all $(a, t)$.

Put $W = \{(X(a, t), t) : a \in U,\ t \in I\} \subseteq \mathbb{R}^{n+1}$. This set is open, and there is exactly one $u : W \to \mathbb{R}^n$ with $u(X(a, t), t) = \partial_tX(a, t)$ for $a \in U$, $t \in I$, and $u$ is continuously differentiable (first part of the proof). We call $u$ the **velocity** of the flow. For a continuously differentiable $f : W \to \mathbb{R}$ the function $\partial_tf + u \cdot \nabla f$ is called the **derivative of $f$ along the flow**.

The following hold.

1. (The rate of change seen by a particle) If $f : W \to \mathbb{R}$ is continuously differentiable, then $\frac{d}{dt}f(X(a, t), t) = (\partial_tf + u \cdot \nabla f)(X(a, t), t)$ for all $a \in U$, $t \in I$.
2. (The rate at which volume grows) $\partial_tJ(a, t) = (\operatorname{div} u)(X(a, t), t)\,J(a, t)$ for all $a \in U$, $t \in I$.
3. (Reynolds transport theorem) Let $K \subseteq U$ be compact and Jordan measurable and let $K_t = \{X(a, t) : a \in K\}$. If $f : W \to \mathbb{R}$ is continuously differentiable, then $K_t$ is compact and Jordan measurable, the function $I \to \mathbb{R}$ with value $\int_{K_t} f(x, t)\,dx$ at $t$ is differentiable, and
   $$
   \begin{aligned}
   &\frac{d}{dt}\int_{K_t} f(x, t)\,dx \\
   &\ = \int_{K_t} \bigl(\partial_tf + \operatorname{div}(fu)\bigr)(x, t)\,dx.
   \end{aligned}
   $$
4. (Flows that preserve volume) The following two conditions are equivalent.
   - (i) For every compact Jordan measurable $K$ contained in $U$, $\operatorname{vol}(K_t)$ does not depend on $t$.
   - (ii) $\operatorname{div} u = 0$ at every point of $W$.
:::

## 직관

강물의 온도를 재는 방법은 두 가지입니다. 다리 위에 서서 한 자리의 온도를 재면 $\partial_tf$를 얻습니다. 배를 띄우고 물과 함께 흘러가며 재면, 그 사이에 배가 더 따뜻한 곳으로 옮겨 간 몫 $u \cdot \nabla f$가 더해집니다. (1)은 그 둘의 합이 배에서 읽는 변화율이라는 말입니다. 온도가 어느 자리에서나 시각에 따라 변하지 않아도 배 위의 온도계는 움직일 수 있습니다.

(2)는 아주 작은 물방울의 부피에 대한 말입니다. $J$는 처음 부피에 대한 지금 부피의 비이고, 그 비가 자라는 비율이 발산입니다. 발산이 양수인 곳에서는 물방울이 부풀고, 음수인 곳에서는 줄어듭니다.

(3)에서는 함수도 변하고 적분하는 영역도 움직입니다. 움직이는 영역을 처음의 이름표 $K$로 되돌리면 영역은 멈추고, 변하는 것은 함수와 $J$뿐입니다. 그래서 (1)과 (2)를 더한 것이 답입니다.

여기서 흐름 $X$는 주어진 것입니다. 속도 $u$가 먼저 주어졌을 때 입자의 자리를 구하는 것은 상미분방정식 $x' = u(x, t)$를 푸는 일이고, 해가 정해진 시각까지 있다는 것은 따로 따져야 합니다. 모양 최적화에서 [[material-derivative|물질 미분]]이라고 부르는 것은 움직이는 영역에서 푼 경계값 문제의 해를 처음 영역으로 당겨서 미분한 것이어서, 이 항목의 미분과 이름은 비슷하지만 다른 대상입니다.

## 증명

:::idea
입자의 이름표를 좌표로 쓰면 영역이 움직이지 않는다. 그러면 적분 안에서 시각으로 미분할 수 있고, 야코비 행렬식의 미분은 리우빌 공식이 준다.
:::

:::hint
$\partial_tX_i(a, t) = u_i(X(a, t), t)$의 두 변을 $a_j$로 미분하면 $Y$는 어떤 선형 상미분방정식을 만족하는가?
:::

:::proof
**속도가 정해지는 것.** $\Theta(a, t) = (X(a, t), t)$로 정한 $\Theta : U \times I \to \mathbb{R}^{n+1}$은 두 번 연속미분가능하다. 마지막 성분이 $t$이고 시각마다 $X(\cdot, t)$가 단사이므로 $\Theta$는 단사이다. $\Theta$의 야코비 행렬은 마지막 행이 $(0, \dots, 0, 1)$이고 왼쪽 위의 $n \times n$ 부분이 $Y$이므로 그 행렬식은 $J > 0$이다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)에 의해 $W = \Theta(U \times I)$는 열린집합이고 역함수 $\Theta^{-1} : W \to U \times I$는 두 번 연속미분가능하다. $u$의 조건은 $u \circ \Theta = \partial_tX$이므로 $u = (\partial_tX) \circ \Theta^{-1}$ 하나뿐이고, $\partial_tX$가 연속미분가능하므로 $u$도 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (5)).

**1의 증명.** $t$를 $(X(a, t), t)$로 보내는 곡선의 미분계수는 $(u(X(a, t), t), 1)$이다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]에 의해 구하는 미분계수는 $\sum_j u_j\,\partial_jf + \partial_tf$를 $(X(a, t), t)$에서 계산한 것이다.

**2의 증명.** $X$가 두 번 연속미분가능하므로 편미분의 순서를 바꿀 수 있다([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)). $\partial_tX_i(a, t) = u_i(X(a, t), t)$를 $a_j$로 미분하면 연쇄법칙에 의해
$$
\begin{aligned}
&\partial_tY_{ij}(a, t) \\
&\ = \sum_{k=1}^{n} (\partial_ku_i)(X(a, t), t)\,Y_{kj}(a, t)
\end{aligned}
$$
이다. 곧 $a$를 고정하면 $Y$는 연속인 계수 행렬 $A(t) = (Du)(X(a, t), t)$를 갖는 방정식 $y' = A(t)y$의 [[fundamental-matrix|행렬해]]이다. $\operatorname{tr} A(t) = (\operatorname{div} u)(X(a, t), t)$이므로 [[liouville-formula|리우빌 공식]]의 (2)가 바로 (2)이다.

**3의 증명.** $t$를 고정하자. $X(\cdot, t)$는 연속미분가능하고 단사이며 전미분이 가역이므로, $K_t$는 콤팩트이고 조르당 가측이며([[image-of-jordan-measurable-set|전미분이 가역인 사상과 조르당 가측 집합]]의 (1), (4)) [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1)에 의해
$$
\begin{aligned}
&\int_{K_t} f(x, t)\,dx = \int_K h(a, t)\,da, \\
&h(a, t) = f(X(a, t), t)\,J(a, t)
\end{aligned}
$$
이다. $J$는 연속미분가능하므로(규칙의 (7)) $h$도 연속미분가능하고, (1)과 (2)에서
$$
\begin{aligned}
\partial_th &= (\partial_tf + u \cdot \nabla f + f\operatorname{div} u)\,J \\
&= (\partial_tf + \operatorname{div}(fu))\,J
\end{aligned}
$$
이다. 괄호 안의 함수는 $(X(a, t), t)$에서 계산한다.

$K$ 위의 적분을 $t$로 미분하자. $t$를 안쪽에 품는 닫힌구간 $[\alpha, \beta] \subseteq I$를 잡는다. $\partial_th$는 콤팩트 집합 $K \times [\alpha, \beta]$에서 고르게 연속이다([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]). 그러므로 $\varepsilon > 0$에 대하여 $\delta > 0$가 있어, $|s| < \delta$이고 $t + s \in [\alpha, \beta]$이면 모든 $a \in K$에서 $|\partial_th(a, t + s) - \partial_th(a, t)| \le \varepsilon$이다. $0 < |s| < \delta$이면 [[mean-value-theorem|평균값 정리]]에 의해 몫 $s^{-1}(h(a, t + s) - h(a, t))$는 $t$와 $t + s$ 사이의 어떤 시각에서의 $\partial_th(a, \cdot)$의 값이므로, $\partial_th(a, t)$와의 차이가 $\varepsilon$ 이하이다. $K$에서 적분하면([[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1), (2))
$$
\begin{aligned}
&\Bigl|\int_K \frac{h(a, t + s) - h(a, t)}{s}\,da \\
&\quad - \int_K \partial_th(a, t)\,da\Bigr| \\
&\ \le \varepsilon\operatorname{vol}(K)
\end{aligned}
$$
이다. 따라서 미분계수는 $\int_K \partial_th(a, t)\,da$이다. $\partial_tf + \operatorname{div}(fu)$는 연속이므로 변수 바꾸기를 거꾸로 쓰면 이것은 (3)의 오른쪽이다.

**4의 증명.** $f = 1$로 둔 (3)에 의해 $\operatorname{vol}(K_t)$의 미분계수는 $\int_{K_t} \operatorname{div} u(x, t)\,dx$이다. (ii)이면 이것이 $0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 부피는 상수이다.

(ii)가 아니라 하자. $\operatorname{div} u(X(a_0, t_0), t_0) \ne 0$인 $a_0$, $t_0$이 있다. $a$에서의 값이 $(\operatorname{div} u)(X(a, t_0), t_0)\,J(a, t_0)$인 함수는 연속이고 $a_0$에서 $0$이 아니므로, $a_0$이 중심인 작은 닫힌 공 $K \subseteq U$에서 부호가 하나이다. $K$는 콤팩트이고 [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]]의 (1), (2)에 의해 조르당 가측이며 부피가 양수이다. 이 함수의 절댓값은 $K$에서 양의 최솟값을 가지므로([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]) $K$ 위의 적분은 $0$이 아니다. 그 적분이 $t_0$에서의 $\operatorname{vol}(K_t)$의 미분계수이므로 $\operatorname{vol}(K_t)$는 상수가 아니다.
:::

## 예시와 반례

:::example[벽에 부딪혀 갈라지는 흐름]
$U = \mathbb{R}^2$에서 $X(a, t) = (e^ta_1, e^{-t}a_2)$라 합시다. 시각마다 단사이고 $J = e^t \cdot e^{-t} = 1$입니다. 속도는 $u(x, t) = (x_1, -x_2)$이고 발산은 $0$입니다. 한 변이 $1$인 정사각형은 가로 $e^t$, 세로 $e^{-t}$인 직사각형이 되어 모양은 크게 변하지만 넓이는 언제나 $1$입니다. 부피를 보존한다는 것은 모양을 보존한다는 말이 아닙니다.

온도가 $f(x, t) = x_1$로 시각에 따르지 않아도, 따라가는 미분은 $u \cdot \nabla f = x_1$입니다. 입자 $a$의 온도 $e^ta_1$을 $t$로 미분한 것과 같습니다.
:::

:::example[고르게 부푸는 기체]
$X(a, t) = e^ta$이면 $u(x, t) = x$, $J = e^{nt}$이고 $\operatorname{div} u = n$입니다. 처음에 고르게 퍼져 있던 밀도가 $\rho(x, t) = e^{-nt}$로 묽어지면 $\partial_t\rho + \operatorname{div}(\rho u) = -n\rho + n\rho = 0$입니다. (3)에 의해 함께 움직이는 영역 안의 질량 $\int_{K_t} \rho$는 변하지 않습니다. 입자를 따라가며 잰 밀도는 줄어듭니다. 부피가 그만큼 늘기 때문입니다.
:::

:::counterexample[멈춰 있는 영역에 같은 공식을 쓰면]
움직이지 않는 영역 $K$에서는 $\frac{d}{dt}\int_K f = \int_K \partial_tf$이고, $\operatorname{div}(fu)$의 적분은 들어가지 않습니다. 앞의 기체에서 $K$가 반지름 $1$인 공이면 $\int_K \rho$는 $e^{-nt}\operatorname{vol}(K)$로 줄어듭니다. 그 공의 겉면을 지나 기체가 빠져나가기 때문입니다. $\operatorname{div}(fu)$의 적분은 영역의 겉면이 지나가며 쓸어 담는 양입니다.
:::

:::counterexample[한 점에 모이는 흐름]
$X(a, t) = (1 - t)a$는 $t < 1$에서 가정을 모두 만족하고 속도는 $u(x, t) = -x/(1 - t)$입니다. 시각 $1$에서는 모든 입자가 원점에 모여 단사가 아니고 $J = 0$입니다. 시각 $1$의 원점에는 $u(X(a, 1), 1) = \partial_tX(a, 1) = -a$가 되게 할 값 하나가 없습니다. 그래서 흐름의 시각은 $t < 1$까지만 잡아야 합니다.
:::

## 확인 질문

:::check[속도가 시각에 따르지 않는 흐름에서 입자의 속도는 변하지 않는가?]
변할 수 있습니다. 입자를 따라가며 잰 속도의 변화율은 $\partial_tu + (u \cdot \nabla)u$이고, $\partial_tu = 0$이어도 둘째 항이 남습니다. 벽에 부딪혀 갈라지는 흐름에서 이 가속도는 $(x_1, x_2)$입니다.
:::

:::check[발산이 0인 흐름에서 부피 대신 밀도가 1이 아닌 함수의 적분도 보존되는가?]
일반으로는 아닙니다. $\operatorname{div} u = 0$이면 (3)의 오른쪽은 $\int_{K_t}(\partial_tf + u \cdot \nabla f)$입니다. 이것이 모든 $K$에서 $0$인 것은 $f$가 입자를 따라가며 변하지 않을 때입니다.
:::
