---
title: 정칙사상의 예
title_en: Examples of Regular and Rational Maps
aliases: [정칙사상의 예, 유리사상의 예, 한 점에서의 사영, 평면의 크레모나 변환, 뾰족점이 있는 사영 삼차곡선, projection from a point, quadratic Cremona transformation, cuspidal cubic, irreducible conics are isomorphic to the projective line]
kind: proposition
field: algebraic-geometry
msc: ["14A10", "14E05"]
level: undergrad
summary: 기약인 이차곡선은 모두 사영직선과 동형이다. 한 점에서의 사영, 이차곡면과 평면 사이의 쌍유리 사상, 평면의 크레모나 변환에서 정의역을 정확히 구한다. 직선에서 점을 몇 개 뺀 것은 아핀이지만 직선과 동형이 아니고, 뾰족점이 있는 사영 삼차곡선은 사영직선과 위상동형이고 쌍유리 동치이지만 동형이 아니다.
requires: [function, injective-surjective-bijective, field, algebraically-closed-field, polynomial-ring, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, algebraic-set, homeomorphism, dense-subset, irreducible-topological-space, coordinate-ring-of-an-algebraic-set, affine-algebraic-set-examples, polynomial-map-examples, projective-space-over-a-field, projective-algebraic-set, projective-algebraic-set-examples, parametrization-of-a-conic, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, segre-embedding-and-products, images-of-projective-varieties-are-closed, rational-maps-of-quasi-projective-varieties]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Example 1.27 (p.8–9), Example 1.28 (p.9), Example 1.31 (p.11), Example 1.32 (p.12)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. Example 1.27 은 만나지 않는 두 사영 부분공간 H, K 에 대하여 K 를 중심으로 하는 H 로의 사영을 정하고 정의되지 않는 점 전체가 K 라고 적는다. (2)는 K 가 한 점인 경우이고, n = 1 이면 정의역이 전체라는 것을 따로 적는다. Example 1.28 은 n = 2 인 (2)이다. Example 1.32 는 ℙⁿ 의 표준 크레모나 변환이 자기 자신의 역이라는 것을 두 번 합성한 식에서 공통인수를 지워 보이고, 정의되지 않는 점의 집합은 증명 없이 적는다. (4)는 n = 2 인 경우이다. 출처는 이 변환이 좌표초평면을 좌표점으로 보낸다는 것도 적으며, '크레모나 변환이 직선을 점으로 보낸다'가 이것이다."
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: 점 하나를 뺀 직선과 쌍곡선의 예 (tex/alg-geom/quasi-proj.tex:357–369), 점 셋을 뺀 직선의 예 (tex/alg-geom/quasi-proj.tex:394–397), t 를 (t², t³) 으로 보내는 사상에 관한 문제 (tex/alg-geom/quasi-proj.tex:430–436)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 357–369 는 직선에서 점 하나를 뺀 것이 쌍곡선과 동형임을 보인다. (5)의 r = 1 인 경우이다. 430–436 의 문제는 t 를 (t², t³) 으로 보내는 𝔸¹ → 𝕍(y² − x³) 이 morphism 이지만 isomorphism 이 아님을 보이라고 한다. (6)은 이 곡선을 사영평면에 놓고 다룬다. 394–397 은 직선에서 점 셋을 뺀 것을 같은 방법으로 다루며, (5)의 r = 3 인 경우이다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "1.3 (p.4)"
    checked: original
    note: "출처는 유리점이 있는 매끄러운 이차 초곡면을 그 점에서 초평면으로 사영하면 쌍유리임을 보인다. (3)의 ρ 는 이차곡면 Q 를 점 [0 : 0 : 0 : 1] 에서 사영한 것이고, 이 항목은 역과 두 정의역을 식으로 적는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "7절, (7.2)와 그 뒤의 문장 (p.28), 15절 Exercise 2 (p.69)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. p.28 은 매끄러운 이차곡선이 모두 x₀x₂ − x₁² = 0 과 동형이고 ℂℙ¹ 로 매개화됨을 이차형식의 랭크로 설명한다. (1)은 표수에 조건을 두지 않는다. Exercise 2 는 (4)의 크레모나 변환의 그래프의 폐포를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $\mathbb{P}^n(k)$와 좌표조각 $U_i$는 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], 정칙사상과 동형과 아핀은 [[regular-map|정칙사상]], 유리사상과 정의역 $\operatorname{Dom}$과 쌍유리 사상은 [[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 것이다. 다음이 성립한다.

1. (기약 이차곡선) $C \in k[X, Y, Z]$가 기약인 $2$차 동차다항식이면 $\mathbf{Z}_{\mathbb{P}}(C) \subseteq \mathbb{P}^2(k)$는 $\mathbb{P}^1(k)$와 동형이다. $k$의 표수에는 조건이 없다.
2. (한 점에서의 사영) $n \ge 1$이고 $P = [0 : \cdots : 0 : 1] \in \mathbb{P}^n(k)$라 하자. $[x_1 : \cdots : x_{n+1}]$을 $[x_1 : \cdots : x_n]$으로 보내는 정칙사상 $\mathbb{P}^n(k) - \{P\} \to \mathbb{P}^{n-1}(k)$가 정하는 유리사상의 정의역은, $n \ge 2$이면 $\mathbb{P}^n(k) - \{P\}$이고 $n = 1$이면 $\mathbb{P}^1(k)$ 전체이다.
3. (이차곡면) $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$는 기약이다. $\rho = [X_1 : X_2 : X_3] : Q \dashrightarrow \mathbb{P}^2(k)$는 쌍유리 사상이고, 그 역은 $\mathbb{P}^2(k)$의 부정원을 $A, B, C$로 쓸 때 $\tau = [A^2 : AB : AC : BC]$이다. $\rho$는 $Q \cap U_1$에서 $\mathbb{P}^2(k)$의 $U_1$로의 동형사상이다. $\operatorname{Dom} \rho = Q - \{[0 : 0 : 0 : 1]\}$이고 $\operatorname{Dom} \tau = \mathbb{P}^2(k) - \{[0 : 1 : 0], [0 : 0 : 1]\}$이다.
4. (크레모나 변환) $\kappa = [YZ : XZ : XY]$는 $\mathbb{P}^2(k)$에서 $\mathbb{P}^2(k)$로의 쌍유리 사상이고 $\kappa \circ \kappa$는 항등함수의 류이다. $\operatorname{Dom} \kappa$는 $\mathbb{P}^2(k)$에서 세 점 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$을 뺀 것이다.
5. (점을 뺀 직선) $r \ge 1$이고 $c_1, \dots, c_r$이 $k$의 서로 다른 원소이면 $k^1 - \{c_1, \dots, c_r\}$은 아핀이고 $k^1$과 동형이 아니다. $k^1 - \{0\}$은 $\mathbf{Z}(XY - 1) \subseteq k^2$과 동형이다.
6. (뾰족점이 있는 삼차곡선) $C = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3) \subseteq \mathbb{P}^2(k)$라 하자. $\beta([s : t]) = [st^2 : t^3 : s^3]$은 $\mathbb{P}^1(k)$에서 $C$로의 정칙사상이고 [[homeomorphism|위상동형사상]]이며 쌍유리 사상이지만 동형사상이 아니다. $\beta$는 $\mathbb{P}^1(k) - \{[1 : 0]\}$에서 $C - \{[0 : 0 : 1]\}$로의 동형사상이다. $C$는 $\mathbb{P}^1(k)$와 동형이 아니다.
:::

:::english
Let $k$ be an algebraically closed field. $\mathbb{P}^n(k)$ and the coordinate charts $U_i$ are those of projective space over a field, $\mathbf{Z}_{\mathbb{P}}$ that of projective algebraic sets, regular maps, isomorphisms and affine varieties those of regular maps, and rational maps, domains $\operatorname{Dom}$ and birational maps those of function fields and rational maps of quasi-projective varieties. The following hold.

1. (Irreducible conics) If $C \in k[X, Y, Z]$ is an irreducible homogeneous polynomial of degree $2$, then $\mathbf{Z}_{\mathbb{P}}(C) \subseteq \mathbb{P}^2(k)$ is isomorphic to $\mathbb{P}^1(k)$. There is no condition on the characteristic of $k$.
2. (Projection from a point) Let $n \ge 1$ and $P = [0 : \cdots : 0 : 1] \in \mathbb{P}^n(k)$. The domain of the rational map defined by the regular map $\mathbb{P}^n(k) - \{P\} \to \mathbb{P}^{n-1}(k)$ sending $[x_1 : \cdots : x_{n+1}]$ to $[x_1 : \cdots : x_n]$ is $\mathbb{P}^n(k) - \{P\}$ if $n \ge 2$, and all of $\mathbb{P}^1(k)$ if $n = 1$.
3. (A quadric surface) $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$ is irreducible. $\rho = [X_1 : X_2 : X_3] : Q \dashrightarrow \mathbb{P}^2(k)$ is a birational map, and its inverse is $\tau = [A^2 : AB : AC : BC]$, where $A, B, C$ are the indeterminates of $\mathbb{P}^2(k)$. $\rho$ is an isomorphism from $Q \cap U_1$ to $U_1$ of $\mathbb{P}^2(k)$. $\operatorname{Dom} \rho = Q - \{[0 : 0 : 0 : 1]\}$ and $\operatorname{Dom} \tau = \mathbb{P}^2(k) - \{[0 : 1 : 0], [0 : 0 : 1]\}$.
4. (The Cremona transformation) $\kappa = [YZ : XZ : XY]$ is a birational map from $\mathbb{P}^2(k)$ to $\mathbb{P}^2(k)$, and $\kappa \circ \kappa$ is the class of the identity function. $\operatorname{Dom} \kappa$ is $\mathbb{P}^2(k)$ with the three points $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$ removed.
5. (A line with points removed) If $r \ge 1$ and $c_1, \dots, c_r$ are distinct elements of $k$, then $k^1 - \{c_1, \dots, c_r\}$ is affine and is not isomorphic to $k^1$. $k^1 - \{0\}$ is isomorphic to $\mathbf{Z}(XY - 1) \subseteq k^2$.
6. (The cuspidal cubic) Let $C = \mathbf{Z}_{\mathbb{P}}(Y^2Z - X^3) \subseteq \mathbb{P}^2(k)$. $\beta([s : t]) = [st^2 : t^3 : s^3]$ is a regular map from $\mathbb{P}^1(k)$ to $C$ that is a homeomorphism and a birational map but not an isomorphism. $\beta$ is an isomorphism from $\mathbb{P}^1(k) - \{[1 : 0]\}$ to $C - \{[0 : 0 : 1]\}$. $C$ is not isomorphic to $\mathbb{P}^1(k)$.
:::

## 직관

유리사상의 정의역을 구하는 일에는 두 방향이 있습니다. 어떤 점에서 값을 갖는다는 것은 알맞은 식을 하나 찾으면 됩니다. 값을 가질 수 없다는 것은 식을 아무리 바꾸어도 안 된다는 말이므로 다른 방법이 필요합니다. 여기서는 그 점으로 가는 두 길을 비교합니다. 한 직선을 따라가면 값이 늘 $a$이고 다른 직선을 따라가면 값이 늘 $b$인데 $a \ne b$이면, 그 점에서 값을 정할 방법이 없습니다. 극한을 두 방향에서 비교하는 것과 같은 생각이고, 자리스키 위상에서는 "조밀한 집합에서 같으면 같다"가 극한의 몫을 합니다.

(6)은 이 단원의 여러 뜻을 갈라 놓습니다. 전단사이고 위상동형사상이고 쌍유리 사상이어도 동형사상이 아닐 수 있습니다. 뾰족점 $[0 : 0 : 1]$에서 곡선은 직선보다 함수가 적습니다. 직선의 매개변수 $\frac{t}{s} = \frac{y}{x}$가 뾰족점에서는 곡선의 정칙함수가 되지 못합니다.

## 증명

:::idea
동형이라는 주장은 역의 식을 적어 보인다. 정의역이 더 크지 않다는 주장은, 문제의 점을 지나는 두 직선에서 값이 서로 다른 상수가 되는 것을 보인다. 동형이 아니라는 주장은 한 점을 빼고 아핀인 경우로 돌린다.
:::

:::hint
(1) 기약인 이차곡선 위에 점이 둘 이상 있음을 먼저 보이세요. 점이 하나뿐이라면 그 점을 지나지 않는 직선을 하나 긋습니다.
:::

:::hint
(4) $[0 : 0 : 1]$을 지나는 직선 $x = 0$과 $y = 0$에서 $\kappa$의 값은 각각 무엇인가요?
:::

:::hint
(6) $C$에서 $[0 : 1 : 0]$을 빼면 아핀에서 이미 다룬 곡선이 됩니다.
:::

:::proof
**(가)** $L$이 $\mathbb{P}^n(k)$의 직선이고 $L \subseteq X$이며, $\Phi : X \dashrightarrow \mathbb{P}^m(k)$가 기약인 준사영 다양체 $X \subseteq \mathbb{P}^n(k)$의 유리사상이고 $P \in L \cap \operatorname{Dom} \Phi$라 하자. $L$에서 유한 개의 점을 뺀 집합의 점 가운데 $\operatorname{Dom} \Phi$에 속하는 모든 점에서 $\Phi$의 값이 $a$이면 $\Phi(P) = a$이다. $L$은 $\mathbb{P}^1(k)$와 동형이므로(정칙사상의 (4)의 (iii)) 기약이고 무한집합이며, 유한집합은 닫혀 있다. $L \cap \operatorname{Dom} \Phi$는 $P$를 원소로 갖는 $L$의 열린집합이므로 기약이고, 여기서 유한 개의 점을 뺀 것은 공집합이 아닌 열린집합이므로 조밀하다([[irreducible-topological-space|기약인 위상공간]]의 (4)). $\Phi$를 $L \cap \operatorname{Dom} \Phi$로 제한한 것과 상수함수 $a$는 조밀한 집합에서 같으므로 같다([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (1)).

**1의 증명.** $\mathbf{Z}_{\mathbb{P}}(C) \ne \emptyset$이다([[projective-algebraic-set-examples|사영 대수적 집합의 예]]의 (2)의 (i)). $\mathbf{Z}_{\mathbb{P}}(C)$의 점이 $p$ 하나뿐이라 하자. $p$를 지나지 않는 직선 $L$이 있다. $p$의 $j$째 좌표가 $0$이 아니면 $j$째 좌표가 $0$인 점의 집합이 그렇다. $L$의 두 점의 대표 $v$, $w$를 기저로 잡아 $B(S, T) = C(Sv + Tw) \in k[S, T]$라 하면, $B$는 $0$이거나 $2$차 동차다항식이다. 어느 경우에나 $\mathbb{P}^1(k)$에 영점을 가지므로(같은 항목의 (2)의 (i)) $L$ 위에 $\mathbf{Z}_{\mathbb{P}}(C)$의 점이 있고, 이것은 $p$가 아니므로 모순이다. 따라서 점이 둘 이상 있고, [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 (4)에 의해 $C \circ M = c(XZ - Y^2)$이고 $c \ne 0$인 $M \in GL_3(k)$가 있다. $M$이 정하는 사영변환은 $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$을 $\mathbf{Z}_{\mathbb{P}}(C)$로 보내므로 $E \cong \mathbf{Z}_{\mathbb{P}}(C)$이고(정칙사상의 (4)의 (ii), (1)의 (ii)), $E \cong \mathbb{P}^1(k)$이다(정칙사상의 (6)).

**2의 증명.** $x_1, \dots, x_n$이 모두 $0$인 점은 $P$뿐이므로 정의역은 $\mathbb{P}^n(k) - \{P\}$를 품는다. $n = 1$이면 $\mathbb{P}^0(k)$는 한 점이고 이 사상은 상수함수의 류이므로 정의역은 전체이다. $n \ge 2$이고 $P$가 정의역에 속한다고 하자. $j = 1, 2$에 대하여 $L_j$를 $P$와 $[e_j]$를 지나는 직선이라 하면 $L_j - \{P\}$의 점 $[ae_j + be_{n+1}]$, $a \ne 0$에서 값은 $[e_j] \in \mathbb{P}^{n-1}(k)$이다. (가)에 의해 $P$에서의 값은 $[e_1]$이면서 $[e_2]$이므로 모순이다.

**3의 증명.** $Q \cong \mathbb{P}^1(k) \times \mathbb{P}^1(k)$이므로 $Q$는 기약이다([[segre-embedding-and-products|세그레 매장과 곱]]의 (5), (7)). $a \cdot a \cdot bc = ab \cdot ac$이므로 $\tau$의 값은 $Q$에 속한다. $a \ne 0$이면 $\tau$의 값의 첫째 좌표는 $a^2 \ne 0$이고 $\rho([a^2 : ab : ac : bc]) = [a : b : c]$이다. $[x] \in Q$이고 $x_1 \ne 0$이면 $x_2x_3 = x_1x_4$이므로
$$
\begin{aligned}
&\tau([x_1 : x_2 : x_3]) \\
&\quad = [x_1^2 : x_1x_2 : x_1x_3 : x_1x_4] \\
&\quad = [x]
\end{aligned}
$$
이다. 따라서 $\rho$와 $\tau$는 $Q \cap U_1$과 $\mathbb{P}^2(k)$의 $U_1$ 사이에서 서로 역인 정칙사상이고, $\rho$는 쌍유리 사상, $\tau$는 그 역이다.

$\operatorname{Dom} \rho$는 $x_1, x_2, x_3$이 모두 $0$은 아닌 점, 곧 $Q - \{P\}$를 품는다($P = [0 : 0 : 0 : 1]$). 직선 $\{[0 : 0 : a : b]\}$와 $\{[0 : a : 0 : b]\}$는 $P$를 지나고 $Q$에 들어 있으며, $P$가 아닌 점에서 $\rho$의 값은 각각 $[0 : 0 : 1]$과 $[0 : 1 : 0]$이다. (가)에 의해 $P \notin \operatorname{Dom} \rho$이다. $a^2 = ab = ac = bc = 0$인 것은 정확히 $a = 0$이고 $bc = 0$일 때이므로 $\operatorname{Dom} \tau$는 두 점 $[0 : 1 : 0]$, $[0 : 0 : 1]$의 여집합을 품는다. $[0 : 1 : 0]$을 지나는 직선 $c = 0$에서 $a \ne 0$인 점의 값은 $[a : b : 0 : 0]$이다. $[0 : 1 : 0]$이 $\operatorname{Dom} \tau$에 속하면, $[a : b : 0]$을 $[a : b : 0 : 0]$으로 보내는 정칙사상과 $\tau$가 이 직선과 $\operatorname{Dom} \tau$의 교집합의 조밀한 부분집합에서 같으므로 $\tau([0 : 1 : 0]) = [0 : 1 : 0 : 0]$이다. 한편 직선 $a = 0$에서 $bc \ne 0$인 점의 값은 $[0 : 0 : 0 : 1]$이므로 (가)에 의해 $\tau([0 : 1 : 0]) = [0 : 0 : 0 : 1]$이다. 이것은 모순이다. $b$와 $c$를 바꾸고 둘째 좌표와 셋째 좌표를 바꾸면 $[0 : 0 : 1]$에서도 같다.

**4의 증명.** $xyz \ne 0$이면 $\kappa([x : y : z]) = [yz : xz : xy]$의 좌표도 모두 $0$이 아니고
$$
\begin{aligned}
&\kappa(\kappa([x : y : z])) \\
&\quad = [x^2yz : xy^2z : xyz^2] \\
&\quad = [x : y : z]
\end{aligned}
$$
이다. 따라서 $\kappa$는 $xyz \ne 0$인 공집합이 아닌 열린집합에서 자기 자신으로의 동형사상이고, 상이 조밀하며 쌍유리 사상이다. $yz = xz = xy = 0$인 것은 정확히 $x, y, z$ 가운데 둘이 $0$일 때이므로 정의역은 세 점의 여집합을 품는다. $[0 : 0 : 1]$을 지나는 직선 $x = 0$에서 $yz \ne 0$인 점의 값은 $[1 : 0 : 0]$이고, 직선 $y = 0$에서 $xz \ne 0$인 점의 값은 $[0 : 1 : 0]$이다. (가)에 의해 $[0 : 0 : 1]$은 정의역에 속하지 않는다. 나머지 두 점은 좌표를 바꾸면 같다.

**5의 증명.** $A = k^1 - \{c_1, \dots, c_r\}$이고 $f = (T - c_1) \cdots (T - c_r) \in k[T]$라 하자. $A = D_{k^1}(f)$이므로 $A$는 아핀이다(정칙사상의 (5)의 (i)). $f$의 값은 $A$에서 $0$이 아니므로 $f$는 $\mathcal{O}(A)$의 가역원이고(준사영 다양체의 정칙함수의 (4)), $A$는 무한집합이므로 $f$는 상수함수가 아니다. 한편 $\mathcal{O}(k^1) = k[T]$이고(준사영 다양체의 정칙함수의 (5)) 상수가 아닌 다항식은 $k$에 근을 가지므로 $\mathcal{O}(k^1)$의 가역원은 상수함수뿐이다. 동형사상 $A \to k^1$이 있으면 당김은 $k$-대수의 동형사상이고(정칙사상의 (1)의 (iv)) 가역원과 상수함수를 보존하므로 모순이다. $f = T$일 때 $(k^1)_f = \{(t, u) : ut = 1\}$은 $\mathbf{Z}(XY - 1)$이고 $D_{k^1}(f)$와 동형이다(정칙사상의 (5)의 (i)).

**6의 증명.** $st^2 = t^3 = s^3 = 0$이면 $s = t = 0$이므로 $\beta$는 정칙사상이고, $(t^3)^2s^3 = (st^2)^3$이므로 값은 $C$에 속한다. $C$의 점 가운데 $z = 0$인 것은 $x = 0$이므로 $[0 : 1 : 0]$뿐이고, $\beta([s : t])$의 셋째 좌표가 $0$인 것은 $s = 0$일 때뿐이며 $\beta([0 : 1]) = [0 : 1 : 0]$이다. $W = \mathbf{Z}(Y^2 - X^3) \subseteq k^2$이라 하면 $C \cap U_3 = u_3(W)$이고 $\beta([1 : t]) = u_3(t^2, t^3)$이다. $t$를 $(t^2, t^3)$으로 보내는 함수는 $k$에서 $W$로의 전단사이므로([[affine-algebraic-set-examples|대수적 집합의 예]]의 (4)) $\beta$는 전단사이다. $\beta$는 연속이고 닫힌 사상이므로([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (2)) 위상동형사상이다([[homeomorphism|위상동형사상]]의 (1)). 특히 $C$는 기약이다.

$C$의 점 가운데 $x = y = 0$인 것은 $[0 : 0 : 1] = \beta([1 : 0])$뿐이다. $C - \{[0 : 0 : 1]\}$에서 $[x : y : z]$를 $[x : y]$로 보내는 정칙사상은, $t \ne 0$일 때 $\beta([s : t])$를 $[st^2 : t^3] = [s : t]$로 보낸다. $\beta$는 $\mathbb{P}^1(k) - \{[1 : 0]\}$에서 $C - \{[0 : 0 : 1]\}$로의 전단사이므로 이것은 그 역함수이고, $\beta$는 이 두 열린집합 사이의 동형사상이다. 따라서 $\beta$는 쌍유리 사상이다.

$\theta : \mathbb{P}^1(k) \to C$가 동형사상이라 하고 $q = [0 : 1 : 0]$, $p = \theta^{-1}(q)$라 하자. $\mathbb{P}^1(k) - \{p\} \cong C - \{q\} = C \cap U_3 \cong W$이다. $p$를 $[1 : 0]$으로 보내는 사영변환이 있으므로(체 위의 사영공간의 (5)의 (iii)) $\mathbb{P}^1(k) - \{p\} \cong U_2 \cong k^1$이다(정칙사상의 (4)). 따라서 $k^1 \cong W$인데, 이것은 [[polynomial-map-examples|다항사상의 예]]의 (1)에 어긋난다(정칙사상의 (2)). 그러므로 $C$는 $\mathbb{P}^1(k)$와 동형이 아니고 $\beta$는 동형사상이 아니다.
:::

## 예시와 반례

:::example[표수가 2 인 체의 이차곡선]
$k$의 표수가 $2$이고 $C = X^2 + YZ$라 합시다. $C$는 기약이고, $[s : t]$를 $[st : s^2 : t^2]$으로 보내는 함수가 $\mathbb{P}^1(k)$에서 $\mathbf{Z}_{\mathbb{P}}(C)$로의 동형사상입니다. 표수가 $2$이면 $(st)^2 + s^2t^2 = 2s^2t^2 = 0$입니다.
:::

:::example[크레모나 변환이 직선을 점으로 보낸다]
직선 $x = 0$에서 두 점 $[0 : 1 : 0]$과 $[0 : 0 : 1]$을 뺀 나머지는 $\kappa$에 의해 모두 $[1 : 0 : 0]$으로 갑니다. 쌍유리 사상이라고 해서 정의역에서 단사인 것은 아닙니다. 일대일인 것은 $xyz \ne 0$인 열린집합에서입니다.
:::

:::counterexample[이차곡선이 기약이 아니면]
$\mathbf{Z}_{\mathbb{P}}(XY)$는 만나는 두 직선이고 기약이 아니므로 $\mathbb{P}^1(k)$와 동형이 아닙니다. $\mathbf{Z}_{\mathbb{P}}(X^2)$은 직선 하나이므로 $\mathbb{P}^1(k)$와 동형이지만, 다항식 $X^2$은 기약이 아닙니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[쌍유리 동치이지만 동형이 아닌 것]
$k^1$, $k^1 - \{0\}$, $\mathbb{P}^1(k)$는 모두 서로 쌍유리 동치입니다. 셋 가운데 어느 둘도 동형이 아닙니다. 앞의 둘은 (5)이고, $\mathbb{P}^1(k)$는 [[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (4)에 의해 아핀이 아닙니다.
:::

## 확인 질문

:::check[(5)에서 r = 0 이면 무엇이 달라지는가?]
$k^1$ 자신이므로 $k^1$과 동형입니다. 증명에서는 $f$가 빈 곱 $1$이 되어 상수가 아닌 가역원을 주지 못합니다.
:::

:::check[(6)의 β 의 역을 유리사상으로 보면 뾰족점에서 값을 갖는가?]
갖지 않습니다. 값을 갖는다면 역이 $C$ 전체에서 정칙사상이 되고, $\beta$와의 합성이 조밀한 열린집합에서 항등함수이므로 전체에서도 항등함수가 되어 $\beta$가 동형사상이 됩니다. (6)에 어긋납니다.
:::
