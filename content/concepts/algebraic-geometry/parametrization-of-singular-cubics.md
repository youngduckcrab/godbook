---
title: 특이점이 있는 삼차곡선의 매개화
title_en: Parametrization of Singular Cubics
aliases: [특이 삼차곡선의 매개화, 특이점이 있는 기약 삼차곡선, 유한체 위의 특이 삼차곡선의 점의 개수, parametrization of a singular cubic, rational parametrization of a nodal cubic, singular cubic over a finite field]
kind: theorem
field: algebraic-geometry
msc: ["14H50"]
level: undergrad
summary: 특이점이 있는 기약 삼차곡선의 특이점은 하나뿐이다. 중복도가 2이면 특이점을 지나는 직선마다 곡선과 다시 만나는 점을 대응시켜 나머지 점을 모두 얻고, 중복도가 3이면 곡선 위의 점이 특이점 하나뿐임을 아무 체에서 증명한다. 유한체에서 점의 개수는 특이점에서의 접선의 개수로 정해진다.
requires: [injective-surjective-bijective, disjoint-union-count, field, characteristic-of-a-ring, complex-field, polynomial-ring-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, projective-transformation, homogenization, binary-forms, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, parametrized-plane-curves]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Example 1의 (d), p.2"
    checked: original
    note: "출처는 실평면의 두 삼차곡선 y² = x³('cuspidal cubic')과 y² = x³ + x²('nodal cubic')의 매개식을 들고, 뒤의 것을 원점을 지나는 직선 y = tx 가 곡선과 만나는 점으로 얻는다. 원점은 두 곡선의 특이점이고, 진술 (4)는 이 방법을 특이점이 있는 모든 기약 삼차곡선에 쓴 것이다."
  - ref: chen-napkin
    loc: "Affine and projective plane curves 장, Nodes of a plane curve 절, tex/alg-geom/affine-projective.tex:420–421"
    checked: original
    note: "출처는 x² − y² = 0 의 원점을 마디(simple node)의 예로 든다. 진술 (4)의 G₂ 가 X² − Y² 의 상수배인 경우의 가장 낮은 부분이 이 식이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Proposition 10.1 의 증명, p.40"
    checked: original
    note: "출처는 삼차식이 (1 : 0 : 0) 에서 특이할 조건을 세 계수가 0 이라는 것으로 적는다. 좌표를 바꾸어 특이점을 (0 : 0 : 1) 로 두면 진술 (1)의 꼴 G₂Z + G₃ 이 된다. 매개화는 다루지 않고, 특이점이 없는 삼차곡선으로 넘어간다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]], 곡선, 기약, $\mathbf{Z}_{\mathbb{P}}(F)$는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, 중복도 $\mathsf{m}_P(F)$, 특이점, 단순점, 접선은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다. $\mathbb{P}^1(k)$와 $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], $MP$는 [[projective-transformation|사영변환]], $F \circ M$은 [[homogenization|동차화]]의 것이다. $k[X, Y]$의 원소를 $S$의 원소로 읽는 약속도 동차화의 것이다.

$F \in S$가 기약인 $3$차 곡선이고 $P \in \mathbb{P}^2(k)$가 $F$의 특이점이며, $M \in GL_3(k)$가 $M[0 : 0 : 1] = P$를 만족한다고 하자. $[u : v] \in \mathbb{P}^1(k)$일 때 $P$와 $M[u : v : 0]$을 지나는 직선을 $\ell_{u,v}$로 쓴다. $P$를 지나는 직선은 모두 정확히 하나의 $[u : v]$에서 이렇게 쓰인다(점에서 곡선의 중복도, 특이점과 접선의 (4)).

1. (특이점은 하나) $\mathbb{P}^2(k)$에서 $F$의 특이점은 $P$뿐이다. $2$차 동차다항식 $G_2 \in k[X, Y]$와 $3$차 동차다항식 $G_3 \in k[X, Y]$가 정확히 한 쌍 있어 $F \circ M = G_2Z + G_3$이다. $G_2 \ne 0$이면 $\mathsf{m}_P(F) = 2$이고, $G_2 = 0$이면 $\mathsf{m}_P(F) = 3$이다.
2. (기약일 조건) 이번에는 $G_2, G_3 \in k[X, Y]$가 $2$차, $3$차 동차다항식이고 $E = G_2Z + G_3 \ne 0$이라 하자. $E$가 기약인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다. 이때 $[0 : 0 : 1]$은 $E$의 특이점이다.
   - (i) $G_2 \ne 0$이고, $G_2$와 $G_3$을 모두 나누는 상수가 아닌 $D \in k[X, Y]$가 없다.
   - (ii) $G_2 = 0$이고, $G_3$은 $\mathbb{P}^1(k)$에 영점을 갖지 않는다.
3. (중복도가 $3$일 때) $\mathsf{m}_P(F) = 3$이면 $\mathbf{Z}_{\mathbb{P}}(F) = \{P\}$이고, $P$에서 $F$의 접선은 없다. $k$가 [[complex-field|복소수체]] $\mathbb{C}$이면 이런 일은 없다.

(4)–(6)에서 $\mathsf{m}_P(F) = 2$이고 $G_2$, $G_3$은 (1)의 것이다.

4. (매개화)
   - (i) $[u : v] \in \mathbb{P}^1(k)$에
     $$
     \begin{aligned}
     &\psi([u : v]) \\
     &\ = M[uG_2(u, v) \\
     &\qquad\ : vG_2(u, v) \\
     &\qquad\ : -G_3(u, v)]
     \end{aligned}
     $$
     를 대응시키는 함수 $\psi : \mathbb{P}^1(k) \to \mathbf{Z}_{\mathbb{P}}(F)$가 대표 $(u, v)$와 무관하게 정해진다. $\psi([u : v])$는 $\ell_{u,v}$ 위에 있다.
   - (ii) $\psi([u : v]) = P$인 것, $G_2(u, v) = 0$인 것, $\ell_{u,v}$가 $P$에서 $F$의 접선인 것은 서로 동치이다.
   - (iii) $\psi$를 $G_2(u, v) \ne 0$인 $[u : v]$ 전체의 집합으로 제한한 함수는 $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$로의 [[injective-surjective-bijective|전단사]]이고, 그 역함수는 $M[x : y : z]$를 $[x : y]$로 보낸다. 따라서 $\ell_{u,v}$가 접선이 아니면 $\ell_{u,v}$ 위에 있는 $F$의 점은 $P$와 $\psi([u : v])$ 둘이고, 접선이면 $P$ 하나이다.
5. (접선의 개수) $P$에서 $F$의 접선의 개수 $\tau$는 $0$, $1$, $2$ 가운데 하나이다. $F$는 단순점을 갖는다.
   - (i) $\tau = 0$이면 $\psi$는 단사이고 그 상은 $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$이다.
   - (ii) $\tau = 1$이면 $\psi$는 $\mathbb{P}^1(k)$에서 $\mathbf{Z}_{\mathbb{P}}(F)$로의 전단사이다.
   - (iii) $\tau = 2$이면 $\psi$는 $\mathbf{Z}_{\mathbb{P}}(F)$로의 전사이고, $P$로 가는 점은 둘이며 다른 점은 한 번씩만 나온다.
6. (유한체) $k$의 원소가 $q$개이면 $|\mathbf{Z}_{\mathbb{P}}(F)| = q + 2 - \tau$이다. 곧 $P$에서의 접선이 $k$ 위에 둘이면 $q$개, 하나면 $q + 1$개, 없으면 $q + 2$개이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates. Homogeneous polynomials are those of the entry on total degree and homogeneous polynomials; curves, irreducibility and $\mathbf{Z}_{\mathbb{P}}(F)$ are those of the entry on algebraic curves in the projective plane; the multiplicity $\mathsf{m}_P(F)$, singular points, simple points and tangent lines are those of the entry on the multiplicity of a point on a curve. $\mathbb{P}^1(k)$ and $\mathbb{P}^2(k)$ are those of the entry on the projective plane over a field, $MP$ is that of the entry on projective transformations, and $F \circ M$, as well as the convention of reading elements of $k[X, Y]$ as elements of $S$, is that of the entry on homogenization.

Let $F \in S$ be an irreducible curve of degree $3$, let $P \in \mathbb{P}^2(k)$ be a singular point of $F$, and let $M \in GL_3(k)$ satisfy $M[0 : 0 : 1] = P$. For $[u : v] \in \mathbb{P}^1(k)$ let $\ell_{u,v}$ be the line through $P$ and $M[u : v : 0]$. Every line through $P$ is of this form for exactly one $[u : v]$ ((4) of the entry on multiplicity).

1. (Only one singular point) $P$ is the only singular point of $F$ in $\mathbb{P}^2(k)$. There is exactly one pair of homogeneous polynomials $G_2, G_3 \in k[X, Y]$ of degrees $2$ and $3$ with $F \circ M = G_2Z + G_3$. If $G_2 \ne 0$, then $\mathsf{m}_P(F) = 2$; if $G_2 = 0$, then $\mathsf{m}_P(F) = 3$.
2. (When the cubic is irreducible) Now let $G_2, G_3 \in k[X, Y]$ be any homogeneous polynomials of degrees $2$ and $3$ with $E = G_2Z + G_3 \ne 0$. Then $E$ is irreducible if and only if one of the following two holds, and in that case $[0 : 0 : 1]$ is a singular point of $E$.
   - (i) $G_2 \ne 0$, and no nonconstant $D \in k[X, Y]$ divides both $G_2$ and $G_3$.
   - (ii) $G_2 = 0$, and $G_3$ has no zero in $\mathbb{P}^1(k)$.
3. (Multiplicity $3$) If $\mathsf{m}_P(F) = 3$, then $\mathbf{Z}_{\mathbb{P}}(F) = \{P\}$ and $F$ has no tangent line at $P$. This does not happen for $k = \mathbb{C}$.

In (4)–(6) let $\mathsf{m}_P(F) = 2$ and let $G_2$, $G_3$ be those of (1).

4. (Parametrization)
   - (i) Assigning
     $$
     \begin{aligned}
     &\psi([u : v]) \\
     &\ = M[uG_2(u, v) \\
     &\qquad\ : vG_2(u, v) \\
     &\qquad\ : -G_3(u, v)]
     \end{aligned}
     $$
     to $[u : v]$ gives a function $\psi : \mathbb{P}^1(k) \to \mathbf{Z}_{\mathbb{P}}(F)$ that does not depend on the representative $(u, v)$. The point $\psi([u : v])$ lies on $\ell_{u,v}$.
   - (ii) The conditions $\psi([u : v]) = P$, $G_2(u, v) = 0$, and "$\ell_{u,v}$ is a tangent line of $F$ at $P$" are equivalent.
   - (iii) The restriction of $\psi$ to the set of all $[u : v]$ with $G_2(u, v) \ne 0$ is a bijection onto $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$, whose inverse sends $M[x : y : z]$ to $[x : y]$. Hence if $\ell_{u,v}$ is not a tangent line, the points of $F$ on $\ell_{u,v}$ are the two points $P$ and $\psi([u : v])$; if it is a tangent line, $P$ is the only one.
5. (Number of tangent lines) The number $\tau$ of tangent lines of $F$ at $P$ is $0$, $1$ or $2$. The curve $F$ has a simple point.
   - (i) If $\tau = 0$, then $\psi$ is injective with image $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$.
   - (ii) If $\tau = 1$, then $\psi$ is a bijection from $\mathbb{P}^1(k)$ onto $\mathbf{Z}_{\mathbb{P}}(F)$.
   - (iii) If $\tau = 2$, then $\psi$ is onto $\mathbf{Z}_{\mathbb{P}}(F)$; exactly two points go to $P$, and every other point is attained exactly once.
6. (Finite fields) If $k$ has $q$ elements, then $|\mathbf{Z}_{\mathbb{P}}(F)| = q + 2 - \tau$. That is, there are $q$ points if there are two tangent lines at $P$ over $k$, $q + 1$ if there is one, and $q + 2$ if there is none.
:::

## 직관

삼차곡선과 직선은 직선이 곡선에 들어 있지 않으면 중복도를 세어 많아야 세 번 만납니다. 직선이 중복도 $2$인 특이점 $P$를 지나면 거기서 이미 두 번을 썼으므로 남은 것은 한 번뿐입니다. 남은 한 점은 일차방정식을 풀어 얻으므로 체를 넓히지 않아도 좌표가 $k$ 안에 있습니다. $P$를 지나는 직선을 한 바퀴 돌리면 곡선의 나머지 점이 하나씩 나옵니다.

접선은 남은 한 번마저 $P$에서 써 버리는 직선입니다. 그래서 접선에 해당하는 매개변수에서는 새 점이 나오지 않고 $P$ 자신이 나옵니다. 접선이 $k$ 위에 하나도 없으면 $P$는 매개식에서 나오지 않고, 둘이면 $P$가 두 번 나옵니다. 점의 개수가 $q$, $q + 1$, $q + 2$로 갈리는 까닭이 이것입니다.

중복도가 $3$이면 $P$를 지나는 직선은 $P$에서 세 번을 다 쓰므로 다른 점을 만날 수 없습니다. 곡선 위에는 $P$만 남습니다. 복소수 위에서는 이런 $F$가 언제나 세 직선의 식의 곱으로 갈라져 기약이라는 가정에 어긋납니다.

직선을 돌려 점을 얻는 방법은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]와 같습니다. 이차곡선에서는 곡선 위의 단순점을 지나는 직선을 돌렸습니다. 거기서 "$M$이 $C$를 매개화한다"는 말은 이차곡선에만 쓰는 약속이고, 이 항목의 매개화는 함수 $\psi$를 가리킵니다.

## 증명

:::idea
특이점을 $[0 : 0 : 1]$로 옮기면 식이 $Z$에 대해 일차인 $G_2Z + G_3$이 된다. $(x, y)$를 정하고 $z$에 대해 풀면 된다. $G_2(x, y)$와 $G_3(x, y)$가 함께 $0$이 되는 일은 직선이 인수라는 뜻이므로 기약인 곡선에서는 일어나지 않는다.
:::

:::hint
특이점이 둘이면 두 점을 지나는 직선 위에서 곡선과 몇 번 만나게 됩니까?
:::

:::hint
$G_2(u, v) = G_3(u, v) = 0$이면 직선 $\ell_{u,v}$의 모든 점이 $F$ 위에 있습니다.
:::

:::proof
"중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]을 뜻한다. $F$는 기약이고 $3$차이므로 직선의 식은 $F$를 나누지 않는다. 직선의 식 $L$이 $F = LH$를 만족하면 $L$과 $H$가 모두 상수가 아니기 때문이다.

**(1)** $Q \ne P$도 특이점이면 직선 $PQ$의 식이 $F$를 나누지 않으므로 중복도 항목의 (8)의 (iii)에 의해 $\mathsf{m}_P(F) + \mathsf{m}_Q(F) \le 3$이다. 두 중복도가 모두 $2$ 이상이므로 모순이다. 동차화의 (2)의 (i)에 의해 $F \circ M = \sum_{i=0}^{3} G_iZ^{3-i}$인 $i$차 동차다항식 $G_i \in k[X, Y]$가 한 벌 있고, $\mathsf{m}_P(F) \ge 2$이므로 $G_0 = G_1 = 0$이다. $\mathsf{m}_P(F)$는 $G_i \ne 0$인 가장 작은 $i$이므로 나머지가 나온다.

**(2)** $G_0 = G_1 = 0$이므로 $[0 : 0 : 1]$에서 $E$의 중복도는 $2$ 이상이다. 이제 $E = HK$라 하자. 동차화의 (4)에 의해 $H$와 $K$는 동차다항식이다. $H$와 $K$를 [[separating-one-indeterminate|부정원 하나 떼어 내기]]로 $Z$에 대한 다항식으로 보면, $k[X, Y]$가 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)) $Z$에 대한 차수의 합이 $E$의 $Z$에 대한 차수이다.

$G_2 \ne 0$이라 하자. $E$의 $Z$에 대한 차수가 $1$이므로 $H$와 $K$ 가운데 하나, 가령 $H$는 $k[X, Y]$에 속하고 $K = K_1Z + K_0$ ($K_1, K_0 \in k[X, Y]$)이다. 계수를 견주면 $G_2 = HK_1$, $G_3 = HK_0$이다. (i)이 성립하면 $H$는 상수이므로 $E$는 기약이다. (i)이 성립하지 않으면 두 다항식을 모두 나누는 상수가 아닌 $D$가 $E$를 나누고, $D$의 전체 차수는 $G_2$의 차수 $2$ 이하이므로 $E$는 $D$의 상수배가 아니다. 따라서 $E$는 기약이 아니다.

$G_2 = 0$이라 하자. $E = G_3$이다. $[u : v]$가 $G_3$의 영점이면 [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 (1)에 의해 $vX - uY$가 $G_3$을 나누므로 $E$는 기약이 아니다. 거꾸로 $E = HK$이고 $H$와 $K$가 상수가 아니면, $Z$에 대한 차수의 합이 $0$이므로 둘 다 $k[X, Y]$에 속하고 차수의 합이 $3$이므로 하나는 $1$차 동차다항식이다. 같은 항목의 (1)에 의해 그것은 영점을 갖고, 그 점은 $G_3$의 영점이다.

**(3)** $\mathsf{m}_P(F) = 3$이면 (1)에 의해 $F \circ M = G_3$이다. 동차화의 (7)의 (iv)에 의해 $F \circ M$도 기약이므로 (2)에 의해 $G_3$은 영점을 갖지 않는다. $M[x : y : z]$가 $F$ 위에 있으면 $G_3(x, y) = 0$이므로 $x = y = 0$이고, 이 점은 $P$이다. 접선 $\ell_{u,v}$는 $G_3(u, v) = 0$인 $[u : v]$에서만 나오므로(중복도 항목의 (5)의 (i)) 접선이 없다. $k = \mathbb{C}$이면 부정원이 둘인 동차다항식의 영점의 (4)의 (iii)에 의해 $G_3$은 영점을 가지므로 이 경우가 생기지 않는다.

**(4)** 먼저 $G_2(u, v) = G_3(u, v) = 0$인 $[u : v]$가 없음을 보인다. 있으면 중복도 항목의 (4)의 (i)에 의해 $\ell_{u,v}$의 식이 $F$를 나누는데, $F$는 기약이므로 이런 일은 없다.

(i) 세 좌표 $uG_2(u, v)$, $vG_2(u, v)$, $-G_3(u, v)$가 모두 $0$이면 $(u, v) \ne (0, 0)$이므로 $G_2(u, v) = 0$이고 $G_3(u, v) = 0$이 되어 앞의 말에 어긋난다. $(u, v)$를 $c$배 하면 세 좌표는 모두 $c^3$배가 되므로 점은 대표와 무관하다. $g_2 = G_2(u, v)$, $g_3 = G_3(u, v)$로 쓰면 이 점의 좌표를 $F \circ M$에 넣은 값은
$$
\begin{aligned}
&G_2(ug_2, vg_2)\,(-g_3) \\
&\quad + G_3(ug_2, vg_2) \\
&= g_2^2\,g_2\,(-g_3) + g_2^3\,g_3 = 0
\end{aligned}
$$
이므로 $\psi([u : v])$는 $F$ 위에 있다. 또 $(ug_2, vg_2, -g_3) = g_2(u, v, 0) - g_3(0, 0, 1)$이므로 이 점은 $M[u : v : 0]$과 $P$를 지나는 직선 $\ell_{u,v}$ 위에 있다.

(ii) $\psi([u : v]) = P$인 것은 정확히 $uG_2(u, v) = vG_2(u, v) = 0$일 때, 곧 $G_2(u, v) = 0$일 때이다. 이것이 $\ell_{u,v}$가 접선이라는 것과 같다는 것은 중복도 항목의 (5)의 (i)이다.

(iii) $R = M[x : y : z]$가 $P$와 다른 $F$ 위의 점이라 하자. $(x, y) \ne (0, 0)$이고 $G_2(x, y)z + G_3(x, y) = 0$이다. $G_2(x, y) = 0$이면 $G_3(x, y) = 0$이 되어 처음에 보인 것에 어긋나므로 $G_2(x, y) \ne 0$이다. $z = -G_3(x, y)\,G_2(x, y)^{-1}$이므로
$$
\begin{aligned}
R &= M[xG_2(x, y) : yG_2(x, y) \\
&\qquad\ : -G_3(x, y)] \\
&= \psi([x : y])
\end{aligned}
$$
이다. 거꾸로 $G_2(u, v) \ne 0$이면 $\psi([u : v])$의 앞의 두 좌표가 정하는 $\mathbb{P}^1(k)$의 점은 $[u : v]$이다. 따라서 두 대응은 서로 역이다. $\ell_{u,v}$ 위의 $P$가 아닌 점은 $M[u : v : z]$ 꼴이므로, 그 가운데 $F$ 위에 있는 것은 $G_2(u, v) \ne 0$이면 $\psi([u : v])$ 하나이고 $G_2(u, v) = 0$이면 없다.

**(5)** $\tau$는 $G_2$의 영점의 개수이고, $G_2$는 $0$이 아닌 $2$차 동차다항식이므로 많아야 $2$이다(부정원이 둘인 동차다항식의 영점의 (4)의 (i)). $\mathbb{P}^1(k)$에는 서로 다른 점이 셋 이상 있으므로 $G_2(u, v) \ne 0$인 $[u : v]$가 있다. 이때 $\psi([u : v])$는 $P$와 다른 $F$ 위의 점이고, (1)에 의해 단순점이다. (i)–(iii)은 (4)의 (ii)와 (iii)에서 나온다. $P$로 가는 점이 정확히 $\tau$개이고 나머지에서는 $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$로의 전단사이기 때문이다.

**(6)** $|\mathbb{P}^1(k)| = q + 1$이므로([[projective-plane-over-a-field|체 위의 사영평면]]의 (4)) $G_2(u, v) \ne 0$인 점은 $q + 1 - \tau$개이다. (4)의 (iii)에 의해 $\mathbf{Z}_{\mathbb{P}}(F) - \{P\}$의 원소도 이만큼이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]에 의해 $P$를 더하면 $q + 2 - \tau$개이다.
:::

## 예시와 반례

:::example[$Y^2Z - X^3$과 $Y^2Z - X^3 - X^2Z$의 매개식]
두 곡선 모두 $P = [0 : 0 : 1]$, $M = I_3$으로 두면 $G_3 = -X^3$입니다. 앞의 곡선에서는 $G_2 = Y^2$, 뒤의 곡선에서는 $G_2 = Y^2 - X^2$입니다. $-X^3$의 상수가 아닌 인수는 $X$로 나누어떨어지고 $X$는 $G_2$를 나누지 않으므로 (2)의 (i)에 의해 둘 다 기약입니다. $[u : v] = [1 : t]$를 넣으면

$$
\begin{aligned}
&[t^2 : t^3 : 1], \\
&[t^2 - 1 : t^3 - t : 1]
\end{aligned}
$$

을 얻습니다. 이것이 [[parametrized-plane-curves|매개식이 정하는 평면곡선의 예]]의 (2)와 (3)의 매개식입니다. 남은 매개변수 $[0 : 1]$은 두 곡선에서 모두 무한원점 $[0 : 1 : 0]$으로 갑니다. 그 항목이 $t \in k$에서 본 전단사와 전사에 이 점 하나를 더한 것이 (5)의 (ii)와 (iii)입니다. 뒤의 곡선은 [[characteristic-of-a-ring|표수]]가 $2$이면 $G_2 = (X + Y)^2$이라 접선이 하나뿐이고, (iii)이 아니라 (ii)의 경우가 됩니다.
:::

:::example[실수 위에서 특이점이 매개식에서 빠지는 곡선]
$k = \mathbb{R}$이고 $F = (X^2 + Y^2)Z - X^3$이라 합시다. 좌표평면에서 $x^2 + y^2 = x^3$입니다. $X^2 + Y^2$은 $\mathbb{P}^1(\mathbb{R})$에 영점이 없고, 상수가 아닌 공통인수가 있으면 그것은 $X$로 나누어떨어져야 하므로 $F$는 기약입니다. $\tau = 0$이므로 (5)의 (i)의 경우입니다. $[1 : t]$를 넣으면 점 $(1 + t^2, t + t^3)$이 나오고, $x$좌표가 늘 $1$ 이상이므로 원점은 나오지 않습니다. 원점은 곡선의 다른 점들에서 떨어져 있습니다.
:::

:::example[원소가 셋인 체의 세 곡선]
$k$의 원소가 $3$개라 합시다. $k$에서 $-1$은 제곱이 아닙니다. 세 곡선은 모두 특이점이 $[0 : 0 : 1]$이고 $[0 : 1 : 0]$을 지납니다.

- $Y^2Z - X^3 - X^2Z$는 접선이 둘이고 점이 $3$개입니다. 좌표평면의 점은 $(0, 0)$과 $(-1, 0)$입니다.
- $Y^2Z - X^3$은 접선이 하나이고 점이 $4$개입니다. 좌표평면의 점은 $(0, 0)$, $(1, 1)$, $(1, -1)$입니다.
- $Y^2Z - X^3 + X^2Z$는 $G_2 = X^2 + Y^2$이므로 접선이 없고 점이 $5$개입니다. 좌표평면의 점은 $(0, 0)$, $(1, 0)$, $(-1, 1)$, $(-1, -1)$입니다.
:::

:::example[점이 하나뿐인 기약 삼차곡선]
$\mathbb{Q}$에서 $x^3 = 2$인 원소가 없으므로 $X^3 - 2Y^3$은 $\mathbb{P}^1(\mathbb{Q})$에 영점이 없습니다. (2)의 (ii)에 의해 $F = X^3 - 2Y^3$은 $\mathbb{Q}$ 위에서 기약이고, $\mathbb{P}^2(\mathbb{Q})$에서 그 위의 점은 중복도가 $3$인 $[0 : 0 : 1]$뿐입니다. 원소가 $0$, $1$뿐인 체에서는 $X^3 + X^2Y + Y^3$이 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$에서 모두 $1$이므로 같은 일이 생깁니다. 두 곡선에는 단순점이 없으므로 (5)에서 $\mathsf{m}_P(F) = 2$라는 가정을 뺄 수 없습니다.
:::

:::counterexample[기약이 아니어서 특이점이 둘인 삼차곡선]
$F = X(YZ - X^2)$이라 합시다. $[0 : 0 : 1]$과 $[0 : 1 : 0]$은 두 인수 위에 모두 있으므로 둘 다 $F$의 특이점입니다(점에서 곡선의 중복도, 특이점과 접선의 (7)의 (ii)). 두 점을 지나는 직선 $x = 0$의 식 $X$가 $F$를 나누므로 (1)의 증명이 쓴 부등식을 쓸 수 없습니다. $M = I_3$으로 보면 $G_2 = XY$, $G_3 = -X^3$이고 공통인수 $X$가 있습니다.
:::

## 확인 질문

:::check[$k$ 위에서 특이점이 없는 삼차곡선은 체를 넓혀도 특이점이 없습니까?]
그렇지 않습니다. $F = X^3 + 2Y^3 + 4Z^3 - 6XYZ$의 편도함수는 $3(X^2 - 2YZ)$, $6(Y^2 - XZ)$, $6(2Z^2 - XY)$입니다. 유리수 $x, y, z$에서 셋이 모두 $0$이라 합시다. $z = 0$이면 $x = y = 0$입니다. $z \ne 0$이면 $z = 1$로 두어 $x = y^2$이고 $2 = xy = y^3$인데 이런 유리수는 없습니다. 그래서 $F$는 $\mathbb{Q}$ 위에서 특이점이 없습니다. 실수 $\theta$가 $\theta^3 = 2$이면 $[\theta^2 : \theta : 1]$에서 세 편도함수와 $F$의 값이 모두 $0$이므로 $\mathbb{R}$ 위에는 특이점이 있습니다. 이 항목의 $P$는 $\mathbb{P}^2(k)$의 점이므로 특이점이 있는지는 체를 정하고 묻습니다.
:::

:::check[$\psi$의 식에서 $G_2(u, v) = 0$인 $[u : v]$를 처음부터 빼지 않은 까닭은 무엇입니까?]
그 자리에서도 값이 정해지고, 그 값이 $P$이기 때문입니다. $G_2(u, v) = 0$이면 $G_3(u, v) \ne 0$이므로 $\psi([u : v]) = M[0 : 0 : -G_3(u, v)] = P$입니다. $z$를 $-\frac{G_3(u, v)}{G_2(u, v)}$로 쓰면 이 점들에서 식이 뜻을 잃지만, 세 좌표에 $G_2(u, v)$를 곱해 두면 그런 일이 없습니다. 그 덕분에 $\psi$는 $\mathbb{P}^1(k)$ 전체에서 정해지고 $P$가 몇 번 나오는지가 접선의 개수로 읽힙니다.
:::
