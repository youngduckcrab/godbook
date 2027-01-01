---
title: 버거스 방정식의 초깃값 문제
title_en: The Initial Value Problem for Burgers' Equation
aliases: [버거스 방정식, 버거스 방정식의 특성직선, 특성직선의 교차, Burgers' equation, inviscid Burgers equation, crossing of characteristics]
kind: theorem
field: partial-differential-equations
msc: ["35F25", "35L60"]
level: undergrad
summary: "∂₂u + u∂₁u = 0, u(x, 0) = f(x) 의 해는 직선 x = ξ + tf(ξ) 위에서 값이 f(ξ) 로 일정하고, 이 직선들은 해가 있는 띠를 한 겹으로 덮는다. 그래서 해는 많아야 하나이고, 시각 T 까지 해가 있는 것은 정확히 모든 ξ 에서 f′(ξ) ≥ −1/T 일 때이다. 두 직선이 만나면 그 시각을 넘어서는 고전적 해가 없다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, derivative, derivative-rules, continuous-function, function, injective-surjective-bijective, inverse-function, composition-of-continuous-maps, continuity-in-metric-spaces, square-root-exists, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, trigonometric-values-and-pi-estimates, partial-derivative, continuously-differentiable-map, continuously-differentiable, derivative-and-monotonicity, open-set-in-metric-space, partial-differential-equation, transport-equation, jacobian-matrix, chain-rule-along-a-curve, first-order-linear-equation, extreme-value-theorem, mean-value-theorem, intermediate-value-theorem, chain-rule, determinant-of-triangular-matrix, determinant-and-invertibility, invertible-linear-maps, k-times-differentiable-inverse-function-theorem]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Shock Waves 장, Discontinuous Solutions 절, shock_waves.tex:66–158; Existence, Uniqueness and Asymptotic Behaviour of Solutions 절, shock_waves.tex:539–540, 1413–1426"
    checked: original
    note: "출처는 g : ℝ → ℝ 가 연속인 방정식 ∂u/∂y + g(u)∂u/∂x = 0 을 다루고 g(u) = u 일 때를 Burgers' equation 이라 부른다(71–77행). 특성방정식을 풀어 음함수 꼴 u = h(x − g(u)y) 를 얻고(79–102행), u 가 직선 x = g(h(s))y + s 위에서 값 h(s) 로 일정하다고 적는다(104–112행). g(h(s₁)) > g(h(s₂)), s₁ < s₂ 이면 두 직선이 만나는 점의 좌표를 적고 거기서 u 가 불연속이 된다고 한다(127–141행). g(u) = u 이면 그 시각은 이 항목의 (5)의 t* 이다. 이 항목은 y 를 t, h 를 f, s 를 ξ 로 쓴다. 이어서 g∘h 가 감소함수이면 해가 곡선을 따라 불연속이어서 고전적 해가 없고, h 가 해석적이어도 그렇다고 적는다. 539–540행은 g∘h 가 증가하면 고전적 해가 있다고 적는다. 이 항목의 (4)는 해가 어느 시각까지 있는지를 f' 의 하한으로 적은 것이다. 1413–1426행은 음함수 꼴을 x 로 미분해 ∂u/∂x = h'(x − g(u)y)/(1 + y g'(u)h'(x − g(u)y)) 를 얻는다. g(u) = u 이면 (3)의 (ii)의 식이다."
  - ref: lebl-diffyqs
    loc: "0.3절 Classification of differential equations (p.18); 1.9절 First-order linear PDEs 의 맺음말 (p.77)"
    checked: original
    note: "p.18 은 오른쪽에 ν𝜕²y/𝜕x² 이 있는 꼴을 Burgers' equation 이라 부른다. 이 항목의 방정식은 그 식에서 오른쪽이 0 인 것이다. p.77 은 비선형 1계 방정식에서는 특성곡선이 초깃값에도 기대고, 해가 어느 시각에 깨지는 특이점이 생길 수 있다고 적고 교통 체증을 예로 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$의 점을 $(x, t)$로 쓴다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 열린집합 위의 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 구간 위의 함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다.

**버거스 방정식.** 편미분방정식
$$
\partial_2 u + u\,\partial_1 u = 0
$$
을 **버거스 방정식**(Burgers' equation)이라 한다. 그 목록은 $\{\emptyset, (1), (2)\} = \mathcal{A}^{\le 1}$이다. 곧 $\mathbb{R}^2$의 [[open-set-in-metric-space|열린집합]] $G$에서 $u : G \to \mathbb{R}$가 [[partial-differential-equation|해]]인 것은 정확히 $u$가 연속미분가능하고 $G$의 모든 점에서 위 식이 성립할 때이다.

아래에서 $f : \mathbb{R} \to \mathbb{R}$는 연속미분가능한 함수이고 $T$는 양의 실수이다.

**띠 위의 해.** 두 집합
$$
\begin{aligned}
E_T &= \{(x, t) \in \mathbb{R}^2 : 0 \le t < T\}, \\
G_T &= \{(x, t) \in \mathbb{R}^2 : 0 < t < T\}
\end{aligned}
$$
를 생각한다. $G_T$는 열린집합이다. 함수 $u : E_T \to \mathbb{R}$가 $E_T$에서 연속이고 $G_T$에서 버거스 방정식의 해이며 모든 실수 $x$에서 $u(x, 0) = f(x)$이면, $u$를 **초깃값이 $f$인 $E_T$ 위의 해**라 한다.

**특성직선.** 실수 $\xi$, $t$에 대하여 $\sigma_t(\xi) = \xi + t f(\xi)$로 두고, 집합 $\{(\sigma_t(\xi), t) : t \in \mathbb{R}\}$를 점 $(\xi, 0)$에서 나온 **특성직선**이라 한다.

다음이 성립한다.

1. (해를 거슬러 가기) $u$가 초깃값이 $f$인 $E_T$ 위의 해이고 $(x, t) \in E_T$, $0 < t$라 하자. $\xi = x - t\,u(x, t)$로 두면 $f(\xi) = u(x, t)$이고 $\sigma_t(\xi) = x$이며, $0 \le s < T$인 모든 $s$에서 $u(\sigma_s(\xi), s) = f(\xi)$이다. 특히 $E_T$의 모든 점에서
   $$
   u(x, t) = f\bigl(x - t\,u(x, t)\bigr)
   $$
   이다.
2. (특성직선 위에서 일정하다) $u$가 초깃값이 $f$인 $E_T$ 위의 해이면, 모든 실수 $\xi$와 $0 \le t < T$인 모든 $t$에서
   $$
   u(\xi + t f(\xi),\ t) = f(\xi)
   $$
   이다.
3. (특성직선이 덮는 집합과 유일성) 초깃값이 $f$인 $E_T$ 위의 해는 많아야 하나이다. 그런 해 $u$가 있으면 다음이 성립한다.
   - (i) $0 \le t < T$인 모든 $t$에서 $\sigma_t : \mathbb{R} \to \mathbb{R}$는 순증가인 전단사이다. 곧 $E_T$의 점마다 그 점을 지나는 특성직선이 하나 있고 하나뿐이다. $u(x, t)$는 그 특성직선이 나온 점 $(\xi, 0)$에서의 값 $f(\xi)$이다.
   - (ii) 모든 $\xi$와 $0 \le t < T$인 모든 $t$에서 $0 < 1 + t f'(\xi)$이고, $0 < t < T$이면
     $$
     \partial_1 u(\sigma_t(\xi), t) = \frac{f'(\xi)}{1 + t f'(\xi)}
     $$
     이다.
4. (**띠 위의 해가 있을 조건**) 초깃값이 $f$인 $E_T$ 위의 해가 있는 것은 정확히 모든 실수 $\xi$에서
   $$
   -\frac{1}{T} \le f'(\xi)
   $$
   일 때이다.
5. (특성직선의 교차) $\xi_1 < \xi_2$이고 $f(\xi_2) < f(\xi_1)$이라 하자.
   $$
   t^* = \frac{\xi_2 - \xi_1}{f(\xi_1) - f(\xi_2)}
   $$
   로 두면 $0 < t^*$이고, $(\xi_1, 0)$과 $(\xi_2, 0)$에서 나온 두 특성직선은 시각 $t^*$에 한 점에서 만난다. $t^* < T$이면 초깃값이 $f$인 $E_T$ 위의 해는 없다.
6. (초기선을 품는 열린집합에서) 양의 실수 $m$이 모든 $\xi$에서 $|f'(\xi)| \le m$을 만족한다고 하고 $H = \{(x, t) \in \mathbb{R}^2 : |t| < 1/m\}$이라 하자. $H$에서 버거스 방정식의 해이고 모든 $x$에서 $u(x, 0) = f(x)$인 함수 $u : H \to \mathbb{R}$는 정확히 하나 있다. $|t| < 1/m$인 모든 $t$에서 $\sigma_t : \mathbb{R} \to \mathbb{R}$는 전단사이고, 모든 $\xi$에서 $u(\sigma_t(\xi), t) = f(\xi)$이다.
:::

:::english
Points of $\mathbb{R}^2$ are written $(x, t)$. The equation $\partial_2 u + u\,\partial_1 u = 0$ is **Burgers' equation**; a function $u$ on an open set $G$ of $\mathbb{R}^2$ is a solution exactly when it is continuously differentiable and satisfies the equation at every point of $G$. Let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable and $T > 0$. Put $E_T = \{(x, t) : 0 \le t < T\}$ and $G_T = \{(x, t) : 0 < t < T\}$. A function $u : E_T \to \mathbb{R}$ is a **solution on $E_T$ with initial value $f$** if it is continuous on $E_T$, solves Burgers' equation on $G_T$ and satisfies $u(x, 0) = f(x)$ for all real $x$. For real $\xi$, $t$ put $\sigma_t(\xi) = \xi + t f(\xi)$; the set $\{(\sigma_t(\xi), t) : t \in \mathbb{R}\}$ is the **characteristic line** issuing from $(\xi, 0)$.

1. (Going back along the solution) Let $u$ be a solution on $E_T$ with initial value $f$, $(x, t) \in E_T$ and $0 < t$. Put $\xi = x - t\,u(x, t)$. Then $f(\xi) = u(x, t)$, $\sigma_t(\xi) = x$, and $u(\sigma_s(\xi), s) = f(\xi)$ for $0 \le s < T$. In particular $u(x, t) = f(x - t\,u(x, t))$ on all of $E_T$.
2. (Constant along characteristic lines) If $u$ is a solution on $E_T$ with initial value $f$, then $u(\xi + t f(\xi), t) = f(\xi)$ for all real $\xi$ and $0 \le t < T$.
3. (The set covered by characteristic lines, and uniqueness) There is at most one solution on $E_T$ with initial value $f$. If $u$ is one, then: (i) for $0 \le t < T$ the function $\sigma_t : \mathbb{R} \to \mathbb{R}$ is a strictly increasing bijection, so every point of $E_T$ lies on exactly one characteristic line, and $u(x, t)$ is the value $f(\xi)$ at the point $(\xi, 0)$ from which that line issues; (ii) $0 < 1 + t f'(\xi)$ for all $\xi$ and $0 \le t < T$, and $\partial_1 u(\sigma_t(\xi), t) = \dfrac{f'(\xi)}{1 + t f'(\xi)}$ for $0 < t < T$.
4. (**When a solution on the strip exists**) A solution on $E_T$ with initial value $f$ exists exactly when $-\frac{1}{T} \le f'(\xi)$ for all real $\xi$.
5. (Crossing of characteristic lines) Let $\xi_1 < \xi_2$ and $f(\xi_2) < f(\xi_1)$, and put $t^* = \dfrac{\xi_2 - \xi_1}{f(\xi_1) - f(\xi_2)}$. Then $0 < t^*$ and the characteristic lines issuing from $(\xi_1, 0)$ and $(\xi_2, 0)$ meet at time $t^*$. If $t^* < T$, there is no solution on $E_T$ with initial value $f$.
6. (On an open set containing the initial line) Let $m > 0$ satisfy $|f'(\xi)| \le m$ for all $\xi$ and put $H = \{(x, t) : |t| < 1/m\}$. There is exactly one solution $u : H \to \mathbb{R}$ of Burgers' equation on $H$ with $u(x, 0) = f(x)$ for all $x$. For $|t| < 1/m$ the function $\sigma_t : \mathbb{R} \to \mathbb{R}$ is a bijection, and $u(\sigma_t(\xi), t) = f(\xi)$ for all $\xi$.
:::

## 직관

[[transport-equation|수송방정식]]에서는 모든 것이 같은 속도 $c$로 흘러갔습니다. 버거스 방정식에서는 속도 자리에 $u$ 자신이 들어 있습니다. 값이 큰 곳이 빨리 가고 값이 작은 곳이 천천히 갑니다. 처음에 $\xi$에 있던 값 $f(\xi)$는 자기 자신을 속도로 삼아 움직이므로, 시각 $t$에는 $\xi + t f(\xi)$에 가 있습니다. 값은 변하지 않고 속도도 변하지 않으므로 특성곡선은 직선입니다.

뒤에 있는 것이 더 빠르면 언젠가 앞의 것을 따라잡습니다. $\xi_1 < \xi_2$인데 $f(\xi_1) > f(\xi_2)$인 경우입니다. 따라잡는 시각이 (5)의 $t^*$이고, 그 점에서는 값이 $f(\xi_1)$이면서 $f(\xi_2)$여야 하므로 함수가 있을 수 없습니다. $f'(\xi) < 0$이면 $\xi$에 아주 가까운 두 점이 따라잡는 시각은 $-1/f'(\xi)$에 가깝습니다. (4)는 이 시각이 모두 $T$ 이상이면 $T$까지 해가 있다고 말합니다.

(3)의 (ii)는 해가 어떻게 깨지는지를 보여 줍니다. $f'(\xi) < 0$이고 시각 $-1/f'(\xi)$ 앞까지 해가 있으면, $t$가 그 시각으로 다가갈 때 분모가 $0$으로 가므로, $u$의 값은 그대로인데 기울기만 한없이 가팔라집니다. 파도의 앞면이 서서히 곧추서다가 넘어지는 것과 비슷합니다. 선형 방정식인 수송방정식에서는 특성직선이 모두 나란하므로 이런 일이 없습니다.

:::figure{name="burgers-equation" alt="위 그림은 x–t 평면의 특성직선들로, 오른쪽에서 서로 모여든다. 시각 1의 가로선과 ξ가 0인 특성직선이 굵게 그려져 있다. 아래 그림은 처음의 봉우리와, 오른쪽으로 기울어 앞면이 가팔라진 시각 1의 해의 그래프이다."}
아래 예시의 초깃값 $f(x) = (1 + x^2)^{-1}$입니다. 시각 $t$를 키우면 점 $(\xi, f(\xi))$가 높이를 지킨 채 속도 $f(\xi)$로 오른쪽으로 옮겨 가고, 그래프의 앞면이 가팔라집니다. $t$가 $\dfrac{8\sqrt{3}}{9}$를 넘으면 옮긴 점들의 곡선(점선)이 접혀서 더는 함수의 그래프가 아닙니다.
:::

## 증명

:::idea
해가 주어지면 $u(x, t)$를 속도로 갖는 직선을 $t = 0$까지 거슬러 갑니다. 그 위에서 $u$와 처음 값의 차는 동차 1계 선형 방정식을 만족하고 한 점에서 $0$이므로 계속 $0$입니다. 거꾸로 조건 (4)가 성립하면 $(\xi, t)$에서 $(\sigma_t(\xi), t)$로 가는 사상을 역함수 정리로 뒤집어 해를 만듭니다.
:::

:::hint
$t = 0$에서는 편도함수를 쓸 수 없습니다. (2)는 $t$가 작을 때 (1)로 거슬러 간 점이 $\xi$ 자신임을 먼저 보이면 됩니다. $f$의 그래프가 $\xi$ 가까이에서 너무 가파르지 않다는 것을 쓰세요.
:::

:::proof
$E_T$ 위의 해 $u$는 $G_T$에서 연속미분가능하므로 $G_T$의 모든 점에서 미분가능하고 그 벡터는 $(\partial_1 u, \partial_2 u)$이다([[jacobian-matrix|야코비 행렬]]의 (4)).

**1의 증명.** $k = u(x, t)$로 두면 $\xi = x - tk$이다. $0 \le s < T$인 $s$에 대하여 $\varphi(s) = u(\xi + sk, s) - k$라 하자. $\varphi$는 연속이고, $\xi + tk = x$이므로 $\varphi(t) = 0$이다. $0 < s < T$에서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)를 곡선 $(\xi + sk, s)$에 쓰면, $(\xi + sk, s)$에서의 값으로
$$
\begin{aligned}
\varphi'(s) &= k\,\partial_1 u + \partial_2 u \\
&= k\,\partial_1 u - u\,\partial_1 u \\
&= -\partial_1 u(\xi + sk, s)\,\varphi(s)
\end{aligned}
$$
이다. $s$에서의 값이 $-\partial_1 u(\xi + sk, s)$인 함수는 구간 $(0, T)$에서 연속이다. 따라서 $\varphi$는 $(0, T)$ 위에서 동차 1계 선형 방정식의 해이고 $t \in (0, T)$에서 $0$이므로, [[first-order-linear-equation|1계 선형 방정식과 적분인자]]의 (4)의 (iii)에 의해 $(0, T)$에서 $\varphi = 0$이다. $\varphi$는 $s = 0$에서 연속이므로 $\varphi(0) = 0$이다. 곧 $f(\xi) = u(\xi, 0) = k = u(x, t)$이다. 그러면 $\sigma_s(\xi) = \xi + sk$이므로 $\sigma_t(\xi) = x$이고, $\varphi = 0$은 $u(\sigma_s(\xi), s) = f(\xi)$라는 말이다. 마지막 식은 $0 < t$이면 $f(\xi) = u(x, t)$이고, $t = 0$이면 초기조건이다.

**2의 증명.** $\xi$를 하나 잡는다. $f'$은 연속이므로 $[\xi - 1, \xi + 1]$에서 유계이다([[extreme-value-theorem|최대·최소 정리]]). 그 구간에서 $|f'| \le M$인 양수 $M$을 잡는다. $s$에서의 값이 $u(\sigma_s(\xi), s)$인 함수는 $0 \le s < T$에서 연속이고 $s = 0$에서 $f(\xi)$이므로, $0 < t < T$, $t \le 1$, $tM < 1$이고 $k = u(\sigma_t(\xi), t)$가 $|k - f(\xi)| \le 1$을 만족하는 $t$가 있다. (1)을 점 $(\sigma_t(\xi), t)$에 쓰고 거기서 얻는 점을 $\eta$라 하면 $f(\eta) = k$이고
$$
\begin{aligned}
\eta - \xi &= \sigma_t(\xi) - tk - \xi \\
&= t\,(f(\xi) - f(\eta))
\end{aligned}
$$
이다. $|\eta - \xi| = t\,|f(\xi) - k| \le 1$이므로 $\eta \in [\xi - 1, \xi + 1]$이고, [[mean-value-theorem|평균값 정리]]에 의해 $|f(\xi) - f(\eta)| \le M|\xi - \eta|$이다. 따라서 $|\eta - \xi| \le tM\,|\eta - \xi|$이고, $tM < 1$이므로 $\eta = \xi$이다. (1)의 마지막 결론을 $\eta = \xi$에 쓰면 $0 \le s < T$인 모든 $s$에서 $u(\sigma_s(\xi), s) = f(\xi)$이다.

**3의 증명.** $u$가 그런 해이고 $0 \le t < T$라 하자.

(i) $x$가 실수이면 $x$는 $\sigma_t$의 값이다($0 < t$이면 (1), $t = 0$이면 $\sigma_0(x) = x$). 따라서 $\sigma_t$는 전사이다. $\sigma_t(\xi_1) = \sigma_t(\xi_2) = x$이면 (2)에 의해 $f(\xi_1) = u(x, t) = f(\xi_2)$이고, $\xi_1 = x - t f(\xi_1) = x - t f(\xi_2) = \xi_2$이다. 따라서 $\sigma_t$는 단사이다. 이제 $\xi_1 < \xi_2$라 하고 $d(s) = \sigma_s(\xi_2) - \sigma_s(\xi_1)$이라 하자. $d$는 $s$의 연속함수이고 $d(0) = \xi_2 - \xi_1 > 0$이며, 방금 본 단사에 의해 $0 \le s \le t$에서 $d(s) \ne 0$이다. $d(t) < 0$이면 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 어긋나므로 $d(t) > 0$이다. 곧 $\sigma_t$는 순증가이다. 값에 대한 말은 (2)이다.

이로써 $u(x, t) = f(\sigma_t^{-1}(x))$이고 오른쪽은 $f$만으로 정해진다. 따라서 해는 많아야 하나이다.

(ii) $\sigma_t$는 순증가이고 $\sigma_t'(\xi) = 1 + t f'(\xi)$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $0 \le 1 + t f'(\xi)$이다. 어떤 $\xi$에서 $1 + t f'(\xi) = 0$이라 하자. 그러면 $0 < t$이고 $f'(\xi) = -1/t$이다. $t < t' < T$인 $t'$을 잡으면 $1 + t' f'(\xi) = 1 - t'/t < 0$이고, 이것은 $t'$에서 얻은 부등식에 어긋난다. 따라서 $0 < 1 + t f'(\xi)$이다. $0 < t < T$인 $t$를 고정하고 (2)의 식을 $\xi$에 대하여 미분하면, [[chain-rule|연쇄 법칙]]에 의해
$$
\begin{aligned}
&\partial_1 u(\sigma_t(\xi), t)\,(1 + t f'(\xi)) \\
&\quad = f'(\xi)
\end{aligned}
$$
이다. 양변을 $1 + t f'(\xi)$로 나눈다.

**4의 증명.** 해가 있다고 하자. 어떤 $\xi$에서 $f'(\xi) < -1/T$이면 $t = -1/f'(\xi)$는 $0 < t < T$를 만족하고 $1 + t f'(\xi) = 0$이다. 이것은 (3)의 (ii)에 어긋난다. 따라서 모든 $\xi$에서 $-1/T \le f'(\xi)$이다.

거꾸로 모든 $\xi$에서 $-1/T \le f'(\xi)$라 하자. $0 \le t < T$이면
$$
\begin{aligned}
\sigma_t'(\xi) &= 1 + t f'(\xi) \\
&\ge 1 - \frac{t}{T} > 0
\end{aligned}
$$
이다. $\kappa = 1 - t/T$라 하자. $\sigma_t$는 순증가이고, 평균값 정리에 의해 $\xi > 0$이면 $\sigma_t(\xi) \ge \sigma_t(0) + \kappa\xi$, $\xi < 0$이면 $\sigma_t(\xi) \le \sigma_t(0) + \kappa\xi$이다. 따라서 $\sigma_t$는 아무리 큰 값과 아무리 작은 값도 넘어서고, 사잇값 정리에 의해 전사이다. 곧 $\sigma_t : \mathbb{R} \to \mathbb{R}$는 전단사이다. $E_T$의 점 $(x, t)$에 대하여 $\zeta(x, t) = \sigma_t^{-1}(x)$, $u(x, t) = f(\zeta(x, t))$로 정한다. $\sigma_0$은 항등함수이므로 $\zeta(x, 0) = x$이고 $u(x, 0) = f(x)$이다. $\zeta(\sigma_t(\xi), t) = \xi$이므로
$$
u(\sigma_t(\xi), t) = f(\xi) \qquad (0 \le t < T)
$$
이다. 이 $u$가 해임을 보인다.

($G_T$에서 연속미분가능) $G_T$의 점을 $(\xi, t)$로 쓰고 $\Psi(\xi, t) = (\sigma_t(\xi), t)$로 정한 사상 $\Psi : G_T \to \mathbb{R}^2$를 생각한다. $G_T$는 열린집합이다. 첫째 성분의 편도함수는 $1 + t f'(\xi)$와 $f(\xi)$, 둘째 성분의 편도함수는 $0$과 $1$이고 모두 연속이므로 $\Psi$는 연속미분가능하다([[continuously-differentiable-map|연속미분가능한 사상]]의 (1)). $\Psi(\xi, t) = \Psi(\xi', t')$이면 $t = t'$이고 $\sigma_t(\xi) = \sigma_t(\xi')$이므로 $\xi = \xi'$이다. 곧 $\Psi$는 단사이다. $\sigma_t$가 전사이므로 $\Psi(G_T) = G_T$이다. [[jacobian-matrix|야코비 행렬]]은
$$
[D\Psi(\xi, t)] = \begin{pmatrix} 1 + t f'(\xi) & f(\xi) \\ 0 & 1 \end{pmatrix}
$$
이고, 행렬식 $1 + t f'(\xi)$는 $G_T$의 모든 점에서 양수이므로([[determinant-of-triangular-matrix|삼각행렬의 행렬식]]) $D\Psi(\xi, t)$는 모든 점에서 가역이다([[determinant-and-invertibility|행렬식과 가역성]]의 (1), [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). 이로써 [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (4)의 가정, 곧 열린집합 $G_T$ 위에서 연속미분가능하고 단사이며 모든 점에서 전미분이 가역이라는 것이 갖추어졌다. 그 정리에 의해 $\Psi$의 역함수 $G_T \to G_T$는 연속미분가능하다. 그 첫째 성분이 $\zeta$이므로 $\zeta$는 $G_T$에서 연속미분가능하고, 연쇄 법칙에 의해 $u = f \circ \zeta$도 그렇다($\partial_j u = f'(\zeta)\,\partial_j \zeta$가 연속이다).

(방정식) $\xi$를 고정하고 $0 < t < T$에서 $u(\sigma_t(\xi), t) = f(\xi)$를 $t$에 대하여 미분한다. 곡선 $(\sigma_t(\xi), t)$의 미분계수는 $(f(\xi), 1)$이므로 이 곡선 위의 점에서
$$
f(\xi)\,\partial_1 u + \partial_2 u = 0
$$
이고, 거기서 $f(\xi) = u$이다. $\Psi(G_T) = G_T$이므로 $G_T$의 모든 점이 이런 꼴이다. 따라서 $G_T$에서 버거스 방정식이 성립한다.

($E_T$에서 연속) $G_T$의 점에서는 이미 연속이다. $(x_0, 0)$에서의 연속을 보인다. $\varepsilon > 0$이라 하자. $f$는 $x_0$에서 연속이므로 양수 $\delta$가 있어 $|\eta - x_0| < \delta$이면 $|f(\eta) - f(x_0)| < \varepsilon$이다. $\delta' = \delta/2$로 두고
$$
\begin{aligned}
A &= 1 + |f(x_0 + \delta')| \\
&\quad + |f(x_0 - \delta')|
\end{aligned}
$$
라 하자. $0 \le t < T$이고 $tA < \delta'/2$이면
$$
\begin{aligned}
\sigma_t(x_0 + \delta') &> x_0 + \delta'/2, \\
\sigma_t(x_0 - \delta') &< x_0 - \delta'/2
\end{aligned}
$$
이다. 여기에 더해 $|x - x_0| < \delta'/2$이면 $\sigma_t(x_0 - \delta') < x < \sigma_t(x_0 + \delta')$이고, $\sigma_t$가 순증가이므로 $|\zeta(x, t) - x_0| < \delta' < \delta$이다. 따라서 $|u(x, t) - f(x_0)| < \varepsilon$이다. 이런 $(x, t)$는 $(x_0, 0)$에 충분히 가까운 $E_T$의 점을 모두 포함한다.

**5의 증명.** $0 < t^*$는 분명하고, $t^*(f(\xi_1) - f(\xi_2)) = \xi_2 - \xi_1$에서 $\sigma_{t^*}(\xi_1) = \sigma_{t^*}(\xi_2)$이다. $t^* < T$이고 해가 있으면 $\sigma_{t^*}$는 (3)의 (i)에 의해 단사여야 하므로 모순이다.

**6의 증명.** $|t| < 1/m$이면 $\sigma_t'(\xi) = 1 + t f'(\xi) \ge 1 - |t|m > 0$이다. (4)의 증명에서 $\kappa = 1 - |t|m$으로 두면 $\sigma_t : \mathbb{R} \to \mathbb{R}$는 전단사이다. $\Psi(\xi, t) = (\sigma_t(\xi), t)$를 열린집합 $H$에서 생각하면, (4)의 증명에서처럼 $\Psi$는 연속미분가능하고 단사이며 $\Psi(H) = H$이고 행렬식 $1 + t f'(\xi)$는 $H$에서 양수이다. 같은 역함수 정리와 같은 계산으로, $u(\sigma_t(\xi), t) = f(\xi)$로 정해지는 $u : H \to \mathbb{R}$는 연속미분가능하고 $H$에서 버거스 방정식의 해이며 $u(x, 0) = f(x)$이다.

$v : H \to \mathbb{R}$도 그런 해라 하자. $\xi$를 고정하고 $k = f(\xi)$, $\varphi(s) = v(\xi + sk, s) - k$라 하면, (1)의 증명의 계산에 의해 $\varphi$는 구간 $(-1/m, 1/m)$ 위에서 $s$에서의 계수가 $-\partial_1 v(\xi + sk, s)$인 동차 1계 선형 방정식의 해이다. $\varphi(0) = v(\xi, 0) - f(\xi) = 0$이므로 $\varphi = 0$이다. 곧 $v(\sigma_s(\xi), s) = f(\xi) = u(\sigma_s(\xi), s)$이다. $\Psi(H) = H$이므로 $H$에서 $v = u$이다.
:::

## 예시와 반례

:::example[봉우리 모양의 초깃값 1/(1 + x²)]
$f(x) = (1 + x^2)^{-1}$이면 $f'(x) = -2x(1 + x^2)^{-2}$입니다. $f'$을 다시 미분하면
$$
f''(x) = \frac{6x^2 - 2}{(1 + x^2)^3}
$$
이므로 $f'$은 $x = 1/\sqrt{3}$에서 가장 작고 그 값은 $-3\sqrt{3}/8$입니다. (4)에 의해 초깃값이 $f$인 $E_T$ 위의 해가 있는 것은 정확히
$$
T \le \frac{8}{3\sqrt{3}} = \frac{8\sqrt{3}}{9}
$$
일 때입니다. 이 수는 약 $1.54$입니다. $u$를 $x$와 $t$의 간단한 식으로 적지 않고도 언제까지 해가 있는지를 알 수 있습니다.
:::

:::counterexample[어떤 T 에서도 해가 없는 초깃값 x²]
$f(x) = x^2$은 몇 번이든 미분가능하지만 $f'(x) = 2x$는 $x$가 음수로 멀리 갈수록 한없이 작아집니다. $T$가 아무리 작은 양수여도 $x = -1/T$에서 $f'(x) = -2/T < -1/T$이므로 (4)에 의해 $E_T$ 위의 해가 없습니다. 왼쪽 멀리에서 출발한 값은 매우 크고 빨라서, 이웃한 특성직선이 만나는 시각이 $0$에 얼마든지 가까워집니다.
:::

:::example[초깃값 cos x 에서 만나는 두 특성직선]
$f(x) = \cos x$이면 $f(0) = 1$, $f(\pi) = -1$입니다. (5)에서 $\xi_1 = 0$, $\xi_2 = \pi$로 두면 $t^* = \pi/2$이고, 두 직선은 점 $(\pi/2, \pi/2)$에서 만납니다. 해가 있다면 그 점의 값이 $1$이면서 $-1$이어야 합니다. 그러나 해는 그보다 먼저 깨집니다. $f'(x) = -\sin x$의 최솟값이 $-1$이므로 (4)에 의해 $E_T$ 위의 해가 있는 것은 정확히 $T \le 1$일 때입니다.
:::

## 확인 질문

:::check[f 가 상수함수이면 (4)–(6) 은 무엇을 말하는가?]
$f' = 0$이므로 (4)의 조건이 모든 $T$에서 성립하고, 해는 값이 그 상수인 상수함수입니다. $f(\xi_2) < f(\xi_1)$인 두 점이 없으므로 (5)는 아무것도 말하지 않습니다. (6)은 $m$으로 아무 양수나 쓸 수 있습니다. 특성직선은 모두 나란합니다.
:::

:::check[(4) 의 조건에 등호가 들어가도 되는 까닭은 무엇인가?]
$f'(\xi) = -1/T$인 점이 있으면 $1 + t f'(\xi)$가 $0$이 되는 시각은 $t = T$입니다. $E_T$는 $t = T$를 품지 않으므로 그 안에서는 $1 + t f'(\xi) > 0$입니다. 이때 $T$보다 큰 $T'$으로 만든 $E_{T'}$ 위에는 해가 없습니다.
:::

:::check[u = f(x − tu) 를 만족하는 u 를 찾으면 그것이 곧 해인가?]
아닙니다. 이 식은 해가 만족해야 하는 식일 뿐이고, 한 점에서 이 식을 만족하는 수가 둘 이상일 수도 있습니다. 예를 들어 $f(x) = -x$이고 $t = 1$, $x = 0$이면 식은 $u = u$가 되어 모든 수가 만족합니다. (4)의 조건이 있으면 $0 \le t < T$에서 $\sigma_t$가 전단사이므로 점마다 그런 수가 하나뿐이고, 그렇게 정한 함수가 해입니다.
:::
