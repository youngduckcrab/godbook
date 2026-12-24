---
title: 쌍곡 삼각형의 외접원
title_en: The Circumscribed Circle of a Hyperbolic Triangle
aliases: [외접원, 외심, 외접원이 없는 쌍곡 삼각형, circumscribed circle, circumcenter]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 삼각형의 세 꼭짓점을 지나는 쌍곡원, 호로사이클, 등거리곡선은 통틀어 정확히 하나이다. 세 변의 수직이등분선이 한 점에서 만나는지, 이상점 하나를 함께 갖는지, 한 직선에 모두 수직인지가 이 셋과 짝지어진다는 것을 증명하고, 외접원이 없는 삼각형을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, extended-complex-plane, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-reflection, hyperbolic-angle, hyperbolic-law-of-cosines, sides-of-a-hyperbolic-line, perpendicular-to-a-hyperbolic-line, relative-position-of-hyperbolic-lines, horocycle, hyperbolic-cycles, classification-of-hyperbolic-isometries, elliptic-and-parabolic-isometries, axis-and-translation-length]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Circles, 12.11 Exercise, p.97; 12.11 의 풀이, p.187"
    checked: original
    note: "출처의 연습은 외접원이 없는 비퇴화 쌍곡 삼각형을 찾으라는 것이다. (4)이다. 원판 모형에서 묻는 것을 이 항목은 상반평면의 유클리드 직선 위의 세 점으로 답한다. 출처의 풀이는 단위원과 만나고 단위원에 수직이 아닌 유클리드 원 위에서 세 꼭짓점을 잡으며, '세 점이 한 원 위에 보이지만 외접원이 없는 경우' 반례가 상반평면에서 같은 방법이다."
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, C Circles, horocycles, and equidistants, p.107"
    checked: original
    note: "출처는 비퇴화 쌍곡 삼각형이 쌍곡원이나 horocycle 이나 equidistant 에 내접한다고 말한다. (1)이다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, A Circumcircle and circumcenter, 8.1 Theorem, p.58; 8.2 Exercise, p.59"
    checked: original
    note: "출처는 유클리드 평면에서 세 수직이등분선이 한 점에서 만난다는 것을 증명한다. 두 수직이등분선이 만나면 셋째도 그 점을 지난다는 앞부분은 여기서도 같고((2)의 (i)), 둘이 만난다는 뒷부분에 평행선의 성질을 쓴다. 8.2 는 유클리드 평면에서 비퇴화 삼각형의 세 꼭짓점을 지나는 원이 정확히 하나임을 보이라는 연습문제이고, (1)에서는 외접원이 많아야 하나라는 것까지만 성립한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡원은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 수직이등분선은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 쌍곡 삼각형 $PQR$는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 두 쌍곡 직선의 수직은 [[hyperbolic-angle|쌍곡 각]], 호로사이클은 [[horocycle|호로사이클]], 등거리곡선과 둥근 집합은 [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]]의 것이다.

**외접원.** 쌍곡 삼각형 $PQR$의 세 꼭짓점을 모두 원소로 갖는 쌍곡원을 $PQR$의 **외접원**(circumscribed circle)이라 하고, 그 중심을 **외심**(circumcenter)이라 한다.

$PQR$가 쌍곡 삼각형일 때 $Q$와 $R$, $R$와 $P$, $P$와 $Q$의 쌍곡 수직이등분선을 차례로 $B_P$, $B_Q$, $B_R$로 쓴다.

다음이 성립한다.

1. (**세 꼭짓점을 지나는 곡선**) $P$, $Q$, $R$를 모두 원소로 갖는 둥근 집합은 정확히 하나이고, 쌍곡원, 호로사이클, 등거리곡선 가운데 정확히 하나이다. 따라서 외접원은 많아야 하나이다.
2. (**세 수직이등분선**) $B_P$, $B_Q$, $B_R$는 둘씩 서로 다르고, 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $PQR$의 외접원이 있고, 세 직선은 외심에서 만난다.
   - (ii) $P$, $Q$, $R$가 한 호로사이클에 들고, 세 직선은 그 중심을 이상점으로 함께 갖는다.
   - (iii) $P$, $Q$, $R$가 쌍곡 직선 $K$의 한 등거리곡선에 들고, 세 직선은 모두 $K$와 수직이다.
3. (**둘로 판정하기**) $B_P$, $B_Q$, $B_R$ 가운데 어느 둘을 잡든, (i)은 그 둘이 만나는 것과, (ii)는 그 둘이 이상점을 함께 갖는 것과, (iii)은 그 둘의 공통수선이 있는 것과 같은 말이다.
4. (**외접원이 없는 삼각형**) 세로가 아닌 유클리드 직선 위에 있는 $\mathfrak{H}$의 서로 다른 세 점은 쌍곡 삼각형을 이루고, 그 외접원은 없다. 유클리드 직선이 수평이면 (2)의 (ii)이고, 수평이 아니면 (iii)이다.
5. (곡선 위의 세 점) 쌍곡원, 호로사이클, 등거리곡선 위의 서로 다른 세 점은 언제나 쌍곡 삼각형을 이룬다.
:::

:::english
Hyperbolic circles, hyperbolic lines and ideal points, perpendicular bisectors, hyperbolic triangles $PQR$, perpendicular lines, horocycles, equidistant curves and round sets are those of their entries.

**Circumscribed circle.** A hyperbolic circle containing all three vertices of a hyperbolic triangle $PQR$ is called a **circumscribed circle** of $PQR$, and its centre is called the **circumcenter**.

For a hyperbolic triangle $PQR$, let $B_P$, $B_Q$, $B_R$ be the perpendicular bisectors of $Q$ and $R$, of $R$ and $P$, and of $P$ and $Q$, respectively.

The following hold.

1. (**The curve through the vertices**) There is exactly one round set containing $P$, $Q$ and $R$, and it is exactly one of a hyperbolic circle, a horocycle and an equidistant curve. Hence there is at most one circumscribed circle.
2. (**The three perpendicular bisectors**) $B_P$, $B_Q$, $B_R$ are pairwise distinct, and exactly one of the following holds.
   - (i) $PQR$ has a circumscribed circle, and the three lines meet at the circumcenter.
   - (ii) $P$, $Q$, $R$ lie on one horocycle, and the three lines share its centre as an ideal point.
   - (iii) $P$, $Q$, $R$ lie on one equidistant curve of a hyperbolic line $K$, and the three lines are all perpendicular to $K$.
3. (**Two of them decide**) For any two of $B_P$, $B_Q$, $B_R$, (i) is equivalent to those two meeting, (ii) to those two sharing an ideal point, and (iii) to those two having a common perpendicular.
4. (**Triangles without a circumscribed circle**) Three distinct points of $\mathfrak{H}$ on a Euclidean line that is not vertical form a hyperbolic triangle, and it has no circumscribed circle. If the Euclidean line is horizontal, (ii) of (2) holds; if it is not horizontal, (iii) holds.
5. (Three points on a curve) Three distinct points on a hyperbolic circle, on a horocycle or on an equidistant curve always form a hyperbolic triangle.
:::

## 직관

세 점에서 같은 거리에 있는 점을 찾으려면 두 수직이등분선이 만나는 곳을 찾으면 됩니다. 유클리드 평면에서는 한 직선에 있지 않은 세 점의 두 수직이등분선이 반드시 만납니다. 여기서는 서로 다른 두 직선이 만나지 않고 지나갈 여지가 있어서, 세 점이 직선에서 조금만 벗어나 있으면 두 수직이등분선이 만나지 않는 일이 생깁니다.

만나지 않을 때에도 세 직선은 제멋대로 놓이지 않습니다. 중심이 될 점이 $\mathfrak{H}$ 안에 있으면 세 직선이 거기를 지나고, 이상점까지 밀려나면 세 직선이 그 이상점을 향하며, 더 멀리 사라지면 세 직선이 한 직선에 나란히 수직으로 섭니다.

## 증명

:::idea
세 점을 지나는 둥근 집합의 계수를 $(A, B, E, C)$라 하면, $(A, B, C)$와 세 수직이등분선의 계수 사이의 짝이 모두 $0$이다. $B^2 - 4AC$의 부호에 따라 이 등식이 중심을 지난다, 이상점을 갖는다, 수직이다로 읽힌다.
:::

:::hint
$P = p_1 + ip_2$가 둥근 집합의 점이면 $\dfrac{A|P|^2 + Bp_1 + C}{p_2} = -E$이다. $Q$에 대해서도 같은 식을 쓰고 빼 보라.
:::

:::proof
"둥근 (2)"는 [[hyperbolic-cycles|원과 호로사이클과 등거리곡선]], "반사 (5)"는 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], "위치 (1)"은 [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 번호이다.

**1의 증명.** $P$, $Q$, $R$는 서로 다르므로(둘이 같으면 셋을 지나는 쌍곡 직선이 있다) 둥근 (2)에 의해 셋을 지나는 둥근 집합 $S$가 정확히 하나 있다. $S$는 쌍곡 직선이 아니므로 둥근 (1)과 (3)에 의해 나머지 세 종류 가운데 정확히 하나이다. 외접원은 둥근 집합이므로 있으면 $S$이다.

**2의 증명.** $B_Q = B_R$이면 반사 (5)에 의해 $R = \operatorname{Ref}_{B_Q}(P) = \operatorname{Ref}_{B_R}(P) = Q$가 되어 어긋난다. 다른 두 쌍도 같다.

$S$의 계수를 $(A, B, E, C)$, $\Delta = B^2 - 4AC$라 하자. $P = p_1 + ip_2$, $Q = q_1 + iq_2$라 하면 $S$의 식에서
$$
\begin{aligned}
&\frac{A|P|^2 + Bp_1 + C}{p_2} \\
&\quad = -E = \frac{A|Q|^2 + Bq_1 + C}{q_2}
\end{aligned}
$$
이다. 반사 (5)의 $B_R$의 계수를 $(a, b, c)$라 하면 두 끝의 차는 $Ac - \tfrac{1}{2}Bb + Ca = 0$이고, 곧
$$
Bb - 2Ac - 2Ca = 0
$$
이다. 이것을 **짝의 식**이라 부르자. 계수를 실수배해도 짝의 식은 그대로 성립하고, $B_P$와 $B_Q$의 계수에 대해서도 같다.

*$\Delta < 0$일 때.* $S$는 쌍곡원이고 외접원이다. 외심은 세 꼭짓점에서 같은 거리에 있으므로 반사 (5)에 의해 세 직선에 모두 든다. (i)이다.

*$\Delta = 0$일 때.* $S$는 호로사이클이다. $S$의 중심이 $\jmath(t)$이면 [[horocycle|호로사이클]]의 (1)과 둥근 (3)에 의해 $(A, B, C)$는 $(1, -2t, t^2)$의 $0$이 아닌 실수배이고, 짝의 식은 $-2(at^2 + bt + c) = 0$이 된다. 중심이 $[1 : 0]$이면 $(A, B, C)$는 $(0, 0, 1)$의 실수배이고 짝의 식은 $a = 0$이 된다. 두 경우 모두 $S$의 중심이 계수가 $(a, b, c)$인 쌍곡 직선의 이상점이라는 말이다. (ii)이다.

*$\Delta > 0$일 때.* $S$는 쌍곡 직선이 아니므로 계수가 $(A, B, C)$인 쌍곡 직선 $K$의 등거리곡선이다. $n = \tfrac{1}{\sqrt{\Delta}}(A, B, C)$와 $B_R$의 정규화된 계수 $m$에 대하여 짝의 식은 $\langle n, m \rangle = 0$이라는 말이다. $K = B_R$이면 $m$은 $n$이거나 $-n$이고 짝이 $1$이거나 $-1$이므로([[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (1), (7)) $K \ne B_R$이다. [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (4)에 의해 $K$와 $B_R$는 수직이다. 다른 두 직선도 그렇다. (iii)이다.

$S$의 종류가 하나이므로 셋 가운데 하나만 성립한다.

**3의 증명.** (2)에서 고른 둘은 서로 다른 두 직선이다. (i)이면 그 둘이 만나고, (ii)이면 이상점을 함께 갖고, (iii)이면 $K$가 공통수선이다. 위치 (1)과 (5)에 의해 이 세 결론은 그 가운데 하나만 성립할 수 있고, (i), (ii), (iii) 가운데 하나는 성립하므로 거꾸로도 성립한다.

**4의 증명.** 세로가 아닌 유클리드 직선은 실수 $\mu$, $\nu$에 대한 $\operatorname{Im} z = \mu\operatorname{Re} z + \nu$이다. 계수를 $(0, \mu, -1, \nu)$로 쓰자. 이 직선에 $\mathfrak{H}$의 점이 있으므로 $\mu$와 $\nu$가 모두 $0$일 수는 없고, 서로 다른 세 점을 지나므로 이것은 둥근 집합의 계수이다. $\Delta = \mu^2$이고 $E = -1 \ne 0$이므로 둥근 (1)에 의해 $\mu = 0$이면 호로사이클, $\mu \ne 0$이면 등거리곡선이다. 둥근 (3)에 의해 세 점을 모두 지나는 쌍곡 직선은 없으므로 세 점은 쌍곡 삼각형을 이룬다. (1)에 의해 외접원은 없고, (2)의 증명에 의해 차례로 (ii)와 (iii)이다.

**5의 증명.** 둥근 (3)에 의해 이 곡선들은 쌍곡 직선과 많아야 두 점에서 만난다. 따라서 세 점을 모두 지나는 쌍곡 직선은 없다.
:::

## 예시와 반례

:::example[꼭짓점 하나를 허수축에서 옮겨 본 세 삼각형]
$Q = 1 + i$, $R = -1 + i$로 두고, 먼저 $P = 2i$라 합시다. 셋을 지나는 유클리드 원은 $|z - i| = 1$인데, 이것은 실수축에 접하므로 호로사이클입니다. $P$를 $\tfrac{3}{2}i$로 바꾸어 봅시다. 원 $|z - iY|^2 = D$에 넣으면 $1 + (1 - Y)^2 = (\tfrac{3}{2} - Y)^2$에서 $Y = \tfrac{1}{4}$이고, $D = \tfrac{25}{16} > Y^2$이므로 등거리곡선입니다. $P$를 $3i$로 바꾸면 $1 + (1 - Y)^2 = (3 - Y)^2$에서 $Y = \tfrac{7}{4}$, $D = \tfrac{25}{16} < Y^2$이므로 외접원이 있습니다. 외심은 $i\sqrt{Y^2 - D} = i\sqrt{\tfrac{3}{2}}$입니다.
:::

:::example[세 수직이등분선이 모두 세로인 경우]
$-1 + i$, $i$, $1 + i$는 $\operatorname{Im} z = 1$ 위에 있습니다. 세 수직이등분선은 $\operatorname{Re} z = \tfrac{1}{2}$, $\operatorname{Re} z = 0$, $\operatorname{Re} z = -\tfrac{1}{2}$이고 이상점 $[1 : 0]$을 함께 갖습니다. 어느 둘도 만나지 않으므로 세 점에서 같은 거리에 있는 점은 없습니다.
:::

:::counterexample[세 점이 한 원 위에 보이지만 외접원이 없는 경우]
$2i$, $1 + i$, $-1 + i$는 유클리드 원 $|z - i| = 1$ 위에 있습니다. 그러나 이 유클리드 원 전체가 $\mathfrak{H}$에 들지는 않으므로 쌍곡원이 아니고, 이 삼각형의 외접원은 없습니다.
:::

## 확인 질문

:::check[$i$, $1 + 2i$, $2 + 3i$를 꼭짓점으로 하는 삼각형의 세 수직이등분선은 어떤 직선에 모두 수직인가?]
세 점은 $\operatorname{Im} z = \operatorname{Re} z + 1$ 위에 있고, 계수 $(0, 1, -1, 1)$에서 $K$는 계수가 $(0, 1, 1)$인 $\operatorname{Re} z = -1$입니다. 실제로 $i$와 $1 + 2i$의 수직이등분선은 계수가 $(\tfrac{1}{2}, 1, -\tfrac{3}{2})$, 곧 $|z + 1| = 2$이고 중심이 $-1$이므로 $\operatorname{Re} z = -1$과 수직입니다.
:::

:::check[세 변의 길이가 같은 쌍곡 삼각형에는 언제나 외접원이 있는가?]
있습니다. $d_{\mathfrak{H}}(P, Q) = d_{\mathfrak{H}}(P, R)$이므로 $P \in B_P$입니다. $\operatorname{Ref}_{B_P}$는 $P$를 고정하고 $Q$와 $R$를 맞바꾸며, 마찬가지로 $\operatorname{Ref}_{B_Q}$는 $Q$를 고정하고 $R$와 $P$를 맞바꿉니다. 둘의 합성은 세 꼭짓점을 한 칸씩 돌리므로 세 번 되풀이하면 항등함수입니다. (2)의 (ii)나 (iii)이면 이 합성은 포물형이거나 쌍곡형이고([[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (4)), 그 위수는 무한합니다([[elliptic-and-parabolic-isometries|타원형과 포물형 등거리사상]]의 (7), [[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (5)). 이것은 어긋납니다. 따라서 (i)입니다.
:::
