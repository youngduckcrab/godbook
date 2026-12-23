---
title: 무리수 회전의 조밀한 궤도
title_en: Dense Orbits of Irrational Rotations
aliases: [무리수 회전의 궤도의 조밀성, 무리수의 배수의 조밀성, irrational rotation is minimal, density of the multiples of an irrational number modulo one]
kind: theorem
field: dynamical-systems
msc: ["37E10", "37B05", "11J04"]
level: undergrad
summary: α 가 무리수이면 원을 α 만큼 거듭 돌릴 때 어느 점에서 출발해도 궤도가 원에서 조밀함을, 디리클레 근사 정리로 얻은 짧은 걸음을 되풀이해 증명한다. 따라서 무리수 회전은 위상적으로 추이적이지만 주기점이 없고 혼돈이 아니다. 거꾸로 회전이 추이적이거나 조밀한 궤도를 가지면 α 는 무리수이다.
requires: [injective-surjective-bijective, set-operations, finite-set, maximum-of-finite-set, archimedean-property, triangle-inequality, rational-and-irrational-numbers, floor-function, dirichlet-approximation-theorem, metric-space, open-ball, open-ball-is-open, continuity-in-metric-spaces, hausdorff-space, metric-space-is-hausdorff, closed-set, neighborhood, dense-subset, closure-by-neighborhoods, cluster-point-in-a-space, circle-from-interval, iterates-of-a-map, periodic-point-of-a-map, topological-conjugacy, topological-transitivity, devaney-chaos, tent-map-is-chaotic, circle-rotation]
proof: full
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "2.1.5소절 Transitivity vs. mixing – summary theorems, Definition 2.22 (p.20)"
    checked: original
    note: "출처는 무리수 회전이 모든 반복까지 추이적(totally transitive)이고 주기점이 없다고 증명 없이('one can show') 적고, 추이적인 구간 사상에 관한 정리를 그래프 위의 사상으로 넓힐 때 무리수 회전을 빼야 한다고 말한다. (4)와 (5)의 (b)는 그 가운데 회전 자신의 추이성만 다루며, 증명은 이 사이트가 썼다."
  - ref: mathlib4-dynamics
    loc: "denseRange_zsmul_coe_iff, Topology/Instances/AddCircle/DenseSubgroup.lean:59–66; eq_empty_or_univ_of_smul_invariant_closed 와 isMinimal_iff_isClosed_smul_invariant, Dynamics/Minimal.lean:93–106"
    checked: original
    note: "첫 정리는 둘레가 p 인 원에서 a 의 정수배 전체가 조밀한 것과 a/p 가 무리수인 것이 같은 말이라는 것이다. 출처는 음의 정수배도 함께 모으고, 이 항목의 궤도는 0 이상인 정수 번 돌린 것만 모은다. 출처의 증명은 실수의 덧셈 부분군이 조밀하거나 한 원소로 생성된다는 것을 쓰고, 이 항목의 증명은 디리클레 근사 정리로 짧은 걸음을 얻는 길이라 다르다. 둘째 파일은 모든 궤도가 조밀한 작용을 극소(minimal)라 하고, 그것이 닫힌 불변집합이 공집합과 전체뿐이라는 것과 같은 말임을 보인다. (5)의 (d)가 이 조건이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C Ergodic theory, (C.3) (p.227), 각주 447 (p.228)"
    checked: original
    note: "출처의 각주는 한 점의 궤도가 원에서 조밀한 것과 각이 무리수인 것이 같은 말이라는 것을 크로네커의 정리라 부르고 증명은 적지 않는다. (2)와 (5)의 (a), (c)가 이것이다. 출처의 각은 라디안이라 무리수라는 조건은 그것을 2π 로 나눈 수에 대한 것으로 읽어야 하고, 같은 쪽 앞의 Proposition C.4 (p.227)는 그렇게 적는다."
  - ref: lebl-basic-analysis-2
    loc: "11.6.1소절 Exercises, Exercise 11.6.10 의 힌트 (p.177)"
    checked: original
    note: "출처는 e^{in} 의 열이 원에서 조밀하다는 것을 'Kronecker density theorem' 이라 부르고 증명 없이 쓰게 한다. 이 항목의 (2)에서 α = 1/(2π), z = 1, K = 1 로 둔 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
원 $\mathbb{T}$와 거리 $d(z, w) = |z - w|$, 함수 $e(t) = \exp(2\pi i t)$, 회전 $\operatorname{rot}_\alpha$는 [[circle-rotation|원의 회전]]의 것이다. 궤도와 $f$-불변은 [[iterates-of-a-map|함수의 반복과 궤도]], 추이적이라는 것은 [[topological-transitivity|위상적으로 추이적인 함수]], 초깃값에 민감하다는 것과 혼돈은 [[devaney-chaos|데바니의 혼돈과 초깃값에 대한 민감성]]의 것이다. 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 뜻이다. $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 값이다.

(1)–(4)에서 $\alpha$는 무리수이다. 다음이 성립한다.

1. ($\alpha$의 배수와 정수) $c$가 실수이고 $\varepsilon$이 양의 실수, $K$가 자연수이면,
   $$
   |n\alpha - m - c| < \varepsilon
   $$
   이고 $n \ge K$인 자연수 $n$과 정수 $m$이 있다.
2. (모든 궤도가 조밀하다) 모든 $z \in \mathbb{T}$와 모든 자연수 $K$에 대하여 $\{\operatorname{rot}_\alpha^n(z) : n \ge K\}$는 $\mathbb{T}$에서 조밀하다. 특히 모든 점의 궤도가 $\mathbb{T}$에서 조밀하다.
3. (바닥을 뺀 수) $\beta$를 실수라 하고 자연수 $n$에 대하여 $t_n = n\alpha + \beta - \lfloor n\alpha + \beta \rfloor$으로 두자. $0 \le y \le 1$인 모든 실수 $y$와 모든 양의 실수 $\varepsilon$에 대하여 $|t_n - y| < \varepsilon$인 자연수 $n$이 무한히 많다. 특히 $\{t_n : n \in \mathbb{N}\}$은 $[0, 1]$에서 조밀하다.
4. (추이적이지만 혼돈이 아니다) $\operatorname{rot}_\alpha$는 위상적으로 추이적이지만, 주기점이 없고 초깃값에 민감하지 않으며 데바니의 뜻으로 혼돈이 아니다.
5. (정확히 무리수일 때) $\alpha$가 실수이면 다음 넷은 서로 같은 말이다.
   - (a) $\alpha$는 무리수이다.
   - (b) $\operatorname{rot}_\alpha$는 위상적으로 추이적이다.
   - (c) 궤도가 $\mathbb{T}$에서 조밀한 점이 $\mathbb{T}$에 있다.
   - (d) $\mathbb{T}$의 부분집합 $F$가 공집합이 아니고 닫힌집합이며 $\operatorname{rot}_\alpha$-불변이면 $F = \mathbb{T}$이다.
:::

:::english
The circle $\mathbb{T}$ with the metric $d(z, w) = |z - w|$, the function $e(t) = \exp(2\pi i t)$ and the rotation $\operatorname{rot}_\alpha$ are as in the entry on rotations of the circle. Orbits and $f$-invariant sets, topological transitivity, sensitive dependence on initial conditions and chaos, and dense subsets are as in the corresponding entries, and $\lfloor x \rfloor$ is the floor of $x$.

In (1)–(4) the number $\alpha$ is irrational. The following hold.

1. (Multiples of $\alpha$ and integers) If $c$ is a real number, $\varepsilon$ a positive real number and $K$ a natural number, there are a natural number $n \ge K$ and an integer $m$ with
   $$
   |n\alpha - m - c| < \varepsilon.
   $$
2. (Every orbit is dense) For every $z \in \mathbb{T}$ and every natural number $K$, the set $\{\operatorname{rot}_\alpha^n(z) : n \ge K\}$ is dense in $\mathbb{T}$. In particular, the orbit of every point is dense in $\mathbb{T}$.
3. (Subtracting the floor) Let $\beta$ be a real number and put $t_n = n\alpha + \beta - \lfloor n\alpha + \beta \rfloor$ for natural numbers $n$. For every real $y$ with $0 \le y \le 1$ and every positive real $\varepsilon$ there are infinitely many natural numbers $n$ with $|t_n - y| < \varepsilon$. In particular, $\{t_n : n \in \mathbb{N}\}$ is dense in $[0, 1]$.
4. (Transitive but not chaotic) The map $\operatorname{rot}_\alpha$ is topologically transitive, but it has no periodic points, does not have sensitive dependence on initial conditions, and is not chaotic in the sense of Devaney.
5. (Exactly the irrational case) For a real number $\alpha$ the following four statements are equivalent.
   - (a) $\alpha$ is irrational.
   - (b) $\operatorname{rot}_\alpha$ is topologically transitive.
   - (c) There is a point of $\mathbb{T}$ whose orbit is dense in $\mathbb{T}$.
   - (d) If a subset $F$ of $\mathbb{T}$ is nonempty, closed and $\operatorname{rot}_\alpha$-invariant, then $F = \mathbb{T}$.
:::

## 직관

둘레가 $1$인 원형 트랙을 보폭 $\alpha$로 걷습니다. $\alpha$가 무리수이면 한 번 밟은 자리를 다시 밟지 못합니다. 그런데 트랙에는 자리가 한정되어 있어서, 발자국이 많아지면 그 가운데 둘은 아주 가까워집니다. $a$번째와 $b$번째 발자국이 가깝다면, $b - a$걸음은 전체로 보아 아주 짧은 한 걸음입니다. [[dirichlet-approximation-theorem|디리클레 근사 정리]]는 이 짧은 걸음 $\theta = q\alpha - p$를 원하는 만큼 짧게 찾아 줍니다.

이제 $q$걸음을 한 묶음으로 보고 묶음을 되풀이하면, 짧은 보폭 $\theta$로 트랙을 천천히 훑는 셈입니다. 폭이 $\varepsilon$인 과녁은 보폭이 $\varepsilon$보다 짧은 사람을 피할 수 없습니다. $\theta$가 음수이면 뒤로 훑을 뿐이고, 원에서는 뒤로 가도 어느 자리에나 닿습니다.

$\alpha$가 무리수라는 것은 $\theta \ne 0$에서 쓰입니다. $\alpha$가 유리수이면 짧은 걸음을 찾다가 길이가 $0$인 걸음을 만나고, 그것으로는 아무 데도 가지 못합니다.

(4)는 앞 단원의 정리들과 나란히 놓고 볼 만합니다. 궤도가 온 원을 누비고 다닌다는 점에서 회전은 텐트 사상과 닮았습니다. 하지만 회전에서는 이웃한 점들이 나란히 함께 누비고 다니므로, 한 점의 앞날을 알면 가까운 점의 앞날도 압니다.

## 증명

:::idea
$0 < |q\alpha - p| < \varepsilon$인 정수 $q \ge 1$과 $p$를 잡고 $\theta = q\alpha - p$의 배수로 목표에 다가간다. $\theta$의 부호에 따라 목표를 정수만큼 앞이나 뒤로 옮겨 둔다. 나머지는 $e$의 연속과, 고립점이 없는 공간에서 조밀한 궤도가 추이성을 준다는 정리에서 나온다.
:::

:::hint
$\theta > 0$이면 $c + j$가 충분히 큰 자연수 $j$를 잡고, $k\theta \le c + j$인 가장 큰 정수 $k$를 본다. $k\theta$는 $c + j$와 얼마나 가까운가?
:::

:::hint
(3)에서 $y$가 $0$이나 $1$이면 과녁을 구간 안쪽으로 조금 옮긴다. $0 < n\alpha + \beta - m < 1$이면 $m$은 $n\alpha + \beta$의 바닥이다.
:::

:::proof
**1의 증명.** [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\frac1N < \varepsilon$인 자연수 $N$이 있다. [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 (1)과 (3)에 의해 $1 \le q \le N$인 정수 $q$와 정수 $p$가 있어, $\theta = q\alpha - p$로 두면
$$
0 < |\theta| < \frac{1}{N + 1} < \varepsilon
$$
이다.

$\theta > 0$이라 하자. 아르키메데스 성질의 (1)에 의해 $c + j \ge K\theta$인 자연수 $j$가 있고, $k = \left\lfloor \frac{c + j}{\theta} \right\rfloor$로 둔다. $K \le \frac{c + j}{\theta}$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $k \ge K$이고, $k\theta \le c + j < (k + 1)\theta$이다. $n = kq$, $m = kp + j$로 두면 $n \ge k \ge K$이고
$$
\begin{aligned}
n\alpha - m - c &= k\theta - (c + j), \\
-\theta < k\theta - (c + j) &\le 0
\end{aligned}
$$
이므로 $|n\alpha - m - c| < \theta < \varepsilon$이다.

$\theta < 0$이라 하자. $-\alpha$는 무리수이고 $q(-\alpha) - (-p) = -\theta > 0$이다. 앞의 논법을 $-\alpha$, $-p$, $-\theta$, $-c$에 쓰면 $|n(-\alpha) - m' + c| < \varepsilon$이고 $n \ge K$인 자연수 $n$과 정수 $m'$을 얻는다. $m = -m'$으로 두면 $|n\alpha - m - c| < \varepsilon$이다.

**2의 증명.** $U$를 $\mathbb{T}$의 공집합이 아닌 열린집합이라 하자. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속인 전사이므로, $z = e(x)$인 실수 $x$와 $e(y) \in U$인 실수 $y$가 있고, $\delta > 0$이 있어 $|t - y| < \delta$인 모든 실수 $t$에서 $e(t) \in U$이다. (1)을 $c = y - x$와 $\varepsilon = \delta$에 쓰면 $|(x + n\alpha - m) - y| < \delta$이고 $n \ge K$인 자연수 $n$과 정수 $m$이 있다. [[circle-rotation|원의 회전]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{rot}_\alpha^n(z) &= e(x + n\alpha) \\
&= e(x + n\alpha - m) \in U
\end{aligned}
$$
이다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 $\{\operatorname{rot}_\alpha^n(z) : n \ge K\}$는 조밀하다. 궤도는 $K = 1$일 때의 이 집합을 포함하므로 조밀하다.

**3의 증명.** $\eta = \frac14 \min\{\varepsilon, 1\}$로 두고, $y \le \frac12$이면 $y' = y + \eta$, $y > \frac12$이면 $y' = y - \eta$라 하자. $0 < \eta \le \frac14$이므로 $\eta \le y' \le 1 - \eta$이다. $K$를 자연수라 하고 (1)을 $c = y' - \beta$와 $\eta$에 쓰면 $|n\alpha + \beta - m - y'| < \eta$이고 $n \ge K$인 자연수 $n$과 정수 $m$이 있다. 그러면 $0 < n\alpha + \beta - m < 1$이므로 바닥 함수의 (1)에 의해 $m = \lfloor n\alpha + \beta \rfloor$이고, $t_n = n\alpha + \beta - m$이다. 따라서
$$
\begin{aligned}
|t_n - y| &\le |t_n - y'| + |y' - y| \\
&< 2\eta < \varepsilon
\end{aligned}
$$
이다. $K$는 아무 자연수였으므로 이런 $n$ 전체의 집합은 위로 유계가 아니고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 무한집합이다. $[0, 1]$의 공집합이 아닌 열린집합은 그 원소 $y$를 중심으로 하는 $[0, 1]$의 열린 공을 포함하므로 근방으로 본 폐포의 (4)에 의해 $\{t_n : n \in \mathbb{N}\}$은 $[0, 1]$에서 조밀하다.

**5의 증명.** (a)이면 (2)에 의해 (c)이다.

(c)이면 (b)임을 보인다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 $\mathbb{T}$는 $T_1$ 공간이다. $\mathbb{T}$에는 고립점이 없다. $e(y) \in \mathbb{T}$이고 $U$가 $e(y)$의 근방이면, $e$가 연속이므로 $0 < s < 1$이고 $e(y + s) \in U$인 $s$가 있고, $s \notin \mathbb{Z}$이므로 $e(y + s) \ne e(y)$이기 때문이다. 따라서 [[topological-transitivity|위상적으로 추이적인 함수]]의 (2)에 의해 $\operatorname{rot}_\alpha$는 추이적이다.

(b)이면 (a)임을 대우로 보인다. $\alpha$가 유리수라 하자. $b\alpha$가 정수인 자연수 $b$가 있으므로 원의 회전의 (1)과 (3)에 의해 $\operatorname{rot}_\alpha^b = \operatorname{rot}_{b\alpha} = i_{\mathbb{T}}$이다. 따라서 $1$은 주기점이고, [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)에 의해 $1$의 궤도 $O$는 유한집합이다. 거리공간은 하우스도르프 공간이다의 (2)에 의해 $O$는 닫힌집합이다. $e$를 $[0, 1)$로 제한한 것은 $\mathbb{T}$로의 전단사이므로 $\mathbb{T}$는 무한집합이고, $w \in \mathbb{T}$이고 $w \notin O$인 $w$가 있다. $\mathbb{T} - O$는 열린집합이므로 $r > 0$이 있어 $O$의 모든 원소 $o$에서 $d(w, o) \ge 2r$이다. $U = \{z \in \mathbb{T} : d(1, z) < r\}$, $V = \{z \in \mathbb{T} : d(w, z) < r\}$로 두자. $z \in U$이고 $n \ge 0$이면 원의 회전의 (1)과 (2)에 의해 $d(\operatorname{rot}_\alpha^n(1), \operatorname{rot}_\alpha^n(z)) < r$이고 $\operatorname{rot}_\alpha^n(1) \in O$이므로
$$
\begin{aligned}
&d(w, \operatorname{rot}_\alpha^n(z)) \\
&\quad \ge d(w, \operatorname{rot}_\alpha^n(1)) \\
&\qquad - d(\operatorname{rot}_\alpha^n(1), \operatorname{rot}_\alpha^n(z)) \\
&\quad > 2r - r = r
\end{aligned}
$$
이다. 곧 모든 $n \ge 0$에서 $\operatorname{rot}_\alpha^n(U) \cap V = \emptyset$이고, $U$와 $V$는 공집합이 아닌 열린집합이므로 $\operatorname{rot}_\alpha$는 추이적이 아니다.

(a)이면 (d)이다. $z \in F$이면 [[iterates-of-a-map|함수의 반복과 궤도]]의 (2)에 의해 $z$의 궤도는 $F$에 포함된다. 이 항목의 (2)에 의해 이 궤도의 폐포는 $\mathbb{T}$이고, $F$는 닫힌집합이므로 $F = \mathbb{T}$이다.

(d)이면 (a)이다. $\alpha$가 유리수이면 위의 $O$는 공집합이 아닌 닫힌집합이고 $\operatorname{rot}_\alpha$-불변이지만 $O \ne \mathbb{T}$이므로 (d)가 성립하지 않는다.

**4의 증명.** $\alpha$가 무리수이므로 5의 증명에서 보인 대로 (c)가 성립하고, 따라서 (b)가 성립한다. 곧 $\operatorname{rot}_\alpha$는 추이적이다. 나머지는 원의 회전의 (5)이다.
:::

## 예시와 반례

:::example[√2 만큼의 회전에서 짧은 걸음 찾기]
$\alpha = \sqrt2$이면 $5\sqrt2 - 7 = 0.0710\ldots$, $12\sqrt2 - 17 = -0.0294\ldots$, $29\sqrt2 - 41 = 0.0121\ldots$입니다. 스물아홉 걸음을 한 묶음으로 보면 한 바퀴의 $0.0122$배쯤 앞으로 가는 짧은 걸음이고, 이 걸음을 되풀이하면 폭이 $0.02$인 과녁은 어디에 있어도 맞습니다. 묶음으로 걷는 것이 가장 빠른 길은 아닙니다. $t_n = n\sqrt2 - \lfloor n\sqrt2 \rfloor$이 $0.5$에서 $0.02$ 안쪽인 첫 $n$은 $6$이고($t_6 = 0.485\ldots$), 그다음은 $35$입니다. $35 = 6 + 29$이고 $t_{35} = 0.497\ldots$입니다.
:::

:::example[텐트 사상과 위상 켤레가 아니다]
$\alpha$가 무리수일 때 $\operatorname{rot}_\alpha$와 [[tent-map-is-chaotic|텐트 사상]] $T$는 둘 다 추이적입니다. 그러나 $T$에는 고정점 $0$이 있고 $\operatorname{rot}_\alpha$에는 주기점이 없으므로, [[topological-conjugacy|위상 켤레]]의 (3)의 (i)에 의해 둘은 위상 켤레가 아닙니다. 데바니의 혼돈의 정의에서 주기점이 조밀하다는 조건을 빼면 무리수 회전도 혼돈이라 불러야 합니다. 그때는 혼돈이면 초깃값에 민감하다는 정리가 더는 성립하지 않습니다.
:::

:::counterexample[3/5 만큼의 회전]
$1$의 궤도는 정오각형의 꼭짓점 $e(0), e\left(\frac35\right), e\left(\frac15\right), e\left(\frac45\right), e\left(\frac25\right)$이고, 이웃한 두 꼭짓점 사이의 호에는 궤도의 점이 하나도 없습니다. 다른 점에서 출발해도 정오각형이 돌아가 있을 뿐입니다. $\frac35$에 디리클레 근사 정리를 쓰면 $N \ge 5$일 때 $q = 5$, $p = 3$이 조건을 만족하지만 $q\alpha - p = 0$입니다. (1)의 증명이 $\theta \ne 0$에서 멈춥니다.
:::

:::counterexample[조밀하지만 빠뜨리는 점이 있는 궤도]
$\alpha$가 무리수이면 $1$의 궤도는 $\mathbb{T}$에서 조밀하지만 $-1$을 지나지 않습니다. $\operatorname{rot}_\alpha^n(1) = e(n\alpha) = -1 = e\left(\frac12\right)$이면 $n\alpha - \frac12$이 정수라서, $n \ge 1$이면 $\alpha$가 유리수이고 $n = 0$이면 $-\frac12$이 정수가 되기 때문입니다. 궤도는 $-1$에 얼마든지 가까이 가지만 닿지는 않습니다. $1$의 궤도 자신은 공집합이 아니고 $\operatorname{rot}_\alpha$-불변인데 $\mathbb{T}$가 아니므로, (5)의 (d)에서 닫힌집합이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[소수점 아래가 999로 시작하는 배수]
$n\sqrt2$의 소수점 아래 첫 세 자리가 $9$, $9$, $9$인 자연수 $n$이 있을까요? 몇 개나 있을까요?

---

무한히 많습니다. $t_n = n\sqrt2 - \lfloor n\sqrt2 \rfloor$이 $0.999$ 이상 $1$ 미만이면 됩니다. (3)을 $y = 0.9995$, $\varepsilon = 0.0005$에 쓰면 $0.999 < t_n < 1$인 $n$이 무한히 많습니다. 계산해 보면 가장 작은 것은 $n = 408$이고, $408\sqrt2 = 576.9991\ldots$입니다.
:::

:::check[두 점이 동시에 과녁에 드는 때]
$\alpha$가 무리수이고 $z, w \in \mathbb{T}$일 때, $\operatorname{rot}_\alpha^n(z)$와 $\operatorname{rot}_\alpha^n(w)$가 둘 다 $1$에서 $\frac{1}{10}$ 안쪽에 드는 $n$이 언제나 있을까요?

---

아닙니다. 두 궤도가 저마다 조밀하더라도 두 점 사이의 거리는 변하지 않습니다. 예컨대 $z = 1$, $w = -1$이면 언제나 $d(\operatorname{rot}_\alpha^n(z), \operatorname{rot}_\alpha^n(w)) = 2$인데, 둘 다 과녁에 들면 삼각부등식에 의해 거리가 $\frac15$보다 작아야 합니다.
:::
