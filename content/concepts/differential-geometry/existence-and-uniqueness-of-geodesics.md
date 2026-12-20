---
title: 측지선의 존재와 유일성
title_en: Existence and Uniqueness of Geodesics
aliases: [측지선의 국소 존재, 최대 측지선, existence of geodesics, uniqueness of geodesics, maximal geodesic]
kind: theorem
field: differential-geometry
msc: ["53A05", "34A12"]
level: undergrad
summary: "세 번 연속미분가능한 정칙 매개 곡면에서, 위치와 속도를 이어 적은 ℝ⁴ 의 곡선을 쓰면 측지선 방정식은 연속미분가능한 오른쪽 변을 갖는 연립 1계 미분방정식이 된다. 그래서 매개변수 평면의 점과 속도를 주면 그것으로 출발하는 측지선이 어느 닫힌구간 위에 있고, 위치와 속도가 한 시각에서 같은 두 측지선은 공통 정의역에서 같으며, 정의역이 가장 큰 측지선, 곧 최대 측지선이 하나 있어 다른 측지선은 모두 그 제한이다. 속도가 0 이면 최대 측지선은 ℝ 위의 상수 곡선이고, 시각을 일차식으로 바꾸면 최대 측지선이 최대 측지선으로 간다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, interval, derivative, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, continuously-differentiable-map, regular-parametrized-surface, examples-of-parametrized-surfaces, christoffel-symbols, second-fundamental-form, geodesic-on-a-parametrized-surface, geodesic-equation, system-of-first-order-equations, lipschitz-in-the-state-variable, continuously-differentiable-maps-are-locally-lipschitz, local-existence-for-systems, uniqueness-on-an-interval, maximal-solution]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Proposition 4.3과 그 앞 문장, p.71; Proposition 4.5 와 Example 7 뒤 Remark, pp.74–75; Appendix, Theorem 3.1, pp.118–119"
    checked: original
    note: "출처 Proposition 4.3 은 곡면 M 의 점 P 와 접벡터 V ≠ 0 이 주어지면 ε > 0 과, α(0) = P, α′(0) = V 인 측지선 α : (−ε, ε) → M 이 하나뿐으로 있다고 진술하고, 바로 앞 문장에서 이것이 미분방정식의 기본 결과(부록 Theorem 3.1)의 따름이라고만 적는다. 부록 Theorem 3.1 은 f 가 연속이고 x 에 대해 립시츠이면 x′ = f(t, x), x(t₀) = x₀ 의 해가 어느 구간 위에 하나뿐으로 있다고 진술하고 증명은 다른 책을 가리킨다. 부록 Theorem 3.1 은 f 가 C^k 이면 해가 t 와 초깃값에 대해 C^k 라는 것도 적는다. 이 항목의 (3)과 (4)가 이 명제를 매개변수 평면의 곡선으로 진술한 것이고, (3)은 V = 0 인 경우도 담는다. 이 항목은 측지선 방정식을 위치와 속도를 이어 적은 1계 연립 방정식으로 바꾸고((2)) 그 오른쪽 변이 국소 립시츠임을 확인한 뒤((1)) 상미분방정식 입문의 정리를 쓴다. 출처 pp.74–75 의 Remark 는 모든 매개화된 측지선이 모든 시각에 정의되는 곡면을 'complete' surface 라 부르며 그런 곡면에서 두 점이 가장 짧은 측지선으로 이어진다는 결과를 소개한다. 이 항목의 (5)는 최대 측지선을 정의하고, 반례 '열린 원판 위의 평면에서 최대 구간은 ℝ 가 아니다'에서 그 정의역이 ℝ 가 아닌 경우를 보인다."
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, B Existence and uniqueness, 15.6 Proposition, p.124, geodesics-new.tex:80–97; Proof of 15.6, pp.125–126, geodesics-new.tex:172–218"
    checked: original
    note: "출처 15.6 Proposition 은 경계 없는 매끄러운 곡면 Σ 의 점 p 와 접벡터 v 에 대해, γ(0) = p, γ′(0) = v 인 측지선 γ 가 0 을 품는 최대 열린구간 위에 하나뿐으로 있다고 진술하고, (p, v, t) 에 대한 매끄러운 의존과 Σ 가 proper 이면 그 구간이 ℝ 라는 것을 덧붙인다. 증명은 접평면-법선 좌표의 그래프에서 15.7 Lemma 의 이계 연립 방정식에 상미분방정식의 정리를 써서 (−ε, ε) 위의 해를 얻고, 같은 초기 자료의 두 측지선이 어떤 t₀ > 0 에서 처음 갈라진다고 하면 그 점에서 다시 정리를 써 모순을 얻는다. 이 항목의 (5)는 곡면 대신 매개 곡면의 매개변수 평면에서 최대 측지선을 정의하고, 최대 해의 항목으로 존재와 유일성을 얻는다. 매끄러운 의존과 proper 인 곡면의 경우는 이 항목이 다루지 않는다. 반례 '열린 원판 위의 평면에서 최대 구간은 ℝ 가 아니다'는 출처가 둘째 부분에서 가정하는 proper 가 빠지면 최대 구간이 ℝ 가 아닐 수 있다는 것과 같은 현상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적과 노름 $\lVert \cdot \rVert$, $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 크리스토펠 기호 $\Gamma^{\mathbf{x},k}_{ij}$는 [[christoffel-symbols|크리스토펠 기호]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]], 측지선 방정식은 [[geodesic-equation|측지선 방정식]]의 것이다. $\mathbb{R}^4$는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $y \in \mathbb{R}^4$의 $k$에서의 값을 $y_k$로, 네 실수 $a_1, a_2, a_3, a_4$를 차례로 값으로 갖는 원소를 $(a_1, a_2, a_3, a_4)$로 쓴다. 연립 1계 미분방정식과 그 해, 초깃값 문제와 그 해, $\mathbb{R} \times \mathbb{R}^4$의 거리는 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]], 상태 변수에 대한 국소 립시츠는 [[lipschitz-in-the-state-variable|상태 변수에 대한 립시츠 조건]], 최대 해는 [[maximal-solution|최대 해]]의 것이다. 구간은 [[interval]], 곡선의 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $c''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**최대 측지선.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $t_0$이 실수, $p \in U$, $w \in \mathbb{R}^2$라 하자. 구간 $J$ 위의 곡선 $c : J \to \mathbb{R}^2$가 $(t_0, p, w)$에서 출발하는 $\mathbf{x}$의 **최대 측지선**(maximal geodesic)이라는 것은 정확히 다음 둘이 모두 성립할 때이다.

- (a) $c$는 $\mathbf{x}$의 측지선이고, $t_0 \in J$이며 $c(t_0) = p$, $c'(t_0) = w$이다.
- (b) 구간 $I'$ 위의 $\mathbf{x}$의 측지선 $d : I' \to \mathbb{R}^2$가 $t_0 \in I'$, $d(t_0) = p$, $d'(t_0) = w$를 만족하면 $I' \subseteq J$이다.

**위치와 속도의 방정식.** $\mathbf{x} : U \to \mathbb{R}^3$이 $3$번 연속미분가능한 정칙 매개 곡면이라 하자. 다음 이름은 이 항목 안에서만 쓴다.

- $W_{\mathbf{x}} = \{y \in \mathbb{R}^4 : (y_1, y_2) \in U\}$이다.
- $y \in W_{\mathbf{x}}$와 $k \in \{1, 2\}$에서, $\Gamma^k_{ij}$를 $\Gamma^{\mathbf{x},k}_{ij}((y_1, y_2))$로 두고 $Q^k(y) = \Gamma^k_{11}\,y_3^2 + 2\Gamma^k_{12}\,y_3y_4 + \Gamma^k_{22}\,y_4^2$로 정한다.
- $\Phi_{\mathbf{x}} : W_{\mathbf{x}} \to \mathbb{R}^4$는 $\Phi_{\mathbf{x}}(y) = (y_3,\ y_4,\ -Q^1(y),\ -Q^2(y))$로 정한 사상이고, $\hat{\Phi}_{\mathbf{x}} : \mathbb{R} \times W_{\mathbf{x}} \to \mathbb{R}^4$는 $\hat{\Phi}_{\mathbf{x}}(t, y) = \Phi_{\mathbf{x}}(y)$로 정한 함수이다.
- 구간 $J$ 위의 미분가능한 곡선 $c : J \to \mathbb{R}^2$에 대하여, $t$에서의 값이 $(c_1(t),\ c_2(t),\ c_1'(t),\ c_2'(t))$인 곡선을 $\hat{c} : J \to \mathbb{R}^4$로 쓴다.

다음이 성립한다. (1)–(6)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $3$번 연속미분가능한 정칙 매개 곡면이다.

1. (오른쪽 변) $W_{\mathbf{x}}$는 $\mathbb{R}^4$의 열린집합이고 $\Phi_{\mathbf{x}}$는 연속미분가능하다. $\hat{\Phi}_{\mathbf{x}}$는 연속이고 상태 변수에 대하여 국소 립시츠이며, $\mathbb{R} \times W_{\mathbf{x}}$는 $\mathbb{R} \times \mathbb{R}^4$의 열린집합이다.
2. (측지선과 해) $J$가 구간이다.
   - (i) $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이면, $c$가 $\mathbf{x}$의 측지선인 것은 정확히 $\hat{c}$가 $J$ 위에서 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$의 해일 때이다.
   - (ii) $\psi : J \to \mathbb{R}^4$가 $J$ 위에서 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$의 해이면, $t$에서의 값이 $(\psi_1(t), \psi_2(t))$인 곡선 $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이고 $\mathbf{x}$의 측지선이며 $\hat{c} = \psi$이다.
3. (국소 존재) $t_0$이 실수, $p \in U$, $w \in \mathbb{R}^2$이면 양수 $h$와, $[t_0 - h, t_0 + h]$ 위의 $\mathbf{x}$의 측지선 $c$로서 $c(t_0) = p$, $c'(t_0) = w$인 것이 있다.
4. (유일성) $J_1$, $J_2$가 구간이고 $c : J_1 \to \mathbb{R}^2$, $d : J_2 \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선이며, 어떤 $t_1 \in J_1 \cap J_2$에서 $c(t_1) = d(t_1)$이고 $c'(t_1) = d'(t_1)$이면, $J_1 \cap J_2$의 모든 점에서 $c = d$이다.
5. (최대 측지선) $t_0$이 실수, $p \in U$, $w \in \mathbb{R}^2$이면 $(t_0, p, w)$에서 출발하는 $\mathbf{x}$의 최대 측지선이 정확히 하나 있다. 그것을 $c : J \to \mathbb{R}^2$라 하면 다음이 성립한다.
   - (i) $J$는 최댓값도 최솟값도 갖지 않는다.
   - (ii) 구간 $I'$ 위의 $\mathbf{x}$의 측지선 $d$가 $t_0 \in I'$, $d(t_0) = p$, $d'(t_0) = w$를 만족하면 $I' \subseteq J$이고 $d = c|_{I'}$이다.
   - (iii) $t_1 \in J$이면 $c$는 $(t_1, c(t_1), c'(t_1))$에서 출발하는 $\mathbf{x}$의 최대 측지선이기도 하다.
6. (속도 $0$과 시각 바꾸기) $t_0$, $s_0$이 실수이고 $\lambda$가 $0$이 아닌 실수이며, $h(s) = \lambda(s - s_0) + t_0$으로 정한 $h : \mathbb{R} \to \mathbb{R}$를 쓴다.
   - (i) $p \in U$이면 $(t_0, p, 0_{\mathbb{R}^2})$에서 출발하는 최대 측지선은 값이 늘 $p$인 곡선 $\mathbb{R} \to \mathbb{R}^2$이다.
   - (ii) $I''$이 구간이고 $e : I'' \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선이면, $I^* = \{s \in \mathbb{R} : h(s) \in I''\}$은 구간이고, $s$에서의 값이 $e(h(s))$인 곡선 $e \circ h : I^* \to \mathbb{R}^2$는 $\mathbf{x}$의 측지선이며 모든 $s \in I^*$에서 $(e \circ h)'(s) = \lambda\,e'(h(s))$이다.
   - (iii) $p \in U$, $w \in \mathbb{R}^2$이고 $c : J \to \mathbb{R}^2$가 $(t_0, p, w)$에서 출발하는 최대 측지선이면, $J' = \{s \in \mathbb{R} : h(s) \in J\}$ 위의 곡선 $c \circ h$는 $(s_0, p, \lambda w)$에서 출발하는 최대 측지선이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^3$ regular parametrized surface. Put $W_{\mathbf{x}} = \{y \in \mathbb{R}^4 : (y_1, y_2) \in U\}$, $Q^k(y) = \Gamma^k_{11}y_3^2 + 2\Gamma^k_{12}y_3y_4 + \Gamma^k_{22}y_4^2$ with the Christoffel symbols evaluated at $(y_1, y_2)$, $\Phi_{\mathbf{x}}(y) = (y_3, y_4, -Q^1(y), -Q^2(y))$, $\hat{\Phi}_{\mathbf{x}}(t, y) = \Phi_{\mathbf{x}}(y)$, and $\hat{c} = (c_1, c_2, c_1', c_2')$. A geodesic $c : J \to \mathbb{R}^2$ with $c(t_0) = p$, $c'(t_0) = w$ is maximal if every geodesic with the same initial data is defined on a subinterval of $J$.
1. $W_{\mathbf{x}}$ is open, $\Phi_{\mathbf{x}}$ is $C^1$, and $\hat{\Phi}_{\mathbf{x}}$ is continuous and locally Lipschitz in the state variable on the open set $\mathbb{R} \times W_{\mathbf{x}}$.
2. A $C^2$ curve $c$ in $U$ is a geodesic if and only if $\hat{c}$ solves $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$; conversely, the first two components of a solution form a geodesic $c$ with $\hat{c}$ equal to that solution.
3. For any $t_0$, $p \in U$, $w \in \mathbb{R}^2$ there is a geodesic on some $[t_0 - h, t_0 + h]$ with $c(t_0) = p$, $c'(t_0) = w$.
4. Two geodesics with the same position and velocity at one time agree on the intersection of their domains.
5. There is exactly one maximal geodesic starting from $(t_0, p, w)$; its domain has no maximum or minimum, every geodesic with the same initial data is a restriction of it, and it is also the maximal geodesic starting from any of its own points.
6. For $w = 0$ the maximal geodesic is constant on $\mathbb{R}$. With $h(s) = \lambda(s - s_0) + t_0$, $\lambda \ne 0$, the curve $e \circ h$ is a geodesic with velocity $\lambda e' \circ h$, and $c \circ h$ is the maximal geodesic starting from $(s_0, p, \lambda w)$ when $c$ is the maximal one starting from $(t_0, p, w)$.
:::

## 직관

측지선 방정식은 $c_k''$을 위치 $c$와 속도 $c'$의 식으로 적은 이계 방정식입니다. 위치와 속도를 한꺼번에 들고 다니는 점 $\hat{c} = (c_1, c_2, c_1', c_2')$를 생각하면, 그 점이 움직이는 빠르기 $\hat{c}'$은 다시 $\hat{c}$의 식이 됩니다. 앞의 두 자리는 "위치가 변하는 빠르기는 속도"라는 말이고, 뒤의 두 자리가 측지선 방정식입니다. 이렇게 하면 상미분방정식 입문의 연립 1계 방정식의 정리를 그대로 쓸 수 있습니다.

그 정리들은 오른쪽 변이 상태 변수에 대해 국소 립시츠이기를 요구합니다. 오른쪽 변에는 크리스토펠 기호가 들어 있고, 크리스토펠 기호는 $\mathbf{x}$의 이계 편도함수로 만들어집니다. 그래서 크리스토펠 기호가 연속미분가능하도록 $\mathbf{x}$를 세 번 연속미분가능하다고 가정합니다. 오른쪽 변이 연속미분가능하면 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]에 의해 국소 립시츠입니다.

유일성은 위치만으로는 성립하지 않습니다. 한 점을 지나는 측지선은 방향마다 있고, 같은 방향이어도 빠르기가 다르면 다른 곡선입니다. 위치와 속도를 함께 정해야 측지선이 정해집니다. 최대 측지선은 그렇게 정해진 측지선을 갈 수 있는 데까지 이어 간 것이고, 그 정의역은 $\mathbb{R}$이 아닐 수 있습니다. 예를 들어 곡면이 열린 원판 위에서만 정의되어 있으면, 그 안을 곧게 달리는 측지선은 원판의 경계에 닿기 전에 멈춥니다(반례).

## 증명

:::idea
측지선 방정식을 위치와 속도의 연립 1계 방정식으로 바꾸고, 그 오른쪽 변이 연속미분가능하다는 것을 크리스토펠 기호의 미분 횟수로 확인한다. 그 뒤 국소 존재, 구간 위의 유일성, 최대 해의 정리를 이 방정식에 쓰고, 해의 앞 두 성분을 측지선으로 되돌린다. 시각 바꾸기는 측지선 방정식의 각 항이 속도에 대해 이차라는 것으로 확인한다.
:::

:::proof
**(1)** $y \in W_{\mathbf{x}}$라 하고 $q = (y_1, y_2) \in U$로 두자. $U$가 열린집합이므로 $B(q, r) \subseteq U$인 양수 $r$이 있다([[open-set-in-metric-space|거리공간의 열린집합]], [[open-ball]]). $z \in \mathbb{R}^4$이고 $\lVert z - y \rVert < r$이면 [[euclidean-metric-on-rn|유클리드 거리]]의 정의에서
$$
\begin{aligned}
&\lVert (z_1, z_2) - q \rVert^2 \\
&\quad = (z_1 - y_1)^2 + (z_2 - y_2)^2 \\
&\quad \le \lVert z - y \rVert^2 < r^2
\end{aligned}
$$
이므로 $(z_1, z_2) \in U$, 곧 $z \in W_{\mathbf{x}}$이다. 따라서 $W_{\mathbf{x}}$는 열린집합이다.

$\pi : W_{\mathbf{x}} \to \mathbb{R}^2$를 $\pi(y) = (y_1, y_2)$로 두면 $\pi$는 선형사상을 $W_{\mathbf{x}}$로 제한한 것이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 모든 $k$에서 $k$번 연속미분가능하고, 값이 모두 $U$에 있다. [[christoffel-symbols|크리스토펠 기호]]의 (4)를 $r = 3$에 쓰면 각 $\Gamma^{\mathbf{x},k}_{ij} : U \to \mathbb{R}$는 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $1$번 연속미분가능하다. 같은 규칙의 (5)에 의해 $y$에서의 값이 $\Gamma^{\mathbf{x},k}_{ij}(\pi(y))$인 함수 $W_{\mathbf{x}} \to \mathbb{R}$는 $1$번 연속미분가능하고, (1)에 의해 좌표 함수 $y_3$, $y_4$도 그렇다. 같은 규칙의 (2)의 곱과 합으로 $Q^1$, $Q^2$와 $-Q^1$, $-Q^2$는 $1$번 연속미분가능하다. $\Phi_{\mathbf{x}}$의 네 성분 함수가 $y_3$, $y_4$, $-Q^1$, $-Q^2$이므로 $\Phi_{\mathbf{x}}$는 $1$번 연속미분가능하고, k번 연속미분가능한 함수의 (1)의 (ii)에 의해 [[continuously-differentiable-map|연속미분가능]]하다. 나머지는 [[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 국소 립시츠]]의 (3)을 $W = W_{\mathbf{x}}$, $G = \Phi_{\mathbf{x}}$, $D = \mathbb{R} \times W_{\mathbf{x}}$에 쓴 것이다.

**(2)의 (i)** $c$가 $2$번 연속미분가능하므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (ii)에 의해 $k \in \{1, 2\}$에서 $c_k$는 미분가능하고 $c_k'$은 $1$번 연속미분가능하며, 다시 같은 (ii)에 의해 $c_k'$은 미분가능하고 그 도함수는 $c_k''$이다. 따라서 $\hat{c}$의 네 성분 함수 $c_1$, $c_2$, $c_1'$, $c_2'$은 미분가능하고 도함수는 차례로 $c_1'$, $c_2'$, $c_1''$, $c_2''$이다. $t \in J$이면 $c(t) \in U$이므로 $(t, \hat{c}(t)) \in \mathbb{R} \times W_{\mathbf{x}}$이고,
$$
\begin{aligned}
&\hat{\Phi}_{\mathbf{x}}(t, \hat{c}(t)) \\
&\quad = (c_1'(t),\ c_2'(t), \\
&\qquad -Q^1(\hat{c}(t)),\ -Q^2(\hat{c}(t)))
\end{aligned}
$$
이다. $Q^k(\hat{c}(t)) = \Gamma^k_{11}c_1'(t)^2 + 2\Gamma^k_{12}c_1'(t)c_2'(t) + \Gamma^k_{22}c_2'(t)^2$이고 여기서 $\Gamma^k_{ij}$는 $c(t)$에서의 값이다. [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (1)에 의해, $\hat{c}$가 $J$ 위에서 해인 것은 정확히 모든 $t$와 $k \in \{1, 2\}$에서 $c_k''(t) = -Q^k(\hat{c}(t))$일 때이다(앞 두 성분의 등식은 늘 성립한다). 이것은 정확히 [[geodesic-equation|측지선 방정식]]의 (2)의 두 식이고, 같은 (2)에 의해 $c$가 측지선이라는 것과 같다.

**(2)의 (ii)** 해의 조건 (a)에 의해 모든 $t \in J$에서 $\psi(t) \in W_{\mathbf{x}}$, 곧 $c(t) = (\psi_1(t), \psi_2(t)) \in U$이다. (1)에 의해 $\hat{\Phi}_{\mathbf{x}}$는 연속이므로 연립 1계 미분방정식의 (2)의 (iii)에 의해 $\psi$는 연속미분가능하고, 같은 항목의 (1)에 의해 성분 함수는 미분가능하며 모든 $t$에서
$$
\begin{aligned}
\psi_1' &= \psi_3, \quad \psi_2' = \psi_4, \\
\psi_3' &= -Q^1(\psi), \quad \psi_4' = -Q^2(\psi)
\end{aligned}
$$
이다(값은 $t$에서). [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (i)에 의해 $\psi$는 $1$번 연속미분가능한 곡선이므로, 그 정의에 의해 성분 함수 $\psi_3$, $\psi_4$는 $1$번 연속미분가능한 실함수이고, $\psi_1' = \psi_3$, $\psi_2' = \psi_4$이므로 실함수의 고계 도함수의 규칙의 (1)의 (ii)에 의해 $\psi_1$, $\psi_2$는 $2$번 연속미분가능하다. 따라서 $c$는 $2$번 연속미분가능한 곡선이고 $c_k' = \psi_{k+2}$이므로 $\hat{c} = \psi$이다. 그러면 $\hat{c}$는 $J$ 위에서 해이고 (i)에 의해 $c$는 측지선이다.

**(3)** $y_0 = (p_1, p_2, w_1, w_2)$로 두면 $p \in U$이므로 $(t_0, y_0) \in \mathbb{R} \times W_{\mathbf{x}}$이다. (1)에 의해 [[local-existence-for-systems|연립 방정식의 국소 존재]]의 (5)를 $D = \mathbb{R} \times W_{\mathbf{x}}$와 $\hat{\Phi}_{\mathbf{x}}$에 쓸 수 있고, 양수 $h$와 $[t_0 - h, t_0 + h]$ 위에서 초깃값 문제 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$, $y(t_0) = y_0$의 해 $\psi$가 있다. (2)의 (ii)의 $c$는 측지선이고 $\hat{c} = \psi$이므로 $c(t_0) = (\psi_1(t_0), \psi_2(t_0)) = p$, $c'(t_0) = (\psi_3(t_0), \psi_4(t_0)) = w$이다.

**(4)** (2)의 (i)에 의해 $\hat{c}$는 $J_1$ 위에서, $\hat{d}$는 $J_2$ 위에서 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$의 해이고, 가정에서 $\hat{c}(t_1) = \hat{d}(t_1)$이다. (1)에 의해 [[uniqueness-on-an-interval|구간 위의 유일성]]의 (1)을 쓸 수 있고, $J_1 \cap J_2$의 모든 점에서 $\hat{c} = \hat{d}$이다. 앞 두 성분을 보면 $c = d$이다.

**(5)** $y_0 = (p_1, p_2, w_1, w_2)$로 둔다. 구간 $I'$ 위의 측지선 $d$가 $t_0 \in I'$, $d(t_0) = p$, $d'(t_0) = w$를 만족하는 것은, (2)의 (i)에 의해 정확히 $\hat{d}$가 $I'$ 위에서 초깃값 문제 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$, $y(t_0) = y_0$의 해이고 $t_0 \in I'$일 때이다. (1)과 $(t_0, y_0) \in \mathbb{R} \times W_{\mathbf{x}}$에 의해 [[maximal-solution|최대 해]]의 (3)을 쓸 수 있고, 이 초깃값 문제의 최대 해 $\varphi : J \to \mathbb{R}^4$가 있으며 $J$는 최댓값도 최솟값도 갖지 않는다. (2)의 (ii)를 $\varphi$에 써서 얻는 측지선 $c : J \to \mathbb{R}^2$는 $\hat{c} = \varphi$이므로 $c(t_0) = p$, $c'(t_0) = w$이다. 위의 $d$가 있으면 $\hat{d}$는 초깃값 문제의 해이므로 최대 해의 (2)에 의해 $I' \subseteq J$이고 $\hat{d} = \varphi|_{I'}$이며, 앞 두 성분을 보면 $d = c|_{I'}$이다. 따라서 $c$는 최대 측지선이고 (i), (ii)가 성립한다. $\tilde{c} : \tilde{J} \to \mathbb{R}^2$도 최대 측지선이면 (b)를 두 쪽에 쓰면 $\tilde{J} \subseteq J$, $J \subseteq \tilde{J}$이므로 $\tilde{J} = J$이고, (ii)에 의해 $\tilde{c} = c|_{J} = c$이다.

(iii): $t_1 \in J$이고 구간 $I'$ 위의 측지선 $d$가 $t_1 \in I'$, $d(t_1) = c(t_1)$, $d'(t_1) = c'(t_1)$을 만족한다고 하자. $\hat{d}$는 초깃값 문제 $y' = \hat{\Phi}_{\mathbf{x}}(t, y)$, $y(t_1) = \varphi(t_1)$의 해이고, 최대 해의 (4)에 의해 $\varphi$는 이 초깃값 문제의 최대 해이므로 $I' \subseteq J$이다. $c$는 측지선이고 $t_1 \in J$이므로 $c$는 $(t_1, c(t_1), c'(t_1))$에서 출발하는 최대 측지선이다.

**(6)의 (i)** 값이 늘 $p$인 곡선 $e : \mathbb{R} \to \mathbb{R}^2$는 측지선의 (2)의 (i)에 의해 측지선이고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 $e'(t_0) = 0_{\mathbb{R}^2}$이다. $(t_0, p, 0_{\mathbb{R}^2})$에서 출발하는 최대 측지선을 $c : J \to \mathbb{R}^2$라 하면 (5)의 (ii)에 의해 $\mathbb{R} \subseteq J$이고 $e = c|_{\mathbb{R}}$이므로 $J = \mathbb{R}$, $c = e$이다.

**(6)의 (ii)** $h$는 전단사이고, 그 역함수는 $t$에서의 값이 $\lambda^{-1}(t - t_0) + s_0$인 함수이다. [[interval]]의 (i)에 의해 $I''$에는 서로 다른 두 원소 $x$, $z$가 있고, 역함수의 $x$, $z$에서의 값은 $I^*$의 서로 다른 두 원소이다. $a$, $b \in I^*$이고 $a < u < b$이면, $\lambda > 0$이면 $h(a) < h(u) < h(b)$이고 $\lambda < 0$이면 $h(b) < h(u) < h(a)$이므로, 어느 쪽이든 구간의 (ii)에 의해 $h(u) \in I''$, 곧 $u \in I^*$이다. 따라서 $I^*$는 구간이다.

실함수의 고계 도함수의 규칙의 (2)에 의해 $I^*$ 위의 실함수 $h|_{I^*}$는 모든 $k$에서 $k$번 연속미분가능하고 도함수는 늘 $\lambda$이며([[derivative|미분계수와 도함수]]의 (1)), 값이 모두 $I''$에 있다. 측지선 $e$는 $2$번 연속미분가능하므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (3)에 의해 $d = e \circ h$는 $2$번 연속미분가능하고 $d'(s) = \lambda\,e'(h(s))$이다. 같은 항목의 (1)의 (ii)에 의해 $e'$은 $1$번 연속미분가능하고 $(e')' = e''$이므로, 다시 (3)에 의해 $s$에서의 값이 $e'(h(s))$인 곡선의 도함수는 $s$에서 $\lambda\,e''(h(s))$이다. (1)의 (ii)의 $d'' = (d')'$과 곡선의 미분과 평균값 부등식의 (3)의 상수배 규칙으로 $d''(s) = \lambda^2 e''(h(s))$이다. 성분으로 $d_k'(s) = \lambda e_k'(h(s))$, $d_k''(s) = \lambda^2 e_k''(h(s))$이고 $d(s) = e(h(s)) \in U$이므로, $\Gamma^k_{ij}$를 $e(h(s))$에서의 값으로 두면
$$
\begin{aligned}
&d_k'' + \Gamma^k_{11}(d_1')^2 + 2\Gamma^k_{12}\,d_1'd_2' \\
&\qquad + \Gamma^k_{22}(d_2')^2 \\
&\quad = \lambda^2\bigl(e_k'' + \Gamma^k_{11}(e_1')^2 \\
&\qquad + 2\Gamma^k_{12}\,e_1'e_2' + \Gamma^k_{22}(e_2')^2\bigr)
\end{aligned}
$$
이다(왼쪽은 $s$에서, 오른쪽의 $e$의 도함수는 $h(s)$에서의 값). $e$가 측지선이므로 측지선 방정식의 (2)에 의해 오른쪽은 $0$이고, 같은 (2)에 의해 $d$는 측지선이다.

**(6)의 (iii)** $h(s_0) = t_0 \in J$이므로 $s_0 \in J'$이다. (ii)에 의해 $J'$은 구간이고 $c \circ h$는 측지선이며, $(c \circ h)(s_0) = c(t_0) = p$, $(c \circ h)'(s_0) = \lambda\,c'(t_0) = \lambda w$이다. 이제 (b)를 보이자. 구간 $I''$ 위의 측지선 $e$가 $s_0 \in I''$, $e(s_0) = p$, $e'(s_0) = \lambda w$를 만족한다고 하자. (ii)를 $s_0$과 $t_0$의 자리를 바꾸고 $\lambda$ 대신 $\lambda^{-1}$로 써서, $g(t) = \lambda^{-1}(t - t_0) + s_0$과 $I^\# = \{t \in \mathbb{R} : g(t) \in I''\}$에 대하여 $e \circ g : I^\# \to \mathbb{R}^2$가 측지선이고 그 도함수는 $\lambda^{-1}\,e' \circ g$이다. $g(t_0) = s_0$이므로 $t_0 \in I^\#$, $(e \circ g)(t_0) = p$, $(e \circ g)'(t_0) = \lambda^{-1}\lambda w = w$이다. $c$가 최대 측지선이므로 $I^\# \subseteq J$이다. $s \in I''$이면 $g(h(s)) = s \in I''$이므로 $h(s) \in I^\# \subseteq J$, 곧 $s \in J'$이다. 따라서 $I'' \subseteq J'$이다.
:::

## 예시와 반례

:::example[평면에서 위치와 속도의 방정식]
$o \in \mathbb{R}^3$이고 $a, b \in \mathbb{R}^3$이 일차독립이며 $\mathbf{x}(p) = o + p_1 a + p_2 b$라 하자([[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2), 그 항목의 $c$를 $o$로 쓴 것). 이 $\mathbf{x}$는 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. [[second-fundamental-form|제2 기본 형식]]의 (7)의 (ii)에 의해 이계 편도함수가 모두 $0_{\mathbb{R}^3}$이므로, 크리스토펠 기호의 (1)의 좌표의 유일성에서 크리스토펠 기호가 모두 $0$이다. 그래서 $W_{\mathbf{x}} = \mathbb{R}^4$이고 $\Phi_{\mathbf{x}}(y) = (y_3, y_4, 0, 0)$이다. $\psi(t) = (p_1 + (t - t_0)w_1,\ p_2 + (t - t_0)w_2,\ w_1,\ w_2)$는 $\mathbb{R}$ 위에서 해이고 $\psi(t_0) = (p_1, p_2, w_1, w_2)$이다. (2)의 (ii)에 의해 $c(t) = p + (t - t_0)w$는 측지선이고, 정의역이 $\mathbb{R}$이므로 (b)가 저절로 성립해 $(t_0, p, w)$에서 출발하는 최대 측지선이다.
:::

:::counterexample[열린 원판 위의 평면에서 최대 구간은 ℝ 가 아니다]
최대 측지선의 정의역은 $\mathbb{R}$이 아닐 수 있다. $B = \{q \in \mathbb{R}^2 : \lVert q \rVert < 1\}$은 $\mathbb{R}^2$의 열린 공이므로 열린집합이고, 앞 예시의 평면을 $B$로 제한한 $\mathbf{x}|_B$는 정칙 매개 곡면의 (3)의 제한이며 크리스토펠 기호의 (5)에 의해 크리스토펠 기호가 모두 $0$이다. $(0, 0_{\mathbb{R}^2}, (1, 0))$에서 출발하는 최대 측지선을 $c : J \to \mathbb{R}^2$라 하자. 측지선 방정식의 (3)에 의해 $q$, $w \in \mathbb{R}^2$가 있어 늘 $c(t) = q + tw$이고, $c(0) = 0_{\mathbb{R}^2}$, $c'(0) = (1, 0)$에서 $q = 0_{\mathbb{R}^2}$, $w = (1, 0)$, 곧 $c(t) = (t, 0)$이다. 값이 $B$에 있어야 하므로 $J \subseteq (-1, 1)$이다. 거꾸로 $t$에서의 값이 $(t, 0)$인 곡선 $(-1, 1) \to \mathbb{R}^2$는 같은 (3)에 의해 측지선이므로 (b)에 의해 $(-1, 1) \subseteq J$이다. 따라서 $J = (-1, 1)$이다. 곡면이 원판의 경계에서 끝나므로 곧은 측지선이 거기서 멈춘다.
:::

## 확인 질문

:::check[c 가 측지선이고 어떤 시각 t₁ 에서 c′(t₁) = 0 이면 c 는 어떤 곡선인가?]
상수 곡선입니다. $c : J \to \mathbb{R}^2$를 측지선, $p = c(t_1)$이라 하면 (5)의 (ii)에 의해 $c$는 $(t_1, p, 0_{\mathbb{R}^2})$에서 출발하는 최대 측지선의 제한이고, (6)의 (i)에 의해 그 최대 측지선은 값이 늘 $p$인 곡선입니다. 그래서 $c$의 값도 늘 $p$입니다.
:::

:::check[(6)의 (iii)에서 λ = −1, s₀ = t₀ 로 두면 무엇을 말하는가?]
$h(s) = -(s - t_0) + t_0 = 2t_0 - s$이므로, 최대 측지선 $c : J \to \mathbb{R}^2$를 거꾸로 달린 곡선, 곧 $s$에서의 값이 $c(2t_0 - s)$인 곡선이 $(t_0, p, -w)$에서 출발하는 최대 측지선이라는 말입니다. 정의역 $J' = \{s : 2t_0 - s \in J\}$는 $J$를 $t_0$에 대해 뒤집은 집합입니다. 예를 들어 반례에서 $t_0 = 0$이면 $J' = (-1, 1)$이고 이 곡선은 $t$에서의 값이 $(-t, 0)$인 곡선입니다.
:::
