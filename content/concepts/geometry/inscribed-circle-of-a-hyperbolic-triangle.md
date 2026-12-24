---
title: 쌍곡 삼각형의 내접원
title_en: The Inscribed Circle of a Hyperbolic Triangle
aliases: [내접원, 내심, 쌍곡 삼각형의 안, inscribed circle, incenter, inradius of a hyperbolic triangle]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 삼각형의 안에서 세 변의 직선까지의 거리가 같은 점은 정확히 하나이고, 그 점을 중심으로 세 변에 한 점씩에서 닿는 쌍곡원이 있다. 이 내접원의 반지름은 어떤 삼각형에서도 3 의 자연로그의 절반보다 작고, 이보다 작은 수로는 바꿀 수 없다는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, upper-bound-and-supremum, natural-logarithm, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-right-triangle, hyperbolic-triangle-examples, sides-of-a-hyperbolic-line, perpendicular-to-a-hyperbolic-line]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, B Inradius of h-triangle, 13.6 Theorem, p.105; 17 Projective model, B The projective model, 17.10 Exercise, p.144; 17.10 의 풀이, p.191"
    checked: original
    note: "출처는 모든 쌍곡 삼각형의 내접원의 반지름이 ½ ln 3 보다 작다는 것을 증명한다. (3)의 첫 문장이다. 출처는 내심에서 두 꼭짓점을 보는 각 가운데 하나가 2π/3 이상이라는 것과 평행각의 식을 쓴다. 이 항목은 내심에 모이는 여섯 직각삼각형의 각을 쓰고, 세 각이 같은 삼각형의 반지름도 구해 상계를 더 줄일 수 없다는 것까지 증명한다. 17.10 은 이상 삼각형의 내접원의 반지름을 구하는 문제이고, 풀이는 φ = π/3 인 평행각의 식을 쓰므로 그 값이 이 상계 ½ ln 3 이다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, E The equidistant property, 8.15 Proposition, p.62–63; F The incenter, 8.16 Theorem, p.63–64"
    checked: original
    note: "출처는 평행선 공리를 쓰지 않고 각의 이등분선이 두 직선에서 같은 거리에 있는 점의 집합이라는 것과 세 이등분선이 한 점에서 만난다는 것을 증명한다. (1)과 (2)의 내용이다. 이 항목은 두 직선에서 같은 거리에 있다는 조건을 계수의 차가 정하는 쌍곡 직선으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡원은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 각은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형 $PQR$와 그 각 $\alpha$, $\beta$, $\gamma$(차례로 꼭짓점 $P$, $Q$, $R$의 각)는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 직선의 두 쪽은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 수선의 발은 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 것이다. $\operatorname{dist}(z, L)$은 쌍곡 거리를 준 $\mathfrak{H}$에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

$PQR$가 쌍곡 삼각형일 때 $Q$와 $R$, $R$와 $P$, $P$와 $Q$를 지나는 쌍곡 직선을 차례로 $L_P$, $L_Q$, $L_R$로 쓴다. $\mathfrak{H}$의 점 $z$가 $PQR$의 **안**(interior)에 있다는 것은 $z$가 $L_P$에 대하여 $P$와, $L_Q$에 대하여 $Q$와, $L_R$에 대하여 $R$와 같은 쪽에 있다는 뜻이다.

다음이 성립한다. 아래에서 $PQR$는 쌍곡 삼각형이다.

1. (**내심**) $PQR$의 안에 있고
   $$
   \begin{aligned}
   \operatorname{dist}(I, L_P) &= \operatorname{dist}(I, L_Q) \\
   &= \operatorname{dist}(I, L_R)
   \end{aligned}
   $$
   인 점 $I$가 정확히 하나 있다. $I$를 $PQR$의 **내심**(incenter)이라 하고, 이 거리를 $r$라 하면 $r > 0$이다. 중심이 $I$이고 반지름이 $r$인 쌍곡원을 $PQR$의 **내접원**(inscribed circle)이라 한다.
2. (**세 변에 닿는다**) $I$에서 $L_P$에 그은 수선의 발은 $[Q, R]_{\mathfrak{H}}$의 점이고 $Q$도 $R$도 아니다. 내접원은 $L_P$와 이 점에서만 만나고, 내접원의 다른 점은 모두 $L_P$에 대하여 $P$와 같은 쪽에 있다. $L_Q$와 $[R, P]_{\mathfrak{H}}$, $L_R$와 $[P, Q]_{\mathfrak{H}}$에 대해서도 같다. 또
   $$
   \angle_P(I, Q) = \angle_P(I, R) = \frac{\alpha}{2}
   $$
   이고 $Q$, $R$에서도 같다.
3. (**반지름의 상계**) 내접원의 반지름 $r$는
   $$
   \begin{aligned}
   r &< \frac{1}{2}\ln 3, \\
   \cosh r &< \frac{2}{\sqrt{3}}
   \end{aligned}
   $$
   를 만족한다. $\tfrac{1}{2}\ln 3$보다 작은 어떤 실수도 모든 쌍곡 삼각형의 내접원의 반지름의 상계가 아니다.
4. (**세 각이 같을 때**) $\alpha = \beta = \gamma$이면
   $$
   \cosh r = \frac{2}{\sqrt{3}}\cos\frac{\alpha}{2}
   $$
   이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic circles, lines, segments and angles, hyperbolic triangles $PQR$ with angles $\alpha$, $\beta$, $\gamma$ at $P$, $Q$, $R$ respectively, the two sides of a line and feet of perpendiculars are those of their entries. $\operatorname{dist}(z, L)$ is the distance from a point to a set in $\mathfrak{H}$ with the hyperbolic distance.

For a hyperbolic triangle $PQR$, let $L_P$, $L_Q$, $L_R$ be the hyperbolic lines through $Q$ and $R$, through $R$ and $P$, and through $P$ and $Q$, respectively. A point $z$ of $\mathfrak{H}$ is in the **interior** of $PQR$ if it is on the same side of $L_P$ as $P$, on the same side of $L_Q$ as $Q$, and on the same side of $L_R$ as $R$.

The following hold. Below, $PQR$ is a hyperbolic triangle.

1. (**Incenter**) There is exactly one point $I$ in the interior of $PQR$ with
   $$
   \begin{aligned}
   \operatorname{dist}(I, L_P) &= \operatorname{dist}(I, L_Q) \\
   &= \operatorname{dist}(I, L_R).
   \end{aligned}
   $$
   It is called the **incenter** of $PQR$; writing $r$ for this distance, we have $r > 0$. The hyperbolic circle with centre $I$ and radius $r$ is called the **inscribed circle** of $PQR$.
2. (**It touches the three sides**) The foot of the perpendicular from $I$ to $L_P$ is a point of $[Q, R]_{\mathfrak{H}}$ other than $Q$ and $R$. The inscribed circle meets $L_P$ only at this point, and all its other points are on the same side of $L_P$ as $P$. The same holds for $L_Q$ and $[R, P]_{\mathfrak{H}}$, and for $L_R$ and $[P, Q]_{\mathfrak{H}}$. Moreover
   $$
   \angle_P(I, Q) = \angle_P(I, R) = \frac{\alpha}{2},
   $$
   and likewise at $Q$ and $R$.
3. (**A bound for the radius**) The radius $r$ of the inscribed circle satisfies
   $$
   \begin{aligned}
   r &< \frac{1}{2}\ln 3, \\
   \cosh r &< \frac{2}{\sqrt{3}}.
   \end{aligned}
   $$
   No real number less than $\tfrac{1}{2}\ln 3$ is an upper bound for the radii of the inscribed circles of all hyperbolic triangles.
4. (**Equal angles**) If $\alpha = \beta = \gamma$, then
   $$
   \cosh r = \frac{2}{\sqrt{3}}\cos\frac{\alpha}{2}.
   $$
:::

## 직관

유클리드 평면에서는 삼각형을 크게 하면 내접원도 얼마든지 커집니다. 여기서는 삼각형의 변을 아무리 늘여도 내접원의 반지름이 $\tfrac{1}{2}\ln 3$, 약 $0.5493$에 이르지 못합니다. 꼭짓점이 멀어질수록 각이 $0$에 가까워지고 삼각형은 가운데만 남긴 가느다란 세 갈래처럼 됩니다. 꼭짓점을 더 멀리 보내도 가운데의 자리는 거의 넓어지지 않습니다.

반지름의 상계는 내심에서 읽을 수 있습니다. 내심에서 세 꼭짓점과 세 발로 뻗은 여섯 선분은 내심 둘레를 여섯 각으로 나눕니다. 여섯 각의 합이 $2\pi$이므로 적어도 하나는 $\pi/3$ 이상이고, 한 직각삼각형에서 이 각이 크면 그 옆의 변 $r$가 짧아야 합니다.

## 증명

:::idea
$L_P$, $L_Q$, $L_R$의 정규화된 계수를 부호까지 맞추어 고르면, 안에 있는 점에서 직선까지의 거리의 쌍곡사인이 세 함수의 값 그대로이다. 두 함수의 값이 같은 점의 집합은 꼭짓점 하나를 지나는 쌍곡 직선이므로, 내심은 그런 두 직선의 교점이다. 교점이 있다는 것은 부호로 보인다.
:::

:::hint
두 정규화된 계수의 차 $n_2 - n_3$도 어떤 쌍곡 직선의 계수인가? $\langle n_2, n_3 \rangle$을 $P$에서의 각으로 적어 보라.
:::

:::hint
$P$와 내심 $I$, $L_R$에 내린 발 $F$로 된 직각삼각형에서 $\cosh r$를 두 예각으로 적어 보라.
:::

:::proof
"두 쪽 (3)"은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "각 (7)"은 [[hyperbolic-angle|쌍곡 각]], "수선 (2)"는 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]], "직각삼각형 (3)"은 [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 번호이다.

**부호를 맞춘 계수.** 두 쪽 (1)에 의해 정규화된 계수 $n_1$, $n_2$, $n_3$을 $L_P = L_{n_1}$, $L_Q = L_{n_2}$, $L_R = L_{n_3}$이고 $f_{n_1}(P) > 0$, $f_{n_2}(Q) > 0$, $f_{n_3}(R) > 0$이 되게 고를 수 있다. $f_{n_j}$를 $f_j$로 쓰자. $P \notin L_P$, $Q \notin L_Q$, $R \notin L_R$이고 나머지 여섯 경우의 값은 $0$이다. $z$가 $PQR$의 안에 있는 것은 $f_1(z)$, $f_2(z)$, $f_3(z)$가 모두 양수인 것과 같은 말이다.

**계수의 차.** $L_Q$와 $L_R$는 $P$에서 만난다. $\{u \in L_Q : f_3(u) \ge 0\}$은 $P$에서 $R$를 향한 반직선이고 $\{u \in L_R : f_2(u) \ge 0\}$은 $P$에서 $Q$를 향한 반직선이므로, 두 쪽 (7)의 (ii)에 의해 $\alpha = \arccos(-\langle n_2, n_3 \rangle)$이고 $\langle n_2, n_3 \rangle = -\cos\alpha$이다. $n_2 - n_3 = (a, b, c)$로 쓰면
$$
\begin{aligned}
b^2 - 4ac &= \langle n_2, n_2 \rangle + \langle n_3, n_3 \rangle \\
&\quad - 2\langle n_2, n_3 \rangle \\
&= 2 + 2\cos\alpha > 0
\end{aligned}
$$
이다($\alpha < \pi$). 따라서 $M_P = \{z \in \mathfrak{H} : f_2(z) = f_3(z)\}$는 쌍곡 직선이고, 그 두 쪽은 $f_2 - f_3$의 부호로 갈린다. 마찬가지로 $M_R = \{z \in \mathfrak{H} : f_1(z) = f_2(z)\}$도 그렇다. $P \in M_P$이고, $f_1(P) > 0 = f_2(P)$이므로 $P \notin M_R$이다. 특히 $M_P \ne M_R$이다.

**1의 증명.** *있다.* $f_2 - f_3$은 $Q$에서 $f_2(Q) > 0$, $R$에서 $-f_3(R) < 0$이다. 두 쪽 (3)의 (ii)에 의해 $[Q, R]_{\mathfrak{H}}$는 $M_P$와 한 점 $T$에서 만나고, $T$는 $Q$도 $R$도 아니다. $f_2(R) = 0$이고 $f_2(Q) > 0$이므로 두 쪽 (3)의 (i)에 의해 $f_2(T) > 0$이고, $T \in M_P$이므로 $f_3(T) = f_2(T) > 0$이다. $f_1(T) = 0$이므로 $f_1 - f_2$는 $P$에서 $f_1(P) > 0$, $T$에서 $-f_2(T) < 0$이다. 따라서 $[P, T]_{\mathfrak{H}}$는 $M_R$와 한 점 $I$에서 만나고, $I$는 $P$도 $T$도 아니다. $P$, $T \in M_P$이므로 $I \in M_P$이다. 그러므로 $f_1(I) = f_2(I) = f_3(I)$이다. $f_2(P) = 0$이고 $f_2(T) > 0$이며 $I \ne P$이므로, 다시 두 쪽 (3)의 (i)에 의해 $f_2(I) > 0$이다. 곧 $I$는 $PQR$의 안에 있고, 두 쪽 (5)에 의해 세 거리의 쌍곡사인은 모두 $f_1(I) > 0$이다.

*하나뿐이다.* 안에 있고 세 거리가 같은 점에서는 세 함수의 값이 양수이고 절댓값이 같으므로 서로 같다. 그 점은 $M_P \cap M_R$에 든다. 서로 다른 두 쌍곡 직선은 많아야 한 점에서 만난다([[hyperbolic-line|쌍곡 직선]]의 (4)).

**2의 증명.** *각.* $\theta = \angle_P(I, Q)$, $\theta' = \angle_P(I, R)$로 두자. 위에서 $T \in [Q, R]_{\mathfrak{H}}$이고 $P$에서 $I$를 향한 반직선은 $T$를 향한 반직선과 같으므로, 각 (7)에 의해 $\theta + \theta' = \alpha$이다. $I$는 $L_Q$와 $L_R$에 들지 않으므로 $0 < \theta < \pi$이고 $0 < \theta' < \pi$이다. $F$를 $I$에서 $L_R$에 그은 수선의 발, $d = d_{\mathfrak{H}}(P, I)$라 하자. $F = P$이면 $\theta = \pi/2$이고 $r = d$이므로 $\sin\theta = 1 = \sinh r/\sinh d$이다. $F \ne P$이면 $PIF$는 $F$에서 직각인 쌍곡 직각삼각형이고 직각삼각형 (2)에 의해 $\sin\angle_P(I, F) = \sinh r/\sinh d$이다. $\angle_P(I, F)$는 $\theta$이거나 $\pi - \theta$이므로(각 (1), (7)) $\sin\theta$도 같은 값이다. $L_Q$에 대해서도 같은 계산을 하면
$$
\sin\theta = \frac{\sinh r}{\sinh d} = \sin\theta'
$$
이다. $0 < \theta + \theta' = \alpha < \pi$이므로
$$
\begin{aligned}
0 &= \sin\theta - \sin\theta' \\
&= 2\cos\frac{\theta + \theta'}{2}\sin\frac{\theta - \theta'}{2}
\end{aligned}
$$
에서([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)) 코사인은 양수이고, $\left|\tfrac{\theta - \theta'}{2}\right| < \tfrac{\pi}{2}$이므로 $\theta = \theta'$이다. 따라서 둘 다 $\alpha/2$이다. (1)에 의해 $I$는 꼭짓점의 순서와 무관하므로 $Q$와 $R$에서도 같다.

*발.* $\angle_P(I, Q) = \alpha/2 < \pi/2$이고 $\angle_Q(I, P) = \beta/2 < \pi/2$이므로 수선 (6)에 의해 $F$는 $[P, Q]_{\mathfrak{H}}$의 점이고 $P$도 $Q$도 아니다. 수선 (2)에 의해 $L_R$의 점 가운데 $I$와의 거리가 $r$인 것은 $F$뿐이다. $d_{\mathfrak{H}}(I, z) = r$이고 $z \ne F$라 하자. $z \notin L_R$이다. $z$가 $L_R$에 대하여 $I$와 다른 쪽에 있으면 $[I, z]_{\mathfrak{H}}$는 $L_R$와 $z$가 아닌 점 $w$에서 만나고, $d_{\mathfrak{H}}(I, w) < d_{\mathfrak{H}}(I, z) = r$가 되어 $\operatorname{dist}(I, L_R) = r$에 어긋난다. 그러므로 $z$는 $I$와 같은 쪽, 곧 $R$와 같은 쪽에 있다. 다른 두 변에서도 같다.

**내심 둘레의 각.** $I$에서 $L_P$, $L_Q$, $L_R$에 그은 수선의 발을 $F_1$, $F_2$, $F_3$이라 하자. 앞의 $F$는 $F_3$이다. $PIF_3$은 $F_3$에서 직각이고 $P$에서의 각이 $\alpha/2$인 쌍곡 직각삼각형이며 $r$는 이 각의 맞은편 변의 길이이다. 직각삼각형 (3)과 (4)에 의해 $\psi = \angle_I(P, F_3)$은 $0 < \psi < \pi/2$이고
$$
\cosh r = \frac{\cos(\alpha/2)}{\sin\psi}
$$
이다. $PIF_2$에서 얻는 $\angle_I(P, F_2)$도 같은 식을 만족하고 둘 다 $\pi/2$보다 작으므로 $\psi$와 같다. 이 각을 $\psi_P$라 하고, $\psi_Q$, $\psi_R$도 같은 방법으로 정한다. $F_3 \in [P, Q]_{\mathfrak{H}}$이므로 각 (7)에 의해 $\angle_I(P, Q) = \psi_P + \psi_Q$이고, 마찬가지로 $\angle_I(Q, R) = \psi_Q + \psi_R$, $\angle_I(R, P) = \psi_R + \psi_P$이다.

$I \in [P, T]_{\mathfrak{H}}$이고 $I$는 $P$도 $T$도 아니므로 각 (7)의 둘째 부분에 의해
$$
\begin{aligned}
\angle_I(P, Q) + \angle_I(Q, T) &= \pi, \\
\angle_I(P, R) + \angle_I(R, T) &= \pi
\end{aligned}
$$
이고, $T \in [Q, R]_{\mathfrak{H}}$이고 $T \ne I$이므로 $\angle_I(Q, T) + \angle_I(T, R) = \angle_I(Q, R)$이다. 두 식을 더하고 셋째 식을 쓰면
$$
\begin{aligned}
&\angle_I(P, Q) + \angle_I(Q, R) \\
&\quad + \angle_I(R, P) = 2\pi
\end{aligned}
$$
이다. 따라서 $\psi_P + \psi_Q + \psi_R = \pi$이다.

**3의 상계의 증명.** 세 수의 합이 $\pi$이므로 그 가운데 하나는 $\pi/3$ 이상이다. 그것이 $\psi_P$라 하자. $\pi/3 \le \psi_P < \pi/2$이고 $\sin$은 $[0, \pi/2]$에서 순증가이므로($\sin x = \sqrt{1 - (\cos x)^2}$이고 $\cos$는 $0$ 이상이며 순감소이다) $\sin\psi_P \ge \sqrt{3}/2$이다. $0 < \alpha/2 < \pi/2$에서 $\cos(\alpha/2) < 1$이므로
$$
\cosh r = \frac{\cos(\alpha/2)}{\sin\psi_P} < \frac{2}{\sqrt{3}}
$$
이다. $\psi_Q$나 $\psi_R$이면 $\beta$나 $\gamma$로 같은 계산을 한다. $\exp(\tfrac{1}{2}\ln 3) = \sqrt{3}$이므로
$$
\begin{aligned}
\cosh\Bigl(\frac{1}{2}\ln 3\Bigr) &= \frac{1}{2}\Bigl(\sqrt{3} + \frac{1}{\sqrt{3}}\Bigr) \\
&= \frac{2}{\sqrt{3}}
\end{aligned}
$$
이고, $\cosh$는 $0$ 이상에서 순증가이므로 $r < \tfrac{1}{2}\ln 3$이다.

**4의 증명.** $\alpha = \beta = \gamma$이면 $\sin\psi_P$, $\sin\psi_Q$, $\sin\psi_R$가 모두 $\cos(\alpha/2)/\cosh r$이고 세 각이 모두 $\pi/2$보다 작으므로 세 각은 같다. 합이 $\pi$이므로 모두 $\pi/3$이고, $\sin(\pi/3) = \sqrt{3}/2$를 넣으면 식이 나온다.

**3의 나머지의 증명.** $0 \le r_0 < \tfrac{1}{2}\ln 3$이라 하자. $\tfrac{\sqrt{3}}{2}\cosh r_0 < 1$이다. $\cos$는 $[0, \pi]$에서 순감소이고 $[-1, 1]$로의 전단사이므로 $0 < \alpha < \pi/3$이고 $\cos(\alpha/2) > \tfrac{\sqrt{3}}{2}\cosh r_0$인 $\alpha$가 있다. [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (1)에 의해 세 각이 모두 $\alpha$인 쌍곡 삼각형이 있고, (4)에 의해 그 내접원의 반지름은 $r_0$보다 크다. 음수는 상계가 아니다.
:::

## 예시와 반례

:::example[세 각이 모두 45도인 삼각형]
세 각이 모두 $\pi/4$이면 $\cosh r = \tfrac{2}{\sqrt{3}}\cos\tfrac{\pi}{8}$, 약 $1.0668$이고 $r$는 약 $0.3636$입니다. 변의 길이 $a$는 $\cosh a = 1 + \sqrt{2}$로 약 $1.5286$입니다.
:::

:::example[변을 늘여도 거의 자라지 않는 반지름]
세 변의 길이가 모두 $10$이면 $2\sin\tfrac{\alpha}{2}\cosh 5 = 1$이므로 $\sin\tfrac{\alpha}{2}$는 약 $0.00674$입니다. $\cosh r = \tfrac{2}{\sqrt{3}}\cos\tfrac{\alpha}{2}$에서 셈한 $r$는 약 $0.54926$이고 $\tfrac{1}{2}\ln 3$은 약 $0.54931$입니다. 변을 $1000$으로 늘여도 $r$는 이 수를 넘지 못합니다.
:::

:::counterexample[안에 있다는 조건을 뺀 경우]
세 직선에서 같은 거리에 있는 점은 안이 아닌 곳에도 있을 수 있습니다. 세 각이 모두 $1$인 쌍곡 삼각형은 변의 길이가 약 $0.584$입니다. $P$에서 $[Q, R]_{\mathfrak{H}}$의 중점을 지나 조금 더 가면 세 직선까지의 거리가 모두 약 $0.607$인 점이 있습니다. 이 점은 $L_P$에 대하여 $P$와 다른 쪽에 있습니다. (1)의 유일성은 삼각형의 안에서만 말한 것입니다.
:::

## 확인 질문

:::check[내접원의 유클리드 중심은 내심인가?]
일반적으로 아닙니다. 쌍곡원의 중심이 $x + yi$이고 반지름이 $r$이면 유클리드 중심은 $x + iy\cosh r$입니다. $r > 0$이므로 유클리드 중심의 허수부가 내심의 허수부보다 큽니다.
:::

:::check[반지름이 0.6 인 쌍곡원을 세 변 모두에 닿게 안에 품는 쌍곡 삼각형이 있는가?]
없습니다. 그런 쌍곡원의 중심은 삼각형의 안에 있고 세 직선까지의 거리가 모두 $0.6$이므로 내심이고, 그 원은 내접원입니다. $0.6 > \tfrac{1}{2}\ln 3$이므로 (3)에 어긋납니다.
:::
