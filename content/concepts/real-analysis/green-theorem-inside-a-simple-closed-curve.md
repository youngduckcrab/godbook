---
title: 단순 닫힌 곡선의 안쪽의 그린 정리와 넓이
title_en: Green's Theorem and Area Inside a Simple Closed Curve
aliases: [조르당 곡선의 그린 정리, 안쪽의 넓이, 신발끈 공식, 다각형의 넓이 공식, Green's theorem for Jordan curves, shoelace formula, area enclosed by a simple closed curve]
kind: theorem
field: real-analysis
msc: ["26B20", "26B15"]
level: undergrad
summary: 조각마다 연속미분가능한 단순 닫힌 곡선의 안쪽은 부피를 잴 수 있는 집합이고, 곡선을 반시계 방향으로 한 바퀴 돈 P dx + Q dy 의 적분은 안쪽에서 ∂₁Q − ∂₂P 를 적분한 값과 같다. 특히 안쪽의 넓이는 x dy 의 적분이고, 그 부호로 도는 방향을 판정할 수 있다. 한 곡선이 다른 곡선의 안쪽에 있으면 두 곡선 사이에서도 같은 등식이 성립한다.
requires: [euclidean-metric-on-rn, simple-closed-curve, jordan-curve-theorem, chain-of-curves, vector-field-and-line-integral, jordan-measurable-set, integral-over-a-jordan-measurable-set, plane-and-complex-plane, partial-derivative, continuously-differentiable-map, green-theorem-with-winding-numbers, homotopy-invariance-of-path-integrals, general-residue-theorem, periodic-curve, signed-area-of-periodic-curve, circle-curve, simple-regions-in-the-plane, jordan-measurable-set-operations, heine-borel-in-rn, properties-of-integral-over-jordan-sets, properties-of-line-integrals, union-of-connected-sets, homology-form-of-cauchy-theorem, jordan-curve-examples, product-of-connected-spaces, continuous-image-of-connected, green-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.6절 Green's theorem, Definition 10.6.1 (p.128), Proposition 10.6.3 과 Theorem 10.6.4 (p.129), Example 10.6.5 와 Figure 10.16 (pp.131–132); 10.6.1소절 Exercises, Exercise 10.6.4, Exercise 10.6.5 (p.133)"
    checked: original
    note: "(2)와 (6)은 Theorem 10.6.4 의 경우이다. 출처는 경계가 서로소인 유한 개의 단순 닫힌 조각마다 매끄러운 경로인 유계 연결 열린집합에서 정리를 진술하고, 증명은 type III 인 영역에서만 한다고 적는다('we will only prove it for a special kind of domain'). 이 항목은 경계가 단순 닫힌 곡선 하나일 때와 둘일 때를 감는 수로 쓴 그린 정리에서 얻는다. (1)의 조르당 가측은 Proposition 10.6.3 에 해당한다. 출처는 곡선이 매끄러운 사상에 의한 영집합의 상이라는 것으로 보인다. (5)에서 n = 3 인 경우는 Exercise 10.6.5(그린 정리로 삼각형의 넓이를 꼭짓점의 좌표로 나타내는 문제)이다. (3)의 두 선적분 x dy 와 −(y/2) dx + (x/2) dy 를 원판의 경계에서 계산하는 것이 Exercise 10.6.4 이다. 예시 '구멍에서 정해지지 않은 벡터장'은 출처 Example 10.6.5 와 같은 벡터장이고 방법도 같다. 출처는 원점을 안에 둔 직사각형에서, 이 항목은 원점을 안쪽에 둔 단순 닫힌 곡선에서 작은 원과 견주어 2π 를 얻는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.7절 Domains with piecewise-C¹ boundary, Proposition 4.7.4 (p.120), Theorem 4.7.5 (p.121)"
    checked: original
    note: "출처 Theorem 4.7.5 는 조각마다 C¹ 인 경계를 양의 방향으로 둔 유계 열린집합에서 그린 정리를 복소수 꼴(F dz 의 적분은 F 의 z̄-편도함수의 적분의 2i 배)로 진술한다. 그 앞의 Proposition 4.7.4 는 그런 경계의 감는 수가 열린집합의 점에서 1, 그 밖의 점에서 0 임을 보인다. (6)의 증명은 두 곡선의 경우에 감는 수가 사이의 점에서 1, 그 밖에서 0 임을 보이는 것이어서 같은 생각이다. 출처의 경로는 도함수가 0 이 아니기를 요구하고, 이 항목은 요구하지 않는다."
  - ref: samarakkody-isoperimetric-formalization
    loc: "7.2.1 The Shoelace Formula, 식 (18) (p.20)"
    checked: original
    note: "출처는 단순 닫힌 곡선이 둘러싼 부호 있는 넓이를 그린 정리로 ½∫(x y′ − y x′) 로 계산할 수 있다고 적는다. (4)가 연속미분가능한 단순 주기 곡선에서 그 등식을 진술하고 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. $\mathbb{R}^2$의 단순 닫힌 곡선은 [[simple-closed-curve|단순 닫힌 곡선]]의 (5), 그 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)의 것이다. 닫힌 곡선열과 그 상, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]], 선적분은 [[vector-field-and-line-integral|벡터장의 선적분]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 적분 $\int_S$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다. $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 것이다. 편도함수는 [[partial-derivative|편도함수와 방향 미분계수]], 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. $\mathbb{R}^2$의 조르당 가측 집합의 부피를 **넓이**라고도 한다.

**반시계 방향으로 도는 닫힌 곡선열.** $\mathcal{J}$가 $\mathbb{R}^2$의 단순 닫힌 곡선이고 $\Gamma = (\gamma_1, \dots, \gamma_k)$가 $\mathbb{R}^2$의 닫힌 곡선열이라 하자. $\varpi \circ \Gamma = (\varpi \circ \gamma_1, \dots, \varpi \circ \gamma_k)$는 $\mathbb{C}$의 닫힌 경로열이다([[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]). $\varpi \circ \Gamma$를 이어 매긴 연속 경로([[homotopy-invariance-of-path-integrals|경로 적분의 호모토피 불변성]]) 가운데 $\varpi(\mathcal{J})$의 매개화인 것이 있을 때 $\Gamma$가 $\mathcal{J}$를 **한 바퀴 돈다**고 한다. $\varpi \circ \Gamma$가 $\varpi(\mathcal{J})$를 [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 뜻으로 반시계 방향으로 돌 때 $\Gamma$가 $\mathcal{J}$를 **반시계 방향으로 돈다**고 한다. $\Gamma$가 $\mathcal{J}$를 한 바퀴 돌면 $\Gamma$의 상은 $\mathcal{J}$이고, $\Gamma$와 $\Gamma^-$ 가운데 정확히 하나가 $\mathcal{J}$를 반시계 방향으로 돈다(같은 (3)의 (ii)).

아래에서 $\mathcal{J}$는 $\mathbb{R}^2$의 단순 닫힌 곡선이고 $\Gamma$는 $\mathcal{J}$를 반시계 방향으로 도는 닫힌 곡선열이다. 다음이 성립한다.

1. (안쪽은 조르당 가측) $\mathcal{J}$는 부피가 $0$이고, $\operatorname{ins}(\mathcal{J})$와 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$는 조르당 가측이며 $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \operatorname{vol}(\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}) > 0$이다.
2. (**안쪽의 그린 정리**) $U$가 $\mathbb{R}^2$의 열린집합이고 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$이며 $P, Q : U \to \mathbb{R}$가 연속미분가능하다고 하자. 그러면 $\partial_1 Q - \partial_2 P$는 $\operatorname{ins}(\mathcal{J})$ 위에서도 $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ 위에서도 리만 적분가능하고, 두 적분은 같으며
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad = \int_{\operatorname{ins}(\mathcal{J})} (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다.
3. (**안쪽의 넓이와 방향의 판정**)
   $$
   \begin{aligned}
   \operatorname{vol}(\operatorname{ins}(\mathcal{J})) &= \int_\Gamma x\,dy \\
   &= \int_\Gamma -\frac{y}{2}\,dx + \frac{x}{2}\,dy
   \end{aligned}
   $$
   이다. $\Delta$가 $\mathcal{J}$를 한 바퀴 도는 닫힌 곡선열이면 $\int_\Delta x\,dy \ne 0$이고 $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \bigl|\int_\Delta x\,dy\bigr|$이며, $\Delta$가 $\mathcal{J}$를 반시계 방향으로 도는 것은 정확히 $0 < \int_\Delta x\,dy$일 때이다.
4. (주기 곡선) $L > 0$이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 $1$번 연속미분가능한 단순 $L$-주기 곡선([[periodic-curve|주기 곡선]])이며 $\mathcal{J} = \gamma(\mathbb{R})$라 하자. 정칙 곡선이 아니어도 된다. 모든 실수 $a$에서 곡선 하나로 된 열 $(\gamma|_{[a, a + L]})$는 $\mathcal{J}$를 한 바퀴 돌고, 부호 있는 넓이([[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]])에 대하여 $A_L(\gamma) \ne 0$이고
   $$
   \operatorname{vol}(\operatorname{ins}(\mathcal{J})) = |A_L(\gamma)|
   $$
   이다. $(\gamma|_{[a, a + L]})$가 $\mathcal{J}$를 반시계 방향으로 도는 것은 정확히 $0 < A_L(\gamma)$일 때이고, 이것은 $a$에 따르지 않는다.
5. (다각형) $n \ge 3$인 정수 $n$과 $\mathbb{R}^2$의 점 $q_i = (x_i, y_i)$($1 \le i \le n$), $q_{n+1} = q_1$이 있어, $q_1, \dots, q_n, q_{n+1}$을 차례로 잇는 꺾은선이 $\mathcal{J}$를 한 바퀴 돈다고 하자.
   $$
   D = \sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i)
   $$
   로 두면 $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \frac{1}{2}|D|$이고, 이 꺾은선이 $\mathcal{J}$를 반시계 방향으로 도는 것은 정확히 $0 < D$일 때이다. 여기서 $D$는 이 번호 안의 이름이다.
6. (**두 곡선 사이의 그린 정리**) $\mathcal{J}'$이 $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$인 단순 닫힌 곡선이고 $\Gamma'$이 $\mathcal{J}'$을 반시계 방향으로 도는 닫힌 곡선열이라 하자. 그러면 $\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$이고
   $$
   E = \bigl(\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}\bigr) - \operatorname{ins}(\mathcal{J}')
   $$
   는 콤팩트이고 조르당 가측이며, $\operatorname{ins}(\mathcal{J}) - (\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}'))$은 공집합이 아닌 열린집합이다. $U$가 $E \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $P, Q : U \to \mathbb{R}$가 연속미분가능하면
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad - \int_{\Gamma'} P\,dx + Q\,dy \\
   &\quad = \int_E (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다. 왼쪽은 두 실수의 차이이고, $\operatorname{ins}(\mathcal{J}')$이 $U$에 포함되기를 요구하지 않는다.
7. (유량 꼴과 부호) $F : U \to \mathbb{R}^2$가 연속미분가능하고 그 성분이 $F_1$, $F_2$라 하자. $q = \partial_1 F_1 + \partial_2 F_2$로 둔다.
   - (i) (2)의 $U$에서 $\int_\Gamma -F_2\,dx + F_1\,dy = \int_{\operatorname{ins}(\mathcal{J})} q$이고, (6)의 $U$에서
     $$
     \begin{aligned}
     &\int_\Gamma -F_2\,dx + F_1\,dy \\
     &\quad - \int_{\Gamma'} -F_2\,dx + F_1\,dy \\
     &\quad = \int_E q
     \end{aligned}
     $$
     이다.
   - (ii) $S$가 $\mathbb{R}^2$의 조르당 가측 집합, $O$가 $O \subseteq S$인 열린집합이고, $h : S \to \mathbb{R}$가 유계이고 연속이며 $S$의 모든 점에서 $0 \le h$이고 $O$의 어떤 점에서 $0 < h$라 하자. 그러면 $0 < \int_S h$이다. $S$의 모든 점에서 $h \le 0$이고 $O$의 어떤 점에서 $h < 0$이면 $\int_S h < 0$이다. $h$가 연속함수 $U \to \mathbb{R}$의 제한이면, (2)의 $U$에서 $S = O = \operatorname{ins}(\mathcal{J})$로, (6)의 $U$에서 $S = E$, $O = \operatorname{ins}(\mathcal{J}) - (\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}'))$으로 둘 수 있다.
8. (앞의 경계 곡선열은 반시계 방향으로 돈다)
   - (i) $p \in \mathbb{R}^2$이고 $r > 0$이면 원 곡선 하나로 된 열 $(c_{p,r})$([[circle-curve|원 곡선]])는 원 $\{x : \lVert x - p \rVert = r\}$를 반시계 방향으로 돌고, 이 원의 안쪽은 $B(p, r)$이다.
   - (ii) $(a, b, T, f, g)$가 세로 단순 영역의 자료([[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]])이고 $[a, b]$의 모든 $x$에서 $f(x) < g(x)$라 하자. $K$가 그 영역이고 $\Theta$가 그 경계 곡선열이면, $\Theta$의 상 $\mathcal{J}_K$는 단순 닫힌 곡선이고 $\Theta$는 $\mathcal{J}_K$를 반시계 방향으로 돌며
     $$
     \begin{aligned}
     &\operatorname{ins}(\mathcal{J}_K) \\
     &\quad = \{(x, y) : a < x < b, \\
     &\qquad f(x) < y < g(x)\}
     \end{aligned}
     $$
     이고 $K = \operatorname{ins}(\mathcal{J}_K) \cup \mathcal{J}_K$이다. 가로 단순 영역의 자료에서도 $x$와 $y$의 구실을 바꾸어 같은 것이 성립한다.
:::

:::english
$\mathbb{R}^2$ carries the Euclidean metric and its metric topology. Simple closed curves in $\mathbb{R}^2$ are as in (5) of the entry on simple closed curves, and their inside $\operatorname{ins}(\mathcal{J})$ and outside $\operatorname{outs}(\mathcal{J})$ as in (7) of the entry on the Jordan curve theorem. Closed chains of curves, their images and the reversed chain $\Gamma^-$ are as in the entry on chains of curves, line integrals as in the entry on line integrals of vector fields, Jordan measurable sets and the volume $\operatorname{vol}$ as in their entry, and the integral $\int_S$ as in the entry on integrals over Jordan measurable sets. The map $\varpi : \mathbb{R}^2 \to \mathbb{C}$ is that of the entry on $\mathbb{R}^2$ and $\mathbb{C}$. Partial derivatives and continuous differentiability are as in their entries. The volume of a Jordan measurable subset of $\mathbb{R}^2$ is also called its **area**.

**Closed chains that go around counterclockwise.** Let $\mathcal{J}$ be a simple closed curve in $\mathbb{R}^2$ and $\Gamma = (\gamma_1, \dots, \gamma_k)$ a closed chain of curves in $\mathbb{R}^2$. Then $\varpi \circ \Gamma = (\varpi \circ \gamma_1, \dots, \varpi \circ \gamma_k)$ is a closed chain of paths in $\mathbb{C}$ (see the entry on Green's theorem in terms of winding numbers). If among the continuous paths obtained by concatenating $\varpi \circ \Gamma$ (see the entry on homotopy invariance of path integrals) there is a parametrization of $\varpi(\mathcal{J})$, we say that $\Gamma$ **goes once around** $\mathcal{J}$. If $\varpi \circ \Gamma$ traverses $\varpi(\mathcal{J})$ counterclockwise in the sense of (3) of the entry on the residue theorem in terms of winding numbers, we say that $\Gamma$ **traverses $\mathcal{J}$ counterclockwise**. If $\Gamma$ goes once around $\mathcal{J}$, then its image is $\mathcal{J}$, and exactly one of $\Gamma$ and $\Gamma^-$ traverses $\mathcal{J}$ counterclockwise (by (ii) of the same (3)).

Below, $\mathcal{J}$ is a simple closed curve in $\mathbb{R}^2$ and $\Gamma$ is a closed chain of curves that traverses $\mathcal{J}$ counterclockwise. The following hold.

1. (The inside is Jordan measurable) $\mathcal{J}$ has content zero, $\operatorname{ins}(\mathcal{J})$ and $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$ are Jordan measurable, and $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \operatorname{vol}(\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}) > 0$.
2. (**Green's theorem for the inside**) Let $U$ be an open subset of $\mathbb{R}^2$ with $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq U$ and let $P, Q : U \to \mathbb{R}$ be continuously differentiable. Then $\partial_1 Q - \partial_2 P$ is Riemann integrable on $\operatorname{ins}(\mathcal{J})$ and on $\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$, the two integrals are equal, and
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad = \int_{\operatorname{ins}(\mathcal{J})} (\partial_1 Q - \partial_2 P).
   \end{aligned}
   $$
3. (**The area of the inside and a test for the direction**)
   $$
   \begin{aligned}
   \operatorname{vol}(\operatorname{ins}(\mathcal{J})) &= \int_\Gamma x\,dy \\
   &= \int_\Gamma -\frac{y}{2}\,dx + \frac{x}{2}\,dy.
   \end{aligned}
   $$
   If $\Delta$ is a closed chain of curves that goes once around $\mathcal{J}$, then $\int_\Delta x\,dy \ne 0$ and $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \bigl|\int_\Delta x\,dy\bigr|$, and $\Delta$ traverses $\mathcal{J}$ counterclockwise exactly when $0 < \int_\Delta x\,dy$.
4. (Periodic curves) Let $L > 0$, let $\gamma : \mathbb{R} \to \mathbb{R}^2$ be a simple $L$-periodic curve that is $1$ time continuously differentiable (see the entry on periodic curves), and let $\mathcal{J} = \gamma(\mathbb{R})$. The curve need not be regular. For every real $a$ the chain $(\gamma|_{[a, a + L]})$ consisting of one curve goes once around $\mathcal{J}$, and the signed area (see its entry) satisfies $A_L(\gamma) \ne 0$ and
   $$
   \operatorname{vol}(\operatorname{ins}(\mathcal{J})) = |A_L(\gamma)|.
   $$
   The chain $(\gamma|_{[a, a + L]})$ traverses $\mathcal{J}$ counterclockwise exactly when $0 < A_L(\gamma)$, which does not depend on $a$.
5. (Polygons) Let $n$ be an integer with $n \ge 3$, let $q_i = (x_i, y_i)$ ($1 \le i \le n$) be points of $\mathbb{R}^2$ and $q_{n+1} = q_1$, and suppose that the polygonal chain joining $q_1, \dots, q_n, q_{n+1}$ in this order goes once around $\mathcal{J}$. Put
   $$
   D = \sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i).
   $$
   Then $\operatorname{vol}(\operatorname{ins}(\mathcal{J})) = \frac{1}{2}|D|$, and this polygonal chain traverses $\mathcal{J}$ counterclockwise exactly when $0 < D$. The name $D$ is used only in this item.
6. (**Green's theorem between two curves**) Let $\mathcal{J}'$ be a simple closed curve with $\mathcal{J}' \subseteq \operatorname{ins}(\mathcal{J})$ and $\Gamma'$ a closed chain of curves that traverses $\mathcal{J}'$ counterclockwise. Then $\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}') \subseteq \operatorname{ins}(\mathcal{J})$, the set
   $$
   E = \bigl(\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}\bigr) - \operatorname{ins}(\mathcal{J}')
   $$
   is compact and Jordan measurable, and $\operatorname{ins}(\mathcal{J}) - (\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}'))$ is a nonempty open set. If $U$ is an open subset of $\mathbb{R}^2$ with $E \subseteq U$ and $P, Q : U \to \mathbb{R}$ are continuously differentiable, then
   $$
   \begin{aligned}
   &\int_\Gamma P\,dx + Q\,dy \\
   &\quad - \int_{\Gamma'} P\,dx + Q\,dy \\
   &\quad = \int_E (\partial_1 Q - \partial_2 P).
   \end{aligned}
   $$
   The left side is the difference of two real numbers, and $\operatorname{ins}(\mathcal{J}')$ need not be contained in $U$.
7. (The flux form and signs) Let $F : U \to \mathbb{R}^2$ be continuously differentiable with components $F_1$, $F_2$, and put $q = \partial_1 F_1 + \partial_2 F_2$.
   - (i) For $U$ as in (2), $\int_\Gamma -F_2\,dx + F_1\,dy = \int_{\operatorname{ins}(\mathcal{J})} q$, and for $U$ as in (6),
     $$
     \begin{aligned}
     &\int_\Gamma -F_2\,dx + F_1\,dy \\
     &\quad - \int_{\Gamma'} -F_2\,dx + F_1\,dy \\
     &\quad = \int_E q.
     \end{aligned}
     $$
   - (ii) Let $S$ be a Jordan measurable subset of $\mathbb{R}^2$, let $O$ be an open set with $O \subseteq S$, and let $h : S \to \mathbb{R}$ be bounded and continuous with $0 \le h$ at every point of $S$ and $0 < h$ at some point of $O$. Then $0 < \int_S h$. If $h \le 0$ at every point of $S$ and $h < 0$ at some point of $O$, then $\int_S h < 0$. If $h$ is the restriction of a continuous function $U \to \mathbb{R}$, we may take $S = O = \operatorname{ins}(\mathcal{J})$ for $U$ as in (2), and $S = E$, $O = \operatorname{ins}(\mathcal{J}) - (\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}'))$ for $U$ as in (6).
8. (The earlier boundary chains go counterclockwise)
   - (i) If $p \in \mathbb{R}^2$ and $r > 0$, then the chain $(c_{p,r})$ consisting of one circle curve (see its entry) traverses the circle $\{x : \lVert x - p \rVert = r\}$ counterclockwise, and the inside of this circle is $B(p, r)$.
   - (ii) Let $(a, b, T, f, g)$ be data of a vertically simple region (see the entry on vertically and horizontally simple regions) with $f(x) < g(x)$ for all $x \in [a, b]$. If $K$ is the region and $\Theta$ its boundary chain, then the image $\mathcal{J}_K$ of $\Theta$ is a simple closed curve, $\Theta$ traverses $\mathcal{J}_K$ counterclockwise,
     $$
     \begin{aligned}
     &\operatorname{ins}(\mathcal{J}_K) \\
     &\quad = \{(x, y) : a < x < b, \\
     &\qquad f(x) < y < g(x)\},
     \end{aligned}
     $$
     and $K = \operatorname{ins}(\mathcal{J}_K) \cup \mathcal{J}_K$. The same holds for data of horizontally simple regions with the roles of $x$ and $y$ exchanged.
:::

## 직관

[[green-theorem|그린 정리]]는 세로 단순 영역과 가로 단순 영역에서 시작했고, 그런 조각을 이어 붙여 범위를 넓혔습니다. 조르당 곡선 정리가 있으면 조각으로 자를 필요가 없습니다. 단순 닫힌 곡선에는 안쪽이 하나 있고, 반시계 방향으로 돌면 감는 수가 안쪽에서 $1$, 바깥쪽에서 $0$입니다. 그래서 [[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]의 무게가 안쪽의 지시함수가 되고, 오른쪽의 적분은 안쪽 위의 적분이 됩니다.

$P = 0$, $Q = x$로 두면 $\partial_1 Q - \partial_2 P = 1$이므로 안쪽의 넓이가 나옵니다. 넓이는 양수이니 (3)은 방향을 판정하는 방법이기도 합니다. 곡선을 한 바퀴 돌며 $x\,dy$를 적분해 양수이면 반시계 방향이고 음수이면 시계 방향입니다. 다각형에서는 변마다 적분을 바로 셈할 수 있어 꼭짓점의 좌표만으로 된 식 (5)를 얻습니다. 이 식을 신발끈 공식(shoelace formula)이라고도 합니다.

(6)에서는 바깥 곡선이 사이의 점과 구멍의 점을 모두 한 번씩 감고, 안의 곡선을 빼면 구멍의 점에서 $1 - 1 = 0$이 됩니다. 그래서 구멍에서 $P$와 $Q$가 정해지지 않아도 됩니다. (7)의 (ii)는 부호가 한 가지인 연속함수의 적분이 $0$이 되려면 그 함수가 안에서 $0$이어야 한다는 말입니다. 그래서 벡터장에 접하며 도는 닫힌 곡선이 있을 수 없음을 보이는 데 쓸 수 있습니다. 곡선이 벡터장에 접하면 (i)의 왼쪽은 $0$이기 때문입니다.

## 증명

:::idea
$\Gamma$의 감는 수의 함수가 안쪽의 지시함수임을 보고 감는 수로 쓴 그린 정리를 쓴다. (3)–(5)는 (2)에 $P = 0$, $Q = x$를 넣은 것이고, (6)은 $\Gamma$와 뒤집은 $\Gamma'$의 유한 열에 같은 정리를 쓴 것이다. (8)에서는 안쪽을 조르당 곡선 정리로 정하고, 방향은 앞의 그린 정리로 셈한 $\int x\,dy$의 부호로 정한다.
:::

:::hint
$\Gamma$가 $\mathcal{J}$를 반시계 방향으로 돌면 감는 수로 쓴 그린 정리의 함수 $w$는 무엇인가?
:::

:::hint
(6)에서 $\operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$는 연결이고 유계가 아니며 $\mathcal{J}'$과 만나지 않는다. 그러면 이 집합은 $\mathcal{J}'$의 어느 쪽에 있는가?
:::

:::proof
$I = \operatorname{ins}(\mathcal{J})$로 쓴다. 정의에서 말한 것은 [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 (i), (ii)를 $\varpi \circ \Gamma$와 $\varpi(\mathcal{J})$에 쓴 것이다. 뒤집은 곡선열에서는 $\varpi \circ \Gamma^- = (\varpi \circ \Gamma)^-$이다. 또 $\varpi$는 거리를 보존하는 전단사이므로 $\mathcal{J}$는 콤팩트이다.

**(1).** $x \in \mathbb{R}^2 - \mathcal{J}$이면 $\varpi \circ \Gamma$의 $\varpi(x)$ 둘레의 감는 수는 $x \in I$일 때 $1$, $x \in \operatorname{outs}(\mathcal{J})$일 때 $0$이다(같은 (3)의 (i)과 [[jordan-curve-theorem|조르당 곡선 정리]]의 (7)). 따라서 $\Gamma$ 하나로 된 유한 열 $(\Gamma)$에 대하여 [[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]의 감는 수의 함수 $w$는 $I$의 지시함수 $\chi_I$이다. $w$는 유계이므로 그 정리의 (1)을 $U = \mathbb{R}^2$에 쓰면 $\Gamma$의 상 $\mathcal{J}$는 부피가 $0$이다. $I$는 유계이고 $\partial I = \mathcal{J}$이므로([[jordan-curve-theorem|조르당 곡선 정리]]의 (1), (2)) [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5)에 의해 조르당 가측이고, [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (6)에 의해 $I \cup \mathcal{J}$도 조르당 가측이고 부피가 같다. $I$는 공집합이 아닌 열린집합이므로 비퇴화 닫힌 상자를 포함하고, [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4), (6)에 의해 $\operatorname{vol}(I) > 0$이다.

**(2).** $w = \chi_I$이고 $I \subseteq U$이므로 $U$ 밖에서 $w = 0$이고 $w$는 유계이다. [[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]의 (1), (2)를 $(\Gamma)$와 $U$에 쓴다. 그 정리의 콤팩트 집합은 $\mathcal{J} \cup I$이고, 함수 $G$는 $I$에서 $\partial_1 Q - \partial_2 P$와 같고 그 밖에서 $0$이다. 곧 $G$는 $\partial_1 Q - \partial_2 P$를 $I$로 제한한 함수를 $0$으로 늘인 함수이다. $\mathcal{J} \cup I$를 품는 비퇴화 닫힌 상자 $R$에서 $G$가 리만 적분가능하고 $I$는 조르당 가측이므로, [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 정의에 의해
$$
\begin{aligned}
&\int_\Gamma P\,dx + Q\,dy = \int_R G \\
&\quad = \int_I (\partial_1 Q - \partial_2 P)
\end{aligned}
$$
이다. $\partial_1 Q - \partial_2 P$는 콤팩트 집합 $I \cup \mathcal{J}$에서 연속이고 유계이므로([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)) 같은 항목의 (5)에 의해 $I \cup \mathcal{J}$ 위에서 리만 적분가능하고, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (ii)를 부피가 $0$인 $\mathcal{J}$에 쓰면 두 적분은 같다.

**(3).** $U = \mathbb{R}^2$에서 (2)에 $P = 0$, $Q(x, y) = x$를 넣으면 $\partial_1 Q - \partial_2 P = 1$이고, $P(x, y) = -y/2$, $Q(x, y) = x/2$를 넣어도 $1$이다. [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (4)에 의해 두 등식을 얻는다. $\Delta$가 반시계 방향으로 돌면 $\int_\Delta x\,dy = \operatorname{vol}(I) > 0$이고, 그렇지 않으면 $\Delta^-$가 반시계 방향으로 돌므로 $\int_\Delta x\,dy = -\int_{\Delta^-} x\,dy = -\operatorname{vol}(I) < 0$이다([[properties-of-line-integrals|선적분의 성질]]의 (5)).

**(4).** $a$를 실수라 하자. $t$에서의 값이 $\gamma(a + t)$인 곡선도 상이 $\mathcal{J}$인 단순 $L$-주기 곡선이다([[periodic-curve|주기 곡선]]의 (5), (6)). $s \in [0, 1]$에서의 값이 $\varpi(\gamma(a + Ls))$인 연속 경로는 경로 $\varpi \circ \gamma|_{[a, a+L]}$ 하나로 된 경로열을 이어 매긴 것이고, [[simple-closed-curve|단순 닫힌 곡선]]의 (5)에 의해 $\varpi(\mathcal{J})$의 매개화이다. 따라서 $(\gamma|_{[a, a + L]})$는 $\mathcal{J}$를 한 바퀴 돈다. [[signed-area-of-periodic-curve|주기 곡선의 부호 있는 넓이]]의 (2)에 의해
$$
\begin{aligned}
&\int_{\gamma|_{[a, a + L]}} x\,dy = \int_a^{a+L} \gamma_1(t)\,\gamma_2'(t)\,dt \\
&\quad = A_L(\gamma)
\end{aligned}
$$
이므로 (3)에서 결론을 얻는다.

**(5).** $q = (x, y)$에서 $q' = (x', y')$으로 가는 선분 곡선을 따른 $-\frac{y}{2}\,dx + \frac{x}{2}\,dy$의 적분은
$$
\begin{aligned}
&\frac{1}{2}\int_0^1 \bigl(-(y + t(y' - y))(x' - x) \\
&\qquad + (x + t(x' - x))(y' - y)\bigr)\,dt \\
&= \frac{1}{2}\bigl(x(y' - y) - y(x' - x)\bigr) \\
&= \frac{1}{2}(x y' - x' y)
\end{aligned}
$$
이다($t$의 계수는 지워진다). 더하면 꺾은선 $\Delta$를 따른 적분은 $\frac{1}{2}D$이다. $\Delta$나 $\Delta^-$에 (3)의 등식을 쓰면 $\int_\Delta -\frac{y}{2}\,dx + \frac{x}{2}\,dy = \int_\Delta x\,dy$이므로, (3)에서 결론을 얻는다.

**(6).** $C = \operatorname{outs}(\mathcal{J}) \cup \mathcal{J}$는 연결인 $\operatorname{outs}(\mathcal{J})$의 폐포이므로 연결이고([[jordan-curve-theorem|조르당 곡선 정리]]의 (1), (3), [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (3)), 유계가 아니며 $\mathcal{J}' \subseteq I$와 만나지 않는다. 같은 정리의 (4)를 $\mathcal{J}'$에 쓰면 $C \subseteq \operatorname{outs}(\mathcal{J}')$이다. $I = \mathbb{R}^2 - C$이므로 $\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}') \subseteq I$이다.

$I \cup \mathcal{J}$는 콤팩트이고 $\operatorname{ins}(\mathcal{J}')$은 열린집합이므로 $E$는 콤팩트이고, (1)과 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 조르당 가측이다. $O = I - (\mathcal{J}' \cup \operatorname{ins}(\mathcal{J}'))$은 열린집합 $I$와 $\operatorname{outs}(\mathcal{J}')$의 교집합이므로 열린집합이고, $\mathcal{J}'$의 점은 열린집합 $I$에 들면서 $\partial \operatorname{outs}(\mathcal{J}')$의 점이므로 $O \ne \emptyset$이다.

$\boldsymbol{\Gamma} = (\Gamma, \Gamma'^-)$로 두자. 그 상은 $\mathcal{J} \cup \mathcal{J}' \subseteq E$이다. 상 밖의 점 $x$에서 감는 수는 $\Gamma$의 것에서 $\Gamma'$의 것을 뺀 수이다([[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (2)의 (iii)). $x \in \operatorname{outs}(\mathcal{J})$이면 $x \in \operatorname{outs}(\mathcal{J}')$이므로 $0 - 0 = 0$, $x \in \operatorname{ins}(\mathcal{J}')$이면 $x \in I$이므로 $1 - 1 = 0$, $x \in O$이면 $1 - 0 = 1$이다. 따라서 감는 수의 함수 $w$는 $O$의 지시함수이고, $O \subseteq E \subseteq U$이므로 $U$ 밖에서 $0$이며 유계이다. [[green-theorem-with-winding-numbers|감는 수로 쓴 그린 정리]]의 (2)에 의해, (2)의 증명에서와 같이
$$
\int_{\boldsymbol{\Gamma}} P\,dx + Q\,dy = \int_O (\partial_1 Q - \partial_2 P)
$$
이다. 여기서 $O = E - (\mathcal{J} \cup \mathcal{J}')$이 조르당 가측이라는 것은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (6)이다. 왼쪽은 [[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\Gamma$ 위의 적분에서 $\Gamma'$ 위의 적분을 뺀 수이고, 오른쪽은 (2)의 끝에서와 같은 까닭으로 $E$ 위의 적분과 같다.

**(7).** (i)은 (2)와 (6)에 $P = -F_2$, $Q = F_1$을 넣은 것이다. (ii) $S$가 조르당 가측이고 $h$가 유계이며 연속이므로 $h$는 $S$ 위에서 리만 적분가능하다([[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (5)). $x_0 \in O$에서 $h(x_0) > 0$이면, $h$의 연속에 의해 $x_0$을 품는 비퇴화 닫힌 상자 $B \subseteq O$가 있어 $B$에서 $h \ge \frac{1}{2}h(x_0)$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (8)과 (2)에 의해
$$
\int_S h \ge \int_B h \ge \tfrac{1}{2} h(x_0) \operatorname{vol}(B) > 0
$$
이다. $h \le 0$인 경우는 $-h$에 쓴다. 마지막 문장에서 $\operatorname{ins}(\mathcal{J})$와 $E$는 $U$에 포함되는 콤팩트 집합($\operatorname{ins}(\mathcal{J}) \cup \mathcal{J}$와 $E$)의 부분집합이므로 $h$는 유계이다.

**(8).** (i) $s \in [0, 1]$에서 $\varpi(c_{p,r}(2\pi s)) = \varpi(p) + r\,e(s)$이므로([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)), [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (i)이 말하는 것이다.

(ii) $\Theta$는 아래 그래프를 $x$가 커지는 쪽으로, $\{b\} \times [f(b), g(b)]$를 위로, 위 그래프를 $x$가 작아지는 쪽으로, $\{a\} \times [f(a), g(a)]$를 아래로 가는 닫힌 곡선열이다. 네 부분의 각각은 $x$좌표나 $y$좌표가 순증가하거나 순감소하므로 이어 매긴 연속 경로는 그 부분에서 단사이다. $f < g$이고 $a < b$이므로 두 그래프는 만나지 않고 두 세로 변도 만나지 않으며, 그래프와 세로 변은 이웃한 두 부분의 공통 끝점에서만 만난다. 따라서 $\varpi \circ \Theta$를 이어 매긴 연속 경로는 $[0, 1)$에서 단사이고, [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)에 의해 $\mathcal{J}_K$는 단순 닫힌 곡선이며 $\Theta$는 $\mathcal{J}_K$를 한 바퀴 돈다.

$O_K = \{(x, y) : a < x < b,\ f(x) < y < g(x)\}$로 두면 $K = O_K \cup \mathcal{J}_K$이고 $O_K \cap \mathcal{J}_K = \emptyset$이다. $(x, y) \notin K$라 하자. $x \notin [a, b]$이거나 $x \in [a, b]$이고 $y > g(x)$이면 $\{(x, y + s) : s \ge 0\}$이, $x \in [a, b]$이고 $y < f(x)$이면 $\{(x, y - s) : s \ge 0\}$이 $K$와 만나지 않는다. 이 반직선은 연결이고 유계가 아니므로 $\operatorname{outs}(\mathcal{J}_K)$에 포함된다([[jordan-curve-theorem|조르당 곡선 정리]]의 (4)). 따라서 $\operatorname{ins}(\mathcal{J}_K) \subseteq K - \mathcal{J}_K = O_K$이다. $O_K$는 $(x, t)$에서의 값이 $(x, f(x) + t(g(x) - f(x)))$인 연속함수에 의한 연결공간 $(a, b) \times (0, 1)$의 상이므로 연결이고([[product-of-connected-spaces]], [[continuous-image-of-connected]]), 공집합이 아닌 $\operatorname{ins}(\mathcal{J}_K)$를 포함하고 $\mathcal{J}_K$와 만나지 않으므로 같은 (4)에 의해 $O_K \subseteq \operatorname{ins}(\mathcal{J}_K)$이다. 그러므로 $O_K = \operatorname{ins}(\mathcal{J}_K)$이다.

[[green-theorem|그린 정리]]의 (1)에 의해 $\int_\Theta x\,dy = \int_K 1 = \operatorname{vol}(K)$이고, 이것은 (1)에 의해 양수이다($\Theta$나 $\Theta^-$를 $\Gamma$로 하여 쓴다). (3)에 의해 $\Theta$는 $\mathcal{J}_K$를 반시계 방향으로 돈다. 가로 단순 영역에서는 반직선을 가로로 잡고 같은 논법을 쓴다.
:::

## 예시와 반례

:::example[안으로 꺾인 오각형의 넓이]
꼭짓점이 차례로 $(0, 0)$, $(4, 0)$, $(4, 3)$, $(2, 1)$, $(0, 3)$인 오각형을 봅시다. 다섯 변의 합집합은 단순 닫힌 곡선이고, 이 꺾은선은 그것을 한 바퀴 돕니다([[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (3)). (5)의 합은
$$
\begin{aligned}
D &= 0 + (4 \cdot 3 - 4 \cdot 0) \\
&\quad + (4 \cdot 1 - 2 \cdot 3) \\
&\quad + (2 \cdot 3 - 0 \cdot 1) + 0 \\
&= 12 - 2 + 6 = 16
\end{aligned}
$$
이므로 안쪽의 넓이는 $8$이고, 꺾은선은 반시계 방향으로 돕니다. 안쪽은 가로가 $4$이고 세로가 $3$인 직사각형에서 밑변이 $4$이고 높이가 $2$인 삼각형을 파낸 모양이어서 $12 - 4 = 8$과 맞습니다. 안으로 꺾인 꼭짓점에서 항 하나가 음수가 되지만 식은 그대로 쓸 수 있습니다.
:::

:::example[구멍에서 정해지지 않은 벡터장]
$U = \mathbb{R}^2 - \{(0, 0)\}$에서 $P(x, y) = \dfrac{-y}{x^2 + y^2}$, $Q(x, y) = \dfrac{x}{x^2 + y^2}$이라 합시다. $U$에서 $\partial_1 Q = \partial_2 P$입니다. $\mathcal{J}$를 $(0, 0)$이 안쪽에 드는 단순 닫힌 곡선, $\Gamma$를 $\mathcal{J}$를 반시계 방향으로 도는 닫힌 곡선열이라 하고, $B(0, r)$의 폐포가 $\operatorname{ins}(\mathcal{J})$에 포함되는 $r > 0$을 잡으면, (6)에 의해 $\int_\Gamma P\,dx + Q\,dy$는 원 곡선 $c_{0,r}$을 따른 적분과 같습니다. 그 적분은
$$
\begin{aligned}
&\int_0^{2\pi} \frac{1}{r^2}\bigl((-r\sin t)(-r\sin t) \\
&\qquad + (r\cos t)(r\cos t)\bigr)\,dt = 2\pi
\end{aligned}
$$
입니다. $\mathcal{J}$의 모양과 상관없이 값이 $2\pi$입니다.
:::

:::counterexample[여덟 자 모양의 꺾은선]
네 점 $(0, 0)$, $(2, 2)$, $(2, 0)$, $(0, 2)$를 차례로 잇고 $(0, 0)$으로 돌아오는 꺾은선은 $(1, 1)$을 두 번 지나므로 단순 닫힌 곡선을 한 바퀴 돌지 않습니다. (5)의 합은 $(0 - 0) + (0 - 4) + (4 - 0) + (0 - 0) = 0$입니다. 그런데 이 꺾은선이 두르는 두 삼각형의 넓이는 $1$씩입니다. 한 삼각형은 반시계 방향으로, 다른 삼각형은 시계 방향으로 돌아 서로 지워진 것입니다.
:::

## 확인 질문

:::check[시계 방향으로 도는 닫힌 곡선열에서는 (2)가 어떻게 되는가?]
$\Delta$가 $\mathcal{J}$를 한 바퀴 돌고 반시계 방향이 아니면 $\Delta^-$가 반시계 방향으로 돕니다. (2)를 $\Delta^-$에 쓰고 뒤집으면 $\int_\Delta P\,dx + Q\,dy = -\int_{\operatorname{ins}(\mathcal{J})} (\partial_1 Q - \partial_2 P)$입니다. 부호만 바뀝니다.
:::

:::check[안쪽에 구멍이 있는 $U$에서 (2)를 쓸 수 있는가?]
$\operatorname{ins}(\mathcal{J})$의 점 가운데 $U$에 들지 않는 것이 있으면 (2)의 가정이 깨지고, 결론도 성립하지 않을 수 있습니다. 위의 예시 '구멍에서 정해지지 않은 벡터장'에서 $\partial_1 Q - \partial_2 P$는 정해진 곳에서 모두 $0$인데 선적분은 $2\pi$입니다. 이런 때에는 구멍을 두르는 곡선 $\mathcal{J}'$을 잡아 (6)을 쓰면 사이의 부분에 대한 등식을 얻습니다.
:::
