---
title: 쌍곡 삼각형군
title_en: Hyperbolic Triangle Groups
aliases: [삼각형군, 쌍곡 반사 삼각형군, triangle group, hyperbolic triangle group, extended triangle group]
kind: theorem
field: geometry
msc: ["20H10", "20F55", "51M10"]
level: undergrad
summary: "세 각이 π/p, π/q, π/r 인 쌍곡 삼각형의 세 변에 대한 반사로 생성된 군을 삼각형군이라 한다. 이 군은 켤레를 빼고 세 정수로 정해지고 세 정수도 이 군으로 정해진다는 것을 보이고, 표시와 안정자, 위수가 유한한 원소를 모두 구한다. 방향을 보존하는 부분군이 두 회전으로 생성된다는 것과 조각의 넓이의 최솟값도 증명한다."
requires: [finite-set, subgroup-generated-by-a-subset, order-of-an-element, lagrange-theorem, group-action, orbit-of-an-action, stabilizer-and-fixed-points, group-presentation, hyperbolic-line, isometries-of-the-half-plane, hyperbolic-reflection, hyperbolic-law-of-cosines, hyperbolic-triangle-examples, hyperbolic-polygon, hyperbolic-area, discrete-group-of-hyperbolic-isometries, areas-of-tiles-of-a-discrete-group, two-hyperbolic-reflections, reflection-polygon, reflection-group-presentation, tiling-by-a-reflection-polygon]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.3.1 Triangles, p.83, Figure 3.7, p.84; 3.4.5 Triangle groups, Proposition 3.4.6, p.92–93; 3.6.4 Hyperbolic, flat, and elliptic orbifolds, Example 3.6.12, Exercise 3.6.13, p.105; 3.2.3 Polygons, Proposition 3.2.9, p.80"
    checked: original
    note: "출처는 각이 π/a, π/b, π/c 인 삼각형의 세 변에 대한 반사로 생성된 군을 'triangle group' 이라 하고 Γ(a, b, c)로 쓴다. 구면과 유클리드 평면의 삼각형도 함께 다룬다. (2)의 표시는 출처의 명제에 있고, 세 반사의 이름을 마주 보는 꼭짓점에 맞추는 것도 같다. 출처의 3.3.1절은 쌍곡, 유클리드, 구면에서 가능한 세 정수를 나누어 적고, 반례 '역수의 합이 1이면 쌍곡 삼각형군이 없다'의 세 쌍이 거기서 유클리드 평면의 것이다. 출처는 쌍곡인 경우에 이산 부분군이고 유한한 위수의 회전이 꼭짓점의 둘레에 있다는 것을 설명으로 적는다. (4)는 위수가 유한한 원소가 그것들과 반사의 켤레뿐이라는 꼴이다. Example 3.6.12 는 방향을 보존하는 지표 2 인 부분군을 'von Dyck group' 이라 부르고 꼭짓점에서의 isotropy group 이 원소 2a, 2b, 2c 개인 이면체군이라고 적으며, (3)과 (5)가 이에 해당한다. Exercise 3.6.13 은 그 부분군의 표시를 묻고, 순서를 무시한 세 정수가 다르면 부분군이 동형이 아니라고 적는다. (5)의 마지막 등식은 그 표시의 관계 rst 이고, (1)은 켤레인지만 말한다. Figure 3.7 의 (2, 3, 7)과 (2, 4, 5)는 예시 '넓이가 작은 네 삼각형군'에 나온다. (6)의 첫 식은 Proposition 3.2.9 를 이 삼각형에 쓴 것이다."
  - ref: girondo-munoz-triangle-groups
    loc: "2 Preliminaries, p.3–4; Proposition 2.1, p.4; 6.1 The basic families, p.11"
    checked: original
    note: "출처는 반사로 생성된 군을 'extended' 를 붙여 부르고, 방향을 보존하는 부분군을 'triangle group' 이라 부른다. 이 항목의 쌍곡 삼각형군은 앞의 것이다. 두 반사의 곱 셋이 각 2π/n₁, 2π/n₂, 2π/n₃ 의 회전이고 그 부분군을 생성한다는 것, 그 부분군의 항등원이 아닌 원소가 고정하는 점은 타일의 꼭짓점뿐이라는 것, 세 정수가 같은 군은 켤레라는 것, 삼각형과 그 거울상 하나의 합집합이 부분군의 'fundamental domain' 이고 그 넓이가 삼각형의 2배라는 것이 출처에 있다. (1)의 거꾸로 방향은 안정자의 크기로 증명한다. 6.1절은 방향을 보존하는 부분군 사이의 포함 ∆(s, s, t) ⊂ ∆(2, s, 2t) (지표 2)를 다루고, 예시 '지표 2인 삼각형군'이 s = 5, t = 2 인 경우의 반사군 꼴이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-24
---

:::statement
쌍곡 삼각형과 그 각은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 쌍곡 삼각형의 영역은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 군 $\operatorname{Isom}(\mathfrak{H})$와 $h_A$ 꼴, $\overline{h}_M$ 꼴은 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]], 반사 다각형은 [[reflection-polygon|거울 반평면 열과 반사 다각형]], 반사군과 $\Gamma^{+}$는 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], 타일은 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]]의 것이다. 이산적으로 작용한다는 말과 안정자 $\Gamma_x$는 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]], $\Gamma$-조각은 [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]], 쌍곡 넓이 $\operatorname{area}_{\mathfrak{H}}$는 [[hyperbolic-area|쌍곡 넓이]], 표시와 "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $\operatorname{Isom}(\mathfrak{H})$의 항등함수를 $1$로, 합성을 곱으로 쓴다.

**쌍곡 삼각형군.** $p$, $q$, $r$가 $2$ 이상의 정수이고
$$
\frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1
$$
이라 하자. $P_1P_2P_3$이 꼭짓점 $P_1$, $P_2$, $P_3$의 각이 차례로 $\pi/p$, $\pi/q$, $\pi/r$인 쌍곡 삼각형이고 $\mathcal{T}$가 그 영역이라 하자. 거울 반평면 열과 반사 다각형의 (6)에 의해 이런 쌍곡 삼각형이 있고 $\mathcal{T}$는 반사 다각형이다. $a$를 $P_2$와 $P_3$을 지나는 쌍곡 직선에 대한 쌍곡 반사, $b$를 $P_3$과 $P_1$을 지나는 것에 대한 쌍곡 반사, $c$를 $P_1$과 $P_2$를 지나는 것에 대한 쌍곡 반사라 하자. 이 셋이 생성하는 군, 곧 $\mathcal{T}$의 반사군을
$$
\operatorname{TriGrp}(p, q, r) = \langle \{a, b, c\} \rangle
$$
로 쓰고 **쌍곡 삼각형군**(hyperbolic triangle group)이라 한다. 이 기호는 쌍곡 삼각형 $P_1P_2P_3$을 하나 정했을 때 쓴다. 다른 쌍곡 삼각형을 정하면 군이 달라질 수 있지만, 아래 (1)에 의해 언제나 켤레인 군이 된다.

다음이 성립한다. $\Gamma = \operatorname{TriGrp}(p, q, r)$로 쓴다.

1. (**세 정수가 정하는 것**) $p'$, $q'$, $r'$도 $2$ 이상의 정수이고 $\tfrac{1}{p'} + \tfrac{1}{q'} + \tfrac{1}{r'} < 1$이라 하자. 두 군 $\operatorname{TriGrp}(p, q, r)$와 $\operatorname{TriGrp}(p', q', r')$이 $\operatorname{Isom}(\mathfrak{H})$에서 켤레인 것은 정확히 $p'$, $q'$, $r'$이 $p$, $q$, $r$를 어떤 순서로 늘어놓은 것일 때이다.
2. (**표시**) $x$, $y$, $z$가 서로 다른 글자라 하자. $\Gamma$는 $x$, $y$, $z$에서의 값이 차례로 $a$, $b$, $c$인 함수로, 생성원이 $x$, $y$, $z$이고 관계가 다음 여섯인 표시를 갖는다.
   $$
   \begin{gathered}
   x^2 = 1, \quad y^2 = 1, \quad z^2 = 1, \\
   (zy)^p = 1, \quad (zx)^q = 1, \\
   (xy)^r = 1
   \end{gathered}
   $$
   $\Gamma$는 이산적으로 작용하는 무한군이고, $\mathcal{T}$를 $\Gamma$의 원소로 옮긴 타일들은 $\mathfrak{H}$를 덮으며 내부끼리 겹치지 않는다.
3. (**안정자**) $\Gamma_{P_1} = \langle \{b, c\} \rangle$, $\Gamma_{P_2} = \langle \{c, a\} \rangle$, $\Gamma_{P_3} = \langle \{a, b\} \rangle$이고, 원소의 개수는 차례로 $2p$, $2q$, $2r$이다. $P_1$, $P_2$, $P_3$의 궤도는 서로 다르다. 이 세 궤도에 들지 않는 점의 안정자는 $\{1\}$이거나 원소가 둘인 군이다.
4. (**위수가 유한한 원소**) $\gamma \in \Gamma$, $\gamma \ne 1$이고 $\gamma$의 위수가 유한하다고 하자.
   - (i) $\gamma$가 $\overline{h}_M$ 꼴이면 $\gamma$는 $\Gamma$에서 $a$, $b$, $c$ 가운데 하나와 켤레인 쌍곡 반사이다.
   - (ii) $\gamma$가 $h_A$ 꼴이면 $\gamma$는 $\Gamma$에서 $bc$, $ca$, $ab$ 가운데 하나의 거듭제곱과 켤레이고, $\gamma$의 위수는 $p$, $q$, $r$ 가운데 하나를 나눈다.
5. (**방향을 보존하는 부분군**) $\Gamma$의 원소 가운데 $h_A$ 꼴인 것 전체 $\Gamma^{+}$는 지표가 $2$인 정규부분군이고
   $$
   \begin{gathered}
   \Gamma^{+} = \langle \{bc, ca\} \rangle, \\
   (bc)(ca)(ab) = 1
   \end{gathered}
   $$
   이다. $bc$, $ca$, $ab$는 차례로 $P_1$, $P_2$, $P_3$을 고정하고 위수는 $p$, $q$, $r$이다. $P_1$에서 $bc$의 미분계수는 $\exp(2\pi i/p)$이거나 $\exp(-2\pi i/p)$이고, $P_2$에서의 $ca$와 $P_3$에서의 $ab$도 $p$ 자리에 $q$, $r$를 두면 같다.
6. (**넓이**)
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(\mathcal{T}) \\
   &\quad = \Bigl(1 - \frac{1}{p} - \frac{1}{q} - \frac{1}{r}\Bigr)\pi \ge \frac{\pi}{42}
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $p$, $q$, $r$가 어떤 순서로 $2$, $3$, $7$일 때이다. 모든 $\Gamma$-조각의 쌍곡 넓이는 $\operatorname{area}_{\mathfrak{H}}(\mathcal{T})$이고, 모든 $\Gamma^{+}$-조각의 쌍곡 넓이는 $2\operatorname{area}_{\mathfrak{H}}(\mathcal{T}) \ge \pi/21$이다.

$\Gamma^{+}$의 표시는 이 항목에서 말하지 않는다. 책에 따라서는 $\Gamma^{+}$를 삼각형군이라 부른다.
:::

:::english
Hyperbolic triangles with their angles and regions, the hyperbolic reflection $\operatorname{Ref}_L$, the group $\operatorname{Isom}(\mathfrak{H})$ with the phrases "of the form $h_A$" and "of the form $\overline{h}_M$", reflection polygons, reflection groups and $\Gamma^{+}$, tiles, the phrase "acts discretely" and the stabilizer $\Gamma_x$, $\Gamma$-tiles, the hyperbolic area $\operatorname{area}_{\mathfrak{H}}$, and presentations with the phrase "has the presentation via $\varphi$" are those of their entries. We write $1$ for the identity map in $\operatorname{Isom}(\mathfrak{H})$ and write composition as a product.

**Hyperbolic triangle groups.** Let $p$, $q$, $r$ be integers, all at least $2$, with
$$
\frac{1}{p} + \frac{1}{q} + \frac{1}{r} < 1.
$$
Let $P_1P_2P_3$ be a hyperbolic triangle whose angles at $P_1$, $P_2$, $P_3$ are $\pi/p$, $\pi/q$, $\pi/r$ in this order, and let $\mathcal{T}$ be its region. By (6) of the entry on mirror half-planes and reflection polygons, such a hyperbolic triangle exists and $\mathcal{T}$ is a reflection polygon. Let $a$ be the hyperbolic reflection in the hyperbolic line through $P_2$ and $P_3$, $b$ the one in the line through $P_3$ and $P_1$, and $c$ the one in the line through $P_1$ and $P_2$. The group generated by these three, that is, the reflection group of $\mathcal{T}$, is written
$$
\operatorname{TriGrp}(p, q, r) = \langle \{a, b, c\} \rangle
$$
and called a **hyperbolic triangle group**. The symbol is used once a hyperbolic triangle $P_1P_2P_3$ has been fixed. Another choice of the triangle may give another group, but by (1) below it is always a conjugate one.

The following hold. We write $\Gamma = \operatorname{TriGrp}(p, q, r)$.

1. (**What the three integers determine**) Let $p'$, $q'$, $r'$ also be integers, all at least $2$, with $\tfrac{1}{p'} + \tfrac{1}{q'} + \tfrac{1}{r'} < 1$. The groups $\operatorname{TriGrp}(p, q, r)$ and $\operatorname{TriGrp}(p', q', r')$ are conjugate in $\operatorname{Isom}(\mathfrak{H})$ if and only if $p'$, $q'$, $r'$ is a rearrangement of $p$, $q$, $r$.
2. (**Presentation**) Let $x$, $y$, $z$ be distinct letters. Via the function whose values at $x$, $y$, $z$ are $a$, $b$, $c$ in this order, $\Gamma$ has the presentation with generators $x$, $y$, $z$ and the following six relations.
   $$
   \begin{gathered}
   x^2 = 1, \quad y^2 = 1, \quad z^2 = 1, \\
   (zy)^p = 1, \quad (zx)^q = 1, \\
   (xy)^r = 1
   \end{gathered}
   $$
   $\Gamma$ is an infinite group acting discretely, and the tiles obtained by moving $\mathcal{T}$ by the elements of $\Gamma$ cover $\mathfrak{H}$ and do not overlap in their interiors.
3. (**Stabilizers**) $\Gamma_{P_1} = \langle \{b, c\} \rangle$, $\Gamma_{P_2} = \langle \{c, a\} \rangle$ and $\Gamma_{P_3} = \langle \{a, b\} \rangle$, and these have $2p$, $2q$ and $2r$ elements, respectively. The orbits of $P_1$, $P_2$, $P_3$ are distinct. The stabilizer of a point in none of these three orbits is $\{1\}$ or a group with two elements.
4. (**Elements of finite order**) Let $\gamma \in \Gamma$, $\gamma \ne 1$, have finite order.
   - (i) If $\gamma$ is of the form $\overline{h}_M$, then $\gamma$ is a hyperbolic reflection conjugate in $\Gamma$ to one of $a$, $b$, $c$.
   - (ii) If $\gamma$ is of the form $h_A$, then $\gamma$ is conjugate in $\Gamma$ to a power of one of $bc$, $ca$, $ab$, and the order of $\gamma$ divides one of $p$, $q$, $r$.
5. (**The orientation-preserving subgroup**) The set $\Gamma^{+}$ of all elements of $\Gamma$ of the form $h_A$ is a normal subgroup of index $2$, and
   $$
   \begin{gathered}
   \Gamma^{+} = \langle \{bc, ca\} \rangle, \\
   (bc)(ca)(ab) = 1.
   \end{gathered}
   $$
   The elements $bc$, $ca$, $ab$ fix $P_1$, $P_2$, $P_3$ and have orders $p$, $q$, $r$, respectively. The derivative of $bc$ at $P_1$ is $\exp(2\pi i/p)$ or $\exp(-2\pi i/p)$, and the same holds for $ca$ at $P_2$ and $ab$ at $P_3$ with $q$ and $r$ in place of $p$.
6. (**Area**)
   $$
   \begin{aligned}
   &\operatorname{area}_{\mathfrak{H}}(\mathcal{T}) \\
   &\quad = \Bigl(1 - \frac{1}{p} - \frac{1}{q} - \frac{1}{r}\Bigr)\pi \ge \frac{\pi}{42},
   \end{aligned}
   $$
   with equality if and only if $p$, $q$, $r$ are $2$, $3$, $7$ in some order. Every $\Gamma$-tile has hyperbolic area $\operatorname{area}_{\mathfrak{H}}(\mathcal{T})$, and every $\Gamma^{+}$-tile has hyperbolic area $2\operatorname{area}_{\mathfrak{H}}(\mathcal{T}) \ge \pi/21$.

This entry says nothing about a presentation of $\Gamma^{+}$. Some books call $\Gamma^{+}$ the triangle group.
:::

## 직관

거울 세 장을 삼각형으로 세워 놓은 만화경을 생각합시다. 어느 두 거울이든 그 사이에 거울상이 짝수 개 딱 맞게 들어가려면 두 거울의 각이 $\pi$를 정수로 나눈 값이어야 합니다. 유클리드 평면에서는 세 각의 합이 $\pi$라서 이런 삼각형의 각이 몇 가지로 정해져 버립니다. 쌍곡에서는 합이 $\pi$보다 작기만 하면 되므로 세 정수를 거의 마음대로 고를 수 있고, 고를 때마다 군이 하나씩 생깁니다.

쌍곡 삼각형은 세 각을 정하면 크기까지 정해집니다. 그래서 세 정수만 말하면 만화경의 모양이 정해지고, 어디에 세웠는지만 자유롭습니다. 다른 곳에 세운 만화경의 군은 켤레인 군입니다. 거꾸로 군만 보고도 세 정수를 읽을 수 있습니다. 거울이 둘 이상 지나는 점에는 거울상이 $4$개 이상 모이고, 그런 점의 궤도가 정확히 셋이기 때문입니다. 각 궤도에서 모인 개수를 세어 $2$로 나누면 $p$, $q$, $r$입니다.

(4)는 군 안에서 몇 번 되풀이해 제자리로 돌아오는 움직임이 눈에 보이는 것뿐이라는 말입니다. 거울에 비추는 것과 꼭짓점을 중심으로 돌리는 것 말고는 없습니다. 위수가 유한한 원소는 움직이지 않는 점을 갖고, 그 점은 어떤 타일에 들며, 타일의 점을 고정하는 원소는 이미 모두 알고 있습니다.

## 증명

:::idea
앞의 세 항목을 반사 다각형 $\mathcal{T}$에 쓴다. (1)의 한 방향은 세 각이 같은 쌍곡 삼각형이 합동이라는 것이고, 다른 방향은 안정자의 원소가 셋 이상인 궤도를 세는 것이다. (4)는 위수가 유한한 원소가 고정점을 갖는다는 것과 (3)에서 나온다.
:::

:::hint
$\Gamma$의 궤도 가운데 안정자의 원소가 셋 이상인 것은 몇 개인가? 군을 켤레로 바꾸면 이 개수와 안정자의 크기는 어떻게 되는가?
:::

:::hint
원소 $2p$개인 군 $\langle \{b, c\} \rangle$에서 $(bc)^k$ 꼴이 아닌 원소를 $b$와 $c$를 번갈아 쓴 홀수 길이의 곱으로 쓰고 한가운데 글자를 보라.
:::

:::proof
"다각형 (6)"은 [[reflection-polygon|거울 반평면 열과 반사 다각형]], "반사군 (3)"은 [[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]], "타일 (4)"는 [[tiling-by-a-reflection-polygon|반사 다각형의 타일 깔기]]의 번호이다.

쌍곡 볼록 다각형의 첨자의 약속에 따라 $\mathcal{T}$의 $i$번째 직선 $L_i$는 $P_i$와 $P_{i+1}$을 지난다. 따라서 $s_i = \operatorname{Ref}_{L_i}$로 두면
$$
s_1 = c, \quad s_2 = a, \quad s_3 = b
$$
이다. 다각형 (4)에 의해 어느 두 첨자도 만나는 쌍이고
$$
m_{1,3} = p, \quad m_{1,2} = q, \quad m_{2,3} = r
$$
이다.

**2의 증명.** 반사군 (3)에서 $a_1$, $a_2$, $a_3$을 $z$, $x$, $y$로 두면 적은 표시를 얻는다. $\Gamma$가 이산적으로 작용한다는 것은 타일 (1), 덮는다는 것과 내부끼리 겹치지 않는다는 것은 타일 (2), 무한군이라는 것은 타일 (6)의 (iii)이다.

**3의 증명.** $P_1$을 지나는 $L_i$는 $L_3$과 $L_1$뿐이고, $P_2$를 지나는 것은 $L_1$과 $L_2$, $P_3$을 지나는 것은 $L_2$와 $L_3$뿐이다([[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 정의에 의해 세 꼭짓점을 모두 지나는 쌍곡 직선은 없다). 타일 (4)에 의해 안정자는 적은 것과 같고 원소의 개수는 $2p$, $2q$, $2r$이다.

타일 (3)에 의해 모든 궤도는 $\mathcal{T}$와 정확히 한 점에서 만난다. 따라서 $P_1$, $P_2$, $P_3$의 궤도는 서로 다르다. $x$가 이 세 궤도에 들지 않으면 $x = g(y)$이고 꼭짓점이 아닌 $y \in \mathcal{T}$와 $g \in \Gamma$가 있다. $L_i$와 $L_j$($i \ne j$)가 만나는 점은 꼭짓점뿐이므로 $y$를 지나는 $L_i$는 많아야 하나이고, 타일 (4)에 의해 $\Gamma_y$의 원소는 많아야 둘이다. $\Gamma_x = g\Gamma_yg^{-1}$이므로 $\Gamma_x$도 그렇다.

**1의 증명.** *순서를 바꾼 것이면 켤레이다.* $\operatorname{TriGrp}(p', q', r')$을 정한 쌍곡 삼각형을 $P_1'P_2'P_3'$, 그 영역을 $\mathcal{T}'$이라 하자. $p'$, $q'$, $r'$이 $p$, $q$, $r$를 늘어놓은 것이면, $P_1'$, $P_2'$, $P_3'$의 순서를 알맞게 바꾸어 각이 차례로 $\pi/p$, $\pi/q$, $\pi/r$가 되게 할 수 있다. 영역과 세 반사의 집합은 순서와 무관하므로 군은 그대로이다. 다각형 (6)에 의해 $P_i$를 새 순서의 $i$번째 꼭짓점으로 보내는 $f \in \operatorname{Isom}(\mathfrak{H})$가 있다. $f$는 $\mathcal{T}$의 세 직선을 $\mathcal{T}'$의 세 직선으로 보내므로 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]]의 (3)에 의해
$$
\begin{aligned}
&\operatorname{TriGrp}(p', q', r') \\
&\quad = f\operatorname{TriGrp}(p, q, r)f^{-1}
\end{aligned}
$$
이다.

*켤레이면 순서를 바꾼 것이다.* $\Gamma' = \operatorname{TriGrp}(p', q', r') = f\Gamma f^{-1}$이고 $f \in \operatorname{Isom}(\mathfrak{H})$라 하자. $x \in \mathfrak{H}$이면 $\Gamma'_{f(x)} = f\Gamma_xf^{-1}$이고, $x$와 $x'$이 $\Gamma$의 한 궤도에 드는 것은 $f(x)$와 $f(x')$이 $\Gamma'$의 한 궤도에 드는 것과 같다. 그러므로 $f$는 안정자의 원소가 셋 이상인 $\Gamma$의 궤도들을 그런 $\Gamma'$의 궤도들로 하나씩 보내고, 안정자의 원소의 개수를 지킨다. (3)에 의해 $\Gamma$에서 그런 궤도는 정확히 셋이고 개수는 $2p$, $2q$, $2r$이며, 이 수들은 모두 $4$ 이상이다. $\Gamma'$에서는 $2p'$, $2q'$, $2r'$이다. 따라서 $p'$, $q'$, $r'$은 $p$, $q$, $r$를 늘어놓은 것이다.

**5의 증명.** 첫 문장은 반사군 (4)이고, 그 식에 의해 $\Gamma^{+} = \langle \{s_1s_2, s_1s_3\} \rangle = \langle \{ca, cb\} \rangle$이다. $cb = (bc)^{-1}$이므로 $\Gamma^{+} = \langle \{bc, ca\} \rangle$이다. $a^2 = b^2 = c^2 = 1$이므로 $(bc)(ca)(ab) = b(cc)(aa)b = 1$이다.

$b$와 $c$는 $P_1$을 고정하므로 $bc$도 그렇다. $bc = s_3s_1$의 위수는 반사군 (5)에 의해 $p$이다. $P_1$에서 $P_3$과 $P_2$를 향한 두 쌍곡 반직선은 $b$와 $c$의 직선에 들고 사이의 각이 $\pi/p$이므로, [[two-hyperbolic-reflections|두 쌍곡 반사가 생성하는 군]]의 (1)에 의해 $P_1$에서 $bc$의 미분계수는 $\exp(2\pi i/p)$이거나 $\exp(-2\pi i/p)$이다. $ca$와 $ab$도 같다.

**4의 증명.** $\Gamma$는 이산적으로 작용하므로 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (6)에 의해 $\gamma(x) = x$인 $x \in \mathfrak{H}$가 있다. $x = g(y)$이고 $y \in \mathcal{T}$인 $g \in \Gamma$를 잡고 $\gamma_1 = g^{-1}\gamma g$라 하면 $\gamma_1 \in \Gamma_y$, $\gamma_1 \ne 1$이다. [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (3)에 의해 $\gamma_1$이 $h_A$ 꼴인 것은 $\gamma$가 $h_A$ 꼴인 것과 같다. $\gamma_1$에 대하여 보이면 충분하다.

$y$를 지나는 $L_i$가 하나이면 타일 (4)에 의해 $\Gamma_y = \{1, s_i\}$이고 $\gamma_1 = s_i$이다. 이것은 $\overline{h}_M$ 꼴이고 (i)이 성립한다. $y$를 지나는 $L_i$가 없으면 $\Gamma_y = \{1\}$이므로 이 경우는 없다. 남은 것은 $y$가 꼭짓점일 때이다. $y = P_1$이라 하자. 나머지 두 꼭짓점에서도 글자만 바꾸면 같다.

$\Gamma_{P_1}$은 원소가 $2p$개이고, $h_A$ 꼴인 $p$개의 원소 $(bc)^k$($0 \le k < p$)와 $\overline{h}_M$ 꼴인 $p$개의 원소 $(bc)^kb$($0 \le k < p$)를 원소로 갖는다. 이 $2p$개는 서로 다르므로 $\Gamma_{P_1}$의 원소 전부이다. $\gamma_1$이 $h_A$ 꼴이면 $\gamma_1 = (bc)^k$이고 그 위수는 $bc$의 위수 $p$를 나눈다. $\gamma_1$이 $\overline{h}_M$ 꼴이면 $\gamma_1 = (bc)^kb$이다. 이것은 $b$와 $c$를 번갈아 $2k + 1$개 늘어놓은 곱이고, 앞에서 읽으나 뒤에서 읽으나 같다. 앞의 $k$개의 곱을 $w$, 한가운데 글자를 $s$라 하면 뒤의 $k$개의 곱은 $w^{-1}$이므로
$$
\gamma_1 = wsw^{-1}, \quad s \in \{b, c\}
$$
이다. $\gamma_1$은 쌍곡 반사의 켤레이므로 쌍곡 반사이다.

**6의 증명.** 넓이의 식은 다각형 (5)에서 $m = 3$인 경우이다. [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (3)에 의해 이 값, 곧 $P_1P_2P_3$의 각의 결손은 $\pi/42$ 이상이고, 등호는 세 정수가 $2$, $3$, $7$일 때만 성립한다.

$\mathcal{T}$는 쌍곡 넓이를 갖는 $\Gamma$-조각이다(타일 (2)의 (iv)). [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (2)의 (ii)에 의해 모든 $\Gamma$-조각의 넓이는 $\operatorname{area}_{\mathfrak{H}}(\mathcal{T})$이고, 같은 항목의 (3)의 (i)과 (5)에 의해 모든 $\Gamma^{+}$-조각의 넓이는 그 $2$배이다.
:::

## 예시와 반례

:::example[넓이가 작은 네 삼각형군]
(6)의 넓이를 $\pi$로 나눈 값은 다음과 같습니다.

- $(2, 3, 7)$: $\tfrac{1}{42}$
- $(2, 3, 8)$: $\tfrac{1}{24}$
- $(2, 4, 5)$: $\tfrac{1}{20}$
- $(2, 3, 9)$: $\tfrac{1}{18}$

세 정수를 크게 하면 넓이는 $\pi$에 가까워지지만 $\pi$가 되지는 않습니다. 각이 모두 양수이기 때문입니다.
:::

:::example[지표 2인 삼각형군]
$\operatorname{TriGrp}(2, 4, 5)$를 정한 쌍곡 삼각형에서 각이 $\tfrac{\pi}{2}$인 꼭짓점을 $P_1$, $\tfrac{\pi}{4}$인 것을 $P_2$, $\tfrac{\pi}{5}$인 것을 $P_3$이라 합시다. 직각을 낀 변의 직선 $P_1P_2$에 비춘 거울상을 붙이면 꼭짓점이 $P_3$, $c(P_3)$, $P_2$이고 각이 $\tfrac{\pi}{5}$, $\tfrac{\pi}{5}$, $\tfrac{\pi}{2}$인 쌍곡 삼각형이 됩니다. $P_1$에서 직각 둘이 곧은 각을 이루기 때문입니다. 이 삼각형의 세 변에 대한 반사는 $a$, $b$, $cac$이므로 이 삼각형으로 정한 $\operatorname{TriGrp}(2, 5, 5)$는 $\operatorname{TriGrp}(2, 4, 5)$의 부분군입니다. 넓이는 $\tfrac{\pi}{10}$으로 $\tfrac{\pi}{20}$의 $2$배이므로, [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (3)의 (ii)에 의해 지표는 $2$입니다.
:::

:::counterexample[역수의 합이 1이면 쌍곡 삼각형군이 없다]
$(2, 3, 6)$, $(2, 4, 4)$, $(3, 3, 3)$은 역수의 합이 정확히 $1$입니다. 쌍곡 삼각형의 세 각의 합은 $\pi$보다 작으므로 이런 각을 갖는 쌍곡 삼각형은 없습니다. 이 세 수에는 이 항목의 정의가 뜻을 갖지 않습니다. 이 각들은 유클리드 평면의 삼각형의 각입니다.
:::

## 확인 질문

:::check[TriGrp(2, 3, 7)에 위수가 5인 원소가 있는가?]
없습니다. 위수가 유한하고 항등원이 아닌 원소는 (4)에 의해 쌍곡 반사이거나 $bc$, $ca$, $ab$의 거듭제곱의 켤레입니다. 앞의 것의 위수는 $2$이고, 뒤의 것의 위수는 $2$, $3$, $7$ 가운데 하나를 나눕니다. $5$는 어느 쪽도 아닙니다.
:::

:::check[세 회전 $bc$, $ca$, $ab$ 가운데 둘만으로 $\Gamma^{+}$가 생성되는 까닭은?]
(5)의 등식 $(bc)(ca)(ab) = 1$에서 하나를 나머지 둘로 풀 수 있기 때문입니다. 예컨대 $ab = \bigl((bc)(ca)\bigr)^{-1}$입니다. $P_3$ 둘레의 회전은 $P_1$과 $P_2$ 둘레의 회전을 이어서 한 것의 역입니다.
:::
