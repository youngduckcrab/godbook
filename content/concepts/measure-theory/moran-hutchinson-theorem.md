---
title: 모란–허친슨 정리
title_en: The Moran–Hutchinson Theorem
aliases: [모란–허친슨 정리, 자기닮음 집합의 차원 정리, Moran–Hutchinson theorem, Moran's theorem, Hutchinson's theorem]
kind: theorem
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "열린집합 조건을 만족하는 닮음사상들의 끌개에서는 하우스도르프 차원과 상자 차원이 모두 축소비의 지수와 같다. 그 차원의 하우스도르프 측도가 양수이고 유한하다는 것까지 증명한다. 위쪽 어림은 겹침에 상관없이 모든 축소사상계에서 성립한다."
requires: [open-set-condition, similarity-exponent, iterated-function-system, attractor-of-an-iterated-function-system, address-map, hausdorff-measure, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume, hausdorff-and-box-dimension, box-dimension, properties-of-box-dimension, strongly-separated-attractors, connected-sets-and-hausdorff-measure, mass-distribution-principle, probability-on-infinite-sequences, stationary-measure-on-sequences, set-algebra-probability, similarity-of-rn, complete-metric-space, totally-disconnected-space, set-of-content-zero, countably-infinite-set, diameter, real-power, lipschitz-map]
proof: full
sources:
  - ref: michelucci-hausdorff-examples
    loc: "Theorem 3.1 (p.12), 3.5절 (p.12–13)"
    checked: original
    note: "출처의 진술은 열린집합 조건을 만족하는 닮음사상들의 자기닮음 집합에서 하우스도르프 차원이 similarity dimension 과 같다는 것이고, 증명은 허친슨의 1981년 논문을 보라고 한다. 이 항목은 상자 차원도 같다는 것과 측도의 두 부등식을 함께 적고, 증명은 이 사이트의 도구로 새로 썼다. 예시 '정사각형으로 확인하기'는 출처의 3.5절이 같은 정리로 다루는 정사각형이다."
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2)"
    checked: original
    note: "출처는 길이가 같은 낱말의 조각들로 덮으면 하우스도르프 차원이 similarity dimension 이하임을 쉽게 확인할 수 있고, 열린집합 조건이 성립하면 두 차원이 같다는 것이 잘 알려져 있다고 적는다. 증명은 적지 않는다. (1)은 길이 대신 조각의 크기로 끊은 낱말로 덮는다. 반례 '같은 사상 둘'은 출처가 같은 쪽의 (2)에서 말하는 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[iterated-function-system|축소사상계]]와 $f_u$, [[attractor-of-an-iterated-function-system|끌개]]는 각 항목의 것이고, 지수와 $r_u$, $r_{\min}$은 [[similarity-exponent|축소비의 지수]]의 것이다. $s$-지름값 $\operatorname{dm}_s$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]], 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]], 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다. $\mathbb{C}$의 부분집합의 상자 차원은 [[open-set-condition|열린집합 조건]]에서 정한 것이다.

1. (겹쳐도 성립하는 위쪽 어림) $\mathbf{f} = (f_1, \dots, f_N)$이 공집합이 아닌 [[complete-metric-space|완비 거리공간]] $X$ 위의 축소사상계이고 그 축소 상수 $r_1, \dots, r_N$이 모두 양수라 하자. $K$가 그 끌개이고 $s$가 $r_1, \dots, r_N$의 지수이면
   $$
   \mathscr{H}^s(K) \le \operatorname{dm}_s(K)
   $$
   이다. 특히 $\mathscr{H}^s(K) < \infty$이고 $\dim_{\mathrm H} K \le s$이다.

(2)–(4)에서 $E$는 $\mathbb{R}^n$이거나, $\mathbb{R}$이거나($n = 1$), $\mathbb{C}$이다($n = 2$). $f_1, \dots, f_N$은 닮음비 $r_1, \dots, r_N$이 모두 $1$보다 작은 $E$의 닮음사상이고 [[open-set-condition|열린집합 조건]]을 만족한다. $K$는 그 끌개이고 $s$는 $r_1, \dots, r_N$의 지수이다.

2. (**모란–허친슨 정리**) 열린집합 조건이 $V$로 성립하고 $q$가 열린집합 조건의 (4)의 수이면
   $$
   \frac1q \le \mathscr{H}^s(K) \le \operatorname{dm}_s(K)
   $$
   이다. 따라서 $0 < \mathscr{H}^s(K) < \infty$이고, $K$의 상자 차원이 있으며
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K = s
   $$
   이다.
3. (조각의 측도) 모든 낱말 $u$에서 $\mathscr{H}^s(f_u(K)) = r_u^s\, \mathscr{H}^s(K)$이고, 이 값은 양의 실수이다. $f_u(K)$의 두 차원도 $s$이다.
4. (크기와 모양)
   - (i) $E = \mathbb{R}^n$이고 $s < n$이면 $K$는 [[set-of-content-zero|부피가 0 인 집합]]이다.
   - (ii) $s < 1$이면 $K$는 [[totally-disconnected-space|완전 비연결]]이다.
   - (iii) $N \ge 2$이면 $K$는 비가산이다. $N = 1$이면 $K$는 한 점 집합이고 $s = 0$이다.
:::

:::english
Iterated function systems, the maps $f_u$, attractors, the exponent, $r_u$, and $r_{\min}$ are those of the entries of those names. The $s$-diameter value $\operatorname{dm}_s$, the Hausdorff measure $\mathscr{H}^s$, the Hausdorff dimension $\dim_{\mathrm H}$ and the box dimension $\dim_{\mathrm B}$ are those of the respective entries. Box dimensions of subsets of $\mathbb{C}$ are as defined in the entry on the open set condition.

1. (An upper bound valid even with overlaps) Let $\mathbf{f} = (f_1, \dots, f_N)$ be an iterated function system on a nonempty complete metric space $X$ whose contraction constants $r_1, \dots, r_N$ are all positive. If $K$ is its attractor and $s$ is the exponent of $r_1, \dots, r_N$, then
   $$
   \mathscr{H}^s(K) \le \operatorname{dm}_s(K).
   $$
   In particular $\mathscr{H}^s(K) < \infty$ and $\dim_{\mathrm H} K \le s$.

In (2)–(4), $E$ is $\mathbb{R}^n$, or $\mathbb{R}$ (with $n = 1$), or $\mathbb{C}$ (with $n = 2$). The maps $f_1, \dots, f_N$ are similarities of $E$ whose ratios $r_1, \dots, r_N$ are all less than $1$, and they satisfy the open set condition. $K$ is their attractor and $s$ is the exponent of $r_1, \dots, r_N$.

2. (**Moran–Hutchinson theorem**) If the open set condition holds with $V$ and $q$ is the number in part (4) of the entry on the open set condition, then
   $$
   \frac1q \le \mathscr{H}^s(K) \le \operatorname{dm}_s(K).
   $$
   Hence $0 < \mathscr{H}^s(K) < \infty$, the box dimension of $K$ exists, and
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K = s.
   $$
3. (Measures of pieces) $\mathscr{H}^s(f_u(K)) = r_u^s\, \mathscr{H}^s(K)$ for every word $u$, and this value is a positive real number. Both dimensions of $f_u(K)$ are also $s$.
4. (Size and shape)
   - (i) If $E = \mathbb{R}^n$ and $s < n$, then $K$ has content zero.
   - (ii) If $s < 1$, then $K$ is totally disconnected.
   - (iii) If $N \ge 2$, then $K$ is uncountable. If $N = 1$, then $K$ is a single point and $s = 0$.
:::

## 직관

집합이 자신을 $r_1, \dots, r_N$배로 줄인 조각들로 이루어지고, 조각끼리 겹치는 부분을 무시해도 된다고 합시다. $s$차원 측도는 $r$배로 줄이면 $r^s$배가 됩니다. 전체의 측도를 $M$이라 하면 조각들의 측도를 더해
$$
M = r_1^s M + \cdots + r_N^s M
$$
을 얻습니다. $M$이 $0$도 $\infty$도 아니라면 나눌 수 있고, $r_1^s + \cdots + r_N^s = 1$이 남습니다. 차원은 이 방정식의 해여야 합니다.

이 계산에는 빈틈이 둘 있습니다. 겹치는 부분을 정말 무시해도 되는지, 그리고 $M$이 양수이고 유한한지입니다. 두 번째가 더 근본적입니다. $M$이 $0$이나 $\infty$이면 위의 식은 모든 $s$에서 참이어서 아무것도 알려 주지 않습니다. 정리의 내용은 바로 $M$이 양의 실수라는 것이고, 증명은 위의 식을 쓰지 않고 그것을 직접 보입니다.

위쪽은 쉽습니다. 크기가 $\delta$쯤인 조각들로 $K$를 덮으면 그 비용의 합이 $\delta$와 상관없이 $\operatorname{dm}_s(K)$ 이하입니다. 조각을 더 잘게 나누어도 무게의 합이 $1$로 유지되기 때문입니다. 겹침은 손해일 뿐이므로 겹쳐도 이 어림은 성립합니다.

아래쪽에는 질량을 씁니다. 전체 질량 $1$을 조각 $f_u(K)$에 $r_u^s$만큼씩 나누어 줍니다. 지름이 $r$ 이하인 집합 $U$가 받는 질량은 $U$와 만나는, 크기가 $r$쯤인 조각들의 질량의 합 이하입니다. 조각 하나의 질량은 $r^s$ 이하이고, 열린집합 조건 때문에 그런 조각은 많아야 $q$개입니다. 그래서 $U$의 질량은 $q\,r^s$을 넘지 않고, [[mass-distribution-principle|질량 분포 원리]]가 $\mathscr{H}^s(K) \ge \frac1q$을 줍니다.

## 증명

:::idea
위쪽은 멈춤 낱말의 조각들로 덮는다. 아래쪽은 글자 $i$를 확률 $r_i^s$으로 고르는 베르누이 확률을 주소의 공간에 놓고, 작은 열린집합과 만나는 멈춤 조각이 많아야 $q$개라는 것을 질량 분포 원리의 사상 꼴에 넣는다.
:::

:::hint
$0 < \delta < 1$일 때 $\sum_{u \in W_\delta} r_u^s$은 얼마입니까? 조각 $f_u(K)$의 지름은 $r_u \operatorname{diam} K$ 이하입니다.
:::

:::hint
조각이 겹치면 끌개의 점 하나가 여러 주소를 가집니다. 질량을 끌개가 아니라 주소의 공간 $S^{\mathbb{N}}$에 놓으면 이 문제를 피할 수 있습니다.
:::

:::proof
$S = \{1, \dots, N\}$이라 하고, 멈춤 낱말의 집합 $W_\delta$는 [[similarity-exponent|축소비의 지수]]의 것이다. "지수 (n)"은 이 항목의 번호이다.

**1의 증명.** $0 < \delta < 1$이라 하자. 지수 (3)의 (i)에 의해 $K$는 유한 개의 집합 $f_u(K)$($u \in W_\delta$)들의 합집합이고, 끌개의 (5)에 의해 $\operatorname{diam} f_u(K) \le r_u \operatorname{diam} K \le \delta \operatorname{diam} K$이다. 먼저 모든 $u \in W_\delta$에서
$$
\operatorname{dm}_s(f_u(K)) \le r_u^s \operatorname{dm}_s(K)
$$
임을 보인다. $s = 0$이면 양쪽이 모두 $1$이다. $s > 0$이고 $\operatorname{diam} K = 0$이면 $f_u(K)$도 한 점 집합이므로 양쪽이 모두 $0$이다. $s > 0$이고 $\operatorname{diam} K > 0$이면 [[hausdorff-measure|하우스도르프 측도]]의 (1)의 (iii)에 의해 왼쪽은 $(r_u \operatorname{diam} K)^s = r_u^s \operatorname{dm}_s(K)$ 이하이다.

지수 (2)의 (iii)에 의해 $\sum_{u \in W_\delta} r_u^s = 1$이므로 이 부등식을 더하면 $\sum_{u \in W_\delta} \operatorname{dm}_s(f_u(K)) \le \operatorname{dm}_s(K)$이다. $\varepsilon > 0$이 주어지면 $\delta \operatorname{diam} K \le \varepsilon$인 $0 < \delta < 1$을 잡아, $\mathscr{H}^s_\varepsilon(K) \le \operatorname{dm}_s(K)$를 얻는다. $\varepsilon$은 임의의 양수이므로 $\mathscr{H}^s(K) \le \operatorname{dm}_s(K)$이고, 오른쪽은 실수이다. [[hausdorff-dimension|하우스도르프 차원]]의 (2)의 (ii)에 의해 $\dim_{\mathrm H} K \le s$이다.

**2의 증명.** 위쪽 부등식은 (1)이다. 아래쪽을 보이자.

$\rho(i) = r_i^s$으로 정하면 $\rho$의 값은 양수이고 합이 $1$이다. 이 $\rho$의 [[stationary-measure-on-sequences|베르누이 확률]]을 $\mu$라 하자. $\mu$는 [[probability-on-infinite-sequences|무한 열 위의 확률]]의 집합대수 $\mathcal{C}_S$ 위의 확률이고, 모든 낱말 $u$에서 $\mu([u]) = r_u^s$이다. [[address-map|주소 사상]] $\operatorname{adr} : S^{\mathbb{N}} \to K$를 $\pi$로 하여 [[mass-distribution-principle|질량 분포 원리]]의 (2)의 (i)을 $\delta_0 = 1$, $c = q$로 쓴다.

$0 < r < 1$이고 $U$가 공집합이 아니고 유계이며 $\operatorname{diam} U \le r$인 $E$의 열린집합이라 하자. $f_u(\overline{V}) \cap U \ne \emptyset$인 $u \in W_r$ 전체의 집합을 $T$라 하고
$$
A = \bigcup_{u \in T} [u]
$$
로 두자. $T$는 유한집합이므로 $A \in \mathcal{C}_S$이다. $x \in S^{\mathbb{N}}$이고 $\operatorname{adr}(x) \in U \cap K$라 하자. 지수 (2)의 (i)에 의해 $x$는 어떤 $u \in W_r$로 시작한다. 끌개의 (5)와 열린집합 조건의 (2)에 의해 $\operatorname{adr}(x) \in f_u(K) \subseteq f_u(\overline{V})$이므로 $u \in T$이고 $x \in A$이다. 곧 $\operatorname{adr}^{-1}(U \cap K) \subseteq A$이다.

열린집합 조건의 (4)를 $\delta = r$과 집합 $U$에 쓰면 $T$의 원소는 많아야 $q$개이다. $u \in T$이면 $r_u \le r$이고 $s \ge 0$이므로 $r_u^s \le r^s$이다. $W_r$의 서로 다른 낱말의 기둥집합은 서로소이므로
$$
\mu(A) = \sum_{u \in T} r_u^s \le q\, r^s
$$
이다. $K$는 $E$의 콤팩트 부분집합이므로 질량 분포 원리의 가정이 모두 성립하고, $\mathscr{H}^s(K) \ge \frac1q$이다.

$0 < \mathscr{H}^s(K) < \infty$이므로 하우스도르프 차원의 (2)의 (i)에 의해 $\dim_{\mathrm H} K = s$이다. 상자 차원을 보자. 열린집합 조건의 (1)에 의해 $E = \mathbb{R}^n$이라 해도 된다. 지수 (3)의 (ii)에 의해 위 상자 차원이 $s$ 이하이므로, [[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (3)에 의해 상자 차원이 있고 $\dim_{\mathrm B} K = s$이다.

**3의 증명.** [[similarity-of-rn|ℝⁿ 의 닮음사상]]의 (5)에 의해 $f_u$는 닮음비가 $r_u$인 닮음사상이다. $E = \mathbb{R}$이면 열린집합 조건의 (1)로 옮겨 같은 결론을 얻는다. 따라서 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 $\mathscr{H}^s(f_u(K)) = r_u^s\, \mathscr{H}^s(K)$이고, (2)에 의해 이 값은 양의 실수이다. $f_u(K)$의 하우스도르프 차원은 $s$이다. 상자 차원은 $E = \mathbb{R}^n$으로 옮겨 [[properties-of-box-dimension|상자 차원의 성질]]의 (6)을 쓰면 $K$의 것과 같으므로 역시 $s$이다.

**4의 증명.** (i) $\dim_{\mathrm H} K = s < n$이므로 하우스도르프 차원의 (1)에 의해 $\mathscr{H}^n(K) = 0$이다. $K$는 콤팩트이므로 [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (4)에 의해 부피가 $0$이다.

(ii) $\dim_{\mathrm H} K < 1$이므로 [[connected-sets-and-hausdorff-measure|연결집합의 1차원 측도]]의 (2)에 의한다.

(iii) $N \ge 2$이면 지수 (1)의 (i)에 의해 $s > 0$이고, [[countably-infinite-set|가산]]인 집합의 하우스도르프 차원은 $0$이므로(하우스도르프 차원의 (5)) $K$는 가산이 아니다. $N = 1$이면 $s = 0$이고, $f_1$의 고정점 하나로 된 집합이 $f_1$로 변하지 않는 콤팩트 집합이므로 끌개의 (1)에 의해 $K$는 그 한 점 집합이다.
:::

## 예시와 반례

:::example[비가 1/2 과 1/4 인 자기닮음 집합]
$\mathbb{R}$에서 $f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x + 3}{4}$이라 합시다. $V = (0, 1)$의 상은 $\left(0, \frac12\right)$과 $\left(\frac34, 1\right)$이므로 열린집합 조건이 성립합니다. $2^{-s} = t$로 두면 방정식은 $t + t^2 = 1$이고, 끌개의 하우스도르프 차원과 상자 차원은 모두
$$
s = \frac{\ln \frac{1 + \sqrt5}{2}}{\ln 2} = 0.6942\cdots
$$
입니다. $1$보다 작으므로 끌개는 완전 비연결입니다. 두 비가 다르면 몇 단계의 조각으로 덮을지가 자리마다 달라지는데, 정리는 그런 셈을 하지 않고 방정식만 풀면 된다고 말해 줍니다.
:::

:::example[정사각형으로 확인하기]
$[0, 1] \times [0, 1]$은 자신을 $\frac12$로 줄인 것 넷으로 이루어지고, 열린 정사각형으로 열린집합 조건을 만족합니다. $4 \cdot 2^{-s} = 1$의 해는 $s = 2$이므로 차원은 $2$입니다. 이미 아는 값과 맞습니다. 이때 $\mathscr{H}^2$의 값은 $1$ 이상 $2$ 이하입니다. 아래쪽은 [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (3)이고, 위쪽은 (1)의 $\operatorname{dm}_2(K) = (\sqrt2)^2$입니다. 정리는 측도가 양수이고 유한하다는 것을 말할 뿐 그 값까지 정해 주지는 않습니다.
:::

:::counterexample[같은 사상 둘]
$\mathbb{R}$에서 $f_1$과 $f_2$가 둘 다 $x$를 $\frac{x}{2}$로 보낸다고 합시다. 지수는 $1$이지만 끌개는 $\{0\}$이고 $\mathscr{H}^1(\{0\}) = 0$입니다. (1)의 부등식은 성립하고 (2)의 아래쪽 부등식은 어떤 양수 $q$로도 성립하지 않습니다. 열린집합 조건을 뺄 수 없다는 것을 보여 줍니다.
:::

:::counterexample[지수가 1 보다 큰 완전 비연결 집합]
(4)의 (ii)의 거꾸로는 성립하지 않습니다. $\mathbb{R}^2$에서 한 변의 길이가 $1$인 정사각형의 네 귀에 $\frac{49}{100}$배로 줄인 정사각형을 하나씩 놓는 네 닮음사상을 봅시다. 네 작은 정사각형은 서로 떨어져 있으므로 강한 분리 조건이 성립하고 끌개는 완전 비연결입니다([[strongly-separated-attractors|강한 분리]]의 (2)). 그런데 지수는 $\frac{\ln 4}{\ln(100/49)} = 1.943\cdots$으로 $1$보다 큽니다.
:::

## 확인 질문

:::check[증명의 (2)에서 $\mu(A)$를 어림할 때 $W_r$의 낱말을 쓴 까닭은?]
길이가 같은 낱말 $S^m$의 조각들을 쓰면 어디에서 막힐까요?

---

비가 서로 다르면 길이가 $m$인 낱말의 조각은 크기가 제각각입니다. $U$의 지름보다 훨씬 작은 조각이 섞이면 $U$와 만나는 조각의 개수를 $U$와 상관없는 수로 누를 수 없고, 훨씬 큰 조각이 섞이면 그 질량이 $r^s$보다 훨씬 큽니다. $W_r$의 조각은 모두 $r_{\min}\,r$보다 크고 $r$ 이하인 비로 줄어든 것이라 두 문제가 생기지 않습니다.
:::

:::check[사상이 하나뿐일 때]
$N = 1$일 때 (2)의 부등식은 무엇을 말합니까?

---

$s = 0$이고 $K$는 한 점입니다. $\mathscr{H}^0(K) = 1$이고 $\operatorname{dm}_0(K) = 1$이므로 부등식은 $\frac1q \le 1 \le 1$입니다. 두 차원은 $0$이고, 방정식 $r_1^s = 1$의 해가 $0$인 것과 맞습니다.
:::
