---
title: 쌍곡원과 쌍곡 거리의 위상
title_en: Hyperbolic Circles and the Topology of the Hyperbolic Distance
aliases: [쌍곡원, 쌍곡 원판, hyperbolic circle, hyperbolic disc, completeness of the upper half-plane]
kind: theorem
field: geometry
msc: ["51M10", "30F45"]
level: undergrad
summary: "한 점에서 쌍곡 거리가 일정한 점 전체는 중심이 다른 유클리드 원이다. 그래서 쌍곡 거리가 주는 열린집합은 복소평면의 거리가 주는 것과 같다. 닫힌 쌍곡 원판은 콤팩트이고, 상반평면은 쌍곡 거리로 완비이며, 콤팩트 집합을 품는 열린집합에는 모든 점에 함께 통하는 쌍곡 반지름의 여유가 있다."
requires: [complex-number, modulus-of-complex-number, power-of-a-real-number, square-root-exists, natural-logarithm, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, topology-examples, subspace-topology, metric-subspace-topology, compact-space, closed-subset-of-compact, compact-metric-closed-and-bounded, compact-metric-space-is-complete, bounded-sequence-in-metric-space, cauchy-sequence-in-metric-space, complete-metric-space, distance-to-a-set, extreme-value-theorem-for-compact-spaces, complex-plane-as-metric-space, compact-subsets-of-complex-plane, upper-half-plane, hyperbolic-distance]
proof: full
sources:
  - ref: mathlib4-upper-half-plane
    loc: "center, cmp_dist_eq_cmp_dist_coe_center, instance MetricSpace ℍ, image_coe_closedBall, image_coe_ball, image_coe_sphere, instance ProperSpace ℍ, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:127–167, 249–309"
    checked: original
    note: "출처는 중심 z, 반지름 r 인 쌍곡원의 유클리드 중심을 Re z + i Im z cosh r 로 두고, 열린 공·닫힌 공·구면의 상이 반지름 Im z sinh r 인 유클리드 원판과 원이라는 것을 보인다. (1)과 같다. 거리의 위상이 부분공간 위상과 같다는 것과 닫힌 공이 콤팩트라는 것도 증명한다. (3)의 앞부분, (4)의 앞부분과 같다."
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, C Auxiliary statements, 12.10 Lemma, p.96–97"
    checked: original
    note: "출처는 원판 모형에서 h-circle 이 유클리드 원이라는 것을 반전으로 중심을 옮겨 증명하고, 유클리드 중심이 원판의 중심과 h-중심을 잇는 직선 위에 있다고 적는다. (1)의 원판 쪽 진술이다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Corollary 2.1.13, p.49; 2.1.11 Balls in the conformal models, Proposition 2.1.30, p.57"
    checked: original
    note: "출처는 두 등각 모형에서 공이 유클리드 공이라는 것(2.1.30)을 대칭과 반전으로 보이고, 'The centre of the ball is not its Euclidean centre in general!' 라고 덧붙인다. 2.1.13 은 쌍곡공간이 완비라는 것이다. (1), (5)와 같은 내용이다. 이 덧붙인 말은 상반평면의 두 중심을 묻는 첫째 확인 질문과 같은 물음이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, Exercises 3.2 의 10, p.98"
    checked: original
    note: "연습문제 10 은 상반평면에서 한 점으로부터 거리가 R 인 점 전체가 유클리드 원임을 보이라는 문제이고, 중심이 (0, 1) 이고 R = ln a 인 원의 유클리드 중심이 (0, ½(a + 1/a)) 이라고 알려 준다. (1)의 특별한 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 것이다. $\cosh$와 $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\operatorname{artanh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. $\mathbb{C}$에는 거리 $|z - w|$를 준다([[complex-plane-as-metric-space|복소평면의 거리]]). 거리공간의 열린집합과 닫힌집합은 [[open-set-in-metric-space]], 유계는 [[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]], 콤팩트 부분집합은 [[compact-space|열린 덮개와 콤팩트 공간]], 완비는 [[complete-metric-space]]의 것이다.

$p \in \mathfrak{H}$이고 $r$이 양의 실수일 때
$$
\begin{aligned}
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) = r\}, \\
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) < r\}, \\
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) \le r\}
\end{aligned}
$$
를 차례로 중심이 $p$이고 반지름이 $r$인 **쌍곡원**(hyperbolic circle), **열린 쌍곡 원판**, **닫힌 쌍곡 원판**(open, closed hyperbolic disc)이라 한다. 뒤의 둘은 거리공간 $(\mathfrak{H}, d_{\mathfrak{H}})$의 열린 공과 닫힌 공([[open-ball]])이다.

다음이 성립한다.

1. (**쌍곡원은 유클리드 원이다**) $p = x + yi \in \mathfrak{H}$($x$, $y$는 실수), $r > 0$이고
   $$
   \begin{aligned}
   \widehat{p} &= x + i\,y\cosh r, \\
   R &= y\sinh r
   \end{aligned}
   $$
   이면 $0 < R$이고, $|z - \widehat{p}| \le R$인 복소수 $z$는 모두 $\mathfrak{H}$에 든다. 중심이 $p$이고 반지름이 $r$인 쌍곡원, 열린 쌍곡 원판, 닫힌 쌍곡 원판은 각각 $\mathbb{C}$에서 $|z - \widehat{p}| = R$, $|z - \widehat{p}| < R$, $|z - \widehat{p}| \le R$인 점 $z$ 전체의 집합이다. 이 쌍곡원의 점 가운데 실수부가 $x$인 것은 $x + i\,y\exp(r)$과 $x + i\,y\exp(-r)$ 둘이다.
2. (거꾸로) $x$, $Y$, $R$이 실수이고 $0 < R$이라 하자. $|z - (x + iY)| = R$인 복소수 $z$가 모두 $\mathfrak{H}$에 드는 것은 정확히 $R < Y$일 때이다. 이때 이 유클리드 원은 중심이 $x + i\sqrt{Y^2 - R^2}$이고 반지름이 $\operatorname{artanh}(R/Y)$인 쌍곡원이다. 쌍곡원의 중심과 반지름은 그 집합으로 하나로 정해진다.
3. (위상) $U \subseteq \mathfrak{H}$가 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 열린집합인 것은 정확히 $U$가 $\mathbb{C}$에서 열린집합일 때이다. 따라서 $\mathfrak{H}$의 부분집합이 닫힌집합인지, 콤팩트인지, $\mathfrak{H}$의 수열이 어느 점으로 수렴하는지, $\mathfrak{H}$에서 또는 $\mathfrak{H}$로 가는 함수가 연속인지는 $d_{\mathfrak{H}}$로 따져도 $\mathbb{C}$의 거리로 따져도 같다. 특히 쌍곡 등거리사상처럼 $d_{\mathfrak{H}}$에 관해 연속인 함수 $\mathfrak{H} \to \mathfrak{H}$는 $\mathbb{C}$의 거리로도 연속이다. 또 $z_0$, $w_0 \in \mathfrak{H}$와 실수 $\varepsilon > 0$에 대하여 실수 $\delta > 0$이 있어, $|z - z_0| < \delta$이고 $|w - w_0| < \delta$인 모든 $z$, $w \in \mathfrak{H}$에서
   $$
   |d_{\mathfrak{H}}(z, w) - d_{\mathfrak{H}}(z_0, w_0)| < \varepsilon
   $$
   이다.
4. (콤팩트 집합) 닫힌 쌍곡 원판은 콤팩트이다. $S \subseteq \mathfrak{H}$가 콤팩트인 것은 정확히 $S$가 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 닫힌집합이고 $d_{\mathfrak{H}}$로 유계일 때이다.
5. (완비) $(\mathfrak{H}, d_{\mathfrak{H}})$는 완비 거리공간이다.
6. (**함께 통하는 여유**) $K$가 $\mathfrak{H}$의 콤팩트 부분집합이고 $O \subseteq \mathfrak{H}$가 $K \subseteq O$인 열린집합이면, 실수 $\varepsilon > 0$이 있어 모든 $p \in K$에서
   $$
   \{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) < \varepsilon\} \subseteq O
   $$
   이다. $K = \emptyset$이거나 $O = \mathfrak{H}$여도 된다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$ and the functions $\cosh$, $\sinh$, $\operatorname{artanh}$ are those of their entries. $\mathbb{C}$ carries the distance $|z - w|$. Open and closed sets of a metric space, bounded sets, compact subsets and completeness are those of their entries.

For $p \in \mathfrak{H}$ and a positive real number $r$, the sets
$$
\begin{aligned}
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) = r\}, \\
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) < r\}, \\
&\{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) \le r\}
\end{aligned}
$$
are called the **hyperbolic circle**, the **open hyperbolic disc** and the **closed hyperbolic disc** with center $p$ and radius $r$. The last two are the open ball and the closed ball of the metric space $(\mathfrak{H}, d_{\mathfrak{H}})$.

The following hold.

1. (**Hyperbolic circles are Euclidean circles**) Let $p = x + yi \in \mathfrak{H}$ ($x$, $y$ real), $r > 0$, and
   $$
   \begin{aligned}
   \widehat{p} &= x + i\,y\cosh r, \\
   R &= y\sinh r.
   \end{aligned}
   $$
   Then $0 < R$, and every complex number $z$ with $|z - \widehat{p}| \le R$ lies in $\mathfrak{H}$. The hyperbolic circle, the open hyperbolic disc and the closed hyperbolic disc with center $p$ and radius $r$ are the sets of all points $z$ of $\mathbb{C}$ with $|z - \widehat{p}| = R$, $|z - \widehat{p}| < R$ and $|z - \widehat{p}| \le R$, respectively. The points of this hyperbolic circle with real part $x$ are the two points $x + i\,y\exp(r)$ and $x + i\,y\exp(-r)$.
2. (Converse) Let $x$, $Y$, $R$ be real numbers with $0 < R$. All complex numbers $z$ with $|z - (x + iY)| = R$ lie in $\mathfrak{H}$ if and only if $R < Y$. In that case this Euclidean circle is the hyperbolic circle with center $x + i\sqrt{Y^2 - R^2}$ and radius $\operatorname{artanh}(R/Y)$. The center and the radius of a hyperbolic circle are determined by the set.
3. (Topology) A set $U \subseteq \mathfrak{H}$ is open in $(\mathfrak{H}, d_{\mathfrak{H}})$ if and only if it is open in $\mathbb{C}$. Hence whether a subset of $\mathfrak{H}$ is closed or compact, to which point a sequence in $\mathfrak{H}$ converges, and whether a function from or to $\mathfrak{H}$ is continuous can be decided equally with $d_{\mathfrak{H}}$ or with the distance of $\mathbb{C}$. In particular a function $\mathfrak{H} \to \mathfrak{H}$ that is continuous with respect to $d_{\mathfrak{H}}$, such as a hyperbolic isometry, is continuous for the distance of $\mathbb{C}$ too. Moreover, for $z_0$, $w_0 \in \mathfrak{H}$ and a real number $\varepsilon > 0$ there is a real number $\delta > 0$ such that
   $$
   |d_{\mathfrak{H}}(z, w) - d_{\mathfrak{H}}(z_0, w_0)| < \varepsilon
   $$
   for all $z$, $w \in \mathfrak{H}$ with $|z - z_0| < \delta$ and $|w - w_0| < \delta$.
4. (Compact sets) Closed hyperbolic discs are compact. A set $S \subseteq \mathfrak{H}$ is compact if and only if it is closed in $(\mathfrak{H}, d_{\mathfrak{H}})$ and bounded with respect to $d_{\mathfrak{H}}$.
5. (Completeness) $(\mathfrak{H}, d_{\mathfrak{H}})$ is a complete metric space.
6. (**A common margin**) If $K$ is a compact subset of $\mathfrak{H}$ and $O \subseteq \mathfrak{H}$ is an open set with $K \subseteq O$, there is a real number $\varepsilon > 0$ such that
   $$
   \{z \in \mathfrak{H} : d_{\mathfrak{H}}(p, z) < \varepsilon\} \subseteq O
   $$
   for every $p \in K$. The cases $K = \emptyset$ and $O = \mathfrak{H}$ are allowed.
:::

## 직관

한 점 $p$에서 쌍곡 거리가 $r$인 점을 찾으러 위로 가면 높이가 $\exp(r)$배가 되고 아래로 가면 $\exp(-r)$배가 됩니다. 위쪽 점이 유클리드 거리로는 훨씬 멉니다. 그래서 이 점들이 이루는 원을 눈으로 보면 $p$가 가운데보다 아래에 놓입니다. 원의 눈에 보이는 중심의 높이는 두 높이의 평균 $y\cosh r$이고 반지름은 두 높이의 차의 절반 $y\sinh r$입니다.

원의 모양이 보통의 원과 같으니, 한 점의 가까이를 쌍곡 거리로 말해도 유클리드 거리로 말해도 같은 뜻이 됩니다. 열린집합과 연속처럼 가까이만 보는 개념은 두 거리에서 똑같습니다. 다른 것은 멀리 가는 모습입니다. 실수축에 다가가는 수열은 유클리드 거리로는 코시 수열일 수 있지만 쌍곡 거리로는 끝없이 멀어집니다. 쌍곡 거리로 유계인 집합은 실수축에서 떨어져 있고, 그래서 완비가 됩니다.

(6)은 콤팩트 집합의 점마다 열린집합 안에서 움직일 수 있는 쌍곡 반지름이 있고, 그 반지름을 하나로 맞출 수 있다는 말입니다. 열린집합의 바깥까지의 거리가 콤팩트 집합 위에서 최솟값을 갖고 그 값이 양수라는 것이 이유의 전부입니다.

## 증명

:::idea
$d_{\mathfrak{H}}(p, z) < r$를 $\cosh$로 바꾸면 $z$의 좌표에 대한 이차부등식이 되고, 완전제곱으로 고치면 원의 식이 나온다. 위상이 같다는 것은 원 하나마다 다른 거리의 원이 그 안에 들어간다는 것으로 보이고, 나머지는 복소평면의 하이네–보렐 정리와 콤팩트 거리공간의 성질을 옮긴다.
:::

:::hint
$z = X + iT$, $p = x + iy$로 두고 $\cosh d_{\mathfrak{H}}(p, z)$의 분모를 없앤 뒤 $T$에 대해 완전제곱으로 고쳐 보라.
:::

:::hint
$d_{\mathfrak{H}}$로 유계인 집합은 어떤 닫힌 쌍곡 원판에 든다. 그 원판은 $\mathbb{C}$의 어떤 집합인가?
:::

:::proof
"거리 (7)"처럼 쓴 것은 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 번호이다. $\cosh$와 $\sinh$의 성질은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], 역함수는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다.

**1의 증명.** $0 < r$이므로 $0 < \sinh r$이고 $0 < R$이다. $|z - \widehat{p}| \le R$이면
$$
\begin{aligned}
\operatorname{Im} z &\ge y\cosh r - R \\
&= y(\cosh r - \sinh r) \\
&= y\exp(-r) > 0
\end{aligned}
$$
이므로 $z \in \mathfrak{H}$이다. 이제 $z = X + iT \in \mathfrak{H}$($X$, $T$는 실수)라 하자. $d_{\mathfrak{H}}(p, z)$와 $r$은 $0$ 이상이므로 쌍곡탄젠트와 역쌍곡함수의 (1)에 의해 $d_{\mathfrak{H}}(p, z)$와 $r$의 대소는 $\cosh d_{\mathfrak{H}}(p, z)$와 $\cosh r$의 대소와 같다. 거리 (1)의 둘째 꼴에서 $|z|^2 + |p|^2 - 2Xx = (X - x)^2 + T^2 + y^2$이므로
$$
\begin{aligned}
&2yT\bigl(\cosh d_{\mathfrak{H}}(p, z) - \cosh r\bigr) \\
&\quad = (X - x)^2 + T^2 + y^2 \\
&\qquad - 2yT\cosh r \\
&\quad = (X - x)^2 + (T - y\cosh r)^2 \\
&\qquad - y^2\bigl((\cosh r)^2 - 1\bigr) \\
&\quad = |z - \widehat{p}|^2 - R^2
\end{aligned}
$$
이다. $0 < 2yT$이므로 $d_{\mathfrak{H}}(p, z)$가 $r$과 같은 것, $r$보다 작은 것, $r$ 이하인 것은 각각 정확히 $|z - \widehat{p}|$가 $R$에 대해 그러할 때이다. 앞에서 $|z - \widehat{p}| \le R$인 복소수는 모두 $\mathfrak{H}$에 들었으므로 진술의 세 집합이 같다. $X = x$이고 $|z - \widehat{p}| = R$인 점의 허수부는 $y(\cosh r \pm \sinh r)$, 곧 $y\exp(r)$과 $y\exp(-r)$이다.

**2의 증명.** $x + i(Y - R)$은 이 원의 점이므로, 원의 점이 모두 $\mathfrak{H}$에 들면 $0 < Y - R$이다. 거꾸로 $R < Y$이면 원의 점 $z$에서 $\operatorname{Im} z \ge Y - R > 0$이다. $R < Y$라 하고 $y = \sqrt{Y^2 - R^2} > 0$, $r = \operatorname{artanh}(R/Y)$로 두자. $0 < R/Y < 1$이므로 $0 < r$이다. $\tanh r = R/Y$이므로 쌍곡탄젠트와 역쌍곡함수의 (3)에 의해 $1/(\cosh r)^2 = 1 - (R/Y)^2 = y^2/Y^2$이고, $y\cosh r = Y$이다. 따라서 $y\sinh r = y\cosh r\tanh r = R$이다. (1)에 의해 중심이 $x + iy$이고 반지름이 $r$인 쌍곡원은 이 원이다.

한 집합이 중심 $x + iy$, 반지름 $r$인 쌍곡원이면 (1)에 의해 그 점의 허수부의 최댓값은 $y\exp(r)$, 최솟값은 $y\exp(-r)$이고 그 값을 갖는 점의 실수부는 모두 $x$이다. 두 값의 곱은 $y^2$, 몫은 $\exp(2r)$이므로 $x$, $y$, $r$은 집합으로 정해진다.

**3의 증명.** $U \subseteq \mathfrak{H}$가 $\mathbb{C}$에서 열린집합이고 $p \in U$라 하자. $|z - p| < s$인 복소수 $z$가 모두 $U$에 드는 $s > 0$이 있다. $r = \ln(1 + s/\operatorname{Im} p)$로 두면 $0 < r$이고, $z \in \mathfrak{H}$가 $d_{\mathfrak{H}}(p, z) < r$이면 거리 (7)에 의해
$$
\begin{aligned}
|z - p| &\le \operatorname{Im} p\,\bigl(\exp(d_{\mathfrak{H}}(p, z)) - 1\bigr) \\
&< s
\end{aligned}
$$
이므로 $z \in U$이다. 따라서 $U$는 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 열린집합이다. 거꾸로 $U$가 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 열린집합이고 $p \in U$이면, 중심이 $p$인 어떤 열린 쌍곡 원판 $B$가 $U$에 포함된다. (1)에 의해 $B$는 $\mathbb{C}$의 열린 공이고 $p \in B$이므로, [[open-ball]]의 (3)에 의해 중심이 $p$인 $\mathbb{C}$의 어떤 열린 공이 $B$에, 따라서 $U$에 포함된다. 곧 $U$는 $\mathbb{C}$에서 열린집합이다.

$\mathfrak{H}$는 $\mathbb{C}$의 열린집합이므로([[upper-half-plane|상반평면]]의 (1)) $\mathbb{C}$에서 열린 $\mathfrak{H}$의 부분집합 전체는 $\mathfrak{H}$에 주는 $\mathbb{C}$의 부분공간 위상이다([[subspace-topology]]의 (3)의 (ii)). 그러므로 $d_{\mathfrak{H}}$의 거리위상([[topology-examples]]의 (4))과 이 부분공간 위상은 같다. 닫힌집합, 콤팩트, 수렴, 연속은 위상만으로 정해지는 개념이므로 둘째 문장과 셋째 문장이 나온다.

마지막 부등식을 보이자. $\{z \in \mathfrak{H} : d_{\mathfrak{H}}(z_0, z) < \varepsilon/2\}$과 $\{w \in \mathfrak{H} : d_{\mathfrak{H}}(w_0, w) < \varepsilon/2\}$는 방금 보인 것에 의해 $\mathbb{C}$의 열린집합이므로, $|z - z_0| < \delta$이면 $z$가 앞의 집합에, $|w - w_0| < \delta$이면 $w$가 뒤의 집합에 드는 $\delta > 0$이 있다. [[metric-space]]의 (4)에 의해 두 거리의 차의 절댓값은 $d_{\mathfrak{H}}(z, z_0) + d_{\mathfrak{H}}(w, w_0) < \varepsilon$ 이하이다.

**4의 증명.** (1)에 의해 닫힌 쌍곡 원판은 $\mathbb{C}$의 닫힌 공이므로 $\mathbb{C}$의 콤팩트 부분집합이고([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)), 열린 덮개와 콤팩트 공간의 (4)와 (3)에 의해 $\mathfrak{H}$의 콤팩트 부분집합이다. $S$가 $\mathfrak{H}$의 콤팩트 부분집합이면 거리공간의 콤팩트 집합은 닫혀 있고 유계라는 정리의 (3)에 의해 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 닫힌집합이고 유계이다. 거꾸로 $S$가 닫힌집합이고 유계라 하자. $S = \emptyset$이면 콤팩트이다. $S \ne \emptyset$이면 $S$를 포함하는 닫힌 쌍곡 원판 $D$가 있고, $D$는 콤팩트이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $S = D \cap S$는 콤팩트이다.

**5의 증명.** $(z_n)$이 $(\mathfrak{H}, d_{\mathfrak{H}})$의 코시 수열이라 하자. [[cauchy-sequence-in-metric-space|거리공간의 코시 수열]]의 (4)에 의해 유계이므로([[bounded-sequence-in-metric-space]]) 모든 항이 드는 닫힌 쌍곡 원판 $D$가 있다. $(z_n)$은 $D$에서도 코시 수열이고(같은 항목의 (6)), $D$는 (4)에 의해 콤팩트이므로 [[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (2)에 의해 완비이다. 따라서 $(z_n)$은 $D$의 어떤 점으로 수렴한다.

**6의 증명.** $K = \emptyset$이거나 $O = \mathfrak{H}$이면 $\varepsilon = 1$로 충분하다. $K \ne \emptyset$이고 $O \ne \mathfrak{H}$라 하자. $F = \mathfrak{H} - O$는 공집합이 아니고, (3)에 의해 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 닫힌집합이다. 거리공간 $(\mathfrak{H}, d_{\mathfrak{H}})$에서 $p$와 $F$ 사이의 거리 $\operatorname{dist}(p, F)$는 $p$에 대해 연속이고([[distance-to-a-set|점과 집합 사이의 거리]]의 (3)), $p \in K$이면 $p \notin F$이므로 양수이다(같은 항목의 (5)). $K$는 콤팩트이고 공집합이 아니므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 $K$ 위에서 최솟값 $\varepsilon > 0$이 있다. $p \in K$이고 $d_{\mathfrak{H}}(p, z) < \varepsilon$이면 $d_{\mathfrak{H}}(p, z) < \operatorname{dist}(p, F)$이므로 $z \notin F$, 곧 $z \in O$이다.
:::

## 예시와 반례

:::example[중심이 1 + 2i 이고 반지름이 ln 3 인 쌍곡원]
$\cosh(\ln 3) = \tfrac{5}{3}$이고 $\sinh(\ln 3) = \tfrac{4}{3}$입니다. (1)에 의해 유클리드 중심은 $1 + \tfrac{10}{3}i$이고 유클리드 반지름은 $\tfrac{8}{3}$입니다. 가장 높은 점은 $1 + 6i$, 가장 낮은 점은 $1 + \tfrac{2}{3}i$이고 허수부가 각각 $2$의 세 배와 $\tfrac{1}{3}$배입니다. 쌍곡 중심의 높이 $2$는 두 높이의 기하평균이고, 유클리드 중심의 높이 $\tfrac{10}{3}$은 산술평균입니다.
:::

:::example[유클리드 원에서 쌍곡 중심 찾기]
중심이 $5i$이고 반지름이 $3$인 유클리드 원은 $3 < 5$이므로 $\mathfrak{H}$에 듭니다. (2)에 의해 쌍곡 중심은 $i\sqrt{25 - 9} = 4i$이고 쌍곡 반지름은 $\operatorname{artanh}\tfrac{3}{5} = \ln 2$입니다. 세로축 위의 두 점 $8i$와 $2i$가 $4i$에서 모두 $\ln 2$만큼 떨어져 있습니다.
:::

:::counterexample[유클리드 거리로 유계이고 𝔥 에서 닫혀 있지만 콤팩트가 아닌 집합]
$S = \{it : 0 < t \le 1\}$은 $\mathfrak{H}$에서 닫힌집합이고 $|z| \le 1$이어서 유클리드 거리로 유계입니다. 그러나 $d_{\mathfrak{H}}(i, it) = -\ln t$는 $t$를 작게 하면 얼마든지 커지므로 $d_{\mathfrak{H}}$로 유계가 아니고, (4)에 의해 콤팩트가 아닙니다. $n$번째 항이 $\tfrac{1}{n}i$인 수열은 유클리드 거리로는 코시 수열이지만 $\mathfrak{H}$의 점으로 수렴하지 않습니다. 쌍곡 거리로는 코시 수열이 아니어서 (5)와 어긋나지 않습니다.
:::

:::counterexample[콤팩트가 아닌 닫힌집합 하나에는 함께 통하는 여유가 없다]
$O = \{z \in \mathfrak{H} : -1 < \operatorname{Re} z < 1\}$이고 $K = \{it : 0 < t\}$이면 $K$는 $\mathfrak{H}$에서 닫힌집합이고 $K \subseteq O$입니다. 그런데 $1 + it$는 $O$의 점이 아니고, $d_{\mathfrak{H}}(it, 1 + it) = 2\operatorname{arsinh}\tfrac{1}{2t}$는 $t$를 크게 하면 얼마든지 작아집니다. 어떤 $\varepsilon > 0$을 잡아도 (6)의 결론이 깨지는 점 $it$가 있습니다. $K$는 $d_{\mathfrak{H}}$로 유계가 아니어서 콤팩트가 아닙니다.
:::

## 확인 질문

:::check[쌍곡원의 쌍곡 중심과 유클리드 중심이 같을 수 있는가?]
없습니다. 반지름 $r$은 양수이므로 $1 < \cosh r$이고, 유클리드 중심의 허수부 $y\cosh r$은 쌍곡 중심의 허수부 $y$보다 큽니다.
:::

:::check[쌍곡 반지름이 $r$로 같은 두 쌍곡원의 유클리드 반지름은 같은가?]
중심의 허수부가 같을 때에만 같습니다. 유클리드 반지름은 $y\sinh r$이고, 실수축에 가까운 원일수록 작게 보입니다. 두 원은 중심을 중심으로 보내는 $h_A$로 서로 옮겨지므로 쌍곡 거리로 보면 같은 모양입니다.
:::
