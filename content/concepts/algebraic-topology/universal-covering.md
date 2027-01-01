---
title: 보편 피복
title_en: Universal Covering
aliases: [보편 피복 공간, 보편 피복 사상, 보편덮개, universal covering space, universal cover]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 단일연결 공간에서 나가는 피복 사상을 보편 피복이라 한다. 국소 경로연결 공간에 보편 피복이 있는 것은 정확히 그 공간이 경로연결이고 반국소 단일연결일 때이다. 보편 피복에서는 같은 공간 위의 아무 피복 공간으로나 섬유를 지키는 사상이 가고, 점 하나를 어디로 보낼지 정하면 하나뿐이다. 그래서 국소 경로연결 공간의 보편 피복은 위상동형을 빼면 하나뿐이고, 그 덮개 변환의 군은 기본군과 동형이다.
requires: [set, function, inverse-function, injective-surjective-bijective, group, topological-space, neighborhood, subspace-topology, continuous-map, homeomorphism, unit-circle-parametrization, complex-field, complex-plane-as-metric-space, path-connected-space, continuous-image-of-path-connected, locally-path-connected-space, open-connected-sets-are-path-connected, fundamental-group, induced-homomorphism, simply-connected-space, fundamental-group-of-circle, punctured-plane-not-simply-connected, covering-map, lifting-correspondence, exponential-covering-of-circle, su2-covers-so3, fundamental-group-acts-on-a-fiber, number-of-sheets, maps-of-coverings, deck-transformation, orbit-space-examples, unit-sphere-in-rn, sphere-is-simply-connected, semilocally-simply-connected-space, covering-with-given-subgroup]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Definition 7.4 와 그 뒤 문단, Corollary 7.6 과 그 증명, p. 19; Theorem 7.8 의 증명 뒤의 문단과 Corollary 7.9 뒤의 문단, p. 20; Covering spaces of the circle 과 Covering spaces of projective spaces 문단, p. 20 끝에서 p. 21 까지; 8절 Lemma 8.3, p. 28"
    checked: original
    note: "정의는 출처 Definition 7.4 와 같다. 바로 뒤 문단은 Lifting Theorem 2.12 에 의해 X 위의 두 보편 피복 공간이 Cov(X) 에서 동형이라고 적는다. (4)가 그것이고, 그 절의 가정은 X 가 경로연결이고 국소 경로연결이라는 것이다. (2)와 (1)을 합친 것이 Corollary 7.6 이다. Theorem 7.8 뒤의 문단은 함자의 자연 변환을 들어 'This confirms that the universal covering space lies above them all.' 이라고 적는다. (3)이 그 말을 들어올림으로 보인 것이다. (7)의 (ii)의 e 는 원을 다룬 문단의 n = 0 인 피복 공간이고, (iii)은 8절 Lemma 8.3 의 Sp(1) → SO(3) 이며, (iv)의 원환면은 이 항목이 고른 예이고 사영공간은 사영공간을 다룬 문단에 나온다. (6)은 Corollary 7.9 뒤의 문단이 보편 피복에서 자신으로 가는 X 위의 사상 전체를 π₁(X) 라고 적은 것이다. 출처는 잉여류의 식으로 얻고 이 항목은 섬유의 점을 옮기는 식으로 얻는다. 예시 '실직선에서 $q_n$으로 가는 사상들'의 사상은 원을 다룬 문단의 사상 가운데 정의역이 실직선인 것이다. 그 사상이 섬유의 점마다 하나씩이라는 것은 Corollary 7.9 뒤의 문단이 보편 피복에서 Y 로 가는 사상 전체를 π₁(Y)\\π₁(X) 로 적는 것과 같은 내용이다."
  - ref: chen-napkin
    loc: "Covering projections 장, Lifting correspondence 절의 정의 universal cover 와 그 뒤 예 Fundamental group of S^1, topology/cover-project.tex:429–448; The algebra of fundamental groups 절의 마지막 문단들, topology/cover-project.tex:676–686; Even coverings and covering projections 절의 예 Tautological covering projection 과 Covering projections of ℂ∖{0}, topology/cover-project.tex:65–75, 150–160"
    checked: original
    note: "출처의 정의도 E 가 단일연결인 피복 p : E → B 이고, 예는 ℝ → S¹ 이다. 뒤 문단은 보편 피복이 π₁(B) 의 자명한 부분군에 짝지어지는 것이며, 다른 피복 p : E → B 가 있으면 E 가 다시 보편 피복 공간으로 덮인다는 뜻에서 'universal' 이라고 설명한다. (3)의 (ii)가 그것이다. 출처는 증명을 적지 않는다. 예시 '원점을 뺀 평면'의 공간에 대하여 출처는 exp : ℂ → ℂ∖{0} 이 피복이라고 증명 없이 적는다. 반례 '두 조각으로 된 피복 공간'은 예 Tautological covering projection 에서 B 가 한 점이고 n = 2 인 꼴이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-22
---

:::statement
피복 사상과 섬유는 [[covering-map|피복 사상]]의 것이고, 단일연결 공간은 [[simply-connected-space|단일연결 공간]], 경로연결 공간은 [[path-connected-space|경로연결 공간]], 국소 경로연결 공간은 [[locally-path-connected-space|국소 경로연결 공간]], 반국소 단일연결 공간은 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 것이다. 덮개 변환과 $\operatorname{Deck}(p)$는 [[deck-transformation|덮개 변환]]의 것이고, $X$ 위의 사상, $X$ 위의 위상동형사상, "$X$ 위에서 위상동형"은 [[maps-of-coverings|피복 공간 사이의 사상]]의 것이고, 섬유의 점을 옮기는 $y \cdot a$는 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 것이다. 아래에서 $X$는 위상공간이다.

**보편 피복.** 피복 사상 $\hat p : \hat Y \to X$가 $X$의 **보편 피복**(universal covering)인 것은 정확히 $\hat Y$가 단일연결 공간일 때이다. 이때 $\hat Y$를 $X$의 **보편 피복 공간**이라 한다.

다음이 성립한다.

1. (있을 충분조건) $X$가 경로연결이고 국소 경로연결이며 반국소 단일연결이면 $X$의 보편 피복이 있다. $x_0 \in X$이고 $H$가 $\pi_1(X, x_0)$의 항등원 하나로 이루어진 부분군이면 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 $p_H : Y_H \to X$가 보편 피복이다.
2. (있을 필요조건) $X$의 보편 피복이 있으면 $X$는 경로연결이고 반국소 단일연결이다. 따라서 $X$가 국소 경로연결이면, $X$의 보편 피복이 있는 것은 정확히 $X$가 경로연결이고 반국소 단일연결일 때이다.
3. (다른 피복 공간으로 가는 사상) $X$가 국소 경로연결이고 $\hat p : \hat Y \to X$가 보편 피복이며 $p : Y \to X$가 피복 사상이라 하자. $\hat y \in \hat Y$, $y \in Y$이고 $\hat p(\hat y) = p(y)$라 하자.
   - (i) $h(\hat y) = y$이고 $\hat p$에서 $p$로 가는 $X$ 위의 사상 $h : \hat Y \to Y$가 정확히 하나 있다.
   - (ii) $Y$가 경로연결이면 (i)의 $h$는 피복 사상이고, 따라서 $Y$의 보편 피복이다.
4. (하나뿐이다) $X$가 국소 경로연결이고 $\hat p_1 : \hat Y_1 \to X$, $\hat p_2 : \hat Y_2 \to X$가 보편 피복이면, 둘은 $X$ 위에서 위상동형이다. 자세히는, $\hat p_1(\hat y_1) = \hat p_2(\hat y_2)$인 점 $\hat y_1 \in \hat Y_1$, $\hat y_2 \in \hat Y_2$마다 $h(\hat y_1) = \hat y_2$인 $X$ 위의 위상동형사상 $h : \hat Y_1 \to \hat Y_2$가 정확히 하나 있다.
5. (섬유와 기본군) $\hat p : \hat Y \to X$가 보편 피복이고 $\hat y \in \hat Y$, $x_0 = \hat p(\hat y)$이면, $a$를 $\hat y \cdot a$로 보내는 함수 $\pi_1(X, x_0) \to \hat p^{-1}(\{x_0\})$은 전단사이다.
6. (덮개 변환과 기본군) $X$가 국소 경로연결이고 $\hat p : \hat Y \to X$가 보편 피복이며 $\hat y \in \hat Y$, $x_0 = \hat p(\hat y)$라 하자. $a \in \pi_1(X, x_0)$마다 $d_a(\hat y) = \hat y \cdot a$인 $d_a \in \operatorname{Deck}(\hat p)$가 정확히 하나 있고, $a$를 $d_a$로 보내는 함수는 $\pi_1(X, x_0)$에서 $\operatorname{Deck}(\hat p)$로의 동형사상이다. 따라서 $\operatorname{Deck}(\hat p) \cong \pi_1(X, x_0)$이다.
7. (예)
   - (i) $X$가 단일연결이면 항등함수 $i_X$는 $X$의 보편 피복이다. $X$가 단일연결이면 $X$의 보편 피복은 모두 위상동형사상이다.
   - (ii) [[exponential-covering-of-circle|e 는 피복 사상이다]]의 $e : \mathbb{R} \to \mathbb{T}$는 원 $\mathbb{T}$의 보편 피복이다.
   - (iii) [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 $\operatorname{SO}(3)$의 보편 피복이다.
   - (iv) [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (1)의 $E_2 : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$는 원환면의 보편 피복이다. 그 항목의 (3)의 표준 몫사상 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 $n \ge 2$이면 $\mathbb{R}\mathrm{P}^n$의 보편 피복이고, $n = 1$이면 보편 피복이 아니다.
:::

:::english
Covering maps, fibres, simply connected, path-connected, locally path-connected and semilocally simply connected spaces, maps and homeomorphisms over $X$, and the points $y \cdot a$ are as in the corresponding entries. Below, $X$ is a topological space.

**Universal covering.** A covering map $\hat p : \hat Y \to X$ is a **universal covering** of $X$ exactly when $\hat Y$ is simply connected. Then $\hat Y$ is called a universal covering space of $X$.

The following hold.

1. (A sufficient condition) If $X$ is path-connected, locally path-connected and semilocally simply connected, then $X$ has a universal covering. If $x_0 \in X$ and $H$ is the subgroup of $\pi_1(X, x_0)$ consisting of the identity alone, then $p_H : Y_H \to X$ is a universal covering.
2. (A necessary condition) If $X$ has a universal covering, then $X$ is path-connected and semilocally simply connected. Hence, if $X$ is locally path-connected, $X$ has a universal covering exactly when $X$ is path-connected and semilocally simply connected.
3. (Maps to other covering spaces) Let $X$ be locally path-connected, $\hat p : \hat Y \to X$ a universal covering, $p : Y \to X$ a covering map, and $\hat y \in \hat Y$, $y \in Y$ with $\hat p(\hat y) = p(y)$. (i) There is exactly one map $h : \hat Y \to Y$ over $X$ from $\hat p$ to $p$ with $h(\hat y) = y$. (ii) If $Y$ is path-connected, this $h$ is a covering map, and therefore a universal covering of $Y$.
4. (Uniqueness) If $X$ is locally path-connected and $\hat p_1 : \hat Y_1 \to X$, $\hat p_2 : \hat Y_2 \to X$ are universal coverings, they are homeomorphic over $X$. In detail, for all points $\hat y_1 \in \hat Y_1$, $\hat y_2 \in \hat Y_2$ with $\hat p_1(\hat y_1) = \hat p_2(\hat y_2)$ there is exactly one homeomorphism $h : \hat Y_1 \to \hat Y_2$ over $X$ with $h(\hat y_1) = \hat y_2$.
5. (The fibre and the fundamental group) If $\hat p : \hat Y \to X$ is a universal covering, $\hat y \in \hat Y$ and $x_0 = \hat p(\hat y)$, then the function $\pi_1(X, x_0) \to \hat p^{-1}(\{x_0\})$ sending $a$ to $\hat y \cdot a$ is a bijection.
6. (Deck transformations and the fundamental group) Let $X$ be locally path-connected, $\hat p : \hat Y \to X$ a universal covering, $\hat y \in \hat Y$ and $x_0 = \hat p(\hat y)$. For each $a \in \pi_1(X, x_0)$ there is exactly one $d_a \in \operatorname{Deck}(\hat p)$ with $d_a(\hat y) = \hat y \cdot a$, and the function sending $a$ to $d_a$ is an isomorphism from $\pi_1(X, x_0)$ to $\operatorname{Deck}(\hat p)$. Hence $\operatorname{Deck}(\hat p) \cong \pi_1(X, x_0)$.
7. (Examples) (i) If $X$ is simply connected, the identity map $i_X$ is a universal covering of $X$, and every universal covering of $X$ is a homeomorphism. (ii) $e : \mathbb{R} \to \mathbb{T}$ is a universal covering of the circle $\mathbb{T}$. (iii) $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is a universal covering of $\operatorname{SO}(3)$. (iv) $E_2 : \mathbb{R} \times \mathbb{R} \to \mathbb{T} \times \mathbb{T}$ is a universal covering of the torus. The canonical quotient map $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$ is a universal covering of $\mathbb{R}\mathrm{P}^n$ if $n \ge 2$, and is not one if $n = 1$.
:::

## 직관

피복 공간은 아래 공간의 닫힌 연속 경로를 풀어 놓습니다. 실직선은 원을 도는 길을 다 풀어 놓은 것이고, $z$를 $z^2$으로 보내는 원의 피복은 반만 푼 것입니다. 한 바퀴 도는 길은 위층에서 닫히지 않지만 두 바퀴 도는 길은 여전히 닫힙니다. 보편 피복은 줄어들지 않는 닫힌 연속 경로를 남김없이 풀어 놓은 피복 공간입니다. 위층에서 닫히는 것은 아래에서 이미 줄어드는 것뿐입니다.

남김없이 풀었으므로 다른 피복 공간보다 위에 있습니다. 부분군의 말로 하면, 보편 피복의 부분군은 항등원 하나로 이루어져 어느 부분군에나 들어갑니다. 그래서 (3)의 사상이 늘 있습니다. "보편"이라는 이름은 이것을 가리킵니다. 다만 사상 하나를 정하려면 점 하나를 어디로 보낼지 정해야 합니다. 원과 실직선처럼 섬유에 점이 여럿이면 정하는 방법도 여럿입니다.

(5)는 보편 피복의 섬유가 기본군의 원소를 점으로 늘어놓은 것이라고 말합니다. 실직선에서 $1$ 위의 섬유가 정수 전체인 것이 그 예입니다. 섬유 자체에는 항등원이 정해져 있지 않고, $\hat y$를 하나 고르면 그 점이 항등원의 자리가 됩니다. (6)은 그 점들을 서로 옮기는 덮개 변환이 기본군과 같은 군을 이룬다고 말합니다. 실직선에서는 정수만큼 옮기는 평행이동입니다.

:::figure{name="universal-covering" alt="위에 실직선, 왼쪽 아래에 1 위의 섬유가 세 점인 원, 오른쪽 아래에 원이 있다. 실직선에서 두 원으로, 왼쪽 원에서 오른쪽 원으로 화살표가 있고, 실직선의 점 t = 1.25와 두 원에서 그 점이 가는 자리가 표시되어 있다."}
$X = \mathbb{T}$일 때의 (3)입니다. 보편 피복 $e : \mathbb{R} \to \mathbb{T}$에서 피복 $q_n(z) = z^n$으로 가는 사상 $h_k(t) = e\bigl((t + k)/n\bigr)$를 그렸습니다. $k$를 바꾸면 $0$이 가는 섬유의 점(주황 동그라미)이 바뀌고 사상도 바뀝니다. $t$를 옮기면 왼쪽 원을 거쳐 가도 오른쪽 원의 같은 점 $e(t)$에 닿는 것을 볼 수 있습니다.
:::

## 증명

:::idea
단일연결 공간의 유도 준동형의 상은 항등원 하나로 이루어진 부분군이다. 그런 부분군을 주는 피복이 있는지는 부분군이 정하는 피복에서 이미 보았고, 항등원 하나로 이루어진 부분군은 모든 부분군에 포함되므로 두 피복 공간을 견주는 정리가 (3)과 (4)를 준다.
:::

:::hint
단일연결 공간 $\hat Y$에서 $\hat p_*(\pi_1(\hat Y, \hat y))$는 무엇입니까?
:::

:::hint
(3)은 [[maps-of-coverings|피복 공간 사이의 사상]]의 (4)와 (5), (4)는 (6)을 쓰십시오.
:::

:::proof
아래에서 "비교 (4)"는 [[maps-of-coverings|피복 공간 사이의 사상]]의 번호이고, "부분군 피복 (5)"는 [[covering-with-given-subgroup|부분군이 정하는 피복]]의 번호이다. $\hat p : \hat Y \to X$가 보편 피복이고 $\hat y \in \hat Y$이면 $\pi_1(\hat Y, \hat y)$의 원소는 항등원 하나이고, 준동형은 항등원을 항등원으로 보내므로 $\hat p_*(\pi_1(\hat Y, \hat y))$는 항등원 하나로 이루어진 부분군이다. 이것을 (가)라 한다.

**(1)의 증명.** $X = \emptyset$이면 $i_X$는 위상동형사상이어서 피복 사상이고 공집합은 단일연결 공간이므로 $i_X$가 보편 피복이다. $X \ne \emptyset$이라 하고 $x_0 \in X$를 하나 잡는다. $H$를 항등원 하나로 이루어진 부분군이라 하면, 부분군 피복 (3)과 (5)에 의해 $p_H : Y_H \to X$는 피복 사상이고 $Y_H$는 경로연결이며 $(p_H)_*(\pi_1(Y_H, y_H)) = H$의 원소는 하나뿐이다. $(p_H)_*$는 단사이므로([[lifting-correspondence|들어올림 대응]]의 (5)) $\pi_1(Y_H, y_H)$의 원소도 하나뿐이고, [[simply-connected-space|단일연결 공간]]의 (1)에 의해 $Y_H$는 단일연결이다.

**(2)의 증명.** $\hat p : \hat Y \to X$가 보편 피복이라 하자. $\hat p$는 연속인 전사이고 $\hat Y$는 경로연결이므로 [[continuous-image-of-path-connected|경로연결 집합의 연속 상]]의 (1)에 의해 $X$는 경로연결이다. $\hat Y$가 단일연결이므로 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 (5)의 (ii)에 의해 $X$는 반국소 단일연결이다. 둘째 문장은 이것과 (1)에서 나온다.

**(3)의 증명.** $x_0 = \hat p(\hat y) = p(y)$라 하자. (i) (가)에 의해 $\hat p_*(\pi_1(\hat Y, \hat y))$는 항등원 하나로 이루어지므로 $p_*(\pi_1(Y, y))$에 포함된다. $\hat Y$는 경로연결이고 $X$는 국소 경로연결이므로, 비교 (4)에 의해 $h(\hat y) = y$인 $X$ 위의 사상 $h$가 있고 하나뿐이다. (ii) $\hat y \in \hat Y$이므로 $\hat Y \ne \emptyset$이고, $Y$가 경로연결이면 비교 (5)에 의해 $h$는 피복 사상이다. $\hat Y$가 단일연결이므로 $h$는 $Y$의 보편 피복이다.

**(4)의 증명.** $\hat p_1(\hat y_1) = \hat p_2(\hat y_2)$라 하자. (가)에 의해 두 부분군 $(\hat p_1)_*(\pi_1(\hat Y_1, \hat y_1))$과 $(\hat p_2)_*(\pi_1(\hat Y_2, \hat y_2))$는 같다. $\hat Y_1$, $\hat Y_2$는 경로연결이므로 비교 (6)에 의해 $h(\hat y_1) = \hat y_2$인 $X$ 위의 위상동형사상 $h$가 있고, 비교 (4)에 의해 하나뿐이다. $X \ne \emptyset$이면 점 $x \in X$를 하나 잡을 때 $\hat p_1$과 $\hat p_2$가 전사이므로 $x$ 위의 점 $\hat y_1$, $\hat y_2$가 있고, 따라서 둘은 $X$ 위에서 위상동형이다. $X = \emptyset$이면 $\hat Y_1$과 $\hat Y_2$에는 점이 없고, 공집합에서 공집합으로 가는 함수가 $X$ 위의 위상동형사상이다.

**(5)의 증명.** $a = [\gamma]$이면 $\hat y \cdot a$는 $\hat y$에서 시작하는 $\gamma$의 들어올림의 끝점, 곧 들어올림 대응의 값 $\phi_{\hat y}(a)$이다. $\hat Y$가 경로연결이고 $\pi_1(\hat Y, \hat y)$의 원소가 하나뿐이므로 [[lifting-correspondence|들어올림 대응]]의 (4)에 의해 이 함수는 전단사이다.

**(6)의 증명.** (가)에 의해 $P_{\hat y}$는 항등원 하나로 이루어지므로 모든 $a \in \pi_1(X, x_0)$에서 $a^{-1} P_{\hat y}\, a = P_{\hat y}$이다. $\hat Y$가 경로연결이고 $X$가 국소 경로연결이므로 [[deck-transformation|덮개 변환]]의 (5)의 (ii)에 의해 $d_a$가 있고 하나뿐이다. $a, b \in \pi_1(X, x_0)$이면 그 항목의 (4)와 [[fundamental-group-acts-on-a-fiber|기본군이 섬유의 점을 옮긴다]]의 (1)에 의해
$$
\begin{aligned}
d_a(d_b(\hat y)) &= d_a(\hat y \cdot b) = d_a(\hat y) \cdot b \\
&= (\hat y \cdot a) \cdot b = \hat y \cdot (ab)
\end{aligned}
$$
이고, $d_{ab}$는 하나뿐이므로 $d_a d_b = d_{ab}$이다. 곧 준동형이다. $d_a = d_b$이면 $\hat y \cdot a = \hat y \cdot b$이고 (5)에 의해 $a = b$이다. $d \in \operatorname{Deck}(\hat p)$이면 $d(\hat y)$는 $x_0$ 위의 섬유의 점이므로 (5)에 의해 $d(\hat y) = \hat y \cdot a$인 $a$가 있고, 유일성에 의해 $d = d_a$이다. 따라서 전단사이다.

**(7)의 증명.** (i) $i_X$는 위상동형사상이므로 피복 사상이다. $X$가 단일연결이고 $\hat p : \hat Y \to X$가 보편 피복이면 $\hat Y$가 경로연결이므로 [[number-of-sheets|피복 사상의 장수]]의 (3)의 (iii)에 의해 $\hat p$는 위상동형사상이다. (ii) $e$는 피복 사상이고 $\mathbb{R}$은 단일연결이다([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)). (iii) [[su2-covers-so3|SU(2) 는 SO(3) 의 피복 공간이다]]의 (1)과 (4)이다. (iv) [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (1)에 의해 $E_2$는 피복 사상이고 $\mathbb{R} \times \mathbb{R}$은 단일연결이다. 그 항목의 (3)의 (i)에 의해 $\mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 피복 사상이고, $n \ge 2$이면 [[sphere-is-simply-connected|구면 𝕊ⁿ (n ≥ 2) 은 단일연결이다]]의 (4)에 의해 $\mathbb{S}^n$은 단일연결이다. $n = 1$일 때 그 장수는 $2$이고 $\mathbb{R}\mathrm{P}^1$은 경로연결이며 그 기본군은 $\mathbb{Z}$와 동형이어서 유한군이 아니다. $\mathbb{S}^1$이 단일연결이라면 [[number-of-sheets|피복 사상의 장수]]의 (2)의 (ii)에 의해 기본군이 유한군이어야 하므로, $\mathbb{S}^1$은 단일연결이 아니다.
:::

## 예시와 반례

:::example[실직선에서 $q_n$으로 가는 사상들]
$X = \mathbb{T}$, $\hat p = e : \mathbb{R} \to \mathbb{T}$라 하고, 자연수 $n$에 대하여 $p = q_n : \mathbb{T} \to \mathbb{T}$, 곧 $q_n(z) = z^n$이라 합시다. $\hat y = 0$이면 $e(0) = 1$이고, $q_n$의 $1$ 위의 섬유는 [[number-of-sheets|피복 사상의 장수]]의 (4)의 (i)에 의해 $1$의 $n$제곱근 $e(k/n)$($0 \le k \le n - 1$인 정수 $k$)들입니다. (3)이 말하는 사상은 섬유의 점마다 하나씩이고, $0$을 $e(k/n)$으로 보내는 것은 $h_k(t) = e\bigl((t + k)/n\bigr)$입니다. 실제로 $q_n(h_k(t)) = e(t + k) = e(t)$입니다.
:::

:::example[원점을 뺀 평면]
$X = \mathbb{C} - \{0\}$은 $\mathbb{C}$의 열린집합이고 [[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (2)에 의해 경로연결입니다. $X$의 점 $z$의 모든 근방 안에는 $z$를 중심으로 하는 열린 공이 들어 있고, 열린 공은 단일연결이고 따라서 경로연결이므로 $X$는 국소 경로연결이고 반국소 단일연결입니다. 그러므로 (1)에 의해 $X$의 보편 피복이 있습니다. 피복 공간의 식을 찾지 않고도 있다는 것을 알 수 있습니다. (5)에 의해 섬유는 $\pi_1(X, 1) \cong \mathbb{Z}$와 짝지어지므로 무한집합입니다.
:::

:::counterexample[단일연결이 아닌 피복 공간에서 나가는 사상]
$q_2 : \mathbb{T} \to \mathbb{T}$는 경로연결인 피복 공간을 주지만, $\mathbb{T}$가 단일연결이 아니므로 보편 피복이 아닙니다. (3)도 성립하지 않습니다. $q_2$에서 $e : \mathbb{R} \to \mathbb{T}$로 가는 $\mathbb{T}$ 위의 사상 $h$가 있다면, $q_2(1) = 1$이므로 $y = h(1)$은 $1$ 위의 점이고 [[maps-of-coverings|피복 공간 사이의 사상]]의 (4)에 의해 $1$에서의 $(q_2)_*$의 상이 $y$에서의 $e_*$의 상, 곧 항등원 하나로 이루어진 부분군에 포함되어야 합니다. 그러나 앞의 것은 $[\eta_2]$를 원소로 갖습니다.
:::

:::counterexample[두 조각으로 된 피복 공간]
$X$를 한 점 공간 $\{x\}$라 하고, $\{1, 2\}$에 이산위상을 주어 $Y = X \times \{1, 2\}$에서 $X$로 가는 사영을 $p$라 합시다. $p$는 피복 사상이고, $Y$의 모든 점에서 기본군의 원소는 하나뿐입니다. 그러나 $Y$는 경로연결이 아니므로 단일연결이 아니고, $p$는 보편 피복이 아닙니다. $X$는 단일연결이므로 (7)의 (i)에 의해 보편 피복은 위상동형사상뿐인데 $p$는 단사가 아닙니다. 기본군이 자명하다는 것만으로는 부족합니다.
:::

## 확인 질문

:::check[$\hat p : \hat Y \to X$가 보편 피복이면 $\hat p$의 장수가 유한한 것은 언제인가? $X$는 공집합이 아니라고 한다.]
(2)에 의해 $X$는 경로연결입니다. (5)에 의해 섬유는 기본군과 크기가 같으므로, 정확히 $\pi_1(X, x_0)$이 유한군일 때 유한하고 그때 장수는 $|\pi_1(X, x_0)|$입니다. $\operatorname{SO}(3)$의 보편 피복의 장수는 $2$이고, 원의 보편 피복의 장수는 유한하지 않습니다.
:::

:::check[$X$가 국소 경로연결이고 $\hat p : \hat Y \to X$가 보편 피복일 때, $\hat Y$에서 $\hat Y$로 가는 $X$ 위의 사상은 모두 위상동형사상인가?]
그렇습니다. $h$가 그런 사상이라 합시다. $\hat Y = \emptyset$이면 $h$는 항등함수입니다. $\hat Y$의 점 $\hat y$가 있으면 $\hat p(h(\hat y)) = \hat p(\hat y)$이므로 (4)에 의해 $\hat y$를 $h(\hat y)$로 보내는 $X$ 위의 위상동형사상 $h'$이 있습니다. (3)의 (i)의 유일성에 의해 $h = h'$입니다.
:::
