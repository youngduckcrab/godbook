---
title: 반전으로 푸는 문제들
title_en: Problems Solved by Inversion
aliases: [반전의 응용, 서로 접하는 세 원에 접하는 원, 접점 넷이 한 원 위에 있다, 파푸스의 원들, 반전과 프톨레마이오스 부등식, method of inversion, Pappus chain, four mutually tangent circles]
kind: theorem
field: geometry
msc: ["51M04"]
level: undergrad
summary: "접하는 두 원의 접점을 중심으로 반전하면 두 원이 평행한 두 직선이 된다. 이 방법으로 서로 접하는 세 원에 모두 접하는 원이나 직선이 정확히 둘임을 보이고, 서로 접하는 네 원의 접점 가운데 넷이 한 원이나 한 직선 위에 있음을 보인다. 프톨레마이오스 부등식을 삼각부등식으로 바꾸고, 접하는 두 원 사이에 차례로 접하는 원의 중심과 반지름을 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, mathematical-induction, lines-and-circles-through-points, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, line-and-circle, two-circles, power-of-a-point, ptolemy-theorem, inversion-in-a-circle, inversion-of-lines-and-circles, problem-of-apollonius]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, C The method of inversion, 10.12 Ptolemy's identity, p.77–78, 10.13, 10.14 Exercise, p.78; Hints, p.185"
    checked: original
    note: "10.12 는 한 원이나 한 직선 위에 차례로 놓인 네 점의 등식을 반전으로 증명한다. 원 위의 네 점이 아닌 점을 중심으로 반전해 네 점을 한 직선 위로 옮기고, 교차비가 바뀌지 않는다는 것을 쓴다. (4)는 네 점 가운데 하나를 반전의 중심으로 잡는다. 10.13 은 서로 접하는 네 원의 접점 여섯 가운데 넷이 한 원이나 한 직선 위에 있음을 보이라는 문제로 (3)이고, 힌트는 한 접점을 중심으로 반전해, 평행한 두 직선 위로 간 네 접점이 정사각형의 꼭짓점이 됨을 쓴다. 증명의 길이 같다. 10.14 는 서로 접하는 세 원이 평행한 두 직선에도 접하는 그림의 문제로, 접하는 두 원의 접점에서 반전하면 두 원이 평행한 두 직선이 된다는 것을 힌트로 쓴다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, B Inversive plane and circlines, 10.10 Exercise, p.77; Hints, p.185"
    checked: original
    note: "접하는 두 원을 평행한 두 직선으로 옮기는 반전이 있음을 보이라는 문제이다. 힌트는 접점을 반전의 중심으로 잡는다. (2), (3), (5)의 증명이 모두 여기서 시작한다."
  - ref: baralic-steiner-pappus
    loc: "1 Introduction, p.1; 2 Pappus and Steiner chains, Definition 2.1, Theorem 2.2 의 증명, p.2–3, Lemma 2.3, Proposition 2.4, p.3"
    checked: original
    note: "접하는 두 원에 모두 접하면서 차례로 접하는 원들의 열을 'Pappus chain' 이라 정의하고, Theorem 2.2 의 증명은 두 원의 접점을 중심으로 반전해 평행한 두 직선과 그 사이의 크기가 같은 원들로 옮긴다. (5)의 증명의 길과 같다. p.1 은 세 중심이 한 직선 위에 있는 첫 원에서 시작할 때 n 번째 원의 중심과 그 직선의 거리가 반지름의 n 배('n times of its radius')라고 적는다. (5)에서 첫 원을 0 번으로 세면 j 번째 원의 거리는 반지름의 2j 배, 곧 지름의 j 배이다. Proposition 2.4 는 열의 두 원이 처음 두 원에 닿는 네 점이 한 원 위에 있다는 것이고, 증명은 같은 반전으로 네 점을 직사각형의 꼭짓점으로 옮긴다. 이웃한 두 원이면 (3)의 경우이다. Lemma 2.3 은 열의 이웃한 원의 접점을 모두 지나는 원이 있다는 것으로, 반전한 뒤에는 (1)의 직선 m 이다."
  - ref: schwartz-tabachnikov-steiner
    loc: "1 Introduction, 식 (1)–(3)과 Figure 1, p.1–2"
    checked: original
    note: "서로 접하는 네 원의 부호 있는 곡률 a, b₁, b₂, b₃ 의 관계식을 적고, b₁, b₂, b₃ 이 정해지면 a 에 대한 이차방정식의 두 근이 있다고 적는다. (2)의 두 원에 해당한다. 예 '중심이 0, 3, 4i 이고 반지름이 1, 2, 3 인 세 원'의 두 답도 이 식을 만족한다. 출처는 직선을 곡률이 0 인 원으로 본다. 곡률 1, 1, 4 를 넣으면 두 근이 0 과 12 인데, 근 0 은 반례 '접하는 원 둘 가운데 하나가 직선인 경우'에 해당한다. 이 항목은 곡률을 쓰지 않는다."
  - ref: mathlib4-euclidean-geometry
    loc: "dist_inversion_inversion, mul_dist_le_mul_dist_add_mul_dist, Mathlib/Geometry/Euclidean/Inversion/Basic.lean:155, 178"
    checked: original
    note: "뒤의 정리는 네 점 a, b, c, d 의 프톨레마이오스 부등식이다. a 를 중심으로 반지름 1 인 반전을 하고, b, c, d 의 반전점에 삼각부등식을 쓴 뒤 앞의 정리로 거리를 되돌린다. (4)의 증명과 같은 길이고, (4)는 두 부등식의 차를 등식으로 적어 등호의 경우까지 말한다."
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, 6.12 Ptolemy's inequality, p.47–48; 18 Complex coordinates, C Conjugation and absolute value, 18.2 Exercise, p.148"
    checked: original
    note: "같은 부등식의 다른 두 증명이다. 6.12 는 닮은 삼각형과 삼각부등식으로 증명하고, 18.2 는 복소수의 항등식 u(v − w) + v(w − u) + w(u − v) = 0 과 삼각부등식으로 보이라는 문제이다. (4)에서는 반전점 사이의 거리에 삼각부등식을 쓴다."
  - ref: kurnosenko-apollonius
    loc: "Descartes’ three-circles theorem, 식 (19), p.8; Appendix, p.12"
    checked: original
    note: "둘씩 접하는 세 원에서 곡률이 세 곡률의 합과, 둘씩의 곱의 합의 제곱근의 두 배로 정해지는 두 답을 적는다. (2)의 두 원에 해당한다. p.12 는 접하는 두 원을 접점을 중심으로 반전해 평행한 두 직선으로 옮긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
원과 직선은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 접선과 지름은 [[line-and-circle|직선과 원, 접선]], 두 원이 접한다는 말과 접점은 [[two-circles|두 원의 위치 관계]], $\operatorname{Inv}_{M,R}$은 [[inversion-in-a-circle|원에 대한 반전]]의 것이다. 원과 직선, 두 원이 접한다는 것은 모두 정확히 한 점에서 만난다는 뜻이다.

다음이 성립한다.

1. (**평행한 두 직선에 접하는 원**) $\ell_1$, $\ell_2$가 서로 다른 평행한 두 직선이고, $d$가 두 직선 사이의 거리이며, $e$가 두 직선의 방향인 절댓값 $1$인 복소수라 하자. 그러면 $\ell_1$과 평행한 직선 $m$이 있어, 원이 $\ell_1$과 $\ell_2$에 모두 접하는 것은 정확히 중심이 $m$ 위에 있고 반지름이 $\frac{d}{2}$일 때이다. 중심이 $K$인 그런 원의 두 접점은 $K + \frac{d}{2}ie$와 $K - \frac{d}{2}ie$이고, 그런 원 가운데 이 원에 접하는 것은 중심이 $K + de$인 원과 $K - de$인 원 둘뿐이다.
2. (**서로 접하는 세 원**) 세 원 $\Gamma_1$, $\Gamma_2$, $\Gamma_3$ 가운데 어느 둘도 접하고, 세 접점이 서로 다르다고 하자. 세 원에 모두 접하는 원과 직선은 합해서 정확히 두 개이다.
3. (**접점 넷이 한 원 위에**) 네 원 $\Gamma_1$, $\Gamma_2$, $\Gamma_3$, $\Gamma_4$ 가운데 어느 둘도 접하고, $\Gamma_1$, $\Gamma_2$, $\Gamma_3$의 세 접점이 서로 다르다고 하자. $\Gamma_j$와 $\Gamma_k$의 접점을 $T_{jk}$라 하면, 네 점 $T_{13}$, $T_{23}$, $T_{24}$, $T_{14}$는 서로 다르고, 이 네 점을 모두 지나는 원이나 직선이 있다.
4. (**프톨레마이오스 부등식과 삼각부등식**) $A$, $B$, $C$, $D$가 서로 다른 네 점이고 $R > 0$이며 $B'$, $C'$, $D'$이 $\operatorname{Inv}_{A,R}$에 의한 $B$, $C$, $D$의 반전점이라 하자. $\kappa = \dfrac{|A - B|\,|A - C|\,|A - D|}{R^2}$로 두면
   $$
   \begin{aligned}
   &|A - B|\,|C - D| \\
   &\quad + |B - C|\,|A - D| \\
   &\quad - |A - C|\,|B - D| \\
   &= \kappa\bigl(|B' - C'| \\
   &\qquad + |C' - D'| - |B' - D'|\bigr)
   \end{aligned}
   $$
   이다. 따라서 왼쪽은 $0$ 이상이고, $0$인 것은 정확히 $C'$이 $B'$과 $D'$ 사이에 있을 때이다.
5. (**접하는 두 원 사이에 차례로 접하는 원**) $b$, $c$가 실수이고 $0 < c < b$라 하자. $\alpha$는 $0$과 $c$를, $\beta$는 $0$과 $b$를, $\omega_0$은 $c$와 $b$를 지름의 양 끝으로 하는 원이다. $N$이 자연수이고 $\omega_1, \dots, \omega_N$은 $\alpha$와 $\beta$에 모두 접하고 $0$을 지나지 않는 원이며, $1 \le j \le N$이면 $\omega_{j-1}$과 $\omega_j$가 접하고 $1 \le j < N$이면 $\omega_{j-1} \ne \omega_{j+1}$이라 하자. 그러면 $1$과 $-1$ 가운데 한 수 $\varepsilon$이 있어, $0 \le j \le N$인 모든 정수 $j$에서 $\omega_j$의 중심 $Z_j$와 반지름 $\rho_j$는
   $$
   \begin{gathered}
   p_j = bc + j^2(b - c)^2, \\
   Z_j = \frac{bc}{p_j}\Bigl(\frac{b + c}{2} + \varepsilon j(b - c)i\Bigr), \\
   \rho_j = \frac{bc(b - c)}{2p_j}
   \end{gathered}
   $$
   이다. 따라서 $Z_j$와 실수축의 거리는 $\rho_j$의 $2j$배이다. 거꾸로 $\varepsilon$이 $1$이나 $-1$이면, 이 식으로 정한 원들은 위의 조건을 모두 만족한다.
:::

:::english
For a circle and a line, or for two circles, being tangent means meeting in exactly one point.

1. (**Circles tangent to two parallel lines**) Let $\ell_1 \ne \ell_2$ be parallel lines at distance $d$, and let $e$ be a direction of these lines with $|e| = 1$. There is a line $m$ parallel to $\ell_1$ such that a circle is tangent to both lines exactly when its centre lies on $m$ and its radius is $\frac{d}{2}$. The two points of tangency of such a circle with centre $K$ are $K \pm \frac{d}{2}ie$, and the only circles of this kind tangent to it are those with centres $K + de$ and $K - de$.
2. (**Three mutually tangent circles**) Suppose any two of the circles $\Gamma_1$, $\Gamma_2$, $\Gamma_3$ are tangent and the three points of tangency are distinct. Then there are exactly two circles or lines, counted together, that are tangent to all three.
3. (**Four points of tangency on a circle**) Suppose any two of the circles $\Gamma_1$, $\Gamma_2$, $\Gamma_3$, $\Gamma_4$ are tangent and the three points of tangency of $\Gamma_1$, $\Gamma_2$, $\Gamma_3$ are distinct. Let $T_{jk}$ be the point of tangency of $\Gamma_j$ and $\Gamma_k$. Then $T_{13}$, $T_{23}$, $T_{24}$, $T_{14}$ are distinct, and some circle or line passes through all four.
4. (**Ptolemy's inequality and the triangle inequality**) Let $A$, $B$, $C$, $D$ be four distinct points, $R > 0$, and let $B'$, $C'$, $D'$ be the images of $B$, $C$, $D$ under $\operatorname{Inv}_{A,R}$. With $\kappa = |A - B|\,|A - C|\,|A - D|/R^2$ we have
   $$
   \begin{aligned}
   &|A - B|\,|C - D| \\
   &\quad + |B - C|\,|A - D| \\
   &\quad - |A - C|\,|B - D| \\
   &= \kappa\bigl(|B' - C'| \\
   &\qquad + |C' - D'| - |B' - D'|\bigr).
   \end{aligned}
   $$
   So the left side is at least $0$, and it equals $0$ exactly when $C'$ is between $B'$ and $D'$.
5. (**Successively tangent circles between two tangent circles**) Let $0 < c < b$ be real numbers. Let $\alpha$, $\beta$, $\omega_0$ be the circles having as ends of a diameter $0$ and $c$, $0$ and $b$, $c$ and $b$. Let $N$ be a natural number and let $\omega_1, \dots, \omega_N$ be circles not passing through $0$ and tangent to both $\alpha$ and $\beta$, such that $\omega_{j-1}$ and $\omega_j$ are tangent for $1 \le j \le N$ and $\omega_{j-1} \ne \omega_{j+1}$ for $1 \le j < N$. Then there is $\varepsilon \in \{1, -1\}$ such that for all integers $j$ with $0 \le j \le N$ the centre $Z_j$ and radius $\rho_j$ of $\omega_j$ are given by
   $$
   \begin{gathered}
   p_j = bc + j^2(b - c)^2, \\
   Z_j = \frac{bc}{p_j}\Bigl(\frac{b + c}{2} + \varepsilon j(b - c)i\Bigr), \\
   \rho_j = \frac{bc(b - c)}{2p_j}.
   \end{gathered}
   $$
   So the distance from $Z_j$ to the real axis is $2j$ times $\rho_j$. Conversely, for $\varepsilon = 1$ and for $\varepsilon = -1$ the circles given by these formulas satisfy all the conditions.
:::

## 직관

반전을 쓰는 요령은 하나입니다. 어려운 그림에서 원 여러 개가 함께 지나는 점을 찾아 그 점을 중심으로 반전합니다. 그 점을 지나던 원은 모두 직선이 되므로 그림이 한결 단순해집니다. 단순한 그림에서 답을 읽은 다음, 같은 반전을 한 번 더 해서 처음 그림으로 돌아옵니다.

두 원이 접할 때가 특히 좋습니다. 접점을 중심으로 반전하면 두 원은 평행한 두 직선이 됩니다. 기찻길처럼 놓인 두 직선에 모두 접하는 원은 크기가 다 같고, 두 직선 사이에서 길을 따라 미끄러질 뿐입니다. 그래서 그런 원 하나에 접하는 다른 원은 앞에 하나, 뒤에 하나, 꼭 둘입니다. (2), (3), (5)는 모두 이 그림에서 읽은 것입니다.

(3)의 정사각형도 여기에 있습니다. 기찻길 사이에 크기가 같은 두 원이 나란히 접해 있으면, 두 원이 두 직선에 닿는 네 점은 정사각형의 꼭짓점입니다. 정사각형의 꼭짓점은 한 원 위에 있고, 반전은 원을 원이나 직선으로 옮깁니다.

(4)에서는 네 점 가운데 하나를 반전의 중심으로 잡습니다. 네 점 사이의 여섯 거리로 적은 부등식이 세 점 사이의 삼각부등식으로 바뀝니다. 삼각부등식에서 등호가 성립하는 것은 가운데 점이 선분 위에 있을 때이고, 그 조건을 되돌리면 [[ptolemy-theorem|프톨레마이오스 정리]]의 등호 조건이 됩니다.

## 증명

:::idea
(1)은 중심과 두 직선의 거리를 셈하면 된다. (2)와 (3)은 $\Gamma_1$과 $\Gamma_2$의 접점을, (5)는 $0$을 중심으로 반전해 (1)로 옮긴다. (4)는 반전점 사이의 거리의 식을 넣는다.
:::

:::hint[(2)]
$T_{12}$를 지나면서 $\Gamma_1$에 접하는 원이나 직선은 반전하면 $\Gamma_1$을 반전한 직선과 평행한 직선이 된다. 그런 직선 가운데 원 하나에 접하는 것은 둘뿐이다.
:::

:::hint[(5)]
$R = \sqrt{bc}$로 잡으면 $\omega_0$이 자기 자신으로 간다.
:::

:::proof
아래에서 "도형 (4)" 등은 [[inversion-of-lines-and-circles|반전과 직선, 원]]의 번호이고, "반전한 도형"도 그 항목의 (5)의 것이다. $S$를 반전한 도형을 $S'$으로, 점 $X$의 반전점을 $X'$으로 쓴다. $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], $\operatorname{pw}$는 [[power-of-a-point|점의 원에 대한 방멱]]의 것이다.

**1의 증명.** $\nu = ie$라 하자. $|\nu| = 1$이고 $\operatorname{dot}(\nu, e) = 0$이므로 두 직선은
$$
\begin{aligned}
\ell_1 &= \{Z : \operatorname{dot}(\nu, Z) = k_1\}, \\
\ell_2 &= \{Z : \operatorname{dot}(\nu, Z) = k_2\}
\end{aligned}
$$
꼴이고([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]) $k_1 \ne k_2$이다. 번호를 바꾸어 $k_1 < k_2$라 해도 된다. [[parallel-lines-and-transversals|평행선과 엇각]]의 (4)에 의해 $d = k_2 - k_1$이다. 중심이 $K$이고 반지름이 $r$인 원이 두 직선에 접하는 것은 정확히 $K$와 두 직선의 거리가 모두 $r$일 때이고([[line-and-circle|직선과 원, 접선]]의 (1)), $k = \operatorname{dot}(\nu, K)$로 쓰면 이것은 $|k - k_1| = r = |k - k_2|$라는 말이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)). $k_1 \ne k_2$이므로 이것은 $k = \frac{1}{2}(k_1 + k_2)$이고 $r = \frac{d}{2}$라는 말과 같다. $m = \{Z : \operatorname{dot}(\nu, Z) = \frac{1}{2}(k_1 + k_2)\}$로 두면 첫 주장이다. 접점은 $K$에서 두 직선에 내린 수선의 발이므로 $K - (k - k_1)\nu = K - \frac{d}{2}\nu$와 $K - (k - k_2)\nu = K + \frac{d}{2}\nu$이다(같은 두 항목의 (1)과 (2)).

그런 두 원의 중심이 $K$, $L$이면 반지름이 같으므로, 두 원이 접하는 것은 정확히 $|K - L| = d$일 때이다([[two-circles|두 원의 위치 관계]]의 (1), (2)). $L$은 $m$의 점이므로 $L = K + te$인 실수 $t$가 있고, $|K - L| = |t|$이다. 그러므로 $L = K \pm de$이다.

**2의 증명.** $\Gamma_j$와 $\Gamma_k$의 접점을 $T_{jk}$라 하고, $M = T_{12}$를 중심으로 하는 반전을 하자(반지름은 아무 양수나 된다). $\Gamma_1$과 $\Gamma_2$는 $M$에서 접하므로 도형 (6)의 (ii)에 의해 $\Gamma_1'$과 $\Gamma_2'$은 서로 다른 평행한 두 직선이다. 두 직선 사이의 거리를 $d$, 방향인 절댓값 $1$인 복소수를 $e$라 하자. $\Gamma_3$은 $M$을 지나지 않는다. 지난다면 $M$이 $\Gamma_1$과 $\Gamma_3$이 만나는 점이어서 $T_{13} = M = T_{12}$가 되기 때문이다. 그러므로 $\Gamma_3'$은 원이고, 도형 (6)의 (i)에 의해 $\Gamma_1'$, $\Gamma_2'$에 접한다. $\Gamma_3'$의 중심을 $K$라 하자.

$S$가 세 원에 모두 접하는 원이나 직선이면 $S$는 $M$을 지나지 않음을 보이자. $S$가 $M$을 지난다고 하자. $S$와 $\Gamma_1$은 함께 지나는 점이 하나뿐이므로 $M$에서 접하고, 도형 (6)의 (ii)에 의해 $S'$은 $\Gamma_1'$과 평행하고 $\Gamma_1'$이 아닌 직선이다. 같은 까닭으로 $S' \ne \Gamma_2'$이다. $\Gamma_3$은 $M$을 지나지 않으므로 도형 (6)의 (i)에 의해 $S'$은 $\Gamma_3'$에 접한다. (1)의 증명의 기호로 $S' = \{Z : \operatorname{dot}(\nu, Z) = k'\}$이라 하면 $K$와 $S'$의 거리가 $\frac{d}{2}$이므로 $k' = \operatorname{dot}(\nu, K) \pm \frac{d}{2}$이고, 이것은 $k_1$이거나 $k_2$이다. 그러면 $S'$이 $\Gamma_1'$이거나 $\Gamma_2'$이 되어 어긋난다.

$S$가 $M$을 지나지 않는 원이나 직선이면 $S'$은 원이고, 거꾸로 $S'$이 원이면 $S$는 $M$을 지나지 않는다(도형 (5)). 이때 도형 (6)의 (i)에 의해 $S$가 세 원에 모두 접하는 것은 정확히 원 $S'$이 $\Gamma_1'$, $\Gamma_2'$, $\Gamma_3'$에 모두 접할 때이다. (1)에 의해 그런 $S'$은 중심이 $K + de$, $K - de$이고 반지름이 $\frac{d}{2}$인 두 원뿐이다. 반전한 도형을 다시 반전하면 처음 도형이므로 $S$도 정확히 둘이다.

**3의 증명.** (2)의 증명의 반전과 기호를 그대로 쓴다. $\Gamma_4$는 $\Gamma_1$, $\Gamma_2$, $\Gamma_3$에 모두 접하는 원이므로 $M$을 지나지 않고, $\Gamma_4'$은 중심이 $L = K + de$이거나 $L = K - de$이고 반지름이 $\frac{d}{2}$인 원이다. (1)에 의해 $\Gamma_3'$의 두 접점은 $K \pm \frac{d}{2}ie$, $\Gamma_4'$의 두 접점은 $L \pm \frac{d}{2}ie$이고, 도형 (6)의 (i)에 의해 이 네 점이 $T_{13}$, $T_{23}$, $T_{14}$, $T_{24}$의 반전점이다. 네 점은 서로 다르다. $L - K = \pm de$이므로 네 점과 $\frac{1}{2}(K + L)$의 차는 $\pm\frac{d}{2}e \pm \frac{d}{2}ie$ 꼴이고, 그 절댓값은 모두 $\frac{d}{\sqrt{2}}$이다. 그러므로 네 점은 중심이 $\frac{1}{2}(K + L)$인 한 원 위에 있다. 이 원을 반전한 도형은 원이나 직선이고, 도형 (5)에 의해 네 접점을 지난다.

**4의 증명.** [[inversion-in-a-circle|원에 대한 반전]]의 (3)에 의해
$$
|B' - C'| = \frac{R^2\,|B - C|}{|A - B|\,|A - C|}
$$
이므로 $\kappa|B' - C'| = |B - C|\,|A - D|$이다. 같은 식을 $C$, $D$와 $B$, $D$에 쓰면 $\kappa|C' - D'| = |A - B|\,|C - D|$, $\kappa|B' - D'| = |A - C|\,|B - D|$이다. 더하고 빼면 진술의 등식이다. $\kappa > 0$이므로 뒤의 말은 삼각부등식과 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에서 나온다. $B'$, $C'$, $D'$은 서로 다르므로 $C'$이 선분 $B'D'$에 속한다는 것은 $B'$과 $D'$ 사이에 있다는 말이다.

**5의 증명.** $d = b - c$, $R = \sqrt{bc}$로 두고 $\operatorname{Inv}_{0,R}$로 반전하자. $\alpha$는 중심이 $\frac{c}{2}$이고 $0$을 지나므로 도형 (3)에 의해 $\alpha'$은 $\operatorname{dot}(\frac{c}{2}, Z) = \frac{bc}{2}$, 곧 $\operatorname{Re} Z = b$인 점 $Z$ 전체이다. 같은 셈으로 $\beta'$은 $\operatorname{Re} Z = c$인 점 $Z$ 전체이다. 두 직선은 평행하고 거리가 $d$이며, $i$가 방향이다. (1)의 직선 $m$은 $\operatorname{Re} Z = \frac{1}{2}(b + c)$인 점 전체이다.

$\omega_0$은 중심이 $\frac{1}{2}(b + c)$, 반지름이 $\frac{d}{2}$이고
$$
\begin{aligned}
\operatorname{pw}_{\omega_0}(0) &= \frac{(b + c)^2 - (b - c)^2}{4} \\
&= bc = R^2
\end{aligned}
$$
이므로 도형 (4)의 (i)에 의해 $\omega_0' = \omega_0$이다.

$\Gamma$가 $0$을 지나지 않는 원이면 도형 (6)의 (i)에 의해, $\Gamma$가 $\alpha$, $\beta$에 접하는 것은 정확히 $\Gamma'$이 두 직선에 접할 때이고, (1)에 의해 정확히 $\Gamma'$의 중심이 $m$ 위에 있고 반지름이 $\frac{d}{2}$일 때이다. 또 $0$을 지나지 않는 두 원이 접하는 것은 정확히 반전한 두 원이 접할 때이다. 그러므로 $\omega_j'$의 중심을 $K_j$라 하면 $K_0 = \frac{1}{2}(b + c)$이고, 원들이 조건을 만족하면 (1)에 의해 $1 \le j \le N$에서 $K_j - K_{j-1}$은 $di$이거나 $-di$이다. $\omega_{j-1} \ne \omega_{j+1}$이므로 $K_{j+1} \ne K_{j-1}$이고, 따라서 $K_{j+1} - K_j = K_j - K_{j-1}$이다. $K_1 - K_0 = \varepsilon di$라 하면 [[mathematical-induction|수학적 귀납법]]에 의해 $K_j = \frac{1}{2}(b + c) + \varepsilon jdi$이다. 이때
$$
\begin{aligned}
\operatorname{pw}_{\omega_j'}(0) &= |K_j|^2 - \frac{d^2}{4} \\
&= bc + j^2d^2 = p_j > 0
\end{aligned}
$$
이다. $\omega_j$는 $\omega_j'$을 반전한 원이므로 도형 (4)의 (i)에 의해 중심은 $\frac{bc}{p_j}K_j$, 반지름은 $\frac{bc}{p_j} \cdot \frac{d}{2}$이다. 이것이 진술의 식이고, $|{\operatorname{Im} Z_j}| = \frac{bc}{p_j}jd = 2j\rho_j$이다.

거꾸로 $\varepsilon$을 정하고 $K_j = \frac{1}{2}(b + c) + \varepsilon jdi$를 중심으로 하고 반지름이 $\frac{d}{2}$인 원을 잡으면, 방멱 $p_j$가 $0$이 아니므로 $0$을 지나지 않고, 두 직선에 접하며, 이웃한 둘은 접하고, $K_{j-1} \ne K_{j+1}$이다. 이 원들을 반전한 것이 식으로 정한 원이므로 조건이 모두 성립한다.
:::

## 예시와 반례

:::example[중심이 0, 3, 4i 이고 반지름이 1, 2, 3 인 세 원]
세 중심 사이의 거리가 $3$, $4$, $5$이므로 어느 둘도 바깥에서 접합니다. 접점은 $T_{12} = 1$, $T_{13} = i$, $T_{23} = \frac{9 + 8i}{5}$로 서로 다릅니다.

$1$을 중심으로 반지름 $2$로 반전해 보겠습니다. 첫째 원은 직선 $\operatorname{Re} Z = -1$, 둘째 원은 직선 $\operatorname{Re} Z = 2$가 되고, 셋째 원은 중심이 $\frac{1}{2} + 2i$이고 반지름이 $\frac{3}{2}$인 원이 됩니다. 두 직선 사이의 거리는 $3$이므로 답은 중심이 $\frac{1}{2} + 5i$와 $\frac{1}{2} - i$이고 반지름이 $\frac{3}{2}$인 두 원에서 나옵니다. 되돌리면 앞의 것은 중심이 $\frac{21 + 20i}{23}$이고 반지름이 $\frac{6}{23}$인 원, 뒤의 것은 중심이 $3 + 4i$이고 반지름이 $6$인 원입니다. [[problem-of-apollonius|아폴로니우스 문제]]의 (6)에서 이차방정식으로 구한 두 원과 같습니다.
:::

:::example[같은 세 원과 작은 원의 접점]
앞의 예에서 반지름이 $\frac{6}{23}$인 원을 $\Gamma_4$라 합시다. $1$을 중심으로 반전한 그림에서 네 접점은 $-1 + 2i$, $2 + 2i$, $2 + 5i$, $-1 + 5i$로 옮겨 가고, 한 변의 길이가 $3$인 정사각형의 꼭짓점입니다. 되돌리면
$$
\begin{gathered}
T_{13} = i, \quad T_{23} = \tfrac{9 + 8i}{5}, \\
T_{24} = \tfrac{15 + 10i}{13}, \quad T_{14} = \tfrac{21 + 20i}{29}
\end{gathered}
$$
이고, 네 점은 모두 중심이 $\frac{3 + 7i}{4}$이고 반지름이 $\frac{3\sqrt{2}}{4}$인 원 위에 있습니다.
:::

:::example[지름이 1, 2 인 두 원 사이의 원들]
(5)에서 $c = 1$, $b = 2$로 두고 $\varepsilon = 1$을 고르면 $p_j = 2 + j^2$입니다.
$$
\begin{array}{c|c|c}
j & Z_j & \rho_j \\ \hline
0 & \frac{3}{2} & \frac{1}{2} \\[4pt]
1 & 1 + \frac{2}{3}i & \frac{1}{3} \\[4pt]
2 & \frac{1}{2} + \frac{2}{3}i & \frac{1}{6} \\[4pt]
3 & \frac{3}{11} + \frac{6}{11}i & \frac{1}{11}
\end{array}
$$
허수부를 반지름으로 나누면 차례로 $0$, $2$, $4$, $6$입니다. $j$번째 원의 중심의 높이는 그 원의 지름의 $j$배입니다.
:::

:::counterexample[한 점에서 모두 접하는 세 원]
중심이 $1$, $2$, $3$이고 반지름이 $1$, $2$, $3$인 세 원은 어느 둘도 $0$에서 접합니다. 세 접점이 같으므로 (2)의 가정이 깨집니다. 이때 $k$가 $1$, $2$, $3$이 아닌 양의 실수이면 중심이 $k$이고 반지름이 $k$인 원이 세 원에 모두 접합니다. 접하는 원이 무한히 많습니다.
:::

:::counterexample[접하는 원 둘 가운데 하나가 직선인 경우]
중심이 $i$, $2 + i$이고 반지름이 $1$인 두 원과 중심이 $1 + \frac{i}{4}$이고 반지름이 $\frac{1}{4}$인 원은 서로 접하고 세 접점이 다릅니다. 실수축은 세 원에 $0$, $2$, $1$에서 접합니다. (2)의 둘 가운데 하나가 이 직선이므로, 세 원에 모두 접하는 원은 하나뿐입니다. (2)에서 직선을 빼고 "접하는 원이 정확히 둘"이라고 말할 수는 없습니다.
:::

## 확인 질문

:::check[(4)는 프톨레마이오스 정리의 증명에 기대고 있는가?]
아닙니다. 쓴 것은 반전점 사이의 거리의 식과 삼각부등식입니다. 프톨레마이오스 정리의 부등식은 켤레와 절댓값의 셈으로 증명했으므로, (4)는 서로 다른 네 점의 부등식을 다른 길로 다시 얻은 것입니다. 두 등호 조건은 같은 등식이 성립할 조건이므로 서로 같은 말입니다. 곧 $C'$이 $B'$과 $D'$ 사이에 있는 것은 정확히 네 점이 프톨레마이오스 정리의 (2)의 (iii)과 같이 놓일 때입니다.
:::

:::check[(5)에서 $\omega_{j-1} \ne \omega_{j+1}$이라는 조건은 어디에 쓰이는가?]
중심이 한 방향으로만 나아간다는 데 쓰입니다. 이 조건이 없으면 $\omega_0, \omega_1, \omega_0, \omega_1$처럼 두 원 사이를 오가는 열도 나머지 조건을 모두 만족하고, 그때는 $\omega_2 = \omega_0$이므로 $j = 2$에서 식이 맞지 않습니다.
:::

:::check[(5)에서 두 원 $\alpha$, $\beta$에 접하면서 $0$을 지나는 원은 어떤 원인가?]
$\alpha$, $\beta$와 $0$에서 접하는 원입니다. 반전하면 두 직선 $\operatorname{Re} Z = b$, $\operatorname{Re} Z = c$와 평행하고 $0$을 지나지 않는 다른 직선이 됩니다. 그러므로 그런 원의 중심은 실수축 위에 있고 $0$, $\frac{b}{2}$, $\frac{c}{2}$가 아닙니다. 이런 원은 한없이 많고 차례로 접하는 열을 이루지 않으므로 (5)에서 뺐습니다.
:::
