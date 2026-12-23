---
title: 데바니의 혼돈과 초깃값에 대한 민감성
title_en: Devaney Chaos and Sensitive Dependence on Initial Conditions
aliases: [혼돈, 데바니 혼돈, 초깃값에 민감, 초깃값에 대한 민감성, chaos, Devaney chaos, chaotic map, sensitive dependence on initial conditions]
kind: theorem
field: dynamical-systems
msc: ["37B05", "37D45", "37B10"]
level: undergrad
summary: 무한한 거리공간 위의 연속함수가 위상적으로 추이적이고 주기점이 조밀할 때 데바니의 뜻으로 혼돈이라 한다. 이 두 조건에서 초깃값에 민감하다는 것이 따라 나옴을 증명한다. 혼돈은 위상 켤레로 언제나 옮겨지고 민감성은 콤팩트 거리공간에서 옮겨지지만 콤팩트가 아니면 그렇지 않을 수 있다. 글자가 둘 이상일 때 이동 사상은 혼돈이다.
requires: [set, set-operations, function, function-composition, image-and-preimage, inverse-function, injective-surjective-bijective, finite-set, image-of-finite-set, divisibility, division-theorem, well-ordering-principle, absolute-value, power-of-a-real-number, real-order-axioms, archimedean-property, maximum-of-finite-set, metric-space, metric-space-examples, open-ball, open-ball-is-open, metric-space-is-hausdorff, topological-space, topology-examples, hausdorff-space, neighborhood, continuous-map, continuity-in-metric-spaces, homeomorphism, dense-subset, closure-by-neighborhoods, cluster-point-in-a-space, compact-space, compact-metric-space-sequences, uniformly-continuous-map, continuous-on-compact-is-uniformly-continuous, iterates-of-a-map, periodic-point-of-a-map, space-of-infinite-sequences-of-letters, shift-map, topological-conjugacy, topological-transitivity]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, 민감성의 정의 (pp.295–296), (11.9)–(11.11) 과 데바니의 정의 (p.296), Lemma 11.3 (p.297); 11.5절 Symbolic dynamics, Lemma 11.9 다음 문단 (p.303)"
    checked: original
    note: "정의와 (1)의 증명의 길은 출처의 것이다. 출처의 정의도 무한한 거리공간 위의 연속함수에 두 조건만 요구한다. 출처는 모든 점에서 어떤 주기 궤도까지의 거리를 처음에는 'at least 4δ' 라고 말하고 뒤에서는 'larger than 4δ' 라고 적는데, 이 항목은 4δ 이상으로 충분함을 부등식에서 밝힌다. 출처는 모든 x 에 y 와 n 이 있다는 조건을 민감성이라 하고 n ∈ ℕ 으로 둔다. (4)는 출처의 예 (11.9), (11.11)과 켤레 x⁻¹ 에서 1 + μ = 2 로 둔 것이고, 콤팩트이면 민감성이 지켜진다는 (3)은 출처가 괄호 안에서 말한다. (5)는 정의 다음 문장에 증명 없이 있다. 이동 사상이 혼돈이라는 (6)은 p.303 에 있고, 민감성을 직접 보이는 것은 출처에서 연습으로 남긴 일이다."
  - ref: ruette-chaos-on-the-interval
    loc: "7.1절 Subsystems chaotic in the sense of Devaney, Definition 7.1, Proposition 7.2 (p.175), Theorem 7.4 와 그 앞 문단 (p.176); 7.3절, Proposition 7.20 의 증명 (p.190); 2.3.1소절 Definitions, Definition 2.37 (pp.25–26)"
    checked: original
    note: "출처의 정의는 추이적, 주기점의 조밀, 초깃값에 민감이라는 세 조건을 모두 적는다. (1)에 의해 무한한 거리공간에서는 두 조건만 요구하는 것과 같은 말이다. 출처의 민감성은 d(fⁿ(x), fⁿ(y)) ≥ ε 꼴이다. 상수를 줄이면 이 항목의 꼴과 같은 말이 된다. p.175 는 데바니가 주로 구간이나 실수 직선 위의 함수를 다루다가 이 정의를 도입했다고 적는다. Theorem 7.4 는 무한한 콤팩트 공간에서 추이적이고 주기점이 조밀하면 초깃값에 민감하다는 것, 곧 (1)의 콤팩트인 경우이다. 출처는 증명을 적지 않고 여러 논문에서 동시에 보인 것이라고 말한다. 참고 '세 조건으로 하는 정의'가 말하는 조건의 겹침도 같은 자리에 있다. Proposition 7.2 는 구간 사상에서는 추이적인 것과 이 뜻의 혼돈이 같은 말이라고 진술한다. 확인 질문 '민감한 함수와 고립점'의 답은 출처 p.190 이 추이적인 경우에 쉽게 알 수 있다고 적는 것과 같다."
  - ref: dionne-numerical-analysis
    loc: "부록 Chaos, discrete_dyn.tex:710–739"
    checked: original
    note: "출처는 ℝ 의 닫힌 부분집합 위의 연속함수에 대하여 초깃값에 민감, 추이적, 주기점의 조밀이라는 세 조건으로 혼돈을 정의하고, 뒤의 둘에서 앞의 것이 나온다는 것이 증명되어 있다고 문헌을 들어 적는다. 민감하고 주기점이 조밀하다는 것에서 추이성이 나오지 않고, 민감하고 추이적이라는 것에서 주기점의 조밀이 나오지 않는다고도 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
거리공간에는 거리위상([[topology-examples|위상의 예]])을 준다. 반복 $f^n$은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기점과 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]], 추이적이라는 것은 [[topological-transitivity|위상적으로 추이적인 함수]], 위상 켤레는 [[topological-conjugacy|위상 켤레]]의 것이다. 아래에서 $(X, d)$는 거리공간이고 $f : X \to X$는 연속함수이다.

**초깃값에 민감.** 실수 $\delta > 0$에 대하여 $f$가 **민감 상수 $\delta$로 초깃값에 민감**하다는 것은 정확히, 모든 $x \in X$와 모든 실수 $\varepsilon > 0$에 대하여
$$
\begin{gathered}
d(x, y) < \varepsilon, \\
d(f^n(x), f^n(y)) > \delta
\end{gathered}
$$
인 $y \in X$와 정수 $n \ge 0$이 있을 때이다. 이런 $\delta$가 있을 때 $f$가 **초깃값에 민감**하다(sensitive dependence on initial conditions)고 한다. $\delta$는 $x$와 $\varepsilon$에 따라 달라지지 않는다.

**데바니의 혼돈.** $f$가 **데바니의 뜻으로 혼돈**(chaotic in the sense of Devaney)이라는 것은 정확히, $X$가 무한집합이고, $f$가 추이적이며, $f$의 주기점 전체의 집합이 $X$에서 조밀할 때이다. 줄여서 "혼돈"이라 한다.

다음이 성립한다. (2)–(4)에서 $(Y, d_Y)$는 거리공간이고 $g : Y \to Y$는 연속함수이다.

1. (혼돈이면 민감하다) $f$가 데바니의 뜻으로 혼돈이면 $f$는 초깃값에 민감하다.
2. (혼돈은 옮겨진다) $f$와 $g$가 위상 켤레이면, $f$가 혼돈인 것은 정확히 $g$가 혼돈일 때이다. 또 $f$가 혼돈이고 $Y$가 무한집합이며 $h \circ f = g \circ h$인 연속인 전사 $h : X \to Y$가 있으면 $g$는 혼돈이다.
3. (콤팩트이면 민감성도 옮겨진다) $X$가 콤팩트이고 $f$와 $g$가 위상 켤레이면, $f$가 초깃값에 민감한 것은 정확히 $g$가 초깃값에 민감할 때이다.
4. (콤팩트가 아닌 경우) $X = Y = \{x \in \mathbb{R} : x > 0\}$에 보통 거리의 부분공간 거리를 주고 $f(x) = 2x$, $g(x) = \dfrac x2$라 하자. $h(x) = \dfrac1x$은 $f$를 $g$로 옮기는 위상 켤레이다. $f$는 모든 양수를 민감 상수로 하여 초깃값에 민감하지만, $g$는 초깃값에 민감하지 않다. $f$와 $g$는 둘 다 혼돈이 아니다.
5. (유한한 공간) $X$가 공집합이 아닌 유한집합이면, $f$가 추이적이고 주기점이 조밀한 것은 정확히 $X$가 하나의 주기 궤도일 때이다.
6. (이동 사상) $N$이 자연수일 때, $\{1, \dots, N\}^{\mathbb{N}}$ 위의 [[shift-map|이동 사상]]이 혼돈인 것은 정확히 $N \ge 2$일 때이다. $N \ge 2$이면 $0 < \delta < 1$인 모든 실수 $\delta$가 민감 상수이다.
:::

:::english
Metric spaces carry the metric topology. The iterates $f^n$ are as in the entry on iterates and orbits of a map, periodic points and periodic orbits as in the entry on periodic points and least periods, transitivity as in the entry on topologically transitive maps, and topological conjugacy as in the entry of that name. Throughout, $(X, d)$ is a metric space and $f : X \to X$ is a continuous function.

**Sensitive dependence.** For a real number $\delta > 0$, $f$ has **sensitive dependence on initial conditions with sensitivity constant $\delta$** exactly when for every $x \in X$ and every real $\varepsilon > 0$ there are $y \in X$ and an integer $n \ge 0$ with
$$
\begin{gathered}
d(x, y) < \varepsilon, \\
d(f^n(x), f^n(y)) > \delta.
\end{gathered}
$$
When there is such a $\delta$, we say that $f$ has **sensitive dependence on initial conditions**, or is **sensitive**. The number $\delta$ does not depend on $x$ or $\varepsilon$.

**Devaney chaos.** $f$ is **chaotic in the sense of Devaney** exactly when $X$ is infinite, $f$ is transitive, and the set of all periodic points of $f$ is dense in $X$. We say "chaotic" for short.

The following hold. In (2)–(4), $(Y, d_Y)$ is a metric space and $g : Y \to Y$ is a continuous function.

1. (Chaos implies sensitivity) If $f$ is chaotic in the sense of Devaney, then $f$ has sensitive dependence on initial conditions.
2. (Chaos is carried over) If $f$ and $g$ are topologically conjugate, then $f$ is chaotic exactly when $g$ is chaotic. Moreover, if $f$ is chaotic, $Y$ is infinite and there is a continuous surjection $h : X \to Y$ with $h \circ f = g \circ h$, then $g$ is chaotic.
3. (On compact spaces sensitivity is carried over too) If $X$ is compact and $f$ and $g$ are topologically conjugate, then $f$ is sensitive exactly when $g$ is sensitive.
4. (Without compactness) Give $X = Y = \{x \in \mathbb{R} : x > 0\}$ the subspace metric of the usual metric and let $f(x) = 2x$, $g(x) = \dfrac x2$. Then $h(x) = \dfrac1x$ is a topological conjugacy carrying $f$ to $g$. The map $f$ is sensitive with every positive number as a sensitivity constant, but $g$ is not sensitive. Neither $f$ nor $g$ is chaotic.
5. (Finite spaces) If $X$ is a nonempty finite set, then $f$ is transitive with dense periodic points exactly when $X$ is a single periodic orbit.
6. (The shift map) For a natural number $N$, the shift map on $\{1, \dots, N\}^{\mathbb{N}}$ is chaotic exactly when $N \ge 2$. If $N \ge 2$, every real $\delta$ with $0 < \delta < 1$ is a sensitivity constant.
:::

## 직관

내일의 날씨를 계산하려면 오늘의 온도를 넣어야 합니다. 온도계의 눈금은 유한하므로 처음 값에는 늘 작은 오차가 있습니다. 초깃값에 민감하다는 것은, 오차를 아무리 줄여도 그 오차 범위 안에 언젠가 $\delta$보다 멀리 벗어나는 출발점이 있다는 말입니다. 어떤 정밀도도 먼 앞날까지 보장해 주지 않습니다. 가까운 점이 모두 벗어난다는 말은 아니고, 벗어나는 점이 하나는 있다는 말입니다.

그런데 민감하기만 한 함수는 재미없을 수 있습니다. 양수를 두 배씩 하는 함수는 작은 차이도 끝없이 키우지만, 모든 점이 그저 멀리 달아날 뿐입니다. 그래서 데바니의 정의는 다른 두 가지를 요구합니다. 어디서든 어디로든 갈 수 있다는 섞임과, 규칙적으로 되풀이되는 점이 어디에나 빽빽하다는 질서입니다. 섞임과 질서가 한 공간에서 촘촘히 얽혀 있으면 민감성은 저절로 나옵니다.

그 까닭은 이렇습니다. 점 $x$ 가까이에 주기점 $p$가 있습니다. $p$는 몇 걸음마다 $x$ 곁으로 돌아옵니다. 한편 $x$에서 멀리 떨어져 도는 다른 주기 궤도가 있고, 섞임 덕분에 $x$ 가까이의 어떤 점 $y$는 그 먼 궤도 옆에 가서 한동안 나란히 돕니다. 나란히 도는 시간을 $p$의 한 바퀴보다 길게 잡으면, $p$가 돌아와 있는 바로 그때 $y$는 멀리 있는 순간이 생깁니다. $p$와 $y$가 서로 멀리 떨어졌으니 $x$에서 출발한 점은 둘 가운데 하나와는 멀어져 있을 수밖에 없습니다.

민감성은 거리를 써서 하는 말이라 눈금을 바꾸면 사라질 수 있습니다. (4)에서는 $\frac1x$이라는 눈금이 먼 곳을 $0$ 옆으로 눌러 담아, 벌어지던 거리가 줄어드는 거리로 바뀝니다. 반면 추이성과 주기점의 조밀은 열린집합만으로 하는 말이라 언제나 옮겨집니다. 정의에 민감성을 넣지 않아도 되는 것이 그래서 반갑습니다.

## 증명

:::idea
(1)에서는 서로소인 두 주기 궤도를 잡아, 어떤 점 $x$라도 둘 가운데 하나와는 $4\delta$ 이상 떨어지게 한다. $x$ 가까이의 주기점 $p$와, $x$ 가까이에서 출발해 먼 주기 궤도를 한동안 따라가는 점 $y$를 추이성으로 얻는다. $p$가 제자리로 돌아오는 때에 $p$와 $y$의 거리가 $2\delta$보다 크므로 삼각부등식으로 끝난다.
:::

:::hint
$f^k(y)$가 먼 주기점 $q$ 가까이에 오기만 해서는 모자란다. 그 뒤로 $n$걸음 동안 $q$의 궤도 가까이에 머물게 하는 열린집합을 적어 보라. $n$은 $p$의 주기이다.
:::

:::proof
**1의 증명.** $f$가 혼돈이라 하자. 먼저 서로소인 두 주기 궤도가 있음을 보인다. $X$는 공집합이 아니고 주기점이 조밀하므로 주기점이 있다. 그 궤도를 $O_1$이라 하면 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의해 $O_1$은 유한집합이다. 거리공간에서 [[metric-space-is-hausdorff|유한 부분집합은 닫혀 있고]] $X$는 무한집합이므로 $X - O_1$은 공집합이 아닌 열린집합이고, 여기에 주기점이 있다. 그 궤도를 $O_2$라 하면 $O_2 \ne O_1$이므로 같은 항목의 (3)에 의해 $O_1 \cap O_2 = \emptyset$이다.

$O_1$의 점과 $O_2$의 점 사이의 거리는 유한 개의 양수이므로 [[maximum-of-finite-set|최솟값]]이 있고 그것은 양수이다. 그 최솟값을 $8\delta$라 하면 $\delta > 0$이다. 모든 $x \in X$에 대하여, $O_1$과 $O_2$ 가운데 적어도 하나는 모든 점이 $x$에서 $4\delta$ 이상 떨어져 있다. 그렇지 않다면 $d(x, z_1) < 4\delta$, $d(x, z_2) < 4\delta$인 $z_1 \in O_1$, $z_2 \in O_2$가 있어 $d(z_1, z_2) < 8\delta$가 되기 때문이다. $\delta$가 민감 상수임을 보인다.

$x \in X$와 $\varepsilon > 0$이 주어졌다 하고, $\varepsilon' = \min\{\varepsilon, \delta\}$로 둔다. $q$를 $O_1$과 $O_2$ 가운데 모든 점이 $x$에서 $4\delta$ 이상 떨어진 것의 원소라 하자. 주기점이 조밀하므로 $d(x, p) < \varepsilon'$인 주기점 $p$가 있다. 그 가장 작은 주기를 $n$이라 하자. 집합
$$
\begin{aligned}
W = \{z \in X : {}&0 \le i \le n - 1 \text{이면} \\
&d(f^i(z), f^i(q)) < \delta\}
\end{aligned}
$$
은 $q$를 원소로 갖고, 열린 공 $B(f^i(q), \delta)$의 $f^i$에 의한 역상 $n$개의 교집합이므로 [[topological-space|위상공간]]의 (2)에 의해 열린집합이다. $f$가 추이적이므로 $d(x, y) < \varepsilon'$이고 $f^k(y) \in W$인 $y \in X$와 정수 $k \ge 0$이 있다.

$n \mid k + j$이고 $0 \le j \le n - 1$인 정수 $j$가 있다. $k$를 $n$으로 나눈 나머지가 $0$이면 $j = 0$이고, 나머지 $r$이 양수이면 $j = n - r$이다. $f^k(y) \in W$이므로 $d(f^{k+j}(y), f^j(q)) < \delta$이고, $n \mid k + j$이므로 $f^{k+j}(p) = p$이다. $f^j(q)$는 $q$의 궤도의 점이므로 $d(x, f^j(q)) \ge 4\delta$이다. 삼각부등식에 의해
$$
\begin{aligned}
&d(f^{k+j}(p), f^{k+j}(y)) \\
&\quad \ge d(x, f^j(q)) - d(x, p) \\
&\qquad - d(f^j(q), f^{k+j}(y)) \\
&\quad > 4\delta - \delta - \delta = 2\delta
\end{aligned}
$$
이다. 따라서 $d(f^{k+j}(x), f^{k+j}(p))$와 $d(f^{k+j}(x), f^{k+j}(y))$ 가운데 적어도 하나는 $\delta$보다 크다. 둘 다 $\delta$ 이하이면 $d(f^{k+j}(p), f^{k+j}(y)) \le 2\delta$가 되기 때문이다. $d(x, p) < \varepsilon$이고 $d(x, y) < \varepsilon$이므로 $p$나 $y$가 찾던 점이다.

**2의 증명.** $h$가 $f$를 $g$로 옮기는 위상 켤레이면 $h$는 전단사이므로 $X$가 무한집합인 것은 정확히 $Y$가 무한집합일 때이다. 추이성은 [[topological-transitivity|위상적으로 추이적인 함수]]의 (6)에 의해, 주기점의 조밀은 [[topological-conjugacy|위상 켤레]]의 (3)의 (iii)에 의해 양쪽으로 옮겨진다. 둘째 문장은 같은 (6)과 위상 켤레의 (4)의 (iii)이다.

**3의 증명.** $h$를 $f$를 $g$로 옮기는 위상 켤레라 하자. $X$가 콤팩트이면 [[compact-space|콤팩트 공간]]의 (7)의 (ii)에 의해 $Y$도 콤팩트이다. $h^{-1}$이 $g$를 $f$로 옮기는 위상 켤레이므로 한 방향만 보이면 된다. $f$가 민감 상수 $\delta$로 민감하다고 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상]]의 (1)에 의해 $h^{-1} : Y \to X$는 고르게 연속이므로, $d_Y(u, v) < \eta$이면 $d(h^{-1}(u), h^{-1}(v)) < \delta$인 실수 $\eta > 0$이 있다. $\frac{\eta}{2}$가 $g$의 민감 상수임을 보인다.

$u \in Y$와 $\varepsilon > 0$이 주어지면 $x = h^{-1}(u)$로 둔다. $h$가 $x$에서 연속이므로 $d(x, y) < \varepsilon_1$이면 $d_Y(h(x), h(y)) < \varepsilon$인 $\varepsilon_1 > 0$이 있다. $d(x, y) < \varepsilon_1$이고 $d(f^n(x), f^n(y)) > \delta$인 $y$와 $n \ge 0$을 잡고 $v = h(y)$라 하자. $d_Y(u, v) < \varepsilon$이다. $h^{-1}(g^n(u)) = f^n(x)$, $h^{-1}(g^n(v)) = f^n(y)$이고 두 점의 거리가 $\delta$ 이상이므로 $\eta$의 성질에 의해 $d_Y(g^n(u), g^n(v)) \ge \eta > \frac{\eta}{2}$이다.

**4의 증명.** $h$는 자신의 역함수이고 연속이며 $h(f(x)) = \frac{1}{2x} = g(h(x))$이다. $\delta > 0$이라 하자. $x \in X$와 $\varepsilon > 0$에 대하여 $y = x + \frac{\varepsilon}{2}$로 두면 $|x - y| < \varepsilon$이고 $|f^n(x) - f^n(y)| = 2^n \cdot \frac{\varepsilon}{2}$이다. $2^n \ge n$이고 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $n \cdot \frac{\varepsilon}{2} > \delta$인 자연수 $n$이 있으므로 $f$는 민감 상수 $\delta$로 민감하다. 한편 모든 $x, y \in Y$와 $n \ge 0$에서 $|g^n(x) - g^n(y)| = 2^{-n}|x - y| \le |x - y|$이므로, $\delta > 0$이 무엇이든 $\varepsilon = \delta$로 두면 $|x - y| < \varepsilon$인 어떤 $y$에서도 $|g^n(x) - g^n(y)| > \delta$가 될 수 없다. 따라서 $g$는 민감하지 않다. $x > 0$이면 모든 자연수 $n$에서 $f^n(x) = 2^n x \ne x$이므로 $f$에는 주기점이 없다. 공집합은 $X$에서 조밀하지 않으므로 $f$는 혼돈이 아니고, (2)에 의해 $g$도 혼돈이 아니다.

**5의 증명.** 거리공간은 $T_1$ 공간이므로 위상적으로 추이적인 함수의 (3)의 (ii)에 의해 $f$가 추이적인 것은 정확히 $X$가 하나의 주기 궤도일 때이다. 이때 $X$의 모든 점이 주기점이므로 주기점은 조밀하다.

**6의 증명.** $E = \{1, \dots, N\}^{\mathbb{N}}$이라 하자. $N = 1$이면 $E$는 한 점이므로 무한집합이 아니다. $N \ge 2$이면 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]]의 (7)에 의해 $E$는 비가산이므로 무한집합이고, 위상적으로 추이적인 함수의 (7)에 의해 이동 사상은 추이적이며, [[shift-map|이동 사상]]의 (6)에 의해 주기점이 조밀하다. 따라서 혼돈이다.

$N \ge 2$이고 $0 < \delta < 1$이라 하자. $s \in E$와 $\varepsilon > 0$에 대하여 $\frac1n < \varepsilon$인 자연수 $n$을 잡고, $n + 1$번째 글자만 $s$와 다른 열 $t$를 잡는다. $d(s, t) = \frac{1}{n + 1} < \varepsilon$이고 $\operatorname{shift}^n(s)$와 $\operatorname{shift}^n(t)$는 첫 글자가 다르므로 거리가 $1 > \delta$이다.
:::

## 예시와 반례

:::counterexample[주기점은 조밀하지만 섞이지 않는 함수]
$[0, 1]$에서 $f(x) = x$이면 모든 점이 고정점이므로 주기점이 조밀합니다. 하지만 [[topological-transitivity|위상적으로 추이적인 함수]]의 (5)에 의해 추이적이 아니고, 두 점 사이의 거리가 변하지 않으므로 초깃값에 민감하지도 않습니다. (1)의 가정에서 추이성을 뺄 수 없습니다.
:::

:::counterexample[무한집합이라는 조건을 뺀 경우]
이산 거리를 준 $X = \{1, 2, 3\}$에서 세 점을 차례로 도는 함수는 추이적이고 모든 점이 주기점입니다. 하지만 $\varepsilon = 1$이면 $d(x, y) < \varepsilon$인 $y$는 $x$뿐이어서 초깃값에 민감할 수 없습니다. (5)에 의해 유한한 공간에서는 언제나 이런 한 바퀴 돌기만 나옵니다.
:::

:::example[가까운 두 열이 멀어지는 때]
$N = 2$이고 $s$가 모든 글자가 $1$인 열, $t$가 $11$번째 글자만 $2$인 열이면 $d(s, t) = \frac{1}{11}$입니다. 한 걸음마다 갈라지는 자리가 앞으로 당겨져 거리는 $\frac{1}{11}, \frac{1}{10}, \dots, \frac12, 1$로 커지고, 열 걸음 뒤에 $1$이 됩니다. 그다음 걸음에서는 $t$의 글자 $2$가 지워지므로 두 열이 같아집니다. 민감성은 거리가 한 번 $\delta$를 넘는다는 말이고, 그 뒤로도 계속 멀다는 말이 아닙니다.
:::

:::remark[세 조건으로 하는 정의]
책에 따라 추이성, 주기점의 조밀, 초깃값에 대한 민감성의 세 조건으로 혼돈을 정의합니다. 무한한 거리공간에서는 (1)에 의해 셋째 조건이 앞의 두 조건에서 따라 나오므로 두 정의가 같습니다.
:::

## 확인 질문

:::check[민감한 함수와 고립점]
$f$가 초깃값에 민감하면 $X$에 고립점이 있을 수 있을까요?

---

없습니다. $x$가 고립점이면 $B(x, \varepsilon) = \{x\}$인 $\varepsilon > 0$이 있습니다. 이 $\varepsilon$에 대하여 $d(x, y) < \varepsilon$인 $y$는 $x$ 자신뿐이고, 모든 $n$에서 $d(f^n(x), f^n(x)) = 0$이므로 $\delta > 0$보다 커질 수 없습니다.
:::

:::check[증명에서 y 만으로 충분한가]
(1)의 증명은 $p$나 $y$ 가운데 하나가 $x$에서 멀어진다고만 말합니다. $x$ 자신이 주기점일 때 $p = x$로 잡으면 어느 쪽이 멀어질까요?

---

$p = x$이면 $f^{k+j}(x) = f^{k+j}(p)$이므로 두 점의 거리가 $0$입니다. 따라서 멀어지는 쪽은 $y$이고, $d(f^{k+j}(x), f^{k+j}(y)) > 2\delta$입니다.
:::
