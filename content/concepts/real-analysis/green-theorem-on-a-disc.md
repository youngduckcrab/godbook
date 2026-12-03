---
title: 원판의 그린 정리
title_en: Green's Theorem on a Disc
aliases: [원판에서의 그린 정리, 닫힌 원판의 그린 정리, 정사각형에서 원판을 뺀 영역의 그린 정리, Green's theorem for a disc]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "닫힌 원판 C(p, r) 을 가운데의 세로 단순 영역 하나와 좌우의 가로 단순 영역 둘로 나누어, 원판이 조르당 가측이고 원 곡선을 따른 P dx + Q dy 의 적분이 원판 위의 ∂₁Q − ∂₂P 의 적분과 같다는 것(원판의 그린 정리)을 보인다. 또 반지름이 r 보다 큰 정사각형에서 열린 원판을 뺀 집합을 대각선으로 네 조각으로 나누어, 정사각형 둘레를 도는 꺾은선의 적분에서 원 곡선의 적분을 뺀 것이 그 집합 위의 적분과 같음을 보인다."
requires: [set, subset, function, set-operations, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, partition-of-an-interval, continuously-differentiable, riemann-integral, partial-derivative, continuously-differentiable-map, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, properties-of-line-integrals, reparametrization-and-line-integrals, vortex-vector-field, simple-regions-in-the-plane, green-theorem, green-theorem-for-finitely-many-regions, cosine-and-sine, circle-curve]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.5.1소절 Implicit function theorem, 단위원의 예 (p.55); 9.2.2소절 Path integral of a one-form, Example 9.2.11 (p.75); 10.6절 Green's theorem, Theorem 10.6.4 와 type I·II·III 영역의 정의 (p.129), Example 10.6.5 (p.131), Example 10.6.6 (p.132); 10.6.1소절 Exercises, Exercise 10.6.1 (p.133)"
    checked: original
    note: "출처는 Theorem 10.6.4 에서 조각마다 매끄러운 경계를 갖는 유계 영역의 Green's theorem 을 진술하고 type III 영역에서만 증명하며, 그 앞에서 'Common domains to apply Green's theorem to are rectangles and discs, and these are type III domains' 라고 적고, Exercise 10.6.1 에서 원판 B(p, r) 이 type III 영역이고 (x₀ + r cos t, y₀ + r sin t) 가 주는 방향이 경계의 양의 방향임을 보이게 한다. 출처 Example 10.6.6 은 닫힌 원판 C(p, r) 가 U 에 들어 있을 때 원판 D_r = B(p, r) 에 Green's theorem 을 쓴다. 이 항목의 (2)는 그 원판판 Green's theorem 이고, 경계는 원 곡선 c_{p,r} 하나로 준다. 출처의 type I 영역은 그래프 함수가 연속이기만 하면 되지만 이 사이트의 단순 영역은 그래프 함수가 조각마다 연속미분가능해야 하고, 원판을 한 번에 위아래 그래프 사이로 쓰면 그래프 함수 p₂ ± √(r² − (x − p₁)²) 가 x = p₁ ± r 에서 미분가능하지 않으므로, (1)은 원판을 |x − p₁| ≤ r√2/2 인 가운데 조각(세로 단순 영역)과 좌우 두 조각(가로 단순 영역)으로 나누어 그래프를 제곱근이 미분가능한 구간에서만 쓴다. 출처 8.5.1소절 머리(p.55)도 x² + y² − 1 = 0 이 정하는 단위원에서 세로 접선이 있는 점이 아니면 y 를 x 의 함수로 국소적으로 풀 수 있다고 적는다. 출처 Example 10.6.5 는 원점을 안에 품는 직사각형과 원점이 중심인 원 사이의 영역을 축을 따라 네 조각으로 잘라 'are of type III' 라 하고, 자른 선 위의 적분이 지워진다고 적은 뒤 원을 시계 방향으로 도는 적분을 더한다. (3)은 직사각형 대신 원판과 중심이 같은 정사각형에서 열린 원판을 뺀 집합을 축 대신 대각선 |x − p₁| = |y − p₂| 를 따라 네 조각으로 자르고, 원 곡선을 따른 적분을 빼는 꼴로 쓴다. 반례 '원점을 품는 원판과 회오리 벡터장'의 값 2π 는 출처 Example 9.2.11 이 같은 one-form 을 (cos t, sin t), t ∈ [0, 2π] 를 따라 적분해 얻는 값과 같은 계산이고, 출처 Example 10.6.5 는 시계 방향으로 도는 원에서 같은 계산으로 −2π 를 얻는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, Example 9.2.11과 10.6.6 직접 검색, 넓이 계산의 피적분함수 r²/2 재계산). 출처 메모 2건, 근거 인용 2건과 경계 경우의 설명 문장을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
원과 원 곡선 $c_{p,r}$, 그리고 $p$와 $r$로 정해지는 $\rho$, $w$, $\xi_1, \dots, \xi_4$는 [[circle-curve|원 곡선]]의 것이다(그 (4)). $\mathbb{R}^2$의 원소 $(x, y)$, 함수 $P : U \to \mathbb{R}$의 값 $P(x, y)$, 벡터장의 선적분과 표기 $\int_\Gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이며, 열린집합은 [[open-set-in-metric-space]]의 것이다. 세로 단순 영역, 가로 단순 영역, 그 자료와 경계 곡선열, "조각마다 연속미분가능"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 것이고, 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이며, 곡선열과 그 상, "$S$ 안의" 곡선열, 꺾은선은 [[chain-of-curves|곡선열]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이며, 유한 개의 합집합 $K_1 \cup \dots \cup K_N$은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)의 것이고, $\int_K (\partial_1 Q - \partial_2 P)$는 [[green-theorem|그린 정리]]의 것이다. 구간의 분할은 [[partition-of-an-interval|구간의 분할]]의 것이고, 실함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이며, 차집합 $A - B$는 [[set-operations|집합의 연산]]의 것이다.

아래에서 $p = (p_1, p_2) \in \mathbb{R}^2$이고 $r$는 양수이며, "원"은 중심이 $p$이고 반지름이 $r$인 원이고, $\rho = r\sqrt{2}/2$, $w : [-\rho, \rho] \to \mathbb{R}$, $\xi_1, \dots, \xi_4$는 이 $p$와 $r$로 정한 [[circle-curve|원 곡선]]의 (4)의 것이다.

1. (원판의 세 조각)
   - (i) (공과 원의 식) $z = (x, y) \in \mathbb{R}^2$이면, $z \in C(p, r)$인 것은 정확히 $(x - p_1)^2 + (y - p_2)^2 \le r^2$일 때이고, $z \in B(p, r)$인 것은 정확히 $(x - p_1)^2 + (y - p_2)^2 < r^2$일 때이며, $z$가 원 위에 있는 것은 정확히 $(x - p_1)^2 + (y - p_2)^2 = r^2$일 때이다.
   - (ii) (세 자료) $x$에서의 값이 $p_2 - w(x - p_1)$, $p_2 + w(x - p_1)$인 함수 $f_M, g_M : [p_1 - \rho, p_1 + \rho] \to \mathbb{R}$와, $y$에서의 값이 $p_1 + w(y - p_2)$, $p_1 - w(y - p_2)$인 함수 $g_R, f_L : [p_2 - \rho, p_2 + \rho] \to \mathbb{R}$는 연속미분가능하다. $T_M = \{p_1 - \rho, p_1 + \rho\}$, $T_R = \{p_2 - \rho, p_2 + \rho\}$로 두면
     $$
     \begin{aligned}
     &(p_1 - \rho,\ p_1 + \rho, \\
     &\qquad T_M,\ f_M,\ g_M), \\
     &(p_2 - \rho,\ p_2 + \rho, \\
     &\qquad T_R,\ p_1 + \rho,\ g_R), \\
     &(p_2 - \rho,\ p_2 + \rho, \\
     &\qquad T_R,\ f_L,\ p_1 - \rho)
     \end{aligned}
     $$
     에서 첫째는 세로 단순 영역의 자료이고 둘째와 셋째는 가로 단순 영역의 자료이다. 여기서 $p_1 + \rho$, $p_1 - \rho$는 그 값을 갖는 $[p_2 - \rho, p_2 + \rho]$ 위의 상수함수이다. 세 자료가 정하는 영역을 차례로 $K_M$, $K_R$, $K_L$이라 한다. $f_M$, $g_M$의 그래프 곡선은 $\xi_4$, $\xi_2$이고, $g_R$, $f_L$의 좌표를 뒤바꾼 그래프 곡선은 $\xi_1$, $\xi_3$이다.
   - (iii) (합집합과 교집합) $C(p, r) = K_L \cup K_M \cup K_R$이다. $K_L \cap K_R = \emptyset$이고, $K_M \cap K_R$은 $\sigma_{(p_1 + \rho,\, p_2 - \rho),\,(p_1 + \rho,\, p_2 + \rho)}$의 상의 부분집합, $K_M \cap K_L$은 $\sigma_{(p_1 - \rho,\, p_2 - \rho),\,(p_1 - \rho,\, p_2 + \rho)}$의 상의 부분집합이며, 이 세 교집합은 모두 부피가 $0$이다. 따라서 $C(p, r)$는 조르당 가측이다.
   - (iv) (경계 곡선열의 합) $U$가 $C(p, r) \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $P, Q : U \to \mathbb{R}$가 연속이며, $\Gamma_M$, $\Gamma_R$, $\Gamma_L$이 (ii)의 세 자료의 경계 곡선열이라 하자. 그러면 세 곡선열과 $c_{p,r}$는 $U$ 안에 있고
     $$
     \begin{aligned}
     &\int_{\Gamma_M} P\,dx + Q\,dy \\
     &\quad + \int_{\Gamma_R} P\,dx + Q\,dy \\
     &\quad + \int_{\Gamma_L} P\,dx + Q\,dy \\
     &= \int_{c_{p,r}} P\,dx + Q\,dy
     \end{aligned}
     $$
     이다.
2. (원판의 그린 정리) $U$가 $C(p, r) \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $P, Q : U \to \mathbb{R}$가 연속미분가능하다고 하자. 그러면 $z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $C(p, r)$로 제한한 함수는 $C(p, r)$ 위에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\int_{c_{p,r}} P\,dx + Q\,dy \\
   &\quad = \int_{C(p, r)} (\partial_1 Q - \partial_2 P)
   \end{aligned}
   $$
   이다.
3. (정사각형에서 열린 원판을 뺀 집합) $s$가 $r < s$인 실수라 하자. 네 점을
   $$
   \begin{aligned}
   q_1 &= (p_1 - s,\ p_2 - s), \\
   q_2 &= (p_1 + s,\ p_2 - s), \\
   q_3 &= (p_1 + s,\ p_2 + s), \\
   q_4 &= (p_1 - s,\ p_2 + s)
   \end{aligned}
   $$
   로 두고, $E = \{(x, y) \in \mathbb{R}^2 : |x - p_1| \le s,\ |y - p_2| \le s\}$, $\Pi$를 $q_1, q_2, q_3, q_4, q_1$을 차례로 잇는 꺾은선이라 하자. 이것은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 $E$와 $\Pi$에서 $a = p_1 - s$, $b = p_1 + s$, $c = p_2 - s$, $d = p_2 + s$로 둔 것이다. $A = E - B(p, r)$라 하자.
   - (i) (네 조각) $-s \le t \le -\rho$이면 $-t$, $-\rho \le t \le \rho$이면 $w(t)$, $\rho \le t \le s$이면 $t$를 값으로 갖는 함수 $\omega : [-s, s] \to \mathbb{R}$가 있다($t = \pm\rho$에서 두 식의 값은 모두 $\rho$이다). $[-s, s]$의 모든 $t$에서 $|t| \le \omega(t) \le s$이고 $\rho \le \omega(t)$이며 $\omega(s) = \omega(-s) = s$이다. $T_1 = \{p_1 - s, p_1 - \rho, p_1 + \rho, p_1 + s\}$, $T_2 = \{p_2 - s, p_2 - \rho, p_2 + \rho, p_2 + s\}$는 각각 $[p_1 - s, p_1 + s]$, $[p_2 - s, p_2 + s]$의 분할이고, $x$에서의 값이 $p_2 + \omega(x - p_1)$, $p_2 - \omega(x - p_1)$인 두 함수 $[p_1 - s, p_1 + s] \to \mathbb{R}$는 $T_1$에 대해, $y$에서의 값이 $p_1 + \omega(y - p_2)$, $p_1 - \omega(y - p_2)$인 두 함수 $[p_2 - s, p_2 + s] \to \mathbb{R}$는 $T_2$에 대해 조각마다 연속미분가능하다. 다음 넷은 차례로 세로, 세로, 가로, 가로 단순 영역의 자료이다(상수는 그 값을 갖는 상수함수).
     $$
     \begin{aligned}
     &(p_1 - s,\ p_1 + s,\ T_1, \\
     &\quad p_2 + \omega(\cdot - p_1),\ p_2 + s), \\
     &(p_1 - s,\ p_1 + s,\ T_1, \\
     &\quad p_2 - s,\ p_2 - \omega(\cdot - p_1)), \\
     &(p_2 - s,\ p_2 + s,\ T_2, \\
     &\quad p_1 + \omega(\cdot - p_2),\ p_1 + s), \\
     &(p_2 - s,\ p_2 + s,\ T_2, \\
     &\quad p_1 - s,\ p_1 - \omega(\cdot - p_2))
     \end{aligned}
     $$
     여기서 $p_2 + \omega(\cdot - p_1)$은 $x$에서의 값이 $p_2 + \omega(x - p_1)$인 함수이고 나머지도 같다. 네 자료가 정하는 영역을 차례로 $A_1$(위), $A_2$(아래), $A_3$(오른쪽), $A_4$(왼쪽)라 하면 $A = A_1 \cup A_2 \cup A_3 \cup A_4$이다. $A_1 \cap A_2 = A_3 \cap A_4 = \emptyset$이고, $A_1 \cap A_3$, $A_1 \cap A_4$, $A_2 \cap A_3$, $A_2 \cap A_4$는 차례로 $\sigma_{p, q_3}$, $\sigma_{p, q_4}$, $\sigma_{p, q_2}$, $\sigma_{p, q_1}$의 상의 부분집합이며, 이 여섯 교집합은 모두 부피가 $0$이다. 따라서 $A$는 조르당 가측이다. 또 원은 $A$의 부분집합이고, $\Pi$는 $A$ 안의 닫힌 곡선열이다.
   - (ii) (그린 정리) $U$가 $A \subseteq U$인 $\mathbb{R}^2$의 열린집합이고 $P, Q : U \to \mathbb{R}$가 연속미분가능하다고 하자. 그러면 $z$에서의 값이 $\partial_1 Q(z) - \partial_2 P(z)$인 함수를 $A$로 제한한 함수는 $A$ 위에서 리만 적분가능하고
     $$
     \begin{aligned}
     &\int_\Pi P\,dx + Q\,dy \\
     &\quad - \int_{c_{p,r}} P\,dx + Q\,dy \\
     &= \int_A (\partial_1 Q - \partial_2 P)
     \end{aligned}
     $$
     이다. 왼쪽은 두 실수의 차이다.
   - (iii) ($p$가 원점일 때) $p = 0_{\mathbb{R}^2}$이면 $\Pi$는 [[vortex-vector-field|회오리 벡터장]]의 (3)의 꺾은선 $\Sigma_s$이다.

글자 $f_M$, $g_M$, $g_R$, $f_L$, $T_M$, $T_R$, $K_M$, $K_R$, $K_L$, $\Gamma_M$, $\Gamma_R$, $\Gamma_L$은 (1)의 이름이고, $q_1, \dots, q_4$, $E$, $\Pi$, $A$, $\omega$, $T_1$, $T_2$, $A_1, \dots, A_4$는 (3)의 이름이다. 다른 항목은 "[[green-theorem-on-a-disc|원판의 그린 정리]]의 (3)의 $\Pi$"처럼 가리킨다.
:::

:::english
The circle, the circle curve $c_{p,r}$ and the objects $\rho$, $w$, $\xi_1, \dots, \xi_4$ determined by $p$ and $r$ are those of the entry on the circle curve (its (4)). Elements $(x, y)$ of $\mathbb{R}^2$, line integrals of vector fields and the notation $\int_\Gamma P\,dx + Q\,dy$ are as in the entry on line integrals. $\mathbb{R}^2$ carries the Euclidean metric; $B(p, r)$ and $C(p, r)$ are the open and closed balls. Vertically and horizontally simple regions, their data and boundary chains, and "piecewise continuously differentiable" are as in the entry on simple regions; segment curves, chains of curves and polygonal chains are as in their entries; sets of content zero, Jordan measurability, finite unions $K_1 \cup \dots \cup K_N$ and $\int_K (\partial_1 Q - \partial_2 P)$ are as in their entries.

Below, $p = (p_1, p_2) \in \mathbb{R}^2$, $r > 0$, "the circle" is the circle with center $p$ and radius $r$, and $\rho = r\sqrt{2}/2$, $w : [-\rho, \rho] \to \mathbb{R}$, $\xi_1, \dots, \xi_4$ are those of (4) of the circle curve entry for this $p$ and $r$.

1. (Three pieces of the disc)
   - (i) For $z = (x, y) \in \mathbb{R}^2$: $z \in C(p, r)$ exactly when $(x - p_1)^2 + (y - p_2)^2 \le r^2$; $z \in B(p, r)$ exactly when $(x - p_1)^2 + (y - p_2)^2 < r^2$; $z$ lies on the circle exactly when $(x - p_1)^2 + (y - p_2)^2 = r^2$.
   - (ii) The functions $f_M, g_M : [p_1 - \rho, p_1 + \rho] \to \mathbb{R}$ with values $p_2 - w(x - p_1)$, $p_2 + w(x - p_1)$ and $g_R, f_L : [p_2 - \rho, p_2 + \rho] \to \mathbb{R}$ with values $p_1 + w(y - p_2)$, $p_1 - w(y - p_2)$ are continuously differentiable. With $T_M = \{p_1 - \rho, p_1 + \rho\}$ and $T_R = \{p_2 - \rho, p_2 + \rho\}$, the quintuple $(p_1 - \rho, p_1 + \rho, T_M, f_M, g_M)$ is a datum of a vertically simple region, and $(p_2 - \rho, p_2 + \rho, T_R, p_1 + \rho, g_R)$ and $(p_2 - \rho, p_2 + \rho, T_R, f_L, p_1 - \rho)$ are data of horizontally simple regions, where $p_1 \pm \rho$ denote constant functions on $[p_2 - \rho, p_2 + \rho]$. Call the three regions $K_M$, $K_R$, $K_L$. The graph curves of $f_M$, $g_M$ are $\xi_4$, $\xi_2$, and the swapped graph curves of $g_R$, $f_L$ are $\xi_1$, $\xi_3$.
   - (iii) $C(p, r) = K_L \cup K_M \cup K_R$. Moreover $K_L \cap K_R = \emptyset$, $K_M \cap K_R$ is contained in the image of $\sigma_{(p_1 + \rho, p_2 - \rho), (p_1 + \rho, p_2 + \rho)}$ and $K_M \cap K_L$ in the image of $\sigma_{(p_1 - \rho, p_2 - \rho), (p_1 - \rho, p_2 + \rho)}$; all three intersections have content zero. Hence $C(p, r)$ is Jordan measurable.
   - (iv) Let $U$ be an open subset of $\mathbb{R}^2$ with $C(p, r) \subseteq U$, let $P, Q : U \to \mathbb{R}$ be continuous, and let $\Gamma_M$, $\Gamma_R$, $\Gamma_L$ be the boundary chains of the three data in (ii). Then the three chains and $c_{p,r}$ lie in $U$, and the sum of $\int P\,dx + Q\,dy$ over $\Gamma_M$, $\Gamma_R$, $\Gamma_L$ equals $\int_{c_{p,r}} P\,dx + Q\,dy$.
2. (Green's theorem on a disc) Let $U$ be an open subset of $\mathbb{R}^2$ with $C(p, r) \subseteq U$ and let $P, Q : U \to \mathbb{R}$ be continuously differentiable. Then the restriction to $C(p, r)$ of the function with value $\partial_1 Q(z) - \partial_2 P(z)$ at $z$ is Riemann integrable on $C(p, r)$, and
   $$
   \begin{aligned}
   &\int_{c_{p,r}} P\,dx + Q\,dy \\
   &\quad = \int_{C(p, r)} (\partial_1 Q - \partial_2 P).
   \end{aligned}
   $$
3. (A square minus an open disc) Let $s$ be a real number with $r < s$. Put $q_1 = (p_1 - s, p_2 - s)$, $q_2 = (p_1 + s, p_2 - s)$, $q_3 = (p_1 + s, p_2 + s)$, $q_4 = (p_1 - s, p_2 + s)$, let $E = \{(x, y) \in \mathbb{R}^2 : |x - p_1| \le s,\ |y - p_2| \le s\}$, and let $\Pi$ be the polygonal chain joining $q_1, q_2, q_3, q_4, q_1$ in order; these are $E$ and $\Pi$ of (8) of the entry on simple regions with $a = p_1 - s$, $b = p_1 + s$, $c = p_2 - s$, $d = p_2 + s$. Let $A = E - B(p, r)$.
   - (i) There is a function $\omega : [-s, s] \to \mathbb{R}$ with value $-t$ for $-s \le t \le -\rho$, $w(t)$ for $-\rho \le t \le \rho$, and $t$ for $\rho \le t \le s$ (both formulas give $\rho$ at $t = \pm\rho$). For all $t \in [-s, s]$, $|t| \le \omega(t) \le s$ and $\rho \le \omega(t)$, and $\omega(s) = \omega(-s) = s$. $T_1 = \{p_1 - s, p_1 - \rho, p_1 + \rho, p_1 + s\}$ and $T_2 = \{p_2 - s, p_2 - \rho, p_2 + \rho, p_2 + s\}$ are partitions of $[p_1 - s, p_1 + s]$ and $[p_2 - s, p_2 + s]$; the functions with values $p_2 \pm \omega(x - p_1)$ are piecewise continuously differentiable with respect to $T_1$, and those with values $p_1 \pm \omega(y - p_2)$ with respect to $T_2$. The quintuples
     $$
     \begin{aligned}
     &(p_1 - s,\ p_1 + s,\ T_1, \\
     &\quad p_2 + \omega(\cdot - p_1),\ p_2 + s), \\
     &(p_1 - s,\ p_1 + s,\ T_1, \\
     &\quad p_2 - s,\ p_2 - \omega(\cdot - p_1)), \\
     &(p_2 - s,\ p_2 + s,\ T_2, \\
     &\quad p_1 + \omega(\cdot - p_2),\ p_1 + s), \\
     &(p_2 - s,\ p_2 + s,\ T_2, \\
     &\quad p_1 - s,\ p_1 - \omega(\cdot - p_2))
     \end{aligned}
     $$
     are data of vertically, vertically, horizontally and horizontally simple regions (constants denote constant functions). If $A_1$ (top), $A_2$ (bottom), $A_3$ (right), $A_4$ (left) are the regions they determine, then $A = A_1 \cup A_2 \cup A_3 \cup A_4$; $A_1 \cap A_2 = A_3 \cap A_4 = \emptyset$, and $A_1 \cap A_3$, $A_1 \cap A_4$, $A_2 \cap A_3$, $A_2 \cap A_4$ are contained in the images of $\sigma_{p, q_3}$, $\sigma_{p, q_4}$, $\sigma_{p, q_2}$, $\sigma_{p, q_1}$ respectively; all six intersections have content zero. Hence $A$ is Jordan measurable. Moreover the circle is a subset of $A$, and $\Pi$ is a closed chain in $A$.
   - (ii) Let $U$ be an open subset of $\mathbb{R}^2$ with $A \subseteq U$ and let $P, Q : U \to \mathbb{R}$ be continuously differentiable. Then the restriction to $A$ of the function with value $\partial_1 Q(z) - \partial_2 P(z)$ at $z$ is Riemann integrable on $A$, and
     $$
     \begin{aligned}
     &\int_\Pi P\,dx + Q\,dy \\
     &\quad - \int_{c_{p,r}} P\,dx + Q\,dy \\
     &= \int_A (\partial_1 Q - \partial_2 P),
     \end{aligned}
     $$
     the left side being a difference of two real numbers.
   - (iii) If $p = 0_{\mathbb{R}^2}$, then $\Pi$ is the polygonal chain $\Sigma_s$ of (3) of the entry on the vortex vector field.

The letters $f_M$, $g_M$, $g_R$, $f_L$, $T_M$, $T_R$, $K_M$, $K_R$, $K_L$, $\Gamma_M$, $\Gamma_R$, $\Gamma_L$ are names of (1), and $q_1, \dots, q_4$, $E$, $\Pi$, $A$, $\omega$, $T_1$, $T_2$, $A_1, \dots, A_4$ are names of (3). Other entries refer to them as "$\Pi$ of (3) of Green's theorem on a disc".
:::

## 직관

[[green-theorem|그린 정리]]는 세로 단순 영역과 가로 단순 영역에서 증명되었습니다. 원판은 위쪽 반원과 아래쪽 반원 사이의 영역이지만, 반원을 그래프로 쓰는 함수 $p_2 \pm \sqrt{r^2 - (x - p_1)^2}$은 $x = p_1 \pm r$에서 미분가능하지 않아서, 원판 전체를 한 세로 단순 영역의 자료로 쓸 수 없습니다. 그래서 (1)은 원판을 세로 직선 $x = p_1 \pm \rho$로 잘라, 가운데 조각은 위아래 호 사이의 세로 단순 영역으로, 좌우 두 조각은 세로 선분과 옆쪽 호 사이의 가로 단순 영역으로 씁니다. 제곱근의 변수가 늘 $[-\rho, \rho]$에 머물러 $r^2 - t^2 \ge r^2/2 > 0$이므로 모든 그래프 함수가 연속미분가능합니다.

세 조각의 경계 곡선열을 모두 더하면, 자른 선 $x = p_1 + \rho$ 위의 세로 선분은 가운데 조각의 경계에서 위로, 오른쪽 조각의 경계에서 아래로 한 번씩 지나가므로 두 적분이 지워집니다. 왼쪽 자른 선도 같습니다. 좌우 조각의 위아래 변은 한 점으로 줄어든 상수 곡선이라 적분이 $0$입니다. 남는 것은 네 호 $\xi_1, \dots, \xi_4$이고, [[circle-curve|원 곡선]]의 (4)의 (v)가 그 부호 있는 합을 원 곡선 하나의 적분으로 바꿉니다. (1)의 (iv)는 이 맞춤이 연속인 $P$, $Q$에서도 된다는 것이고, 그린 정리는 (2)에서 오른쪽에만 씁니다.

(3)은 정사각형에서 열린 원판을 뺀 고리 모양의 집합입니다. 이 집합은 단순 영역이 아니지만, 두 대각선 $|x - p_1| = |y - p_2|$로 자르면 위, 아래, 오른쪽, 왼쪽의 네 조각이 단순 영역이 됩니다. 위 조각의 아래 경계는 가운데에서 원의 위쪽 호, 양옆에서 대각선 조각인데, 대각선이 원과 만나는 점이 바로 $(p_1 \pm \rho, p_2 + \rho)$여서 원호 부분은 제곱근이 미분가능한 구간에만 걸칩니다. 네 조각을 더하면 대각선 위의 적분은 이웃한 두 조각에서 서로 지워지고, 바깥 네 변이 정사각형 둘레의 꺾은선을, 안쪽 네 호가 원을 거꾸로 도는 적분을 이룹니다. 그래서 원 곡선의 적분에 빼기 부호가 붙습니다.

(3)에서 $P$, $Q$는 열린 원판 $B(p, r)$의 점에서 정의되어 있지 않아도 됩니다. 원판의 어떤 점에서 정의되지 않는 벡터장(예: 원점이 중심인 원과 [[vortex-vector-field|회오리 벡터장]])에서는 (2)를 쓸 수 없지만 (3)은 쓸 수 있습니다.

## 증명

:::idea
원판과 고리를 단순 영역으로 잘라 [[green-theorem-for-finitely-many-regions|유한 개의 단순 영역과 그린 정리]]의 (2)를 쓰고, 왼쪽의 경계 곡선열의 합을 곡선 하나하나 짝지어 지운 뒤 남은 네 호를 [[circle-curve|원 곡선]]의 (4)의 (v)로 원 곡선 하나의 적분으로 모읍니다.
:::

:::hint
경계 곡선열의 곡선 가운데 일차함수의 그래프 곡선인 것은 모두 선분 곡선을 일차로 다시 매긴 것입니다. [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 (3)으로 선분 곡선의 적분으로 바꾸면 같은 선분을 반대로 가는 두 적분이 지워지는 것이 보입니다.
:::

:::hint
점이 어느 조각에 드는지는 $X = x - p_1$, $Y = y - p_2$의 크기로 나눕니다. (1)은 $|X| \le \rho$, $X > \rho$, $X < -\rho$의 세 경우, (3)은 $|X| \le |Y|$인지 $|Y| \le |X|$인지와 부호로 네 경우입니다.
:::

:::proof
이 증명에서 "원 곡선 (n)"은 [[circle-curve|원 곡선]]의 번호, "단순 (n)"은 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 번호, "닫힌 곡선 (n)"은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 번호, "성질 (n)"은 [[properties-of-line-integrals|선적분의 성질]]의 번호, "다시 매기기 (n)"은 [[reparametrization-and-line-integrals|다시 매기기와 선적분]]의 번호, "부피 0 (n)"은 [[set-of-content-zero|부피가 0 인 집합]]의 번호이다. 점 $(x, y)$에 대하여 늘 $X = x - p_1$, $Y = y - p_2$로 쓴다. $\mathbb{R}^2$의 원소의 합과 실수배는 [[real-function-space|실숫값 함수의 공간]]의 것이므로 자리마다 계산한다. 원 곡선 (4)의 (i)에 의해 $0 < \rho < r$, $\rho^2 = r^2/2$이고, $[-\rho, \rho]$의 모든 $t$에서 $t^2 + w(t)^2 = r^2$, $\rho \le w(t) \le r$이며, $w(-\rho) = w(\rho) = \rho$이다. 특히 $r^2 - \rho^2 = \rho^2$이고 $w(t) \ge 0$이다.

증명 첫머리에 다음 사실을 보인다.

(가) (제곱과 비교) $a$, $b$가 $0$ 이상인 실수이면 $a \le b$인 것은 정확히 $a^2 \le b^2$일 때이고, $a < b$인 것은 정확히 $a^2 < b^2$일 때이다. 실수 $t$와 $0$ 이상인 실수 $c$에 대하여 $|t| \le c$인 것은 정확히 $t^2 \le c^2$일 때이고, $|t| < c$인 것은 정확히 $t^2 < c^2$일 때이다. 앞 문장은 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii), (iii)을 $n = 2$에 쓴 것이다. 뒤 문장은 [[absolute-value|절댓값]]의 (2)에 의해 $0 \le |t|$이고 같은 항목의 (5)와 거듭제곱의 (1)에 의해 $|t|^2 = |t|\,|t| = tt = t^2$이므로 앞 문장에서 나온다.

(나) (일차함수의 그래프 곡선) $\gamma < \delta$이고 $\kappa$, $\alpha$가 실수이며 $u : [\gamma, \delta] \to \mathbb{R}$가 $u(t) = \kappa t + \alpha$로 정한 함수라 하자. [[continuously-differentiable|연속미분가능한 함수]]의 (4)에 의해 $u$는 연속미분가능하다. $u$의 그래프 곡선 $\beta$와 좌표를 뒤바꾼 그래프 곡선 $\hat{\beta}$(닫힌 곡선 (8))에 대하여, $q = (\gamma, u(\gamma))$, $q' = (\delta, u(\delta))$, $\hat{q} = (u(\gamma), \gamma)$, $\hat{q}' = (u(\delta), \delta)$로 두면 모든 $t \in [\gamma, \delta]$에서
$$
\begin{aligned}
\beta(t) &= q + (t - \gamma)(\delta - \gamma)^{-1}(q' - q), \\
\hat{\beta}(t) &= \hat{q} + (t - \gamma)(\delta - \gamma)^{-1}(\hat{q}' - \hat{q})
\end{aligned}
$$
이다. 실제로 $u(\delta) - u(\gamma) = \kappa(\delta - \gamma)$이므로 $(t - \gamma)(\delta - \gamma)^{-1}(u(\delta) - u(\gamma)) = \kappa(t - \gamma) = u(t) - u(\gamma)$이고, 첫 자리는 $\gamma + (t - \gamma) = t$이다. 따라서 $U$가 $\mathbb{R}^2$의 열린집합이고 $F$가 $U$ 위의 벡터장이며 $\beta$가 $U$ 안의 곡선이면, 다시 매기기 (3)에 의해 $\sigma_{q,q'}$은 $U$ 안의 곡선이고
$$
\int_\beta F = \int_{\sigma_{q,q'}} F = -\int_{\sigma_{q',q}} F
$$
이다. $\hat{\beta}$가 $U$ 안의 곡선이면 같은 이유로 $\int_{\hat{\beta}} F = \int_{\sigma_{\hat{q},\hat{q}'}} F = -\int_{\sigma_{\hat{q}',\hat{q}}} F$이다.

(다) (상수 곡선) $q \in \mathbb{R}^2$이면 $\sigma_{q,q}$는 상수 곡선이고 닫힌 곡선 (4)에 의해 $(\sigma_{q,q})^- = \sigma_{q,q}$이다. $\sigma_{q,q}$가 $U$ 안에 있으면 성질 (6)에 의해 그것을 따른 $F$의 선적분은 $0$이다.

(라) (곡선열의 적분) $U$ 위의 연속함수 $P$, $Q$에 대하여 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 성분이 $P$, $Q$인 벡터장을 $F$라 하자. $U$ 안의 곡선열 $\Gamma = (\gamma_1, \dots, \gamma_k)$에서 $\int_\Gamma P\,dx + Q\,dy$는 정의에 의해 $\int_{\gamma_j} F$의 합이고, $\gamma_j$가 어떤 곡선 $\delta$의 뒤집은 곡선 $\delta^-$이면 성질 (5)에 의해 그 항은 $-\int_\delta F$이다.

(마) (세 조각으로 쪼개기) $\gamma = t_0 < t_1 < t_2 < t_3 = \delta$이고 $\Theta : [\gamma, \delta] \to \mathbb{R}^2$가 $U$ 안의 연속미분가능한 곡선이면, 성질 (3)을 $t_1$에서, 다시 $\Theta|_{[t_1, \delta]}$에 $t_2$에서 쓰면(제한의 제한은 제한이다) $\int_\Theta F$는 $1 \le i \le 3$에서 $\int_{\Theta|_{[t_{i-1}, t_i]}} F$의 합이다.

**1의 증명.** (i): [[euclidean-metric-on-rn|유클리드 거리]]의 정의와 [[norm-in-inner-product-space|노름]]의 (3)에 의해 $d(p, z) = \lVert p - z \rVert = \lVert z - p \rVert$이다. $z - p = (X, Y)$이므로 노름의 (2)와 [[standard-inner-product|표준내적]]의 (1)에 의해 $\lVert z - p \rVert^2 = XX + YY = X^2 + Y^2$이다. $\lVert z - p \rVert$와 $r$는 $0$ 이상이므로 (가)에 의해 $d(p, z) \le r$인 것은 정확히 $X^2 + Y^2 \le r^2$일 때이고, $<$도 같다. 또 거듭제곱의 (6)의 (iii)에 의해 $\lVert z - p \rVert = r$인 것은 정확히 $\lVert z - p \rVert^2 = r^2$일 때이다. [[open-ball|열린 공과 닫힌 공]]의 정의와 원의 정의로 세 문장이 나온다.

(ii): $x \in [p_1 - \rho, p_1 + \rho]$이면 [[absolute-value|절댓값]]의 (8)에 의해 $|x - p_1| \le \rho$이므로 $x - p_1 \in [-\rho, \rho]$이다. 연속미분가능한 함수의 (4)에 의해 $x$에서의 값이 $x - p_1$인 함수는 연속미분가능하고, 같은 항목의 (5)를 이것과 $w$에 쓰고 (3)과 (4)를 쓰면 $f_M$과 $g_M$은 연속미분가능하다. $g_R$, $f_L$도 같다. 단순 영역의 자료가 되려면 함수가 분할 $\{a, b\}$에 대해 조각마다 연속미분가능하고 아래 함수가 위 함수 이하여야 한다. [[partition-of-an-interval|구간의 분할]]의 (4)에 의해 $T_M$과 $T_R$은 분할이고, 단순 (1)의 (iii)에 의해 연속미분가능한 함수는 그 분할에 대해 조각마다 연속미분가능하다. 상수함수는 연속미분가능한 함수의 (4)에 의해 연속미분가능하다. $w \ge 0$이므로 $f_M(x) = p_2 - w(X) \le p_2 + w(X) = g_M(x)$이고, $w \ge \rho$이므로 $p_1 + \rho \le g_R(y)$, $f_L(y) \le p_1 - \rho$이다. 그래프 곡선은 같은 정의역 위에서 값이 같으므로 $f_M$, $g_M$의 그래프 곡선은 $\xi_4$, $\xi_2$이고, $g_R$, $f_L$의 좌표를 뒤바꾼 그래프 곡선은 $\xi_1$, $\xi_3$이다(원 곡선 (4)의 (iii)).

(iii): 절댓값의 (7), (8)에 의해
$$
\begin{aligned}
K_M &= \{(x, y) : |X| \le \rho, \\ &\qquad\ |Y| \le w(X)\}, \\
K_R &= \{(x, y) : |Y| \le \rho, \\ &\qquad\ \rho \le X \le w(Y)\}, \\
K_L &= \{(x, y) : |Y| \le \rho, \\ &\qquad\ \rho \le -X \le w(Y)\}
\end{aligned}
$$
이다. 세 조각의 점은 $C(p, r)$에 든다: $K_M$의 점에서는 $|Y| \le w(X)$이므로 (가)에 의해 $Y^2 \le w(X)^2 = r^2 - X^2$이다. $K_R$의 점에서는 $0 < \rho \le X \le w(Y)$이므로 (가)에 의해 $X^2 \le w(Y)^2 = r^2 - Y^2$이다. $K_L$에서는 $X$ 대신 $-X$로 같다($(-X)^2 = X^2$). 어느 경우에도 $X^2 + Y^2 \le r^2$이고 (i)에 의해 그 점은 $C(p, r)$에 있다.

거꾸로 $X^2 + Y^2 \le r^2$이라 하자. [[order-properties-of-reals|실수의 순서]]의 삼분법에 의해 $|X| \le \rho$, $X > \rho$, $X < -\rho$ 가운데 하나가 성립한다(절댓값의 (7)). $|X| \le \rho$이면 $Y^2 \le r^2 - X^2 = w(X)^2$이고 $w(X) \ge 0$이므로 (가)에 의해 $|Y| \le w(X)$, 곧 점은 $K_M$에 있다. $X > \rho$이면 (가)에 의해 $X^2 > \rho^2$이므로 $Y^2 \le r^2 - X^2 < r^2 - \rho^2 = \rho^2$이고 (가)에 의해 $|Y| < \rho$이다. 그러면 $X^2 \le r^2 - Y^2 = w(Y)^2$이고 $X > 0$, $w(Y) \ge 0$이므로 (가)에 의해 $X \le w(Y)$이다. 곧 점은 $K_R$에 있다. $X < -\rho$이면 $-X > \rho$로 같은 논법을 써서 점은 $K_L$에 있다.

교집합: $K_L$의 점은 $X \le -\rho < 0$이고 $K_R$의 점은 $X \ge \rho > 0$이므로 $K_L \cap K_R = \emptyset$이다. $K_M \cap K_R$의 점은 $X \le |X| \le \rho \le X$이므로(절댓값의 (6)) $X = \rho$이고 $|Y| \le \rho$이다. $\tau = (Y + \rho)(2\rho)^{-1}$로 두면 $0 \le \tau \le 1$이고 닫힌 곡선 (3)에 의해
$$
\begin{aligned}
&\sigma_{(p_1 + \rho,\, p_2 - \rho),\,(p_1 + \rho,\, p_2 + \rho)}(\tau) \\
&\quad = (p_1 + \rho,\ p_2 - \rho + 2\rho\tau) \\
&\quad = (p_1 + \rho,\ p_2 + Y) = (x, y)
\end{aligned}
$$
이다. $K_M \cap K_L$의 점은 $X = -\rho$, $|Y| \le \rho$이고 같은 $\tau$로 $\sigma_{(p_1 - \rho,\, p_2 - \rho),\,(p_1 - \rho,\, p_2 + \rho)}(\tau) = (x, y)$이다. 단순 (9)에 의해 두 선분 곡선의 상은 부피가 $0$이므로 부피 0 (1)의 (i)에 의해 두 교집합은 부피가 $0$이고, 부피 0 (1)의 (ii)에 의해 $\emptyset$도 부피가 $0$이다. 단순 (2)에 의해 세 조각은 조르당 가측이므로 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $C(p, r)$는 조르당 가측이다.

(iv): $F$를 (라)의 벡터장이라 하자. 원은 $C(p, r)$의 부분집합이므로((i)) $U$가 원을 포함하고, 원 곡선 (1)의 (iii)에 의해 $c_{p,r}$는 $U$ 안에 있다. 세 조각은 $C(p, r) \subseteq U$의 부분집합이므로 단순 (4)에 의해 세 경계 곡선열은 $U$ 안에 있고, 그 곡선은 모두 $U$ 안의 곡선이다. $w(\pm\rho) = \rho$이므로 $f_M(p_1 \pm \rho) = p_2 - \rho$, $g_M(p_1 \pm \rho) = p_2 + \rho$, $g_R(p_2 \pm \rho) = p_1 + \rho$, $f_L(p_2 \pm \rho) = p_1 - \rho$이다. 점 $k_1 = (p_1 - \rho, p_2 - \rho)$, $k_2 = (p_1 + \rho, p_2 - \rho)$, $k_3 = (p_1 + \rho, p_2 + \rho)$, $k_4 = (p_1 - \rho, p_2 + \rho)$를 쓰면 단순 영역의 경계 곡선열의 정의와 (ii)에 의해
$$
\begin{aligned}
\Gamma_M &= (\xi_4,\ \sigma_{k_2, k_3},\ \xi_2^-,\ \sigma_{k_1, k_4}^-), \\
\Gamma_R &= (\sigma_{k_2, k_2},\ \xi_1,\ \sigma_{k_3, k_3}^-,\ \hat{\beta}_R^-), \\
\Gamma_L &= (\sigma_{k_1, k_1},\ \hat{\theta}_L,\ \sigma_{k_4, k_4}^-,\ \xi_3^-)
\end{aligned}
$$
이다. 여기서 $\hat{\beta}_R$, $\hat{\theta}_L$은 값이 $p_1 + \rho$, $p_1 - \rho$인 상수함수의 좌표를 뒤바꾼 그래프 곡선이다. (나)를 $\kappa = 0$에 쓰면 $\int_{\hat{\beta}_R} F = \int_{\sigma_{k_2, k_3}} F$이고 $\int_{\hat{\theta}_L} F = \int_{\sigma_{k_1, k_4}} F$이다. (다)와 (라)에 의해
$$
\begin{aligned}
\int_{\Gamma_M} F &= \int_{\xi_4} F + \int_{\sigma_{k_2,k_3}} F \\
&\quad - \int_{\xi_2} F - \int_{\sigma_{k_1,k_4}} F, \\
\int_{\Gamma_R} F &= \int_{\xi_1} F - \int_{\sigma_{k_2,k_3}} F, \\
\int_{\Gamma_L} F &= \int_{\sigma_{k_1,k_4}} F - \int_{\xi_3} F
\end{aligned}
$$
이다. 셋을 더하면 선분의 항이 지워지고 $\int_{\xi_1} F - \int_{\xi_2} F - \int_{\xi_3} F + \int_{\xi_4} F$가 남는다. 원 곡선 (4)의 (v)에 의해 이것은 $\int_{c_{p,r}} F$, 곧 $\int_{c_{p,r}} P\,dx + Q\,dy$이다.

**2의 증명.** [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 $P$, $Q$는 연속이다. (1)의 (ii), (iii)에 의해 $K_M$, $K_R$, $K_L$은 $C(p, r) \subseteq U$의 부분집합인 단순 영역이고 서로의 교집합은 부피가 $0$이며 그 합집합은 $C(p, r)$이다. [[green-theorem-for-finitely-many-regions|유한 개의 단순 영역과 그린 정리]]의 (2)를 $N = 3$에 쓰면 그 함수는 $C(p, r)$ 위에서 리만 적분가능하고 세 경계 곡선열을 따른 적분의 합은 $\int_{C(p, r)} (\partial_1 Q - \partial_2 P)$이다. (1)의 (iv)에 의해 그 합은 $\int_{c_{p,r}} P\,dx + Q\,dy$이다.

**3의 증명.** (i): $r < s$이고 $\rho < r$이므로 $-s < -\rho < \rho < s$이다. $\omega$: 세 식은 $[-s, -\rho]$, $[-\rho, \rho]$, $[\rho, s]$에서 정해지고 겹치는 점 $-\rho$, $\rho$에서 $-(-\rho) = \rho = w(-\rho)$, $w(\rho) = \rho$이므로 값이 하나로 정해진다. $t \in [-\rho, \rho]$이면 $|t| \le \rho \le w(t) \le r < s$이고, $\rho \le |t| \le s$이면 $\omega(t) = |t|$이다(절댓값의 (1)). 그래서 모든 $t$에서 $|t| \le \omega(t) \le s$, $\rho \le \omega(t)$이고 $\omega(\pm s) = s$이다. 앞으로 다음 두 사실을 쓴다.

(바) $[-s, s]$의 모든 $t$에서 $t^2 + \omega(t)^2 \ge r^2$이다. $|t| \le \rho$이면 등호이고, $|t| \ge \rho$이면 $\omega(t) = |t|$이며 (가)에 의해 $t^2 \ge \rho^2$이므로 $t^2 + \omega(t)^2 = 2t^2 \ge 2\rho^2 = r^2$이다.

(사) $t \in [-s, s]$이고 $v$가 $v \ge |t|$, $t^2 + v^2 \ge r^2$인 실수이면 $v \ge \omega(t)$이다. $|t| \ge \rho$이면 $\omega(t) = |t| \le v$이다. $|t| < \rho$이면 $v^2 \ge r^2 - t^2 = w(t)^2$이고 $v \ge |t| \ge 0$, $w(t) \ge 0$이므로 (가)에 의해 $v \ge w(t) = \omega(t)$이다.

[[partition-of-an-interval|구간의 분할]]의 (5)에 의해 $T_1$, $T_2$는 분할이고 점은 적힌 순서대로이다. $x \in [p_1 - s, p_1 - \rho]$이면 $X \in [-s, -\rho]$이므로 $p_2 + \omega(X) = p_2 - X$이고, $[p_1 - \rho, p_1 + \rho]$에서는 $p_2 + w(X)$, $[p_1 + \rho, p_1 + s]$에서는 $p_2 + X$이다. 바깥 두 제한은 일차함수이므로 연속미분가능한 함수의 (4)에 의해, 가운데 제한은 (1)의 (ii)의 $g_M$이므로 연속미분가능하다. 나머지 세 함수도 같다. $\omega \le s$이므로 $p_2 + \omega(X) \le p_2 + s$, $p_2 - s \le p_2 - \omega(X)$이고 가로도 같으므로 네 다섯짝은 각각 단순 영역의 자료이다. 절댓값의 (7), (8)에 의해
$$
\begin{aligned}
A_1 &= \{(x, y) : |X| \le s, \\ &\qquad\ \omega(X) \le Y \le s\}, \\
A_2 &= \{(x, y) : |X| \le s, \\ &\qquad\ \omega(X) \le -Y \le s\}, \\
A_3 &= \{(x, y) : |Y| \le s, \\ &\qquad\ \omega(Y) \le X \le s\}, \\
A_4 &= \{(x, y) : |Y| \le s, \\ &\qquad\ \omega(Y) \le -X \le s\}
\end{aligned}
$$
이다. 절댓값의 (8)에 의해 $E$는 [[simple-regions-in-the-plane|세로 단순 영역과 가로 단순 영역]]의 (8)의 $\{(x, y) : a \le x \le b,\ c \le y \le d\}$와 같고, (1)의 (i)과 삼분법에 의해 $A = \{(x, y) : |X| \le s,\ |Y| \le s,\ X^2 + Y^2 \ge r^2\}$이다.

조각의 점은 $A$에 든다: $A_1$의 점에서 $s \ge Y \ge \omega(X) \ge \rho > 0 > -s$이므로 $|Y| \le s$이고, $Y \ge \omega(X) \ge 0$이므로 (가)와 (바)에 의해 $X^2 + Y^2 \ge X^2 + \omega(X)^2 \ge r^2$이다. $A_2$는 $Y$ 대신 $-Y$로, $A_3$, $A_4$는 $X$와 $Y$의 자리를 바꾸어($A_4$는 $-X$로) 같다. 거꾸로 $(x, y) \in A$라 하자. 삼분법에 의해 $|X| \le |Y|$이거나 $|Y| \le |X|$이다. $|X| \le |Y|$이고 $Y \ge 0$이면 $v = Y = |Y|$, $t = X$에 (사)를 써서 $Y \ge \omega(X)$이므로 점은 $A_1$에 있다. $|X| \le |Y|$이고 $Y < 0$이면 $v = -Y = |Y|$로 $-Y \ge \omega(X)$이고 점은 $A_2$에 있다. $|Y| \le |X|$이면 $X \ge 0$일 때 $A_3$에, $X < 0$일 때 $A_4$에 같은 방법으로 있다.

교집합: $A_1$의 점은 $Y \ge \rho > 0$, $A_2$의 점은 $Y \le -\rho < 0$이므로 $A_1 \cap A_2 = \emptyset$이고, 같은 이유로 $A_3 \cap A_4 = \emptyset$이다. $\omega(t) \ge |t|$를 쓰면 $A_1 \cap A_3$의 점에서 $Y \ge |X| \ge X \ge |Y| \ge Y$이므로(절댓값의 (6)) $X = Y \ge 0$이고 $Y \le s$이다. $\tau = Ys^{-1} \in [0, 1]$로 두면 $\sigma_{p, q_3}(\tau) = p + \tau(s, s) = (x, y)$이다. 같은 방법으로 $A_1 \cap A_4$의 점은 $Y \ge |X| \ge -X \ge |Y| \ge Y$에서 $-X = Y \in [0, s]$이고 $\sigma_{p, q_4}(Ys^{-1}) = (x, y)$이며, $A_2 \cap A_3$의 점은 $-Y \ge |X| \ge X \ge |Y| \ge -Y$에서 $X = -Y \in [0, s]$이고 $\sigma_{p, q_2}(Xs^{-1}) = (x, y)$이며, $A_2 \cap A_4$의 점은 $-Y \ge |X| \ge -X \ge |Y| \ge -Y$에서 $-X = -Y \in [0, s]$이고 $\sigma_{p, q_1}(-Xs^{-1}) = (x, y)$이다. 1의 증명과 같이 단순 (9), 부피 0 (1)의 (i), (ii)에 의해 여섯 교집합은 부피가 $0$이고, 단순 (2)와 조르당 가측 집합의 연산의 (4)에 의해 $A$는 조르당 가측이다.

원 위의 점은 (1)의 (i)에 의해 $X^2 + Y^2 = r^2 \ge r^2$이고, (가)에 의해 $|X| \le r < s$, $|Y| \le r < s$이므로 $A$에 있다. $\Pi$의 네 선분 곡선의 상의 점은 닫힌 곡선 (3)에 의해 $X$와 $Y$ 가운데 하나가 $\pm s$이고 다른 하나가 $[-s, s]$에 있으므로 $X^2 + Y^2 \ge s^2 > r^2$이고 $A$에 있다. [[chain-of-curves|곡선열]]의 (5)에 의해 $\Pi$는 $q_1$에서 $q_1$로 가는 곡선열이므로 $A$ 안의 닫힌 곡선열이다.

(ii): $F$를 (라)의 벡터장이라 하고, 안쪽의 네 점 $k_1, \dots, k_4$는 1의 증명의 것이라 하자. 원 곡선 (4)의 (ii)와 $\omega(\pm s) = s$에 의해 각 조각의 경계 곡선열은 다음과 같다(단순 영역의 경계 곡선열의 정의). 세로 자료에서는 $(\beta_1, \beta_2, \beta_3, \lambda_b, \theta_3^-, \theta_2^-, \theta_1^-, \lambda_a^-)$, 가로 자료에서는 $(\mu_c, \hat{\theta}_1, \hat{\theta}_2, \hat{\theta}_3, \mu_d^-, \hat{\beta}_3^-, \hat{\beta}_2^-, \hat{\beta}_1^-)$이다.

- $A_1$: $\beta_1$은 $x$에서의 값이 $p_2 - (x - p_1)$인 함수의 $[p_1 - s, p_1 - \rho]$ 위의 그래프 곡선이고 양 끝의 값이 $q_4$, $k_4$의 둘째 자리이므로 (나)에 의해 $\int_{\beta_1} F = \int_{\sigma_{q_4, k_4}} F$이다. $\beta_2 = \xi_2$이다. $\beta_3$은 $p_2 + (x - p_1)$의 $[p_1 + \rho, p_1 + s]$ 위의 그래프 곡선이므로 $\int_{\beta_3} F = \int_{\sigma_{k_3, q_3}} F$이다. $\lambda_b = \sigma_{q_3, q_3}$, $\lambda_a = \sigma_{q_4, q_4}$이다. $\theta_1, \theta_2, \theta_3$은 값이 $p_2 + s$인 상수함수의 $[p_1 - s, p_1 + s]$ 위의 그래프 곡선 $\Theta$를 $T_1$의 작은 구간으로 제한한 것이므로 (마)와 (나)에 의해 그 적분의 합은 $\int_\Theta F = \int_{\sigma_{q_4, q_3}} F = -\int_{\sigma_{q_3, q_4}} F$이다.
- $A_2$: $\beta_1, \beta_2, \beta_3$은 값이 $p_2 - s$인 상수함수의 그래프 곡선을 제한한 것이므로 그 적분의 합은 $\int_{\sigma_{q_1, q_2}} F$이다. $\lambda_b = \sigma_{q_2, q_2}$, $\lambda_a = \sigma_{q_1, q_1}$이다. $\theta_1$은 $p_2 + (x - p_1)$의 $[p_1 - s, p_1 - \rho]$ 위의 그래프 곡선이므로 $\int_{\theta_1} F = \int_{\sigma_{q_1, k_1}} F$이고, $\theta_2 = \xi_4$이며, $\theta_3$은 $p_2 - (x - p_1)$의 $[p_1 + \rho, p_1 + s]$ 위의 그래프 곡선이므로 $\int_{\theta_3} F = \int_{\sigma_{k_2, q_2}} F$이다.
- $A_3$: $\mu_c = \sigma_{q_2, q_2}$, $\mu_d = \sigma_{q_3, q_3}$이다. $\hat{\theta}_1, \hat{\theta}_2, \hat{\theta}_3$은 값이 $p_1 + s$인 상수함수의 좌표를 뒤바꾼 그래프 곡선을 제한한 것이므로 그 적분의 합은 $\int_{\sigma_{q_2, q_3}} F$이다. $\hat{\beta}_1$은 $y$에서의 값이 $p_1 - (y - p_2)$인 함수의 $[p_2 - s, p_2 - \rho]$ 위의 좌표를 뒤바꾼 그래프 곡선이므로 $\int_{\hat{\beta}_1} F = \int_{\sigma_{q_2, k_2}} F$이고, $\hat{\beta}_2 = \xi_1$이며, $\hat{\beta}_3$은 $p_1 + (y - p_2)$의 $[p_2 + \rho, p_2 + s]$ 위의 것이므로 $\int_{\hat{\beta}_3} F = \int_{\sigma_{k_3, q_3}} F$이다.
- $A_4$: $\mu_c = \sigma_{q_1, q_1}$, $\mu_d = \sigma_{q_4, q_4}$이다. $\hat{\theta}_1$은 $p_1 + (y - p_2)$의 $[p_2 - s, p_2 - \rho]$ 위의 것이므로 $\int_{\hat{\theta}_1} F = \int_{\sigma_{q_1, k_1}} F$이고, $\hat{\theta}_2 = \xi_3$이며, $\hat{\theta}_3$은 $p_1 - (y - p_2)$의 $[p_2 + \rho, p_2 + s]$ 위의 것이므로 $\int_{\hat{\theta}_3} F = \int_{\sigma_{k_4, q_4}} F$이다. $\hat{\beta}_1, \hat{\beta}_2, \hat{\beta}_3$은 값이 $p_1 - s$인 상수함수의 좌표를 뒤바꾼 그래프 곡선을 제한한 것이므로 그 적분의 합은 $\int_{\sigma_{q_1, q_4}} F = -\int_{\sigma_{q_4, q_1}} F$이다.

여기서 $\beta_2 = \xi_2$ 등은 가운데 작은 구간에서 $\omega = w$이므로 (1)의 (ii)와 같은 이유로 성립한다. 네 조각은 $A \subseteq U$의 부분집합이므로 단순 (4)에 의해 이 곡선들은 모두 $U$ 안에 있고, (나)가 주는 선분 곡선도 $U$ 안에 있다. 네 경계 곡선열을 $\Gamma_1, \dots, \Gamma_4$라 하면 (다), (라)에 의해
$$
\begin{aligned}
\int_{\Gamma_1} F &= \int_{\sigma_{q_4,k_4}} F + \int_{\xi_2} F + \int_{\sigma_{k_3,q_3}} F \\
&\quad + \int_{\sigma_{q_3,q_4}} F, \\
\int_{\Gamma_2} F &= \int_{\sigma_{q_1,q_2}} F - \int_{\sigma_{k_2,q_2}} F \\
&\quad - \int_{\xi_4} F - \int_{\sigma_{q_1,k_1}} F, \\
\int_{\Gamma_3} F &= \int_{\sigma_{q_2,q_3}} F - \int_{\sigma_{k_3,q_3}} F \\
&\quad - \int_{\xi_1} F - \int_{\sigma_{q_2,k_2}} F, \\
\int_{\Gamma_4} F &= \int_{\sigma_{q_1,k_1}} F + \int_{\xi_3} F + \int_{\sigma_{k_4,q_4}} F \\
&\quad + \int_{\sigma_{q_4,q_1}} F
\end{aligned}
$$
이다. 다시 매기기 (3)에 의해 $\int_{\sigma_{q_4,k_4}} F = -\int_{\sigma_{k_4,q_4}} F$이고 $\int_{\sigma_{q_2,k_2}} F = -\int_{\sigma_{k_2,q_2}} F$이므로, 넷을 더하면 대각선 위의 여덟 항이 짝지어 지워진다. 바깥 네 항의 합은 [[vector-field-and-line-integral|벡터장의 선적분]]의 정의에 의해 $\int_\Pi F$이고, 호의 항은 $-(\int_{\xi_1} F - \int_{\xi_2} F - \int_{\xi_3} F + \int_{\xi_4} F)$이며 원 곡선 (4)의 (v)($U$는 원을 포함한다)에 의해 $-\int_{c_{p,r}} F$이다. 따라서 네 경계 적분의 합은 $\int_\Pi F - \int_{c_{p,r}} F$이다. 한편 $P$, $Q$는 연속미분가능하고 네 조각은 $U$의 부분집합이며 서로의 교집합은 부피가 $0$이고 합집합은 $A$이므로, 유한 개의 단순 영역과 그린 정리의 (2)를 $N = 4$에 쓰면 그 함수는 $A$ 위에서 리만 적분가능하고 네 경계 적분의 합은 $\int_A (\partial_1 Q - \partial_2 P)$이다.

(iii): $p = 0_{\mathbb{R}^2}$이면 $q_1 = (-s, -s)$, $q_2 = (s, -s)$, $q_3 = (s, s)$, $q_4 = (-s, s)$이므로 $\Pi$는 [[vortex-vector-field|회오리 벡터장]]의 (3)에서 $a = s$로 둔 $\Sigma_s$와 같은 점들을 같은 차례로 잇는 꺾은선이다.
:::

## 예시와 반례

:::example[반지름이 2인 원판의 세 조각]
$p = (0, 0)$, $r = 2$이면 $\rho = \sqrt{2}$이고 $w(t) = \sqrt{4 - t^2}$입니다. 세 조각은
$$
\begin{aligned}
K_M &= \{|x| \le \sqrt{2}, \\ &\qquad\ |y| \le \sqrt{4 - x^2}\}, \\
K_R &= \{|y| \le \sqrt{2}, \\ &\qquad\ \sqrt{2} \le x \le \sqrt{4 - y^2}\}, \\
K_L &= \{|y| \le \sqrt{2}, \\ &\qquad\ \sqrt{2} \le -x \le \sqrt{4 - y^2}\}
\end{aligned}
$$
입니다. 점 $(3/2, 1/2)$는 $(3/2)^2 + (1/2)^2 = 5/2 \le 4$이므로 (1)의 (i)에 의해 원판에 있습니다. $(3/2)^2 = 9/4 > 2 = \rho^2$이므로 $3/2 > \sqrt{2}$이고 가운데 조각에 있지 않습니다. 대신 $|1/2| \le \sqrt{2}$이고 $(3/2)^2 = 9/4 \le 15/4 = 4 - (1/2)^2$이므로 $3/2 \le \sqrt{4 - 1/4}$이어서 오른쪽 조각 $K_R$에 있습니다. 이것은 (1)의 (iii)의 증명에서 $X > \rho$인 경우를 따라간 것입니다.
:::

:::counterexample[원점을 품는 원판과 회오리 벡터장]
$P$, $Q$를 [[vortex-vector-field|회오리 벡터장]]의 성분, $U_0 = \{z \in \mathbb{R}^2 : z \ne 0_{\mathbb{R}^2}\}$이라 하고 $p = 0_{\mathbb{R}^2}$, $r = 1$로 둡시다. 회오리 벡터장의 (2)에 의해 $U_0$의 모든 점에서 $\partial_1 Q - \partial_2 P = 0$입니다. 그러나 원 곡선 위에서 $x^2 + y^2 = (\cos t)^2 + (\sin t)^2 = 1$([[cosine-and-sine|코사인과 사인]]의 (4))이므로, [[circle-curve|원 곡선]]의 (2)의 (iii)의 피적분함수는
$$
\begin{aligned}
&-P(\tilde{c}_{0,1}(t))\sin t + Q(\tilde{c}_{0,1}(t))\cos t \\
&\quad = (\sin t)^2 + (\cos t)^2 = 1
\end{aligned}
$$
이고 $\int_{c_{0,1}} P\,dx + Q\,dy = \int_0^{2\pi} 1\,dt = 2\pi \ne 0$입니다([[riemann-integral]]의 (5)). 원판 $C(0_{\mathbb{R}^2}, 1)$은 원점을 품으므로 $U_0$의 부분집합이 아니고, $P$와 $Q$를 원점까지 연속미분가능하게 정의할 열린집합 $U$가 주어져 있지 않아 (2)의 가정이 성립하지 않습니다. 이때 (3)은 쓸 수 있습니다: $s > 1$이면 $A = E - B(0_{\mathbb{R}^2}, 1)$은 원점을 품지 않으므로 $A \subseteq U_0$입니다.
:::

## 확인 질문

:::check[$p = (1, 0)$, $r = 2$일 때 오른쪽 조각 $K_R$의 자료는 무엇인가?]
$\rho = \sqrt{2}$이고 $p_2 = 0$이므로 (1)의 (ii)에 의해 자료는
$$
\begin{aligned}
&(-\sqrt{2},\ \sqrt{2},\ \{-\sqrt{2}, \sqrt{2}\}, \\
&\qquad 1 + \sqrt{2},\ g_R)
\end{aligned}
$$
이고 $g_R(y) = 1 + \sqrt{4 - y^2}$입니다. $K_R = \{(x, y) : |y| \le \sqrt{2},\ 1 + \sqrt{2} \le x \le 1 + \sqrt{4 - y^2}\}$입니다.
:::

:::check[(3)에서 점 $q_3 = (p_1 + s, p_2 + s)$는 네 조각 가운데 어디에 있는가?]
$X = Y = s$이고 $\omega(s) = s$이므로 $\omega(X) \le Y \le s$와 $\omega(Y) \le X \le s$가 모두 성립합니다. 그래서 $q_3$은 $A_1$과 $A_3$에 함께 있고, $A_2$와 $A_4$에는 없습니다. $A_2$에 있으려면 $\omega(X) \le -Y$여야 하는데 $-Y = -s < \rho \le \omega(X)$이고, $A_4$도 $-X = -s < \omega(Y)$라서 같습니다. $q_3 = \sigma_{p, q_3}(1)$이므로 (3)의 (i)이 말하는 대로 $A_1 \cap A_3$의 점은 대각선 조각의 상에 있습니다.
:::
