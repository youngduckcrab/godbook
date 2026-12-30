---
title: 초점과 이심률로 쓴 이차곡선
title_en: Conics Described by a Focus and an Eccentricity
aliases: [이차곡선의 초점, 이심률, 반통경, 원뿔곡선, focus, eccentricity, semi-latus rectum, focal equation of a conic, conic section]
kind: theorem
field: mechanics
msc: ["70F05", "51N20"]
level: undergrad
summary: 평면에서 원점까지의 거리가 자리의 일차식과 같은 점 전체의 집합은, 일차식의 계수 벡터의 길이가 1보다 작으면 타원, 1이면 포물선, 1보다 크면 쌍곡선의 한 가지이다. 이 길이를 이심률, 원점을 초점이라 한다. 표준꼴의 식과 두 초점까지의 거리로 쓴 식도 얻는다.
requires: [standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, rotation-about-an-axis, positively-oriented-orthonormal-basis, orthonormal-basis, cosine-and-sine]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.2절, 식 (2.20)과 이심률에 따른 분류 (p.48), 2.2.1 소절의 식 (2.23)–(2.26) (pp.49–50), 2.2.3 소절의 식 (2.37)–(2.40) (pp.53–54)"
    checked: original
    note: "출처는 타원과 쌍곡선을 두 초점까지의 거리의 합과 차로 정하고, 거기에서 극좌표의 식과 긴반지름의 식을 얻는다. 이 항목은 거리가 일차식과 같다는 식을 출발점으로 삼아 표준꼴과 두 초점의 식을 얻고, 제곱할 때 생기는 부호 조건을 확인한다."
  - ref: trench-differential-equations-bvp
    loc: "6.4절 Motion Under a Central Force, 식 (6.4.11)과 이심률에 따른 분류, 가장 가까운 거리와 가장 먼 거리, book/chapters/06/6.4.tex:211–237; Exercise 6.4.1, 6.4.tex:250–270"
    checked: original
    note: "Exercise 6.4.1은 극좌표의 식을 직교좌표로 고쳐 타원, 포물선, 쌍곡선의 식임을 확인하는 문제이고, 이 항목의 (1)–(4)와 방향이 같다. 출처의 가장 가까운 거리와 가장 먼 거리는 (5)의 두 한계이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. $f_3 \in \mathbb{R}^3$은 단위벡터이고
$$
P = \{y \in \mathbb{R}^3 : \langle f_3, y \rangle = 0\}
$$
은 원점을 지나고 $f_3$에 수직인 평면이다. $\mathbf{e} \in P$이고 $p$는 양수이다.

**초점, 이심률, 반통경.** 집합
$$
\begin{aligned}
&\mathcal{C}(\mathbf{e}, p) \\
&\quad = \{y \in P : \lVert y \rVert = p - \langle \mathbf{e}, y \rangle\}
\end{aligned}
$$
을 생각한다. $\varepsilon = \lVert \mathbf{e} \rVert$를 이 집합의 **이심률**(eccentricity), 원점을 **초점**(focus), $p$를 **반통경**(semi-latus rectum)이라 한다. $0 < \varepsilon$이면 $f_1 = \varepsilon^{-1}\mathbf{e}$로 두고, $\varepsilon = 0$이면 $f_1$은 $P$의 단위벡터 가운데 아무것이나 하나이다. 어느 경우든 $\mathbf{e} = \varepsilon f_1$이다. $f_2 = f_3 \times f_1$로 두면 $f_1, f_2, f_3$은 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]이다. $P$의 원소는 실수 $\xi$, $\eta$로 $y = \xi f_1 + \eta f_2$ 꼴로 꼭 한 가지로 쓰이고, 아래에서 $\xi$, $\eta$는 늘 이 뜻이다.

다음이 성립한다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. (극좌표의 식) $r$가 양수이고 $\theta$가 실수이면, $r\bigl((\cos\theta)f_1 + (\sin\theta)f_2\bigr)$가 $\mathcal{C}(\mathbf{e}, p)$의 원소인 것은 정확히
   $$
   r\,(1 + \varepsilon\cos\theta) = p
   $$
   일 때이다. 원점은 $\mathcal{C}(\mathbf{e}, p)$의 원소가 아니다.
2. (타원) $\varepsilon < 1$이라 하고
   $$
   a = \frac{p}{1 - \varepsilon^2}, \quad b = a\sqrt{1 - \varepsilon^2}
   $$
   로 두자. $\mathcal{C}(\mathbf{e}, p)$는
   $$
   \frac{(\xi + a\varepsilon)^2}{a^2} + \frac{\eta^2}{b^2} = 1
   $$
   인 $y \in P$ 전체의 집합이다. 이때 이 집합을 **타원**(ellipse), $a$를 그 **긴반지름**, $b$를 **짧은반지름**이라 한다. $\varepsilon = 0$이면 $a = b = p$이고 중심이 원점이며 반지름이 $p$인 원이다.
3. (포물선) $\varepsilon = 1$이면 $\mathcal{C}(\mathbf{e}, p)$는 $\eta^2 = p^2 - 2p\xi$인 $y \in P$ 전체의 집합이다. 이때 이 집합을 **포물선**(parabola)이라 한다.
4. (쌍곡선의 한 가지) $1 < \varepsilon$이라 하고
   $$
   a = \frac{p}{\varepsilon^2 - 1}, \quad b = a\sqrt{\varepsilon^2 - 1}
   $$
   로 두자. $\mathcal{C}(\mathbf{e}, p)$는
   $$
   \begin{gathered}
   \frac{(\xi - a\varepsilon)^2}{a^2} - \frac{\eta^2}{b^2} = 1, \\
   \xi < a\varepsilon
   \end{gathered}
   $$
   인 $y \in P$ 전체의 집합이다. 이때 이 집합을 **쌍곡선의 한 가지**(branch of a hyperbola)라 한다. 등식만 만족하는 점 가운데 $a\varepsilon < \xi$인 것은 $\mathcal{C}(\mathbf{e}, p)$의 원소가 아니다.
5. (초점까지의 거리) $y \in \mathcal{C}(\mathbf{e}, p)$이면
   $$
   \frac{p}{1 + \varepsilon} \le \lVert y \rVert
   $$
   이다. $0 < \varepsilon$이면 등호인 것은 정확히 $y = \frac{p}{1 + \varepsilon}f_1$일 때이다. $\varepsilon < 1$이면
   $$
   \lVert y \rVert \le \frac{p}{1 - \varepsilon}
   $$
   이고, $0 < \varepsilon < 1$이면 등호인 것은 정확히 $y = -\frac{p}{1 - \varepsilon}f_1$일 때이다. (2)의 $a$로 쓰면 두 한계는 $a(1 - \varepsilon)$과 $a(1 + \varepsilon)$이다.
6. (둘째 초점) $\varepsilon < 1$이고 $a$가 (2)의 것이면
   $$
   \begin{aligned}
   &\mathcal{C}(\mathbf{e}, p) \\
   &\quad = \{y \in P : \lVert y \rVert \\
   &\qquad\quad + \lVert y + 2a\mathbf{e} \rVert = 2a\}
   \end{aligned}
   $$
   이다. $1 < \varepsilon$이고 $a$가 (4)의 것이면
   $$
   \begin{aligned}
   &\mathcal{C}(\mathbf{e}, p) \\
   &\quad = \{y \in P : \lVert y - 2a\mathbf{e} \rVert \\
   &\qquad\quad - \lVert y \rVert = 2a\}
   \end{aligned}
   $$
   이다.

이 강의에서 타원, 포물선, 쌍곡선의 한 가지라는 말은 위의 뜻이다.
:::

:::english
Let $f_3 \in \mathbb{R}^3$ be a unit vector, $P = \{y : \langle f_3, y \rangle = 0\}$, $\mathbf{e} \in P$ and $p > 0$. Put $\mathcal{C}(\mathbf{e}, p) = \{y \in P : \lVert y \rVert = p - \langle \mathbf{e}, y \rangle\}$. The number $\varepsilon = \lVert \mathbf{e} \rVert$ is its **eccentricity**, the origin its **focus** and $p$ its **semi-latus rectum**. Let $f_1 = \varepsilon^{-1}\mathbf{e}$ if $\varepsilon > 0$, and let $f_1$ be any unit vector in $P$ if $\varepsilon = 0$. With $f_2 = f_3 \times f_1$ the list $f_1, f_2, f_3$ is a positively oriented orthonormal basis, and every element of $P$ is uniquely $y = \xi f_1 + \eta f_2$. The following hold.

1. (Polar equation) For $r > 0$ and real $\theta$, the point $r((\cos\theta)f_1 + (\sin\theta)f_2)$ lies in $\mathcal{C}(\mathbf{e}, p)$ precisely when $r(1 + \varepsilon\cos\theta) = p$. The origin is not in $\mathcal{C}(\mathbf{e}, p)$.
2. (Ellipse) Let $\varepsilon < 1$, $a = p/(1 - \varepsilon^2)$ and $b = a\sqrt{1 - \varepsilon^2}$. Then $\mathcal{C}(\mathbf{e}, p)$ is the set of $y \in P$ with $(\xi + a\varepsilon)^2/a^2 + \eta^2/b^2 = 1$. It is called an **ellipse** with semi-major axis $a$ and semi-minor axis $b$. If $\varepsilon = 0$, then $a = b = p$ and it is the circle of radius $p$ about the origin.
3. (Parabola) If $\varepsilon = 1$, then $\mathcal{C}(\mathbf{e}, p)$ is the set of $y \in P$ with $\eta^2 = p^2 - 2p\xi$. It is called a **parabola**.
4. (Branch of a hyperbola) Let $\varepsilon > 1$, $a = p/(\varepsilon^2 - 1)$ and $b = a\sqrt{\varepsilon^2 - 1}$. Then $\mathcal{C}(\mathbf{e}, p)$ is the set of $y \in P$ with $(\xi - a\varepsilon)^2/a^2 - \eta^2/b^2 = 1$ and $\xi < a\varepsilon$. It is called a **branch of a hyperbola**. Points satisfying the equation with $\xi > a\varepsilon$ are not in $\mathcal{C}(\mathbf{e}, p)$.
5. (Distance to the focus) If $y \in \mathcal{C}(\mathbf{e}, p)$, then $\lVert y \rVert \ge p/(1 + \varepsilon)$; for $\varepsilon > 0$ equality holds precisely at $y = \frac{p}{1 + \varepsilon}f_1$. If $\varepsilon < 1$, then $\lVert y \rVert \le p/(1 - \varepsilon)$; for $0 < \varepsilon < 1$ equality holds precisely at $y = -\frac{p}{1 - \varepsilon}f_1$. In terms of the $a$ of (2) the two bounds are $a(1 - \varepsilon)$ and $a(1 + \varepsilon)$.
6. (Second focus) If $\varepsilon < 1$ and $a$ is as in (2), then $\mathcal{C}(\mathbf{e}, p) = \{y \in P : \lVert y \rVert + \lVert y + 2a\mathbf{e} \rVert = 2a\}$. If $\varepsilon > 1$ and $a$ is as in (4), then $\mathcal{C}(\mathbf{e}, p) = \{y \in P : \lVert y - 2a\mathbf{e} \rVert - \lVert y \rVert = 2a\}$.

In this course the words ellipse, parabola and branch of a hyperbola have these meanings.
:::

## 직관

원은 원점까지의 거리가 일정한 점의 모임입니다. 거리가 일정한 대신 자리의 일차식과 같다고 해 봅시다. $\mathbf{e}$의 방향으로 갈수록 거리가 짧아져야 하므로 원은 $\mathbf{e}$의 반대쪽으로 늘어납니다. $\varepsilon$이 $1$보다 작으면 늘어나다가 닫히고, $1$이면 간신히 닫히지 못하고, $1$보다 크면 두 방향으로 벌어진 채 한없이 뻗습니다. 이차곡선 세 가지가 식 하나에 들어 있습니다.

반통경 $p$는 $\mathbf{e}$에 수직인 방향에서 잰 거리입니다. (1)에서 $\theta = \pi/2$로 두면 $r = p$입니다. 초점은 타원의 중심이 아닙니다. 중심은 $-a\mathbf{e}$이고, 초점은 중심에서 $a\varepsilon$만큼 떨어져 있습니다.

제곱해서 얻은 이차식은 거리가 $p - \langle \mathbf{e}, y \rangle$인 점뿐 아니라 거리가 그 부호를 바꾼 것인 점도 만족합니다. $\varepsilon \le 1$이면 그런 점이 없지만, $1 < \varepsilon$이면 쌍곡선의 다른 가지가 바로 그런 점들입니다. 그래서 (4)에만 부등식이 붙습니다.

사영평면에서는 무한원점과 만나는 개수로 타원, 포물선, 쌍곡선을 나눕니다([[classification-of-conics|이차곡선의 분류]]). 그 뜻으로 쌍곡선은 두 가지를 모두 품은 곡선이고, (4)는 그 한 가지입니다.

## 증명

:::idea
좌표로 쓰면 $\lVert y \rVert = p - \varepsilon\xi$이다. 제곱해서 완전제곱으로 고치면 표준꼴이 나오고, 거꾸로 표준꼴에서 출발할 때는 $0 \le p - \varepsilon\xi$인지를 확인한다. (6)도 같은 방법이다.
:::

:::hint
두 실수 $s$, $t$에서 $0 \le s$일 때, $s = t$인 것은 $s^2 = t^2$이고 $0 \le t$인 것과 같다.
:::

:::proof
[[rotation-about-an-axis|축과 각으로 정한 회전]]의 (3)에 의해 $P$에는 단위벡터가 있다. $f_3$과 $f_1$은 서로 수직인 단위벡터이므로 양의 방향 정규직교 기저의 (3), (5)에 의해 $f_3, f_1, f_2$와 $f_1, f_2, f_3$은 양의 방향 정규직교 기저이다. [[orthonormal-basis|정규직교 기저]]의 (2), (3)에 의해 $y \in P$는 $\xi f_1 + \eta f_2$ 꼴로 꼭 한 가지로 쓰이고 $\lVert y \rVert^2 = \xi^2 + \eta^2$이며 $\langle \mathbf{e}, y \rangle = \varepsilon\xi$이다. $0 \le \lVert y \rVert$이므로 $y \in \mathcal{C}(\mathbf{e}, p)$인 것은 정확히

- (가) $\xi^2 + \eta^2 = (p - \varepsilon\xi)^2$이고
- (나) $0 \le p - \varepsilon\xi$

일 때이다.

**(1)** $\lVert y \rVert = r$이고 $\langle \mathbf{e}, y \rangle = \varepsilon r\cos\theta$이므로 정의의 식은 $r = p - \varepsilon r\cos\theta$이다. $y = 0$이면 정의의 식은 $0 = p$이므로 거짓이다.

**(2)** $p = a(1 - \varepsilon^2)$이고 $b^2 = a^2(1 - \varepsilon^2)$이다. (가)를 펼치면 $(1 - \varepsilon^2)\xi^2 + 2p\varepsilon\xi + \eta^2 = p^2$이고, 이것은
$$
\begin{aligned}
&(1 - \varepsilon^2)(\xi + a\varepsilon)^2 + \eta^2 \\
&\quad = p^2 + (1 - \varepsilon^2)a^2\varepsilon^2 \\
&\quad = a^2(1 - \varepsilon^2)\bigl((1 - \varepsilon^2) + \varepsilon^2\bigr) \\
&\quad = b^2
\end{aligned}
$$
과 같다. $b^2$으로 나누면 진술의 등식이다. 등식이 성립하면 $\xi + a\varepsilon \le a$이므로 $\varepsilon\xi \le a\varepsilon(1 - \varepsilon) \le a(1 + \varepsilon)(1 - \varepsilon) = p$이고 (나)가 성립한다. $\varepsilon = 0$이면 등식은 $\xi^2 + \eta^2 = p^2$이다.

**(3)** $\varepsilon = 1$이면 (가)는 $\eta^2 = p^2 - 2p\xi$이다. 이때 $p - \xi = \frac{1}{2p}(p^2 + \eta^2) > 0$이므로 (나)가 성립한다.

**(4)** $p = a(\varepsilon^2 - 1)$이고 $b^2 = a^2(\varepsilon^2 - 1)$이다. (가)는 $(\varepsilon^2 - 1)\xi^2 - 2p\varepsilon\xi - \eta^2 = -p^2$이고, 이것은
$$
\begin{aligned}
&(\varepsilon^2 - 1)(\xi - a\varepsilon)^2 - \eta^2 \\
&\quad = -p^2 + (\varepsilon^2 - 1)a^2\varepsilon^2 \\
&\quad = a^2(\varepsilon^2 - 1)\bigl(-(\varepsilon^2 - 1) + \varepsilon^2\bigr) \\
&\quad = b^2
\end{aligned}
$$
과 같다. $b^2$으로 나누면 진술의 등식이다. 등식이 성립하면 $a^2 \le (\xi - a\varepsilon)^2$이므로 $\xi \le a(\varepsilon - 1)$이거나 $a(\varepsilon + 1) \le \xi$이다. 앞의 경우 $\varepsilon\xi \le a\varepsilon(\varepsilon - 1) < a(\varepsilon + 1)(\varepsilon - 1) = p$이므로 (나)가 성립한다. 뒤의 경우 $p = a(\varepsilon - 1)(\varepsilon + 1) < a\varepsilon(\varepsilon + 1) \le \varepsilon\xi$이므로 (나)가 거짓이다. $\xi < a\varepsilon$인 것은 앞의 경우이고 $a\varepsilon < \xi$인 것은 뒤의 경우이다.

**(5)** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $-\varepsilon\lVert y \rVert \le \langle \mathbf{e}, y \rangle \le \varepsilon\lVert y \rVert$이다. $y \in \mathcal{C}(\mathbf{e}, p)$이면 $\lVert y \rVert = p - \langle \mathbf{e}, y \rangle \ge p - \varepsilon\lVert y \rVert$이므로 첫째 부등식이 나온다. $0 < \varepsilon$이고 등호이면 $\varepsilon\xi = \varepsilon\lVert y \rVert$이므로 $\xi = \sqrt{\xi^2 + \eta^2}$, 곧 $\eta = 0$이고 $0 \le \xi$이다. 따라서 $\xi = \lVert y \rVert = p/(1 + \varepsilon)$이다. 거꾸로 $y = \frac{p}{1 + \varepsilon}f_1$이면 $p - \varepsilon\xi = \frac{p}{1 + \varepsilon} = \lVert y \rVert$이다. $\varepsilon < 1$이면 $\lVert y \rVert \le p + \varepsilon\lVert y \rVert$에서 둘째 부등식이 나오고, 등호인 경우는 같은 방법으로 $\eta = 0$, $\xi = -\lVert y \rVert$이다. 거꾸로 $\xi = -\frac{p}{1 - \varepsilon}$, $\eta = 0$이면 $p - \varepsilon\xi = \frac{p}{1 - \varepsilon} = \lVert y \rVert$이다.

**(6)** $y \in P$이고 $r = \lVert y \rVert$라 하자. $\varepsilon < 1$이면
$$
\begin{aligned}
\lVert y + 2a\mathbf{e} \rVert^2 &= r^2 + 4a\langle \mathbf{e}, y \rangle + 4a^2\varepsilon^2, \\
(2a - r)^2 &= r^2 - 4ar + 4a^2
\end{aligned}
$$
이다. 둘의 차를 $4a$로 나누면 $\langle \mathbf{e}, y \rangle + r - a(1 - \varepsilon^2) = \langle \mathbf{e}, y \rangle + r - p$이므로, 둘이 같은 것은 정확히 $y \in \mathcal{C}(\mathbf{e}, p)$일 때이다. $\lVert y \rVert + \lVert y + 2a\mathbf{e} \rVert = 2a$이면 둘이 같다. 거꾸로 $y \in \mathcal{C}(\mathbf{e}, p)$이면 둘이 같고, (5)에 의해 $r \le a(1 + \varepsilon) < 2a$이므로 $\lVert y + 2a\mathbf{e} \rVert = 2a - r$이다.

$1 < \varepsilon$이면
$$
\begin{aligned}
\lVert y - 2a\mathbf{e} \rVert^2 &= r^2 - 4a\langle \mathbf{e}, y \rangle + 4a^2\varepsilon^2, \\
(2a + r)^2 &= r^2 + 4ar + 4a^2
\end{aligned}
$$
이고, 둘의 차를 $4a$로 나누면 $a(\varepsilon^2 - 1) - \langle \mathbf{e}, y \rangle - r = p - \langle \mathbf{e}, y \rangle - r$이다. $0 < 2a + r$이므로 $\lVert y - 2a\mathbf{e} \rVert = 2a + r$인 것은 정확히 $y \in \mathcal{C}(\mathbf{e}, p)$일 때이다.
:::

## 예시와 반례

:::example[이심률이 $\frac{1}{2}$인 타원]
$p = 3$, $\varepsilon = \tfrac{1}{2}$이면 $a = 4$, $b = 2\sqrt{3}$이고 식은
$$
\frac{(\xi + 2)^2}{16} + \frac{\eta^2}{12} = 1
$$
입니다. 초점인 원점까지의 거리는 $\xi = 2$, $\eta = 0$에서 가장 짧은 $2$이고 $\xi = -6$, $\eta = 0$에서 가장 긴 $6$입니다. 둘째 초점은 $\xi = -4$, $\eta = 0$이고, 두 점 모두에서 두 초점까지의 거리의 합은 $8$입니다.
:::

:::example[준선까지의 거리와 견주기]
$0 < \varepsilon$이면 정의의 식은 $\lVert y \rVert = \varepsilon\bigl(\tfrac{p}{\varepsilon} - \xi\bigr)$로도 쓸 수 있습니다. 괄호 안은 $y$에서 직선 $\xi = p/\varepsilon$까지의 거리입니다(그 직선보다 원점 쪽에 있는 점이므로 양수입니다). 곧 초점까지의 거리와 이 직선까지의 거리의 비가 $\varepsilon$인 점의 모임입니다. $\varepsilon = 1$이면 두 거리가 같은 점의 모임이라는, 포물선의 잘 알려진 성질입니다.
:::

:::counterexample[부호 조건을 빠뜨린 쌍곡선]
$p = 3$, $\varepsilon = 2$이면 $a = 1$, $b = \sqrt{3}$입니다. $\xi = 3$, $\eta = 0$인 점은 $(\xi - 2)^2 - \eta^2/3 = 1$을 만족하지만, 이 점에서 $\lVert y \rVert = 3$이고 $p - \varepsilon\xi = -3$이므로 $\mathcal{C}(\mathbf{e}, p)$의 원소가 아닙니다. $\xi = 1$, $\eta = 0$인 점은 두 식을 모두 만족합니다.
:::

## 확인 질문

:::check[$p$를 그대로 두고 $\varepsilon$을 $0$에서 $1$로 보내면 타원은 어떻게 되는가?]
(5)에 의해 초점에 가장 가까운 거리는 $p/(1 + \varepsilon)$으로 $p$에서 $p/2$ 쪽으로 줄어들고, 가장 먼 거리 $p/(1 - \varepsilon)$은 한없이 커집니다. 긴반지름 $a$도 한없이 커집니다. $\varepsilon = 1$에서는 가장 먼 점이 없습니다.
:::

:::check[$\varepsilon = 0$일 때 둘째 초점은 어디인가?]
$2a\mathbf{e} = 0$이므로 원점입니다. 두 초점이 겹치고, (6)의 식은 $2\lVert y \rVert = 2a$, 곧 반지름이 $a$인 원의 식입니다.
:::
