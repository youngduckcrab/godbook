---
title: 쌍곡 직선의 두 쪽
title_en: The Two Sides of a Hyperbolic Line
aliases: [쌍곡 반평면, 열린 쌍곡 반평면, 닫힌 쌍곡 반평면, 쌍곡 직선의 정규화된 계수, sides of a hyperbolic line, hyperbolic half-plane, normalized coefficients of a hyperbolic line]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 직선의 계수를 b² − 4ac = 1 이 되도록 맞추어 상반평면 위의 함수 하나를 정하고, 그 부호가 쌍곡 직선의 두 쪽을 가른다는 것을 증명한다. 두 점이 다른 쪽에 있는 것은 쌍곡 선분이 직선과 만나는 것과 같다. 이 함수의 절댓값은 직선까지의 가장 짧은 거리를 알려 주고, 두 직선의 계수에서 셈한 수 하나가 두 직선이 이루는 각을 알려 준다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, inverse-cosine, definition-of-pi, complex-number, complex-conjugate, modulus-of-complex-number, continuous-map, convex-set, interior-and-closure, distance-to-a-set, connected-space, connected-component, union-of-connected-sets, continuous-image-of-connected, homeomorphism, special-linear-group, upper-half-plane, cayley-transform, half-plane-automorphisms, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, disc-model-of-hyperbolic-distance, hyperbolic-angle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, D Half-planes, 3.10 Proposition, 3.11 Corollary, p.26–27, 3.13 Pasch's theorem, p.27"
    checked: original
    note: "출처는 직선의 여집합이 두 half-plane 으로 나뉘고 두 점이 같은 half-plane 에 있는 것이 두 점을 잇는 선분이 직선과 만나지 않는 것과 같다는 것을 각의 부호로 증명한다. (2)와 (3), (4)의 내용이다. 이 항목은 계수로 정한 함수의 부호를 쓴다. 3.13 은 삼각형의 꼭짓점을 지나지 않는 직선이 변 둘과 만나거나 어느 변과도 만나지 않는다는 파슈의 정리이고, (3)의 (ii)를 세 변에 쓰면 나온다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.2. Subspaces, 1.3. Half-spaces, p.3; 1.8. Gram matrix, p.6–7"
    checked: original
    note: "출처는 쌍곡면 모형에서 ⟨v, v⟩ = 1 인 벡터 v 에 대한 {x : ⟨v, x⟩ ≤ 0} 을 half-space 라 하고, 초평면이 공간을 두 연결 성분으로 나눈다고 적는다. 정규화된 계수 n 이 v 의 구실을 하고, (7)의 짝이 두 벡터의 로런츠 곱의 구실을 한다. 출처는 부등호의 방향이 이 항목과 반대이다. 1.8 은 두 반공간의 벡터의 곱을, 경계가 각 α 로 만나면 −cos α 라고 적는다. (7)의 (ii)가 평면에서 그 식이다."
  - ref: martelli-geometric-topology
    loc: "3.2.1 Polyhedra, p.78"
    checked: original
    note: "출처는 초평면이 나누는 두 부분 가운데 하나의 폐포를 half-space 라 한다. 이 항목의 닫힌 쌍곡 반평면이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 직선과 그 계수, 허수축은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분과 쌍곡 반직선은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 등거리사상과 $h_B$, $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]], 쌍곡 각과 방향 $\operatorname{aim}_P$, 수직은 [[hyperbolic-angle|쌍곡 각]], $\operatorname{Cay}_P$는 [[cayley-transform|케일리 변환]]의 것이다. $\mathfrak{H}$에는 쌍곡 거리의 위상을 준다. [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)에 의해 이것은 $\mathbb{C}$의 거리가 주는 위상과 같다. 폐포와 내부는 [[interior-and-closure]], 연결 성분은 [[connected-component]]의 것이고, $\mathfrak{H}$에서 말한다.

**정규화된 계수.** $a$, $b$, $c$가 $b^2 - 4ac = 1$인 실수일 때 $n = (a, b, c)$를 **정규화된 계수**(normalized coefficients)라 하고, $z \in \mathfrak{H}$에 대하여
$$
f_n(z) = \frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z}
$$
로 둔다. $-n = (-a, -b, -c)$도 정규화된 계수이고 $f_{-n} = -f_n$이다. 계수가 $n$인 쌍곡 직선은 $\{z \in \mathfrak{H} : f_n(z) = 0\}$이다. 이것을 $L_n$으로 쓴다.

**두 쪽.** $L_n$의 여집합 $\mathfrak{H} - L_n$은 서로소인 두 집합
$$
\begin{aligned}
&\{z \in \mathfrak{H} : f_n(z) > 0\}, \\
&\{z \in \mathfrak{H} : f_n(z) < 0\}
\end{aligned}
$$
의 합집합이다. 이 둘을 $L_n$의 **두 쪽**(sides), 또는 $L_n$을 **경계 직선**으로 갖는 **열린 쌍곡 반평면**(open hyperbolic half-plane)이라 하고, 각각에 $L_n$을 더한 $\{f_n \ge 0\}$, $\{f_n \le 0\}$을 **닫힌 쌍곡 반평면**(closed hyperbolic half-plane)이라 한다. 두 점이 $L_n$의 같은 쪽에 있다는 것은 둘이 같은 열린 쌍곡 반평면에 든다는 뜻이다.

다음이 성립한다. 아래에서 $n$, $n'$은 정규화된 계수이고 $L = L_n$, $L' = L_{n'}$이며, $z$, $w$는 $\mathfrak{H}$의 점이다.

1. (정규화) 모든 쌍곡 직선은 $L_n$의 꼴이고, $L_n = L_{n'}$인 것은 정확히 $n' = n$이거나 $n' = -n$일 때이다. 따라서 두 쪽은 직선만으로 정해진다.
2. (**연결 성분**) $L$의 두 쪽은 공집합이 아닌 열린집합이고, 연결이며, $\mathfrak{H} - L$의 연결 성분 전부이다. 따라서 $\mathfrak{H} - L$에 포함되는 $\mathfrak{H}$의 연결 부분집합은 한 쪽에 포함된다. $\{f_n > 0\}$의 폐포는 $\{f_n \ge 0\}$이고 $\{f_n \ge 0\}$의 내부는 $\{f_n > 0\}$이다.
3. (**쌍곡 선분과 두 쪽**)
   - (i) $f_n(z) \ge 0$이고 $f_n(w) > 0$이면 $[z, w]_{\mathfrak{H}}$의 $z$가 아닌 모든 점 $u$에서 $f_n(u) > 0$이다. $f_n(z) \ge 0$이고 $f_n(w) \ge 0$이면 $[z, w]_{\mathfrak{H}}$의 모든 점 $u$에서 $f_n(u) \ge 0$이다.
   - (ii) $z$, $w \notin L$이면, $z$와 $w$가 $L$의 다른 쪽에 있는 것은 정확히 $[z, w]_{\mathfrak{H}}$가 $L$과 만날 때이고, 이때 만나는 점은 하나이다.
4. (**직선의 한 점에서 본 두 쪽**) $P \in L$이고, $\zeta$를 $P$에서 시작하는 $L$의 쌍곡 반직선 하나의 방향이라 하자. 그러면 $L$의 두 쪽은
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : \operatorname{Im}(\overline{\zeta}\operatorname{Cay}_P(z)) > 0\}, \\
   &\{z \in \mathfrak{H} : \operatorname{Im}(\overline{\zeta}\operatorname{Cay}_P(z)) < 0\}
   \end{aligned}
   $$
   이다. $P$에서 시작하고 $L$에 포함되지 않는 쌍곡 반직선에서 $P$를 뺀 집합은 한 쪽에 포함되고, 그 반직선을 포함하는 쌍곡 직선의 $P$에서 시작하는 다른 쌍곡 반직선에서 $P$를 뺀 집합은 다른 쪽에 포함된다.
5. (**직선까지의 거리**) $L$의 점 $u$ 가운데 $d_{\mathfrak{H}}(z, u)$가 가장 작은 것이 정확히 하나 있다. 그 최솟값은 $\mathfrak{H}$에 쌍곡 거리를 준 거리공간에서의 [[distance-to-a-set|점과 집합 사이의 거리]] $\operatorname{dist}(z, L)$이고
   $$
   \sinh\operatorname{dist}(z, L) = |f_n(z)|
   $$
   이다.
6. (**등거리사상으로 옮기기**)
   - (i) $f : \mathfrak{H} \to \mathfrak{H}$가 쌍곡 등거리사상이면, $z$와 $w$가 $L$의 같은 쪽에 있는 것은 정확히 $f(z)$와 $f(w)$가 쌍곡 직선 $f(L)$의 같은 쪽에 있을 때이다.
   - (ii) $f$가 $B \in SL_2(\mathbb{R})$에 대한 $h_B$이거나 $\operatorname{ref}_0 \circ h_B$이면, $f_n \circ f = f_m$인 정규화된 계수 $m$이 정확히 하나 있다. $L_m$의 $f$에 의한 상은 $L_n$이고, $\{f_m > 0\}$의 상은 $\{f_n > 0\}$이다.
7. (**두 직선의 계수와 각**) $n = (a, b, c)$, $n' = (a', b', c')$일 때
   $$
   \langle n, n' \rangle = bb' - 2ac' - 2a'c
   $$
   로 둔다. 표준내적이 아니다.
   - (i) $\langle n, n \rangle = 1$이고 $\langle n, n' \rangle = \langle n', n \rangle$, $\langle -n, n' \rangle = -\langle n, n' \rangle$이다. $f$가 (6)의 (ii)의 것이고 $f_n \circ f = f_m$, $f_{n'} \circ f = f_{m'}$이면 $\langle m, m' \rangle = \langle n, n' \rangle$이다.
   - (ii) $L \ne L'$이고 두 직선이 $P$에서 만난다고 하자. $R = \{u \in L : f_{n'}(u) \ge 0\}$과 $R' = \{u \in L' : f_n(u) \ge 0\}$은 $P$에서 시작하는 쌍곡 반직선이고, 둘 사이의 각은
     $$
     \arccos(-\langle n, n' \rangle)
     $$
     이다. 따라서 $|\langle n, n' \rangle| < 1$이고, $L$과 $L'$이 수직인 것은 정확히 $\langle n, n' \rangle = 0$일 때이다.
:::

:::english
Hyperbolic lines and their coefficients, the imaginary axis, hyperbolic segments and rays, hyperbolic isometries, $h_B$, $\operatorname{ref}_0$, hyperbolic angles, directions $\operatorname{aim}_P$, perpendicularity, and $\operatorname{Cay}_P$ are those of their entries. $\mathfrak{H}$ carries the topology of the hyperbolic distance, which by (3) of the entry on hyperbolic circles and topology is the topology given by the distance of $\mathbb{C}$. Closure, interior and connected components are taken in $\mathfrak{H}$.

**Normalized coefficients.** If $a$, $b$, $c$ are real numbers with $b^2 - 4ac = 1$, we call $n = (a, b, c)$ **normalized coefficients** and put, for $z \in \mathfrak{H}$,
$$
f_n(z) = \frac{a|z|^2 + b\operatorname{Re} z + c}{\operatorname{Im} z}.
$$
Then $-n = (-a, -b, -c)$ is also normalized and $f_{-n} = -f_n$. The hyperbolic line with coefficients $n$ is $\{z \in \mathfrak{H} : f_n(z) = 0\}$, denoted $L_n$.

**The two sides.** The complement $\mathfrak{H} - L_n$ is the union of the two disjoint sets
$$
\begin{aligned}
&\{z \in \mathfrak{H} : f_n(z) > 0\}, \\
&\{z \in \mathfrak{H} : f_n(z) < 0\}.
\end{aligned}
$$
They are called the two **sides** of $L_n$, or the **open hyperbolic half-planes** with **boundary line** $L_n$; the sets $\{f_n \ge 0\}$ and $\{f_n \le 0\}$ obtained by adding $L_n$ are the **closed hyperbolic half-planes**. Two points are on the same side of $L_n$ if they lie in the same open hyperbolic half-plane.

The following hold. Below, $n$, $n'$ are normalized coefficients, $L = L_n$, $L' = L_{n'}$, and $z$, $w$ are points of $\mathfrak{H}$.

1. (Normalization) Every hyperbolic line is of the form $L_n$, and $L_n = L_{n'}$ if and only if $n' = n$ or $n' = -n$. Hence the two sides are determined by the line alone.
2. (**Connected components**) The two sides of $L$ are nonempty open sets, are connected, and are all the connected components of $\mathfrak{H} - L$. Hence a connected subset of $\mathfrak{H}$ contained in $\mathfrak{H} - L$ is contained in one side. The closure of $\{f_n > 0\}$ is $\{f_n \ge 0\}$, and the interior of $\{f_n \ge 0\}$ is $\{f_n > 0\}$.
3. (**Hyperbolic segments and the sides**)
   - (i) If $f_n(z) \ge 0$ and $f_n(w) > 0$, then $f_n(u) > 0$ at every point $u$ of $[z, w]_{\mathfrak{H}}$ other than $z$. If $f_n(z) \ge 0$ and $f_n(w) \ge 0$, then $f_n(u) \ge 0$ at every point $u$ of $[z, w]_{\mathfrak{H}}$.
   - (ii) If $z$, $w \notin L$, then $z$ and $w$ are on different sides of $L$ if and only if $[z, w]_{\mathfrak{H}}$ meets $L$, and then they meet in one point.
4. (**The sides seen from a point of the line**) Let $P \in L$ and let $\zeta$ be the direction of one of the hyperbolic rays of $L$ from $P$. Then the two sides of $L$ are
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : \operatorname{Im}(\overline{\zeta}\operatorname{Cay}_P(z)) > 0\}, \\
   &\{z \in \mathfrak{H} : \operatorname{Im}(\overline{\zeta}\operatorname{Cay}_P(z)) < 0\}.
   \end{aligned}
   $$
   A hyperbolic ray from $P$ not contained in $L$, with $P$ removed, is contained in one side, and the other hyperbolic ray from $P$ of the hyperbolic line containing it, with $P$ removed, is contained in the other side.
5. (**Distance to the line**) Among the points $u$ of $L$ there is exactly one with $d_{\mathfrak{H}}(z, u)$ smallest. This minimum is the distance $\operatorname{dist}(z, L)$ from a point to a set in the metric space $\mathfrak{H}$ with the hyperbolic distance, and
   $$
   \sinh\operatorname{dist}(z, L) = |f_n(z)|.
   $$
6. (**Moving by isometries**)
   - (i) If $f : \mathfrak{H} \to \mathfrak{H}$ is a hyperbolic isometry, then $z$ and $w$ are on the same side of $L$ if and only if $f(z)$ and $f(w)$ are on the same side of the hyperbolic line $f(L)$.
   - (ii) If $f$ is $h_B$ or $\operatorname{ref}_0 \circ h_B$ with $B \in SL_2(\mathbb{R})$, there are exactly one normalized coefficients $m$ with $f_n \circ f = f_m$. The image of $L_m$ under $f$ is $L_n$, and the image of $\{f_m > 0\}$ is $\{f_n > 0\}$.
7. (**Coefficients and the angle of two lines**) For $n = (a, b, c)$ and $n' = (a', b', c')$ put
   $$
   \langle n, n' \rangle = bb' - 2ac' - 2a'c.
   $$
   This is not the standard inner product.
   - (i) $\langle n, n \rangle = 1$, $\langle n, n' \rangle = \langle n', n \rangle$ and $\langle -n, n' \rangle = -\langle n, n' \rangle$. If $f$ is as in (6)(ii) and $f_n \circ f = f_m$, $f_{n'} \circ f = f_{m'}$, then $\langle m, m' \rangle = \langle n, n' \rangle$.
   - (ii) Let $L \ne L'$ and suppose the two lines meet at $P$. Then $R = \{u \in L : f_{n'}(u) \ge 0\}$ and $R' = \{u \in L' : f_n(u) \ge 0\}$ are hyperbolic rays from $P$, and the angle between them is
     $$
     \arccos(-\langle n, n' \rangle).
     $$
     Hence $|\langle n, n' \rangle| < 1$, and $L$ and $L'$ are perpendicular if and only if $\langle n, n' \rangle = 0$.
:::

## 직관

허수축은 상반평면을 왼쪽과 오른쪽으로 나눕니다. 어느 쪽인지는 $\operatorname{Re} z$의 부호로 알 수 있습니다. 반원인 쌍곡 직선은 반원의 안과 밖으로 나누고, 어느 쪽인지는 $|z - m|^2 - R^2$의 부호로 알 수 있습니다. 두 경우를 한 식으로 적은 것이 $f_n$입니다.

왜 $\operatorname{Im} z$로 나누고 $b^2 - 4ac = 1$로 맞출까요. 그렇게 하면 $f_n$의 값이 부호뿐 아니라 거리까지 알려 주기 때문입니다. 허수축에서는 $f_n(z) = \operatorname{Re} z/\operatorname{Im} z$이고, 이 값이 같은 점들은 원점에서 뻗는 한 반직선 위에 있습니다. 원점을 중심으로 늘리는 사상은 쌍곡 등거리사상이고 허수축을 자신으로 옮기므로, 그런 점들은 허수축까지의 거리가 같아야 합니다.

두 직선의 계수에서 셈한 $\langle n, n' \rangle$은 유클리드 평면에서 두 직선의 단위 법선벡터의 내적과 같은 구실을 합니다. 각의 식에 음의 부호가 붙는 것도 같은 까닭입니다. 두 반평면이 겹친 부분의 각이 작을수록 두 법선벡터는 서로 반대쪽을 봅니다.

## 증명

:::idea
$h_B$나 $\operatorname{ref}_0$과 합성해도 $f_n$은 같은 꼴의 함수로 바뀔 뿐이라는 (6)의 (ii)를 먼저 보인다. 그러면 모든 물음을 허수축으로 옮길 수 있다. 선분에 관한 물음은 반대로 선분이 놓인 직선을 허수축으로 옮긴다. 그 위에서 $f_n$은 $a\exp(t) + c\exp(-t)$ 꼴이고, 두 끝에서 양수이면 사이에서도 양수이다.
:::

:::hint
$B = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$이면 $\dfrac{|h_B(z)|^2}{\operatorname{Im} h_B(z)} = \dfrac{|pz + q|^2}{\operatorname{Im} z}$이다. $\operatorname{Re} h_B(z)$와 $1$에 대해서도 같은 식을 써 보라.
:::

:::hint
$g(t) = a\exp(t) + c\exp(-t)$일 때 $s < r < t$이면 $\sinh(t - s)\,g(r)$을 $g(s)$와 $g(t)$로 나타내 보라.
:::

:::proof
"직선 (6)"은 [[hyperbolic-line|쌍곡 직선]], "반직선 (2)"는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "각 (5)"는 [[hyperbolic-angle|쌍곡 각]]의 번호이다.

**1의 증명.** 계수가 $(a, b, c)$인 쌍곡 직선에서 $k = \sqrt{b^2 - 4ac} > 0$으로 나눈 $(a/k, b/k, c/k)$는 정규화된 계수이고 같은 직선의 계수이다(직선 (2)). $L_n = L_{n'}$이면 직선 (2)에 의해 $n' = kn$이고 $1 = k^2$이므로 $k$는 $1$이거나 $-1$이다. $n$을 $-n$으로 바꾸면 두 쪽의 이름만 바뀐다.

**6의 (ii)의 증명.** $B = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$, $ps - qr = 1$이라 하자. [[half-plane-automorphisms|상반평면의 쌍정칙 자기동형]]의 (1)에 의해 $\operatorname{Im} h_B(z) = \operatorname{Im} z/|rz + s|^2$이므로
$$
\begin{aligned}
\frac{|h_B(z)|^2}{\operatorname{Im} h_B(z)} &= \frac{|pz + q|^2}{\operatorname{Im} z}, \\
\frac{\operatorname{Re} h_B(z)}{\operatorname{Im} h_B(z)} &= \frac{\operatorname{Re}\bigl((pz + q)(r\overline{z} + s)\bigr)}{\operatorname{Im} z}, \\
\frac{1}{\operatorname{Im} h_B(z)} &= \frac{|rz + s|^2}{\operatorname{Im} z}
\end{aligned}
$$
이다. $n = (a, b, c)$로 쓰고 펼치면 $f_n \circ h_B = f_m$이고, 여기서 $m = (a_1, b_1, c_1)$은
$$
\begin{aligned}
a_1 &= ap^2 + bpr + cr^2, \\
b_1 &= 2apq + b(ps + qr) + 2crs, \\
c_1 &= aq^2 + bqs + cs^2
\end{aligned}
$$
이다. 계산하면 $b_1^2 - 4a_1c_1 = (b^2 - 4ac)(ps - qr)^2$이고, 이 등식은 모든 실수 $a$, $b$, $c$에서 성립한다. 그러므로 $m$은 정규화된 계수이다. $|{-\overline{z}}| = |z|$, $\operatorname{Re}(-\overline{z}) = -\operatorname{Re} z$, $\operatorname{Im}(-\overline{z}) = \operatorname{Im} z$이므로 $f_n \circ \operatorname{ref}_0 = f_{(a, -b, c)}$이고, $f_n \circ \operatorname{ref}_0 \circ h_B$도 같은 꼴이다. $f_m = f_{m'}$이면 $z = it$에서 $a_1t + c_1/t = a_1't + c_1'/t$가 모든 $t > 0$에서 성립하므로 $a_1 = a_1'$, $c_1 = c_1'$이고, $z = 1 + i$에서 $b_1 = b_1'$이다. $f$는 전단사이므로([[hyperbolic-isometry|쌍곡 등거리사상]]의 (6)) $f_m(z) = f_n(f(z))$에서 상에 관한 말이 나온다.

**허수축으로 옮기기.** $n_0 = (0, 1, 0)$이면 $L_{n_0}$은 허수축이고 $f_{n_0}(z) = \operatorname{Re} z/\operatorname{Im} z$이다. $P \in L$이면 $f_n \circ f = f_{n_0}$이고 $f(i) = P$인 (6)의 (ii)의 $f$가 있다. 직선 (6)의 (iii)에 의해 허수축을 $L$로, $i$를 $P$로 보내는 $h_B$가 있고, $f_n \circ h_B = f_m$이면 $L_m$은 허수축이므로 (1)에 의해 $m$은 $n_0$이거나 $-n_0$이다. $m = n_0$이면 $f = h_B$로, $m = -n_0$이면 $f_{-n_0} \circ \operatorname{ref}_0 = f_{n_0}$이고 $\operatorname{ref}_0(i) = i$이므로 $f = h_B \circ \operatorname{ref}_0$으로 둔다. 쌍곡 등거리사상의 (2)에 의해 $h_B \circ \operatorname{ref}_0 = \operatorname{ref}_0 \circ h_{B'}$이고 $\det B' = \det B = 1$이므로 이것도 (6)의 (ii)의 꼴이다.

**3의 (i)의 증명.** $z = w$이면 자명하다. $z \ne w$이면 두 점을 지나는 직선을 허수축으로 옮기는 $h_B$를 써서, (6)의 (ii)에 의해 $z = i\exp(s)$, $w = i\exp(t)$라 해도 된다. $r$이 실수이면 $f_n(i\exp(r)) = a\exp(r) + c\exp(-r)$이고, 이 값을 $g(r)$이라 하자. 이 함수는 $\cosh$와 $\sinh$의 일차결합이므로 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (5)에서
$$
\begin{aligned}
&\sinh(t - s)\,g(r) \\
&\quad = \sinh(t - r)\,g(s) \\
&\qquad + \sinh(r - s)\,g(t)
\end{aligned}
$$
를 얻는다. ($g(r) = \exp(r)$과 $g(r) = \exp(-r)$일 때 양변을 지수함수로 펼치면 같다.) 반직선 (2)의 (i)에 의해 $[z, w]_{\mathfrak{H}}$의 점은 $r$이 $s$와 $t$ 사이에 있거나 끝과 같은 $i\exp(r)$이다. 그런 $r$이 $s$와 다르면 $\sinh(r - s)/\sinh(t - s) > 0$이고 $\sinh(t - r)/\sinh(t - s) \ge 0$이므로 두 말이 모두 나온다.

**2의 증명.** 허수축에서는 $f_{n_0}(1 + i) = 1$, $f_{n_0}(-1 + i) = -1$이므로, 허수축으로 옮기면 두 쪽은 공집합이 아니다. $f_n$은 $\mathfrak{H}$에서 연속이므로 두 쪽은 열린집합이고 $\{f_n \ge 0\}$은 닫힌집합이다. $z_0$을 $\{f_n > 0\}$의 점이라 하자. (3)의 (i)에 의해 이 쪽은 그 점 $w$마다 둔 $[z_0, w]_{\mathfrak{H}}$의 합집합이고, 쌍곡 선분은 연결이므로(반직선 (2)의 (ii)) 연결이다([[union-of-connected-sets]]의 (1)). $n$ 대신 $-n$을 쓰면 다른 쪽도 그렇다. $S \subseteq \mathfrak{H} - L$이 연결이면 $S$는 서로소인 두 열린집합의 합집합에 포함되므로 그 가운데 하나에 포함된다([[connected-space|연결공간]]). 따라서 두 쪽은 $\mathfrak{H} - L$의 극대인 연결 부분집합이고, [[connected-component]]의 (6)과 (4)에 의해 연결 성분 전부이다.

$\{f_n > 0\}$의 폐포는 $\{f_n \ge 0\}$에 포함된다. $u \in L$이면 $f_n(w) > 0$인 $w$를 잡을 때 (3)의 (i)에 의해 $[u, w]_{\mathfrak{H}}$의 $u$가 아닌 점은 모두 $\{f_n > 0\}$에 들고, 그 가운데 $u$에 얼마든지 가까운 점이 있다(반직선 (3)). 따라서 $u$는 폐포에 든다. 이것을 $-n$에 쓰면 $\{f_n \ge 0\}$의 내부는 $\{f_n < 0\}$의 폐포의 여집합이므로 $\{f_n > 0\}$이다([[interior-and-closure]]의 (6)).

**3의 (ii)의 증명.** 같은 쪽에 있으면 (i)에 의해 $[z, w]_{\mathfrak{H}}$는 그 쪽에 포함되어 $L$과 만나지 않는다. 다른 쪽에 있으면 $[z, w]_{\mathfrak{H}}$는 연결이고 두 쪽의 점을 모두 가지므로 (2)에 의해 $\mathfrak{H} - L$에 포함될 수 없다. $z \notin L$이므로 $z$, $w$를 지나는 쌍곡 직선은 $L$과 다르고, 많아야 한 점에서 만난다(직선 (4)).

**4의 증명.** $\{v \in \mathbb{D} : \operatorname{Im}(\overline{\zeta}v) > 0\}$에서는 두 점을 잇는 유클리드 선분이 이 집합에 포함된다. 그러므로 이 집합은 연결이다(두 점을 잇는 선분은 연결이고, 한 점에서 뻗는 선분들의 합집합이다). $\operatorname{Cay}_P$는 $\mathfrak{H}$에서 $\mathbb{D}$로의 위상동형사상이므로([[disc-model-of-hyperbolic-distance|원판 모형]]의 (1)) 그 역상 $S_+$도 연결이다. $\operatorname{Im}(\overline{\zeta}v) < 0$의 역상 $S_-$도 그렇다. 각 (5)에 의해 $S_+ \cup S_- = \mathfrak{H} - L$이고 둘은 서로소이다. (2)에 의해 $S_+$와 $S_-$는 저마다 한 쪽에 포함된다. 같은 쪽에 포함되면 다른 쪽이 공집합이 되므로, 둘은 서로 다른 쪽에 포함되고 따라서 두 쪽과 같다. 방향이 $\eta$인 반직선의 $P$가 아닌 점에서 $\operatorname{Im}(\overline{\zeta}\operatorname{Cay}_P(z))$의 부호는 $\operatorname{Im}(\overline{\zeta}\eta)$의 부호이고, 같은 직선의 다른 반직선의 방향은 $-\eta$이므로(각 (2)의 (ii)) 마지막 말이 나온다. 반직선이 $L$에 포함되지 않으면 $\eta$는 $\zeta$도 $-\zeta$도 아니어서 $\operatorname{Im}(\overline{\zeta}\eta) \ne 0$이다.

**5의 증명.** $f$가 $f_n \circ f = f_{n_0}$인 것이면 $f$는 거리를 보존하고 허수축을 $L$로 옮기므로, $L$이 허수축이고 $n = n_0$이라 해도 된다. $z = x + yi$($x$, $y$는 실수)이고 $t > 0$이면 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(z, it) &= 1 + \frac{x^2 + (y - t)^2}{2yt} \\
&= \frac{|z|^2 + t^2}{2yt} \\
&= \frac{|z|}{y} + \frac{(|z| - t)^2}{2yt}
\end{aligned}
$$
이다. 이 값은 $t = |z|$일 때만 가장 작고 그때 $|z|/y$이다. $\cosh$는 $0$ 이상에서 순증가이므로 가장 가까운 점은 $i|z|$ 하나이고, 그 최솟값을 $\delta$라 하면 $\delta = \operatorname{dist}(z, L)$, $\cosh\delta = |z|/y$이다. 따라서 $(\sinh\delta)^2 = (|z|^2 - y^2)/y^2 = (x/y)^2$이고 $\delta \ge 0$이므로 $\sinh\delta = |x|/y = |f_{n_0}(z)|$이다.

**6의 (i)의 증명.** 반직선 (6)에 의해 $f(L)$은 쌍곡 직선이고 $f([z, w]_{\mathfrak{H}}) = [f(z), f(w)]_{\mathfrak{H}}$이다. $f$는 단사이므로 $z \in L$인 것은 $f(z) \in f(L)$인 것과 같고, $[z, w]_{\mathfrak{H}}$가 $L$과 만나는 것은 $[f(z), f(w)]_{\mathfrak{H}}$가 $f(L)$과 만나는 것과 같다. (3)의 (ii)를 두 번 쓴다.

**7의 증명.** (i) 앞의 세 등식은 정의에서 나온다. 실수의 세쌍 $u = (a, b, c)$에 대하여 $Q(u) = b^2 - 4ac$로 두면, 세쌍 $u$, $u'$에서 $Q(u + u') = Q(u) + Q(u') + 2\langle u, u' \rangle$이다. (6)의 (ii)의 증명에서 $n$에 $m$을 대응시키는 식은 세쌍의 합을 지키고 모든 세쌍에서 $Q$를 지키며, $\operatorname{ref}_0$에 관한 식도 그렇다. 따라서 $\langle \cdot, \cdot \rangle$도 지킨다.

(ii) (6)의 (ii)와 (i)에 의해 $n = n_0$이고 $P = i$라 해도 된다. $f_n \circ f = f_{n_0}$이고 $f(i) = P$인 $f$로 옮기면 $R$, $R'$은 같은 식으로 정한 집합에서 오고, $f$는 각을 보존하기 때문이다(각 (3)). $i \in L'$이므로 $n' = (a, b, -a)$이고 $b^2 + 4a^2 = 1$이다. $L' \ne L$이므로 $a \ne 0$이다. $v = \operatorname{Cay}_i(z)$이면 $z = i(1 + v)/(1 - v)$이므로 $\operatorname{Im} z = (1 - |v|^2)/|1 - v|^2$, $\operatorname{Re} z = -2\operatorname{Im} v/|1 - v|^2$, $|z|^2 - 1 = 4\operatorname{Re} v/|1 - v|^2$이고
$$
\begin{aligned}
f_{n_0}(z) &= \frac{-2\operatorname{Im} v}{1 - |v|^2}, \\
f_{n'}(z) &= \frac{2(2a\operatorname{Re} v - b\operatorname{Im} v)}{1 - |v|^2}
\end{aligned}
$$
이다. $\varepsilon$을 $a > 0$이면 $1$, $a < 0$이면 $-1$이라 하자. $\operatorname{Cay}_i(R)$은 $\operatorname{Im} v = 0$이고 $a\operatorname{Re} v \ge 0$인 $v \in \mathbb{D}$의 집합이므로 $\{t\varepsilon : 0 \le t < 1\}$이다. $\operatorname{Cay}_i(R')$은 $2a\operatorname{Re} v = b\operatorname{Im} v$이고 $\operatorname{Im} v \le 0$인 $v \in \mathbb{D}$의 집합이므로 $\{t\eta : 0 \le t < 1\}$이고, $\eta = -\varepsilon(b + 2ai)$이다. $|\eta|^2 = b^2 + 4a^2 = 1$이고 $\operatorname{Im}\eta = -2|a| < 0$이다. 따라서 $R$과 $R'$은 $i$에서 시작하는 쌍곡 반직선이고(원판 모형의 (7)), 둘 사이의 각은 $\arccos\operatorname{Re}(\varepsilon\eta) = \arccos(-b)$이다. $\langle n_0, n' \rangle = b$이고 $b^2 = 1 - 4a^2 < 1$이다. $\arccos(-b) = \pi/2$인 것은 $b = 0$인 것과 같고([[inverse-cosine|아크코사인]]의 (5)), 이것은 두 직선이 수직인 것과 같다.
:::

## 예시와 반례

:::example[세로 직선과 반원의 정규화된 계수]
$\operatorname{Re} z = x_0$의 정규화된 계수는 $(0, 1, -x_0)$이고 $f_n(z) = (\operatorname{Re} z - x_0)/\operatorname{Im} z$입니다. $|z - m| = R$의 정규화된 계수는 $\tfrac{1}{2R}(1, -2m, m^2 - R^2)$이고
$$
f_n(z) = \frac{|z - m|^2 - R^2}{2R\operatorname{Im} z}
$$
입니다. 반원의 바깥이 $f_n > 0$인 쪽입니다. 나머지 정규화된 계수 하나씩은 여기에 $-1$을 곱한 것입니다.
:::

:::example[단위원까지의 거리]
$|z| = 1$의 정규화된 계수 $(\tfrac{1}{2}, 0, -\tfrac{1}{2})$로 $z = 2i$에서 셈하면 $f_n(2i) = \dfrac{4 - 1}{2 \cdot 2} = \tfrac{3}{4}$입니다. 쌍곡사인이 $\tfrac{3}{4}$인 수는 $\ln 2$이므로 $2i$에서 이 직선까지의 거리는 $\ln 2 = d_{\mathfrak{H}}(2i, i)$입니다. $z = 1 + i$에서는 $f_n(1 + i) = \tfrac{1}{2}$이므로 거리는 약 $0.4812$입니다.
:::

:::example[두 직선이 이루는 각]
$|z| = 1$과 $\operatorname{Re} z = \tfrac{1}{2}$에서 $n = (\tfrac{1}{2}, 0, -\tfrac{1}{2})$, $n' = (0, 1, -\tfrac{1}{2})$이면
$$
\begin{aligned}
\langle n, n' \rangle &= 0 - 2 \cdot \tfrac{1}{2} \cdot \bigl(-\tfrac{1}{2}\bigr) - 0 \\
&= \tfrac{1}{2}
\end{aligned}
$$
입니다. 두 부등식 $f_n \ge 0$과 $f_{n'} \ge 0$이 정하는 부분의 각은 $\arccos(-\tfrac{1}{2}) = \tfrac{2\pi}{3}$입니다. $n'$을 $-n'$으로 바꾸어 $\operatorname{Re} z \le \tfrac{1}{2}$인 쪽을 보면 각은 $\tfrac{\pi}{3}$입니다.
:::

:::counterexample[정규화하지 않은 계수로 셈한 거리]
$|z| = 1$의 계수로 $(1, 0, -1)$을 쓰면 $z = 2i$에서 $(|z|^2 - 1)/\operatorname{Im} z = \tfrac{3}{2}$이고 $\sinh\ln 2 = \tfrac{3}{4}$이 아닙니다. 부호는 바르게 나오므로 두 쪽을 가르는 데에는 써도 되지만, (5)와 (7)에는 $b^2 - 4ac = 1$이 필요합니다.
:::

## 확인 질문

:::check[만나지 않는 두 쌍곡 직선 $L$, $L'$에서 $L'$의 점들이 $L$의 양쪽에 나뉘어 있을 수 있는가?]
그럴 수 없습니다. $L'$의 두 점을 잇는 쌍곡 선분은 $L'$에 포함되므로 $L$과 만나지 않습니다. (3)의 (ii)에 의해 $L'$의 모든 점은 $L$의 같은 쪽에 있습니다.
:::

:::check[$z \in L$이고 $w \notin L$이면 $[z, w]_{\mathfrak{H}}$는 $L$과 어디서 만나는가?]
$z$ 하나에서만 만납니다. (3)의 (i)에 의해 $z$가 아닌 점은 모두 $w$와 같은 쪽에 있습니다.
:::
