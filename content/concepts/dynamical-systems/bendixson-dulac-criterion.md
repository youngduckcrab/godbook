---
title: 벤딕손–뒬락 판정법
title_en: The Bendixson–Dulac Criterion
aliases: [벤딕손 판정법, 뒬락 판정법, 뒬락 함수, 주기해가 없다는 판정, 발산의 부호와 주기해, Bendixson criterion, Bendixson's negative criterion, Dulac's criterion, Dulac function, Bendixson–Dulac theorem]
kind: theorem
field: dynamical-systems
msc: ["34C25", "37E35", "34C05"]
level: undergrad
proof: full
summary: "평면의 벡터장 f에 함수 B를 곱한 Bf의 발산 ∂₁(Bf)₁ + ∂₂(Bf)₂가 부호를 바꾸지 않고 어떤 열린 부분집합에서도 항등적으로 0이 되지 않으면, 정의역이 단일연결일 때 x′ = f(x)에는 주기해가 없다. 정의역에 점 하나의 구멍이 있으면 주기해의 궤도는 많아야 하나이고, 있으면 그 점을 둘러싼다. 그린 정리로 증명한다."
requires: [set, subset, set-operations, function, real-number-arithmetic, order-properties-of-reals, interval, real-function-space, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, connected-space, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, partial-derivative, exponential-function, square-root-exists, complex-plane-as-metric-space, zero-derivative-on-a-region, simply-connected-space, fundamental-group-of-convex-sets, plane-and-complex-plane, periodic-curve, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, simple-closed-curve, jordan-curve-theorem, inside-of-a-simple-closed-curve, nested-simple-closed-curves, green-theorem-inside-a-simple-closed-curve, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, poincare-bendixson-theorem]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Problem 7.11 (Bendixson's criterion), Problem 7.12 (Dulac's criterion) (p.227), ṙ = rf(r), θ̇ = 1 의 예 (p.226); 6.7절 Newton's equation in one dimension, Problem 6.27 (p.207)"
    checked: original
    note: "Problem 7.11 은 단일연결 영역 U 에서 div f 가 'does not change sign and does not vanish identically' 이면 U 에 온전히 포함되는 주기 궤도가 없음을 보이라는 문제이고, 선적분과 평면의 가우스 정리를 쓰라는 힌트가 있다. Problem 7.12 는 div(αf) 로 바꾼 것이다. (3)이 이 두 문제의 진술에 해당하고, 가정은 다르다. 출처는 U 전체에서 항등적으로 0 이 아니라는 것을 가정하고, 이 항목은 공집합이 아닌 모든 열린 부분집합에서 항등적으로 0 이 아니라는 것을 가정한다. 반례 '한 원판에서만 발산이 0인 벡터장'은 출처의 가정을 U = ℝ² 에서 만족하면서 주기해를 갖는다. Problem 7.11 은 이어서 p(x) > 0 일 때 ẍ + p(x)ẋ + q(x) = 0 에 주기해가 없음을 보이라고 한다. 첫째 확인 질문의 방정식은 이 꼴에서 p(x) = x² 으로 두어 p 가 한 점에서 0 이 되는 경우이다. Problem 6.27 의 (i)은 마찰이 자리에 따라 다른 ẍ = −η(x)ẋ − U′(x), η(x) > 0 에 주기해가 없음을 에너지로 보이라는 문제이다. 예시 '원점을 뺀 평면의 하나뿐인 주기해의 궤도'와 반례 '한 원판에서만 발산이 0인 벡터장'의 벡터장은 출처 p.226 의 꼴 ẋ = −y + f(r)x, ẏ = x + f(r)y 이다."
  - ref: planetmath-dynamical-systems
    loc: "Bendixson's negative criterion, 34C25-BendixsonsNegativeCriterion.tex:40–44; proof of Bendixson's negative criterion, 34C25-ProofOfBendixsonsNegativeCriterion.tex:41–49; Dulac's criteria, 34C25-DulacsCriteria.tex:40–44; van der Pol equation, 34C25-VanDerPolEquation.tex:72–81"
    checked: original
    note: "출처는 단일연결 영역 E 에서 발산이 'always of the same sign but not identically zero' 이면 주기해가 없다고 적고, 증명에서 안쪽 위의 적분이 0 이 아니라는 것을 이 가정에서 얻는다. 이 항목의 가정은 그보다 강하다. (1)의 증명은 출처의 증명과 같은 계산이다. Dulac's criteria 는 함수 p(x, y) 를 곱한 꼴을 적고, 고리 모양 영역에서는 주기해가 많아야 하나라고 덧붙인다. (4)는 점 하나를 뺀 영역에서의 이 결론이다. 예시 '좁은 띠 안의 판데르폴 방정식'의 방정식은 출처의 van der Pol 방정식 d²x/dt² − μ(1 − x²)dx/dt + x = 0 을 1계로 옮긴 것이다."
  - ref: gasull-giacomini-bendixson-dulac
    loc: "1절 Introduction (pp.2–3), Theorem 1.2 (p.3), 2.1절 Proof of Theorem 1.2, Theorem 2.1 (p.4)"
    checked: original
    note: "출처 Theorem 2.1 은 ℝ² − U 의 유계인 성분이 ℓ 개인 열린집합 U 와 0 이상의 값을 갖는 연속미분가능한 B 에 대하여, div(BX) 가 부호를 바꾸지 않고 측도가 0 인 집합에서만 0 이면 극한 순환이 U 에 많아야 ℓ 개라는 것이다. (4)는 유계인 성분이 점 하나인 경우의 주기해의 궤도에 관한 진술이다. 이 항목은 B 의 부호를 가정하지 않고, 측도가 0 이라는 가정 대신 열린집합에 관한 가정을 쓴다. 출처 Theorem 2.1 에는 극한 순환이 쌍곡적이라는 것과 그 안정성에 관한 결론도 있고, 이 항목은 그것을 다루지 않는다. 출처 p.2 는 Bendixson 이 1901년에 이 정리를 처음 적었고 Dulac 이 1937년에 곱하는 함수를 넣어 넓혔다고 적는다."
  - ref: lebl-diffyqs
    loc: "8.4절 Limit cycles, Theorem 8.4.2 와 각주, 그 뒤 (p.376), Example 8.4.5 와 Exercise 8.4.103 (p.377). 쪽수는 version 6.12 의 PDF"
    checked: original
    note: "출처 Theorem 8.4.2 는 단일연결 영역에서 발산이 고립된 점이나 곡선 같은 작은 집합을 빼고 늘 양수이거나 늘 음수이면 닫힌 궤도가 없다고 증명 없이 진술하고, 각주에 함수를 곱한 꼴을 적는다((3)). 발산이 점 몇 개나 곡선에서 0 이어도 되지만 더 큰 집합에서는 안 된다는 설명은 조건 (나)와 같은 뜻이다. 예시 '좁은 띠 안의 판데르폴 방정식'은 Exercise 8.4.103(판데르폴 방정식의 극한 순환이 −1 < x < 1 인 곳에 모두 들 수 없음을 보이는 문제)과 같은 내용이다. Example 8.4.5 는 구멍이 있는 영역에서 발산이 늘 양수인데 닫힌 궤도가 있는 예이고, 예시 '원점을 뺀 평면의 하나뿐인 주기해의 궤도'가 다른 방정식으로 같은 것을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[continuously-differentiable-map|연속미분가능한 사상]]이다. 그러면 $f$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)). $x' = f(x)$의 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], "주기해의 궤도"는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 것이다. 주기해의 궤도 $O$는 $\mathbb{R}^2$의 단순 닫힌 곡선이고(같은 정리의 (7)), 그 안쪽 $\operatorname{ins}(O)$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결은 [[simply-connected-space|단일연결 공간]], $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다.

$B : U \to \mathbb{R}$가 연속미분가능한 함수이고, $F_1 = Bf_1$, $F_2 = Bf_2$라 하자. 여기서 $f_1$, $f_2$는 $f$의 성분 함수이다. $U$ 위의 함수
$$
q = \partial_1 F_1 + \partial_2 F_2
$$
가 다음 두 조건을 만족한다고 하자.

- (가) $U$의 모든 점에서 $0 \le q$이거나, $U$의 모든 점에서 $q \le 0$이다.
- (나) $U$의 부분집합이고 공집합이 아닌 모든 열린집합에 $q(x) \ne 0$인 점 $x$가 있다.

$U$의 모든 점에서 $0 < q$이거나 모든 점에서 $q < 0$이면 두 조건이 성립한다. $B$의 부호는 가정하지 않는다. 이런 $B$를 $U$에서 $f$의 **뒬락 함수**(Dulac function)라 부르기도 한다. $B$가 값이 $1$인 상수함수이면 $q = \partial_1 f_1 + \partial_2 f_2$이다. 다음이 성립한다.

1. (안쪽이 정의역에 드는 궤도) $\operatorname{ins}(O) \subseteq U$인 $x' = f(x)$의 주기해의 궤도 $O$는 없다.
2. (겹친 두 궤도) $O$와 $O'$이 주기해의 궤도이고 $O' \subseteq \operatorname{ins}(O)$이면, 집합 $(\operatorname{ins}(O) \cup O) - \operatorname{ins}(O')$은 $U$에 포함되지 않는다.
3. (**벤딕손–뒬락 판정법**) $\varpi(U)$가 단일연결 영역이면 $x' = f(x)$에는 주기해가 없다. $U$가 볼록하면 이 가정이 성립한다. $B$의 값이 모두 $1$인 경우를 벤딕손 판정법, 일반 $B$의 경우를 뒬락 판정법이라 한다.
4. (구멍이 점 하나일 때) $V$가 $\mathbb{R}^2$의 열린집합이고 $\varpi(V)$가 단일연결 영역이며, $a \in V$이고 $U = V - \{a\}$라 하자. 그러면 $x' = f(x)$의 주기해의 궤도는 많아야 하나이고, 그것을 $O$라 하면 $a \in \operatorname{ins}(O)$이다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ is a continuously differentiable map. Then $f$ satisfies the assumption of the entry on equilibrium points and asymptotic stability (part (4) of the entry on local Lipschitz continuity of continuously differentiable maps). Periodic solutions of $x' = f(x)$ are those of the entry on orbits, and "the orbit of a periodic solution" is that of the Poincaré–Bendixson theorem. The orbit $O$ of a periodic solution is a simple closed curve in $\mathbb{R}^2$ (part (7) of that theorem), and its inside $\operatorname{ins}(O)$ is that of part (7) of the Jordan curve theorem. Regions, simple connectedness and $\varpi : \mathbb{R}^2 \to \mathbb{C}$ are those of the entries on regions, on simply connected spaces and on $\mathbb{R}^2$ and $\mathbb{C}$.

Let $B : U \to \mathbb{R}$ be a continuously differentiable function, and let $F_1 = Bf_1$ and $F_2 = Bf_2$, where $f_1$, $f_2$ are the component functions of $f$. Suppose that the function
$$
q = \partial_1 F_1 + \partial_2 F_2
$$
on $U$ satisfies the following two conditions.

- (a) $0 \le q$ at every point of $U$, or $q \le 0$ at every point of $U$.
- (b) Every nonempty open set contained in $U$ has a point $x$ with $q(x) \ne 0$.

If $0 < q$ at every point of $U$, or $q < 0$ at every point of $U$, then both conditions hold. No assumption is made on the sign of $B$. Such a $B$ is also called a **Dulac function** of $f$ on $U$. If $B$ is the constant function with value $1$, then $q = \partial_1 f_1 + \partial_2 f_2$. The following hold.

1. (Orbits whose inside lies in the domain) There is no orbit $O$ of a periodic solution of $x' = f(x)$ with $\operatorname{ins}(O) \subseteq U$.
2. (Two nested orbits) If $O$ and $O'$ are orbits of periodic solutions and $O' \subseteq \operatorname{ins}(O)$, then the set $(\operatorname{ins}(O) \cup O) - \operatorname{ins}(O')$ is not contained in $U$.
3. (**The Bendixson–Dulac criterion**) If $\varpi(U)$ is a simply connected region, then $x' = f(x)$ has no periodic solution. This assumption holds if $U$ is convex. The case where all values of $B$ are $1$ is called Bendixson's criterion, and the case of a general $B$ is called Dulac's criterion.
4. (When the hole is a single point) Let $V$ be an open subset of $\mathbb{R}^2$ such that $\varpi(V)$ is a simply connected region, let $a \in V$ and let $U = V - \{a\}$. Then $x' = f(x)$ has at most one orbit of a periodic solution, and if $O$ is that orbit, then $a \in \operatorname{ins}(O)$.
:::

## 직관

푸앵카레–벤딕손 정리는 주기해가 있다는 것을 알려 줍니다. 반대로 주기해가 없다는 것은 어떻게 알 수 있을까요? 해를 하나하나 따라가 볼 수는 없습니다. 이 판정법은 벡터장의 미분만 계산해서 답을 줍니다.

$\partial_1 f_1 + \partial_2 f_2$를 벡터장 $f$의 발산이라고 부릅니다. 화살표를 물의 흐름으로 보면 발산이 양수인 곳에서는 물이 솟아납니다. 어떤 울타리 안의 모든 곳에서 물이 솟아난다면, 그 물은 울타리를 넘어 밖으로 나가야 합니다. 그런데 주기해의 궤도를 울타리로 삼으면 화살표가 울타리에 나란하므로 아무것도 울타리를 넘지 못합니다. 그래서 그런 궤도는 있을 수 없습니다. 이 말을 식으로 옮긴 것이 그린 정리입니다.

함수 $B$를 곱하는 까닭은 무엇일까요? $B$가 양수이면 $Bf$의 화살표는 $f$의 화살표와 방향이 같고 길이만 다릅니다. 궤도에 나란하다는 것은 그대로이고 발산만 달라집니다. $f$의 발산이 부호를 바꾸어도 알맞은 $B$를 곱하면 바꾸지 않게 될 수 있습니다. $B$는 식을 보고 이것저것 시도해서 찾습니다.

정의역에 구멍이 있으면 궤도의 안쪽이 정의역 밖으로 나갈 수 있고, 그때에는 구멍에서 무엇이 빠져나가는지 알 수 없습니다. 그래도 구멍을 둘러싼 궤도가 둘 있다면 그 사이의 고리에는 구멍이 없습니다. 고리에 같은 논법을 쓰면 (4)가 나옵니다.

## 증명

:::idea
궤도를 따라 벡터장 $(-F_2, F_1)$의 선적분을 계산하면, 이 벡터장이 궤도의 접벡터와 수직이므로 $0$이다. 그린 정리에 의해 이 선적분은 안쪽 위의 $q$의 적분이거나 그 부호를 바꾼 것인데, (가)와 (나) 때문에 그 적분은 $0$이 아니다. 궤도가 둘 겹쳐 있을 때에는 두 곡선 사이의 그린 정리를 쓴다.
:::

:::hint
$\varphi_y$가 주기해이면 궤도의 매개화를 $\varphi_y$ 자신으로 잡을 수 있다. 접벡터는 $f(\varphi_y(t))$이다.
:::

:::hint
$-F_2f_1 + F_1f_2$는 얼마인가?
:::

:::hint
(4)에서 두 궤도가 있으면 (1) 때문에 둘 다 $a$를 안쪽에 품는다. 안쪽이 만나는 서로소인 두 단순 닫힌 곡선은 어떻게 놓여 있는가?
:::

:::proof
**준비: 궤도를 따른 선적분.** [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (4)와 (5)에 의해 $F_1$, $F_2$와 $F = (F_1, F_2) : U \to \mathbb{R}^2$는 연속미분가능하고 $q$는 연속이다. $O$를 $x' = f(x)$의 주기해의 궤도라 하고, $\varphi_y$가 주기해이고 $y$의 궤도가 $O$인 $y$를 잡아 그 가장 작은 주기를 $T_0$이라 하자. [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (3)의 (ii)에 의해 $\varphi_y : \mathbb{R} \to \mathbb{R}^2$는 단순 $T_0$-주기 곡선이고, [[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (1)에 의해 연속미분가능하며 $\varphi_y'(t) = f(\varphi_y(t))$이다. $\gamma = \varphi_y|_{[0, T_0]}$이라 하고 $U$ 안의 닫힌 곡선열 $(\gamma)$를 생각하자. [[green-theorem-inside-a-simple-closed-curve|단순 닫힌 곡선의 안쪽의 그린 정리와 넓이]]의 (4)에 의해 $(\gamma)$는 $O$를 한 바퀴 돌므로, $(\gamma)$와 그것을 뒤집은 $(\gamma)^-$ 가운데 정확히 하나가 $O$를 반시계 방향으로 돈다. 그것을 $\Gamma_O$라 하자.

모든 $t \in [0, T_0]$에서 $z = \varphi_y(t)$라 하면
$$
\begin{aligned}
&-F_2(z)f_1(z) + F_1(z)f_2(z) \\
&\; = B(z)\bigl(-f_2(z)f_1(z) \\
&\qquad\qquad + f_1(z)f_2(z)\bigr) \\
&\; = 0
\end{aligned}
$$
이다. [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)에 의해 $(\gamma)$를 따른 $-F_2\,dx + F_1\,dy$의 선적분은 이 값의 적분이므로 $0$이다. 뒤집으면 선적분의 부호만 바뀌므로([[properties-of-line-integrals|선적분의 성질]]의 (5))
$$
\int_{\Gamma_O} -F_2\,dx + F_1\,dy = 0 \qquad (*)
$$
이다.

**(1)** $\operatorname{ins}(O) \subseteq U$인 주기해의 궤도 $O$가 있다고 하자. $O \subseteq U$이므로 $O \cup \operatorname{ins}(O) \subseteq U$이고, 단순 닫힌 곡선의 안쪽의 그린 정리와 넓이의 (7)의 (i)과 $(*)$에 의해
$$
\int_{\operatorname{ins}(O)} q = 0
$$
이다. 한편 $\operatorname{ins}(O)$는 $U$에 포함되는 공집합이 아닌 열린집합이므로 (나)에 의해 그 안에 $q(x) \ne 0$인 $x$가 있다. (가)에 의해 $q$는 부호를 바꾸지 않으므로, 같은 (7)의 (ii)에 의해 이 적분은 $0$이 아니다. 모순이다.

**(2)** $E = (\operatorname{ins}(O) \cup O) - \operatorname{ins}(O')$이라 하고 $E \subseteq U$라 하자. 단순 닫힌 곡선의 안쪽의 그린 정리와 넓이의 (6)과 (7)의 (i)에 의해, 두 곡선열 $\Gamma_O$와 $\Gamma_{O'}$을 따른 $-F_2\,dx + F_1\,dy$의 선적분의 차는 $\int_E q$이다. $(*)$를 $O$와 $O'$에 쓰면 $\int_E q = 0$이다. 그런데 (6)에 의해
$$
\operatorname{ins}(O) - (O' \cup \operatorname{ins}(O'))
$$
은 공집합이 아닌 열린집합이고 $E$에, 따라서 $U$에 포함된다. (나)에 의해 이 집합에 $q(x) \ne 0$인 점이 있으므로 (가)와 (7)의 (ii)에 의해 $\int_E q \ne 0$이다. 모순이다.

**(3)** $x' = f(x)$에 주기해가 있다고 하고 그 궤도를 $O$라 하자. $\varpi(O)$는 $\mathbb{C}$의 단순 닫힌 곡선이고 $\varpi(O) \subseteq \varpi(U)$이다. $\varpi(U)$가 단일연결 영역이므로 [[inside-of-a-simple-closed-curve|안쪽은 원판과 위상동형이다]]의 (4)에 의해 $\operatorname{ins}(\varpi(O)) \subseteq \varpi(U)$이고, 조르당 곡선 정리의 (7)에 의해 $\operatorname{ins}(O) \subseteq U$이다. 이것은 (1)과 어긋난다.

$U$가 볼록하다고 하자. $\varpi$는 선형이고 위상동형사상이므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (2)와 (3)) $\varpi(U)$는 열린집합이고 그 두 점을 잇는 선분을 품는다. 따라서 영역과 도함수가 0 인 함수의 (1)의 (i)에 의해 영역이고($U = \emptyset$이면 공집합은 영역이다), 단일연결 공간의 (4)의 (i)과 (ii)에 의해 단일연결이다.

**(4)** $O$가 주기해의 궤도이면 $O \subseteq U \subseteq V$이고, (3)에서와 같이 $\operatorname{ins}(O) \subseteq V$이다. $a \notin \operatorname{ins}(O)$이면 $\operatorname{ins}(O) \subseteq V - \{a\} = U$가 되어 (1)과 어긋난다. 따라서 $a \in \operatorname{ins}(O)$이다.

$O$와 $O'$이 서로 다른 두 주기해의 궤도라 하자. 해의 궤도와 주기해의 (1)에 의해 $O \cap O' = \emptyset$이고, 방금 본 것에 의해 $a \in \operatorname{ins}(O) \cap \operatorname{ins}(O')$이다. $\varpi$로 옮겨 [[nested-simple-closed-curves|겹쳐 있는 단순 닫힌 곡선]]의 (2)를 쓰면, 필요하면 두 이름을 바꾸어 $\operatorname{ins}(O') \cup O' \subseteq \operatorname{ins}(O)$라 할 수 있다. $a \in \operatorname{ins}(O')$이므로
$$
\begin{aligned}
&(\operatorname{ins}(O) \cup O) - \operatorname{ins}(O') \\
&\quad \subseteq V - \{a\} = U
\end{aligned}
$$
이다. 이것은 (2)와 어긋난다. 따라서 주기해의 궤도는 많아야 하나이다.
:::

## 예시와 반례

:::example[좁은 띠 안의 판데르폴 방정식]
$\mu$가 양수이고
$$
\begin{aligned}
f_1(x) &= x_2, \\
f_2(x) &= -x_1 + \mu(1 - x_1^2)x_2
\end{aligned}
$$
이라 합시다. $y'' - \mu(1 - y^2)y' + y = 0$을 옮긴 식입니다. $B$의 값을 모두 $1$로 두면 $q(x) = \mu(1 - x_1^2)$입니다. 띠 $\{x : |x_1| < 1\}$은 볼록한 열린집합이고 여기에서 $q$는 양수이므로, (3)에 의해 이 띠에 포함되는 주기해의 궤도는 없습니다. 따라서 $\mathbb{R}^2$에서 이 방정식에 주기해가 있다면 그 해는 $|x_1| \ge 1$인 곳을 반드시 지납니다. 평면 전체에서는 $q$가 부호를 바꾸므로 $B = 1$로는 주기해가 있는지 알 수 없습니다.
:::

:::example[발산이 부호를 바꿀 때 곱하는 함수]
$\mathbb{R}^2$에서
$$
\begin{aligned}
f_1(x) &= x_2, \\
f_2(x) &= -x_1 - 2x_2 + 3x_2^2
\end{aligned}
$$
이라 합시다. $\partial_1 f_1 + \partial_2 f_2 = 6x_2 - 2$는 $x_2 = \tfrac{1}{3}$을 경계로 부호가 바뀝니다. $B(x) = \exp(-6x_1)$을 곱하면
$$
\begin{aligned}
q(x) &= -6x_2\exp(-6x_1) \\
&\quad + (6x_2 - 2)\exp(-6x_1) \\
&= -2\exp(-6x_1)
\end{aligned}
$$
이고 이 값은 늘 음수입니다. $\mathbb{R}^2$는 볼록하므로 (3)에 의해 주기해가 없습니다.
:::

:::example[원점을 뺀 평면의 하나뿐인 주기해의 궤도]
$V = \mathbb{R}^2$, $a = 0$이고 $x \ne 0$에서 $f(x) = Jx + (1 - \lVert x \rVert^{-2})x$라 합시다. $J$는 [[plane-and-complex-plane|직각 회전]]입니다. $\partial_1$과 $\partial_2$를 계산하면 $Jx$와 $\lVert x \rVert^{-2}x$의 발산은 $0$이고 $x$의 발산은 $2$이므로, $B = 1$일 때 $q$의 값은 모두 $2$입니다. $\lVert x \rVert = 1$이면 $f(x) = Jx$이고, $x$에서 출발한 해는 [[flow-examples|흐름의 예]]의 (5)의 회전이므로 단위원은 주기해의 궤도입니다. (4)에 의해 주기해의 궤도는 이것뿐입니다. $q$가 양수인데도 주기해가 있는 것은 정의역에 구멍이 있기 때문입니다. (3)에서 단일연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[한 원판에서만 발산이 0인 벡터장]
$g(x) = 0$($\lVert x \rVert \le 1$), $g(x) = (\lVert x \rVert - 1)^2$($1 < \lVert x \rVert$)이라 하고 $\mathbb{R}^2$에서 $f(x) = Jx + g(x)x$라 합시다. $1 < \lVert x \rVert$에서 $\partial_k g(x) = 2(\lVert x \rVert - 1)x_k/\lVert x \rVert$이고, 이 값은 $\lVert x \rVert$가 $1$로 갈 때 $0$으로 갑니다. 그래서 $g$와 $f$는 $\mathbb{R}^2$에서 연속미분가능합니다. $B = 1$일 때 $1 < \rho = \lVert x \rVert$이면
$$
\begin{aligned}
q(x) &= 2(\rho - 1)^2 + 2\rho(\rho - 1) \\
&= 2(\rho - 1)(2\rho - 1) > 0
\end{aligned}
$$
이고, $\rho \le 1$이면 $q(x) = 0$입니다. $q$는 부호를 바꾸지 않고 $\mathbb{R}^2$에서 항등적으로 $0$도 아닙니다. 그러나 $0 < \lVert x \rVert \le 1$이면 $x$에서 출발한 해는 $x' = Jx$의 해와 같으므로 주기해입니다. (나)가 깨지기 때문입니다. 열린 원판 $B(0, 1)$에서 $q$가 항등적으로 $0$입니다. (나)를 "$q$가 $U$에서 항등적으로 $0$이 아니다"로 약하게 할 수 없습니다.
:::

## 확인 질문

:::check[마찰 계수가 자리에 따라 다른 방정식 $y'' + y^2y' + y = 0$에 상수가 아닌 주기해가 있는가?]
$f(x) = (x_2,\ -x_1 - x_1^2x_2)$로 옮기면 $B = 1$일 때 $q(x) = -x_1^2$입니다. $q$는 직선 $x_1 = 0$에서 $0$이므로 순부등식은 성립하지 않습니다. 그러나 공집합이 아닌 열린집합은 이 직선에 포함되지 않으므로 (나)가 성립하고, $q \le 0$이므로 (가)도 성립합니다. $\mathbb{R}^2$는 볼록하므로 (3)에 의해 주기해가 없습니다.
:::

:::check[(4)의 가정이 성립하면 주기해의 궤도가 정확히 하나 있다고 할 수 있는가?]
없습니다. (4)는 많아야 하나라고만 말합니다. $V = \mathbb{R}^2$, $a = 0$이고 $x \ne 0$에서 $f(x) = x$이면 $B = 1$일 때 $q = 2$이지만, 해는 $\exp(t)x$이므로 주기해가 하나도 없습니다. 궤도가 있다는 것은 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]] 같은 다른 방법으로 보여야 합니다.
:::
