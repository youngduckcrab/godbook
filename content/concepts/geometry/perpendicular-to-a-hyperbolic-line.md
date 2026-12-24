---
title: 수선과 직선까지의 거리
title_en: Perpendiculars and the Distance to a Hyperbolic Line
aliases: [쌍곡 직선에 그은 수선, 수선의 발, perpendicular to a hyperbolic line, foot of the perpendicular]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "상반평면의 점마다 그 점을 지나 주어진 쌍곡 직선에 수직인 쌍곡 직선이 정확히 하나 있고, 그 발이 직선에서 가장 가까운 점이라는 것을 증명한다. 쌍곡 반사가 직선의 두 쪽을 맞바꾼다는 것과, 두 직선이 수직인지를 반사와 계수로 판정하는 법을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, definition-of-pi, extended-complex-plane, special-linear-group, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, isometries-of-the-half-plane, hyperbolic-reflection, classification-of-hyperbolic-isometries, hyperbolic-angle, hyperbolic-law-of-cosines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-right-triangle, sides-of-a-hyperbolic-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A Conformal disc model, 12.5 Exercise, p.93"
    checked: original
    note: "출처의 연습은 쌍곡 직선 ℓ 과 점 P 에 대하여 P 를 지나고 ℓ 에 수직인 쌍곡 직선이 하나뿐임을 보이라는 것이다. (1)의 첫 문장이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, B Perpendicular bisector, 5.2 Theorem, p.37–38; C Uniqueness of a perpendicular, 5.6 Theorem, p.38–39; F The perpendicular is shortest, 5.13 Lemma, p.41–42"
    checked: original
    note: "출처는 합동의 공리로 수직이등분선이 두 점에서 같은 거리에 있는 점 전체라는 것, 수선이 하나뿐이라는 것, 발(footpoint)이 가장 가까운 점이라는 것을 차례로 증명한다. (5), (1), (2)의 내용이다. 출처의 5.13 은 점과 그 거울상을 잇는 선분과 삼각부등식으로 증명하고, 이 항목은 쌍곡 피타고라스 정리로 거리의 식까지 얻는다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.8. Gram matrix, p.6–7"
    checked: original
    note: "출처는 두 반공간의 단위 법벡터의 곱이, 경계가 각 α 로 만나면 −cos α 라고 적는다. 그 값이 0 인 것이 수직이고, (4)의 (라)가 평면에서 같은 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분과 쌍곡 중점은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], $\operatorname{Isom}(\mathfrak{H})$는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 쌍곡 반사 $\operatorname{Ref}_L$과 쌍곡 수직이등분선은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 쌍곡 각과 두 쌍곡 직선의 수직은 [[hyperbolic-angle|쌍곡 각]]의 것이다. 정규화된 계수 $n$과 $f_n$, $L_n$, 직선의 두 쪽, 두 계수의 짝 $\langle n, n' \rangle$은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 것이다. $\operatorname{dist}(p, L)$은 쌍곡 거리를 준 $\mathfrak{H}$에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

**수선.** $L$이 쌍곡 직선이고 $p \in \mathfrak{H}$일 때, $p$를 지나고 $L$과 수직인 쌍곡 직선을 $p$에서 $L$에 그은 **수선**(perpendicular)이라 하고, 수선이 $L$과 만나는 점을 $p$에서 $L$에 그은 **수선의 발**(foot of the perpendicular)이라 한다.

다음이 성립한다. 아래에서 $L$, $K$는 쌍곡 직선이고 $p \in \mathfrak{H}$이다.

1. (**수선은 하나이다**) $p$에서 $L$에 그은 수선은 정확히 하나이다. $p \in L$이면 수선의 발은 $p$이다. $p \notin L$이면 그 수선은 $p$와 $\operatorname{Ref}_L(p)$를 지나는 쌍곡 직선이고, 수선의 발은 $p$와 $\operatorname{Ref}_L(p)$의 쌍곡 중점이다.
2. (**발이 가장 가까운 점이다**) $q$를 $p$에서 $L$에 그은 수선의 발이라 하자. 모든 $u \in L$에서
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(p, u) \\
   &\quad = \cosh d_{\mathfrak{H}}(p, q)\cosh d_{\mathfrak{H}}(q, u)
   \end{aligned}
   $$
   이다. 따라서 $u \ne q$이면 $d_{\mathfrak{H}}(p, q) < d_{\mathfrak{H}}(p, u)$이고, $d_{\mathfrak{H}}(p, q) = \operatorname{dist}(p, L)$이다. $L = L_n$이면 $\sinh d_{\mathfrak{H}}(p, q) = |f_n(p)|$이고, $d_{\mathfrak{H}}(p, \operatorname{Ref}_L(p)) = 2\,d_{\mathfrak{H}}(p, q)$이다.
3. (**반사는 두 쪽을 맞바꾼다**) $L = L_n$이면 $\mathfrak{H}$의 모든 점 $z$에서 $f_n(\operatorname{Ref}_L(z)) = -f_n(z)$이다. 따라서 $\operatorname{Ref}_L$은 $L$의 한 쪽을 다른 쪽 전체로 보내고, $p \notin L$이면 $p$와 $\operatorname{Ref}_L(p)$는 $L$의 다른 쪽에 있다.
4. (**수직의 네 가지 말**) $K \ne L$이고 $L = L_n$, $K = L_{n'}$이라 하자. 다음 넷은 서로 같다.
   - (가) $K$와 $L$이 수직이다.
   - (나) $\operatorname{Ref}_L(K) = K$이다.
   - (다) $\operatorname{Ref}_K \circ \operatorname{Ref}_L = \operatorname{Ref}_L \circ \operatorname{Ref}_K$이다.
   - (라) $\langle n, n' \rangle = 0$이다.

   특히 $x_0$이 실수이고 $L$이 $\operatorname{Re} z = x_0$이면, $L$과 수직인 쌍곡 직선은 정확히 $|z - x_0| = s$($s$는 양의 실수)인 것들이다.
5. (**수직이등분선**) $P$, $Q$가 $\mathfrak{H}$의 서로 다른 점이면, $P$와 $Q$의 쌍곡 수직이등분선은 $P$와 $Q$의 쌍곡 중점을 지나고 $P$, $Q$를 지나는 쌍곡 직선과 수직인 하나뿐인 쌍곡 직선이다.
6. (**각과 발의 자리**) $p \notin L$이고 $Q$, $R$가 $L$의 서로 다른 두 점이며 $q$가 $p$에서 $L$에 그은 수선의 발이라 하자. $\angle_Q(p, R) = \pi/2$인 것은 정확히 $q = Q$일 때이고, $\angle_Q(p, R) < \pi/2$인 것은 정확히 $q \ne Q$이고 $q$가 $Q$에서 $R$를 향한 쌍곡 반직선에 들 때이다. 따라서 $\angle_Q(p, R)$와 $\angle_R(p, Q)$가 모두 $\pi/2$보다 작은 것은 정확히 $q$가 $[Q, R]_{\mathfrak{H}}$의 점이고 $Q$도 $R$도 아닐 때이다.
7. (옮기기) $f \in \operatorname{Isom}(\mathfrak{H})$이면, $K$와 $L$이 수직일 때 $f(K)$와 $f(L)$도 수직이고, $p$에서 $L$에 그은 수선의 발의 상은 $f(p)$에서 $f(L)$에 그은 수선의 발이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines, segments and midpoints, $\operatorname{Isom}(\mathfrak{H})$, the reflections $\operatorname{Ref}_L$, perpendicular bisectors, hyperbolic angles and perpendicularity are those of their entries. Normalized coefficients $n$, the functions $f_n$, the lines $L_n$, the two sides of a line and the pairing $\langle n, n' \rangle$ are those of the entry on the two sides of a hyperbolic line. $\operatorname{dist}(p, L)$ is the distance from a point to a set in $\mathfrak{H}$ with the hyperbolic distance.

**Perpendiculars.** Let $L$ be a hyperbolic line and $p \in \mathfrak{H}$. A hyperbolic line through $p$ perpendicular to $L$ is called a **perpendicular** from $p$ to $L$, and the point where it meets $L$ is called the **foot of the perpendicular** from $p$ to $L$.

The following hold. Below, $L$ and $K$ are hyperbolic lines and $p \in \mathfrak{H}$.

1. (**There is one perpendicular**) There is exactly one perpendicular from $p$ to $L$. If $p \in L$, its foot is $p$. If $p \notin L$, it is the hyperbolic line through $p$ and $\operatorname{Ref}_L(p)$, and its foot is the hyperbolic midpoint of $p$ and $\operatorname{Ref}_L(p)$.
2. (**The foot is the nearest point**) Let $q$ be the foot of the perpendicular from $p$ to $L$. For every $u \in L$,
   $$
   \begin{aligned}
   &\cosh d_{\mathfrak{H}}(p, u) \\
   &\quad = \cosh d_{\mathfrak{H}}(p, q)\cosh d_{\mathfrak{H}}(q, u).
   \end{aligned}
   $$
   Hence $d_{\mathfrak{H}}(p, q) < d_{\mathfrak{H}}(p, u)$ if $u \ne q$, and $d_{\mathfrak{H}}(p, q) = \operatorname{dist}(p, L)$. If $L = L_n$, then $\sinh d_{\mathfrak{H}}(p, q) = |f_n(p)|$, and $d_{\mathfrak{H}}(p, \operatorname{Ref}_L(p)) = 2\,d_{\mathfrak{H}}(p, q)$.
3. (**A reflection exchanges the sides**) If $L = L_n$, then $f_n(\operatorname{Ref}_L(z)) = -f_n(z)$ for every point $z$ of $\mathfrak{H}$. Hence $\operatorname{Ref}_L$ sends one side of $L$ onto the other, and if $p \notin L$, then $p$ and $\operatorname{Ref}_L(p)$ are on different sides of $L$.
4. (**Four ways to say perpendicular**) Let $K \ne L$, $L = L_n$, $K = L_{n'}$. The following four are equivalent.
   - (가) $K$ and $L$ are perpendicular.
   - (나) $\operatorname{Ref}_L(K) = K$.
   - (다) $\operatorname{Ref}_K \circ \operatorname{Ref}_L = \operatorname{Ref}_L \circ \operatorname{Ref}_K$.
   - (라) $\langle n, n' \rangle = 0$.

   In particular, if $x_0$ is real and $L$ is $\operatorname{Re} z = x_0$, the hyperbolic lines perpendicular to $L$ are exactly the lines $|z - x_0| = s$ with $s$ a positive real number.
5. (**Perpendicular bisectors**) If $P$ and $Q$ are distinct points of $\mathfrak{H}$, their perpendicular bisector is the unique hyperbolic line through their hyperbolic midpoint that is perpendicular to the hyperbolic line through $P$ and $Q$.
6. (**Angles and the position of the foot**) Let $p \notin L$, let $Q$ and $R$ be distinct points of $L$, and let $q$ be the foot of the perpendicular from $p$ to $L$. Then $\angle_Q(p, R) = \pi/2$ if and only if $q = Q$, and $\angle_Q(p, R) < \pi/2$ if and only if $q \ne Q$ and $q$ lies on the hyperbolic ray from $Q$ toward $R$. Hence $\angle_Q(p, R)$ and $\angle_R(p, Q)$ are both less than $\pi/2$ if and only if $q$ is a point of $[Q, R]_{\mathfrak{H}}$ other than $Q$ and $R$.
7. (Moving) If $f \in \operatorname{Isom}(\mathfrak{H})$ and $K$ and $L$ are perpendicular, then $f(K)$ and $f(L)$ are perpendicular, and the image of the foot of the perpendicular from $p$ to $L$ is the foot of the perpendicular from $f(p)$ to $f(L)$.
:::

## 직관

허수축에 대한 쌍곡 반사는 왼쪽과 오른쪽을 맞바꿉니다. 점 $p$와 그 거울상을 잇는 쌍곡 직선은 원점을 중심으로 하는 반원이고, 허수축과 $i|p|$에서 직각으로 만납니다. 이 그림을 등거리사상으로 옮기면 어떤 쌍곡 직선에 대해서도 같은 일이 일어납니다.

발이 가장 가까운 점이라는 것은 쌍곡 피타고라스 정리로 읽을 수 있습니다. 발에서 $L$을 따라 벗어나면 $\cosh d_{\mathfrak{H}}(p, u)$에 $1$보다 큰 수가 곱해집니다.

두 직선이 수직이라는 말은 한 직선에서 뒤집었을 때 다른 직선이 자신으로 겹친다는 말과 같습니다. 유클리드 평면의 종이접기와 같은 생각입니다. 다만 같은 직선 둘도 이 조건을 만족하므로 $K \ne L$이라는 가정이 필요합니다.

## 증명

:::idea
$p$와 $\operatorname{Ref}_L(p)$는 $L$의 모든 점에서 같은 거리에 있다. $L$의 점과 이 두 점이 이루는 삼각형은 두 변의 길이가 같으므로 중점에서 직각이 생긴다. 수선이 둘이면 직각이 둘인 삼각형이 생긴다.
:::

:::hint
$p \notin L$일 때 $u \in L$과 $p$, $\operatorname{Ref}_L(p)$로 삼각형을 만들고, 길이가 같은 두 변을 찾아보라.
:::

:::hint
(3)에서는 $f_n \circ \operatorname{Ref}_L$이 다시 정규화된 계수가 정하는 함수라는 것을 먼저 보라. 그 계수의 직선이 $L$이면 계수는 $n$이거나 $-n$이다.
:::

:::proof
"직선 (4)"는 [[hyperbolic-line|쌍곡 직선]], "반사 (5)"는 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], "각 (8)"은 [[hyperbolic-angle|쌍곡 각]], "각의 합 (5)"는 [[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]], "직각삼각형 (6)"은 [[hyperbolic-right-triangle|쌍곡 직각삼각형]], "두 쪽 (3)"은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "전체 (2)"는 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 번호이다.

**1의 증명.** $p \in L$이면 각 (8)에 의해 $p$를 지나고 $L$과 수직인 쌍곡 직선은 정확히 하나이고, 두 직선은 한 점 $p$에서 만난다(직선 (4)).

$p \notin L$이라 하고 $p' = \operatorname{Ref}_L(p)$로 두자. 반사 (1)에 의해 $p' \ne p$이고, 반사 (5)에 의해 $L$은 $p$와 $p'$의 쌍곡 수직이등분선이며 $p$와 $p'$의 쌍곡 중점 $M$을 지난다. $K_0$을 $p$와 $p'$을 지나는 쌍곡 직선이라 하자. $p \notin L$이므로 $K_0 \ne L$이고, $M \in K_0$이므로([[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]]의 (3)과 (2)) 직선 (4)에 의해 $K_0 \cap L = \{M\}$이다. $u \in L$이고 $u \ne M$이면 $u \notin K_0$이므로 $u p p'$은 쌍곡 삼각형이고, $\operatorname{Ref}_L(u) = u$이므로 $d_{\mathfrak{H}}(u, p) = d_{\mathfrak{H}}(u, p')$이다. 직각삼각형 (6)에 의해 $\angle_M(u, p) = \pi/2$이다. 따라서 $K_0$은 $L$과 수직이고 그 발은 $M$이다.

수선이 둘이면 둘은 $p$에서 만나고 모두 $L$과 수직이다. 이것은 각의 합 (5)에 어긋난다.

**2의 증명.** $p \in L$이면 $q = p$이고 $\cosh 0 = 1$이므로 식이 성립한다. $u = q$일 때도 그렇다. $p \notin L$이고 $u \ne q$라 하자. $q$와 $u$를 지나는 쌍곡 직선은 $L$이고 $p \notin L$이므로 $p u q$는 쌍곡 삼각형이고, (1)에 의해 $\angle_q(p, u) = \pi/2$이다. 직각삼각형 (1)이 그 식이다. $u \ne q$이면 $\cosh d_{\mathfrak{H}}(q, u) > 1$이고 $\cosh$는 $0$ 이상에서 순증가이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)) $d_{\mathfrak{H}}(p, q) < d_{\mathfrak{H}}(p, u)$이다. 그러므로 $q$는 두 쪽 (5)의 하나뿐인 가장 가까운 점이고, 같은 번호의 식에서 $\sinh d_{\mathfrak{H}}(p, q) = |f_n(p)|$이다. $p \notin L$이면 (1)에 의해 $q$는 $p$와 $\operatorname{Ref}_L(p)$의 쌍곡 중점이므로 마지막 등식이 나오고, $p \in L$이면 양변이 $0$이다.

**3의 증명.** $\operatorname{Ref}_L$은 $\overline{h}_M$ 꼴이고 $\det M = -1$로 잡을 수 있다(전체 (1)). $\operatorname{ref}_0 = \overline{h}_J$이므로 전체 (2)에 의해 $\operatorname{ref}_0 \circ \operatorname{Ref}_L = h_{JM}$이고 $\det(JM) = 1$이다. $\operatorname{ref}_0 \circ \operatorname{ref}_0$은 항등함수이므로 $\operatorname{Ref}_L = \operatorname{ref}_0 \circ h_{JM}$이다. 두 쪽 (6)의 (ii)에 의해 $f_n \circ \operatorname{Ref}_L = f_m$인 정규화된 계수 $m$이 있고, $L_m$의 $\operatorname{Ref}_L$에 의한 상은 $L_n = L$이다. $\operatorname{Ref}_L$은 $L$의 점을 모두 고정하는 전단사이므로 $L_m = L$이고, 두 쪽 (1)에 의해 $m$은 $n$이거나 $-n$이다.

$L$에 들지 않는 점 $z$를 하나 잡자. 쌍곡 직선은 $\mathfrak{H}$ 전체가 아니므로 그런 점이 있다. (1)에 의해 $[z, \operatorname{Ref}_L(z)]_{\mathfrak{H}}$는 $L$의 점인 쌍곡 중점을 가지므로, 두 쪽 (3)의 (ii)에 의해 $f_n(z)$와 $f_n(\operatorname{Ref}_L(z))$는 부호가 다르다. 따라서 $m = -n$이고 $f_n \circ \operatorname{Ref}_L = -f_n$이다. $\operatorname{Ref}_L$은 전단사이므로 한 쪽의 상은 다른 쪽 전체이다.

**4의 증명.** (가)이면 (나)이다. $K$와 $L$이 $q$에서 수직으로 만난다고 하고 $q$가 아닌 $p \in K$를 잡으면 $p \notin L$이다. $K$는 $p$에서 $L$에 그은 수선이므로 (1)에 의해 $\operatorname{Ref}_L(p) \in K$이고, $q$는 $p$와 $\operatorname{Ref}_L(p)$의 쌍곡 중점이다. $\operatorname{Ref}_L(K)$는 $\operatorname{Ref}_L(q) = q$와 $\operatorname{Ref}_L(p)$를 지나는 쌍곡 직선이고, $p \ne \operatorname{Ref}_L(p)$이므로 두 점은 서로 다르다. 따라서 $\operatorname{Ref}_L(K) = K$이다(직선 (3)).

(나)이면 (가)이다. $K \ne L$이고 $K$는 무한집합이므로 $L$에 들지 않는 $p \in K$가 있다. $\operatorname{Ref}_L(p) \in K$이고 $\operatorname{Ref}_L(p) \ne p$이므로 $K$는 $p$와 $\operatorname{Ref}_L(p)$를 지나는 쌍곡 직선이고, (1)에 의해 $L$과 수직이다.

(나)와 (다)가 같은 말인 것은 $f = \operatorname{Ref}_L$과 직선 $K$에 반사 (3)을 쓴 것이다. (가)이면 두 직선이 만나므로 두 쪽 (7)의 (ii)에 의해 (라)이다. (라)이면 $\langle n, n' \rangle^2 = 0 < 1$이므로 [[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (4)의 (i)에 의해 두 직선이 만난다. $n$, $n'$이 정규화된 계수이므로 그 번호의 $D_1$, $D_2$는 $1$이고 $E$는 $\langle n, n' \rangle$이다. 다시 두 쪽 (7)의 (ii)에 의해 (가)이다.

$L$이 $\operatorname{Re} z = x_0$이면 $n = (0, 1, -x_0)$이다. $n' = (a, b, c)$이면 $\langle n, n' \rangle = b + 2ax_0$이다. 이것이 $0$이면 $a \ne 0$이고(그렇지 않으면 $b^2 - 4ac = 0$이다) $K$는 중심이 $-b/(2a) = x_0$인 반원이다(직선 (1)). 거꾸로 $|z - x_0| = s$의 계수는 $(1, -2x_0, x_0^2 - s^2)$이므로 $\langle n, n' \rangle = 0$이다.

**5의 증명.** $B$를 $P$와 $Q$의 쌍곡 수직이등분선이라 하면 반사 (5)에 의해 $P \notin B$이고 $\operatorname{Ref}_B(P) = Q$이다. (1)에 의해 $P$와 $Q$를 지나는 쌍곡 직선은 $B$와 수직이고 그 발은 $P$와 $Q$의 쌍곡 중점이다. 그 중점에서 이 직선과 수직인 쌍곡 직선은 하나뿐이다(각 (8)).

**6의 증명.** $q = Q$이면 (1)에 의해 $\angle_Q(p, R) = \pi/2$이다. $q \ne Q$라 하자. $p Q q$는 $q$에서 직각인 쌍곡 직각삼각형이므로 $\angle_Q(p, q) < \pi/2$이다(각의 합 (5)). $q$가 $Q$에서 $R$를 향한 반직선에 들면 $Q$에서 $R$와 $q$를 향한 반직선이 같으므로 $\angle_Q(p, R) = \angle_Q(p, q) < \pi/2$이다(각 (1)). 들지 않으면 $q$와 $R$는 $L$에서 $Q$가 나누는 서로 다른 두 반직선에 있으므로 $Q \in [q, R]_{\mathfrak{H}}$이고(각 (2)의 (ii)), 각 (7)에 의해
$$
\begin{aligned}
\angle_Q(p, R) &= \pi - \angle_Q(p, q) \\
&> \pi/2
\end{aligned}
$$
이다. 세 경우가 모든 경우이고 결론이 서로 다르므로 두 "정확히"가 나온다. $Q$에서 $R$를 향한 반직선과 $R$에서 $Q$를 향한 반직선의 교집합은 $[Q, R]_{\mathfrak{H}}$이므로(거리 매개로 적으면 한쪽은 $s \le r$, 다른 쪽은 $r \le t$이다) 마지막 말이 나온다.

**7의 증명.** $f$는 쌍곡 직선을 쌍곡 직선으로 보내고 각을 보존한다([[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (2)). 그러므로 수직인 두 직선의 상은 수직이다. $p$에서 $L$에 그은 수선의 상은 $f(p)$를 지나고 $f(L)$과 수직이므로 $f(p)$에서 $f(L)$에 그은 수선이고, $f$는 교점을 교점으로 보낸다.
:::

## 예시와 반례

:::example[반원에 그은 수선의 발]
$L$을 $|z| = 5$, $p = 10i$라 합시다. 허수축은 $p$를 지나고 $L$과 수직이므로 $p$에서 그은 수선이고 발은 $5i$입니다. $\operatorname{Ref}_L(z) = 25/\overline{z}$이므로 $\operatorname{Ref}_L(10i) = \tfrac{5}{2}i$이고, $5i$는 $10i$와 $\tfrac{5}{2}i$의 쌍곡 중점입니다. 두 거리가 모두 $\ln 2$이기 때문입니다. 유클리드 중점 $\tfrac{25}{4}i$와는 다릅니다.
:::

:::example[허수축 위에 있지 않은 점]
$L$이 허수축이고 $p = 3 + 4i$이면 수선은 $|z| = 5$이고 발은 $5i$입니다. $n = (0, 1, 0)$으로 $|f_n(p)| = \tfrac{3}{4}$이므로 $p$에서 $L$까지의 거리는 $\operatorname{arsinh}\tfrac{3}{4} = \ln 2$입니다. $p$와 $\operatorname{Ref}_L(p) = -3 + 4i$ 사이의 거리는 그 두 배인 $2\ln 2$입니다.
:::

:::counterexample[반사가 교환되지만 수직이 아닌 경우]
$K = L$이면 (4)의 (나)와 (다)가 모두 성립합니다. 그러나 수직은 서로 다른 두 쌍곡 직선에만 쓰는 말이고, 이때 $\langle n, n' \rangle$은 $1$이거나 $-1$이어서 (라)도 성립하지 않습니다.
:::

## 확인 질문

:::check[같은 허수부를 갖는 허수축의 점은 $3 + 4i$에서 가장 가까운 점인가?]
아닙니다. $\cosh d_{\mathfrak{H}}(3 + 4i, 4i) = 1 + \tfrac{9}{32} = 1.28125$이고, 발 $5i$까지는 $\cosh d_{\mathfrak{H}}(3 + 4i, 5i) = \tfrac{5}{4}$입니다. 가장 가까운 점은 가로로 옮긴 $4i$가 아니라 절댓값이 같은 $5i$입니다.
:::

:::check[쌍곡 삼각형 $pQR$에서 $Q$의 각이 둔각이면 $p$에서 직선 $QR$에 그은 수선의 발은 어디에 있는가?]
(6)에 의해 $q \ne Q$이고 $q$는 $Q$에서 $R$를 향한 반직선에 들지 않습니다. 따라서 발은 변 $[Q, R]_{\mathfrak{H}}$의 바깥, $Q$에서 보아 $R$의 반대쪽에 있습니다.
:::
