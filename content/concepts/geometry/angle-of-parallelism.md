---
title: 평행각
title_en: The Angle of Parallelism
aliases: [평행각의 공식, 로바쳅스키 공식, angle of parallelism, Lobachevsky's formula]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "직선 밖의 한 점에서 수선과 이상점을 향한 반직선이 이루는 각은 그 점과 직선의 거리만으로 정해지고, 거리가 커지면 직각에서 0 까지 작아진다. 그 점을 지나는 직선이 주어진 직선과 만나는지, 이상점을 함께 갖는지, 공통수선을 갖는지가 이 각과 견주어 정해진다는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, cosine-and-sine, inverse-cosine, definition-of-pi, trigonometric-values-and-pi-estimates, exponential-function, extended-complex-plane, cayley-transform, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-isometry, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-right-triangle, sides-of-a-hyperbolic-line, perpendicular-to-a-hyperbolic-line, relative-position-of-hyperbolic-lines]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, A The angle of parallelism, 13.3 Proposition, p.103–105, 13.4 Exercise, p.105; B Inradius of h-triangle, 13.6 Theorem, p.105, 13.7 Exercise, p.106; 17 Projective model, B The projective model, 17.9 Exercise, p.144; C Bolyai's construction, p.144–145"
    checked: original
    note: "출처는 수선과의 각이 φ 인 직선이 ℓ 과 만나지 않는 가장 작은 φ 를 평행각이라 하고 h = ½ ln((1 + cos φ)/(1 − cos φ))를 증명한다. (1)의 식이다. 출처는 원판의 중심에 점을 놓고 유클리드 직각삼각형의 닮음으로, 이 항목은 상반평면에서 방향을 셈해 증명한다. 출처의 정의가 이 항목의 정의와 같은 각을 준다는 것이 (3)이다. 이상점을 함께 갖는 직선이 정확히 둘이라는 것은 p.103 의 본문에, 두 점을 보는 각이 평행각의 두 배보다 작다는 (5)는 같은 명제의 둘째 부분에 있다. φ 가 거리만으로 정해지고 거리가 0 과 ∞ 로 갈 때 π/2 와 0 으로 간다는 말도 p.103 에 있다. 13.4 와 13.7 은 평행각이 π/4 인 거리를 쓰는 문제이고, 13.7 의 풀이(p.188)는 그 거리를 ln(1 + √2) 로 적는다. '평행각이 직각의 절반인 거리' 예시의 거리이다. 13.6 의 증명은 φ = π/3 을 넣어 ½ ln 3 을 얻으며, '평행각이 60도인 거리' 예시의 거리이다. 17.9 는 사영 모형으로 같은 식을 유도하는 문제이고, 볼랴이의 작도는 주어진 점에서 이상점을 함께 갖는 직선을 자와 컴퍼스로 긋는 방법이다."
  - ref: papadopoulos-lobachevsky-trigonometry
    loc: "4 The hyperbolic trigonometric formulae, p.10–11; 2 The spherical trigonometric formulae and the sphere model in hyperbolic space, p.4–5"
    checked: original
    note: "출처는 로바쳅스키의 평행각의 함수 Π(p)와 식 sin Π(p) = 1/cosh p 를 적는다. (1)의 식이다. 출처는 만나는 직선들과 만나지 않는 직선들의 경계에 있는 직선을 parallel 이라 하고, 그런 직선이 정확히 둘이라고 적는다. (4)의 내용이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.95"
    checked: original
    note: "출처는 직선 밖의 점을 지나고 그 직선과 만나지 않는 직선이 무한히 많고, 그 가운데 둘이 이상점을 함께 갖는다고 그림과 함께 말한다. (4)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 각 $\angle_p(X, Y)$는 [[hyperbolic-angle|쌍곡 각]], 수선의 발은 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]], 공통수선과 이상점을 함께 갖는다는 말, $\beta(K, L)$은 [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]]의 것이다. $\exp$는 [[exponential-function]], $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]], $\arccos$는 [[inverse-cosine|아크코사인]]의 것이다.

아래에서 $L$은 쌍곡 직선, $p \in \mathfrak{H}$는 $L$에 들지 않는 점, $q$는 $p$에서 $L$에 그은 수선의 발이고 $h = d_{\mathfrak{H}}(p, q)$이다. $h$는 $p$에서 $L$까지의 거리이고 $0 < h$이다. $K_0$은 $p$와 $q$를 지나는 쌍곡 직선이다. $p$를 지나는 쌍곡 직선 $K$에 대하여, $K \ne K_0$이면 $K$와 $K_0$이 $p$에서 이루는 각 가운데 $\pi/2$ 이하인 것을 $\theta(K)$라 하고, $\theta(K_0) = 0$으로 둔다.

다음이 성립한다.

1. (**평행각**) $P$와 $P'$이 $L$의 두 이상점이면 $\angle_p(q, P) = \angle_p(q, P')$이다. 이 값을 $p$에서 $L$에 대한 **평행각**(angle of parallelism)이라 한다. 이것을 $\varphi$라 하면 $0 < \varphi < \pi/2$이고
   $$
   \begin{aligned}
   \cos\varphi &= \tanh h, \\
   \sin\varphi &= \frac{1}{\cosh h}, \\
   \frac{\sin\varphi}{1 + \cos\varphi} &= \exp(-h), \\
   h &= \frac{1}{2}\ln\frac{1 + \cos\varphi}{1 - \cos\varphi}
   \end{aligned}
   $$
   이다. 특히 $\varphi$는 $h$만으로 정해진다.
2. (거리와 평행각) 양의 실수 $h$에서의 값이 $\arccos(\tanh h)$인 함수는 순감소이고, 양의 실수 전체에서 열린구간 $(0, \pi/2)$로의 전단사이다.
3. (**평행각과 견주기**) $K$가 $p$를 지나는 쌍곡 직선이면
   $$
   \beta(K, L) = \sin\theta(K)\cosh h
   $$
   이다. 따라서 $K$는
   - (i) $\theta(K) < \varphi$일 때, 그리고 그때만 $L$과 만난다.
   - (ii) $\theta(K) = \varphi$일 때, 그리고 그때만 $L$과 이상점을 함께 갖는다.
   - (iii) $\theta(K) > \varphi$일 때, 그리고 그때만 $L$과의 공통수선을 갖는다. 이때 $K$와 $L$ 사이의 가장 짧은 거리 $\delta$는 $\cosh\delta = \sin\theta(K)\cosh h$를 만족한다.
4. (**만나지 않는 직선은 많다**) $p$를 지나고 $L$과 만나지 않는 쌍곡 직선은 무한히 많다. 그 가운데 $L$과 이상점을 함께 갖는 것은 정확히 둘이다.
5. (직선을 보는 각) $X$, $Y$가 $L$의 점이면 $\angle_p(X, Y) < 2\varphi$이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic lines and ideal points, hyperbolic angles $\angle_p(X, Y)$, feet of perpendiculars, common perpendiculars, sharing an ideal point, and $\beta(K, L)$ are those of their entries, as are $\exp$, $\tanh$ and $\arccos$.

Below, $L$ is a hyperbolic line, $p \in \mathfrak{H}$ is a point not in $L$, $q$ is the foot of the perpendicular from $p$ to $L$, and $h = d_{\mathfrak{H}}(p, q)$. So $h$ is the distance from $p$ to $L$ and $0 < h$. $K_0$ is the hyperbolic line through $p$ and $q$. For a hyperbolic line $K$ through $p$ with $K \ne K_0$, let $\theta(K)$ be the angle at most $\pi/2$ among the angles that $K$ and $K_0$ form at $p$, and put $\theta(K_0) = 0$.

The following hold.

1. (**Angle of parallelism**) If $P$ and $P'$ are the two ideal points of $L$, then $\angle_p(q, P) = \angle_p(q, P')$. This value is called the **angle of parallelism** at $p$ with respect to $L$. Calling it $\varphi$, we have $0 < \varphi < \pi/2$ and
   $$
   \begin{aligned}
   \cos\varphi &= \tanh h, \\
   \sin\varphi &= \frac{1}{\cosh h}, \\
   \frac{\sin\varphi}{1 + \cos\varphi} &= \exp(-h), \\
   h &= \frac{1}{2}\ln\frac{1 + \cos\varphi}{1 - \cos\varphi}.
   \end{aligned}
   $$
   In particular $\varphi$ is determined by $h$ alone.
2. (Distance and angle of parallelism) The function whose value at a positive real number $h$ is $\arccos(\tanh h)$ is strictly decreasing and is a bijection from the positive real numbers to the open interval $(0, \pi/2)$.
3. (**Comparison with the angle of parallelism**) If $K$ is a hyperbolic line through $p$, then
   $$
   \beta(K, L) = \sin\theta(K)\cosh h.
   $$
   Hence $K$
   - (i) meets $L$ if and only if $\theta(K) < \varphi$;
   - (ii) shares an ideal point with $L$ if and only if $\theta(K) = \varphi$;
   - (iii) has a common perpendicular with $L$ if and only if $\theta(K) > \varphi$, and then the shortest distance $\delta$ between $K$ and $L$ satisfies $\cosh\delta = \sin\theta(K)\cosh h$.
4. (**Many lines do not meet $L$**) There are infinitely many hyperbolic lines through $p$ that do not meet $L$. Exactly two of them share an ideal point with $L$.
5. (The angle in which a line is seen) If $X$ and $Y$ are points of $L$, then $\angle_p(X, Y) < 2\varphi$.
:::

## 직관

점 $p$에 서서 직선 $L$을 바라봅시다. 발 $q$를 정면에 두고 고개를 옆으로 돌리면 한동안 $L$의 점이 보입니다. 유클리드 평면에서는 직각만큼 돌릴 때까지 계속 보이지만, 여기서는 그보다 먼저 시선이 $L$에서 벗어납니다. 벗어나는 순간의 각이 평행각이고, 그 시선은 $L$의 이상점을 향합니다.

$p$가 $L$에 가까우면 평행각은 직각에 가깝고, 멀리 가면 $L$ 전체가 좁은 각 안에 들어옵니다. (5)는 $L$ 전체를 보는 각이 $2\varphi$를 넘지 않는다는 말입니다.

유클리드 평면에서는 각만 보고 거리를 알 수 없습니다. 여기서는 평행각 하나가 거리 $h$를 정합니다. 예컨대 평행각이 $\pi/4$가 되는 거리는 어디서나 같은 수입니다.

## 증명

:::idea
$L$을 $|z| = 1$, $q = i$, $p = i\exp(h)$로 옮기면 모든 것을 계산할 수 있다. 이상점 $\jmath(1)$, $\jmath(-1)$을 향한 방향의 실수부는 $-\tanh h$이고, $p$를 지나는 직선의 계수에서 $\beta$를 셈하면 $\sin\theta(K)\cosh h$가 나온다. 이 값을 $1$과 견주는 것은 $\theta(K)$를 $\varphi$와 견주는 것과 같다.
:::

:::hint
$x$가 실수이면 $p$에서 $\jmath(x)$를 향한 방향은 $\dfrac{x - p}{x - \overline{p}}$이다.
:::

:::hint
$|z - m| = R$이 $i\exp(h)$를 지나면 $m^2 + \exp(2h) = R^2$이다. 이 직선과 허수축이 이루는 각의 코사인은 $m/R$에서 읽을 수 있다.
:::

:::proof
"각 (1)"은 [[hyperbolic-angle|쌍곡 각]], "위치 (1)"은 [[relative-position-of-hyperbolic-lines|두 쌍곡 직선의 위치와 공통수선]], "수선 (1)"은 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 번호이다.

**옮기기.** [[hyperbolic-line|쌍곡 직선]]의 (6)의 (iii)에 의해 $L$을 $|z| = 1$로, $q$를 $i$로 보내는 $h_B$가 있다. $K_0$은 $i$에서 $|z| = 1$과 수직인 직선, 곧 허수축으로 가고(수선 (4), (7)), $p$는 허수축에서 $i$와의 거리가 $h$인 점 $i\exp(h)$나 $i\exp(-h)$로 간다. 뒤의 경우에는 $z$에서의 값이 $-1/z$인 등거리사상을 더 합성한다. 이 사상은 $|z| = 1$과 $i$를 그대로 두고 $i\exp(-h)$를 $i\exp(h)$로 보낸다. 등거리사상은 거리와 각을 보존하고(각 (3)) 이상점을 이상점으로 보내며 $\beta$도 그대로 두므로([[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (6), (7)), $L$이 $|z| = 1$이고 $q = i$, $p = i\exp(h)$이고 $K_0$이 허수축이라 해도 된다. $L$의 이상점은 $\jmath(1)$과 $\jmath(-1)$이다.

**1의 증명.** $\operatorname{Cay}_p(i) = \dfrac{1 - \exp(h)}{1 + \exp(h)}$는 음의 실수이므로 $\operatorname{aim}_p(q) = -1$이다. $x$가 $1$이거나 $-1$이면 각 (1)에 의해
$$
\begin{aligned}
\operatorname{aim}_p(\jmath(x)) &= \frac{x - i\exp(h)}{x + i\exp(h)} \\
&= \frac{(x - i\exp(h))^2}{1 + \exp(2h)}
\end{aligned}
$$
이고 그 실수부는 $\dfrac{1 - \exp(2h)}{1 + \exp(2h)} = -\tanh h$이다. 따라서 두 각의 코사인은 모두 $\tanh h$이고, 두 각은 같다. $0 < \tanh h < 1$이므로 $0 < \varphi < \pi/2$이고, $\sin\varphi > 0$이므로
$$
\begin{aligned}
\sin\varphi &= \sqrt{1 - (\tanh h)^2} \\
&= \frac{1}{\cosh h}
\end{aligned}
$$
이다. 셋째 식은
$$
\frac{1/\cosh h}{1 + \tanh h} = \frac{1}{\cosh h + \sinh h}
$$
에서, 넷째 식은 $h = \operatorname{artanh}(\cos\varphi)$에서 나온다.

**2의 증명.** $\tanh$는 순증가이고 $\tanh 0 = 0$이며 $\mathbb{R}$에서 $(-1, 1)$로의 전단사이므로, 양의 실수 전체에서 $(0, 1)$로의 전단사이다. $\arccos$는 순감소이고 $(0, 1)$에서 $(0, \pi/2)$로의 전단사이다([[inverse-cosine|아크코사인]]의 (5), (3)).

**3의 증명.** $L$의 정규화된 계수는 $n = \tfrac{1}{2}(1, 0, -1)$이다. $K = K_0$이면 $\langle n, (0, 1, 0) \rangle = 0$이고 $\sin 0 = 0$이다. $K \ne K_0$이면 $K$는 허수축의 점 $p$를 지나고 허수축과 다르므로 세로가 아니고, $|z - m| = R$이며 $m^2 + \exp(2h) = R^2$이다. $K$의 정규화된 계수는 $n' = \tfrac{1}{2R}(1, -2m, -\exp(2h))$이고
$$
\begin{aligned}
\langle n, n' \rangle &= \frac{\exp(2h) + 1}{2R}, \\
\langle (0, 1, 0), n' \rangle &= -\frac{m}{R}
\end{aligned}
$$
이다. 위치 (2)에 의해 $\cos\theta(K) = |m|/R$이고, $0 < \theta(K) \le \pi/2$이므로
$$
\sin\theta(K) = \frac{\sqrt{R^2 - m^2}}{R} = \frac{\exp(h)}{R}
$$
이다. 따라서
$$
\begin{aligned}
\beta(K, L) &= \frac{\exp(2h) + 1}{2\exp(h)}\sin\theta(K) \\
&= \sin\theta(K)\cosh h
\end{aligned}
$$
이다.

(1)에 의해 $\sin\varphi\cosh h = 1$이고 $\sin$은 $[0, \pi/2]$에서 순증가이다($\sin x = \sqrt{1 - (\cos x)^2}$이고 $\cos$가 이 구간에서 $0$ 이상이며 순감소이기 때문이다). 그러므로 $\theta(K) < \varphi$, $\theta(K) = \varphi$, $\theta(K) > \varphi$는 차례로 $\beta(K, L) < 1$, $= 1$, $> 1$과 같은 말이다. $p \in K$이고 $p \notin L$이므로 $K \ne L$이고, 위치 (1), (4), (5)에서 (i), (ii), (iii)이 나온다.

**4의 증명.** $\varphi < \theta \le \pi/2$인 실수 $\theta$마다, 각 (5)에 의해 $p$에서 $q$를 향한 반직선과의 각이 $\theta$인 쌍곡 반직선이 있고 이것을 포함하는 쌍곡 직선 $K$에서 $\theta(K) = \theta$이다. (3)에 의해 $K$는 $L$과 만나지 않는다. 서로 다른 $\theta$에서 나온 직선은 서로 다르고 그런 $\theta$는 무한히 많다. $L$과 이상점을 함께 가지면 (3)에 의해 $L$과 만나지 않는다. $L$의 이상점마다 $p$를 지나고 그 이상점을 갖는 쌍곡 직선이 정확히 하나 있고([[hyperbolic-line|쌍곡 직선]]의 (5)의 (iii)), 둘이 같으면 그 직선은 $L$의 두 이상점을 모두 가져 $L$과 같아지므로 $p \notin L$에 어긋난다. 따라서 정확히 둘이다.

**5의 증명.** $X \in L$이면 $\angle_p(q, X) < \varphi$이다. $X = q$이면 왼쪽이 $0$이다. $X \ne q$이면 $pXq$는 $q$에서 직각인 쌍곡 직각삼각형이고 $0 < \tanh d_{\mathfrak{H}}(p, X) < 1$이므로, [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (2)에 의해
$$
\begin{aligned}
\cos\angle_p(q, X) &= \frac{\tanh h}{\tanh d_{\mathfrak{H}}(p, X)} \\
&> \tanh h = \cos\varphi
\end{aligned}
$$
이다. $X = Y$이면 $\angle_p(X, Y) = 0$이다. $X \ne Y$이면 $q$, $X$, $Y$ 가운데 하나는 나머지 둘을 끝점으로 하는 쌍곡 선분에 든다. $q \in [X, Y]_{\mathfrak{H}}$이면 각 (7)에 의해 $\angle_p(X, Y)$는 $\angle_p(X, q) + \angle_p(q, Y)$이고 $2\varphi$보다 작다. $X \in [q, Y]_{\mathfrak{H}}$이면 $\angle_p(X, Y) \le \angle_p(q, Y) < \varphi$이고, $Y \in [q, X]_{\mathfrak{H}}$일 때도 같다.
:::

## 예시와 반례

:::example[평행각이 직각의 절반인 거리]
$\varphi = \pi/4$이면 $\cosh h = \sqrt{2}$이고 $\sinh h = 1$이므로 $h = \ln(1 + \sqrt{2})$, 약 $0.8814$입니다. $p = i(1 + \sqrt{2})$와 $L : |z| = 1$이 그런 경우입니다.
:::

:::example[평행각이 60도인 거리]
$h = \tfrac{1}{2}\ln 3$이면 $\exp(2h) = 3$이므로 $\cos\varphi = \tfrac{3 - 1}{3 + 1} = \tfrac{1}{2}$이고 $\varphi = \pi/3$입니다. 이 거리만큼 떨어진 점에서는 $L$의 두 점을 어떻게 잡아도 그 둘을 보는 각이 $2\pi/3$보다 작습니다.
:::

:::counterexample[평행각보다 크게 돌린 직선]
$p = 2i$, $L : |z| = 1$에서 $h = \ln 2$이고 $\cosh h = \tfrac{5}{4}$, $\cos\varphi = \tfrac{3}{5}$입니다. $p$에서 허수축과 수직인 쌍곡 직선 $|z| = 2$는 $L$과 만나지 않습니다. 그러나 만나지 않는 직선이 이것뿐인 것은 아닙니다. $|z - 1| = \sqrt{5}$도 $p$를 지나고, $\beta = \tfrac{4 + 1}{2\sqrt{5}} = \tfrac{\sqrt{5}}{2} > 1$이므로 $L$과 만나지 않습니다.
:::

## 확인 질문

:::check[$p = 2i$를 지나고 $|z| = 1$과 이상점을 함께 갖는 두 쌍곡 직선은 무엇인가?]
$|z - m| = R$이 $2i$와 $1$을 지나면 $m^2 + 4 = (1 - m)^2$이므로 $m = -\tfrac{3}{2}$, $R = \tfrac{5}{2}$입니다. 다른 하나는 허수축에 대해 뒤집은 $|z - \tfrac{3}{2}| = \tfrac{5}{2}$입니다. 두 경우 모두 $\cos\theta = |m|/R = \tfrac{3}{5}$이고, 이것은 평행각의 코사인 $\tanh\ln 2$와 같습니다.
:::

:::check[$p$가 $L$ 위에 있으면 평행각을 어떻게 정해야 하는가?]
이 항목은 $p \notin L$일 때만 평행각을 정합니다. $p \in L$이면 $q = p$이어서 $p$에서 $q$를 향한 방향이 없습니다. 식 $\cos\varphi = \tanh h$에 $h = 0$을 넣으면 $\pi/2$가 나오는데, 이것은 $L$과 $L$에 세운 수선 사이의 각입니다.
:::
