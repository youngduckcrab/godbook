---
title: 샤르콥스키 정리
title_en: Sharkovsky's Theorem
aliases: [샤르코프스키 정리, 구간 사상의 주기, Sharkovskii's theorem, Sarkovskii's theorem, Sharkovsky theorem]
kind: theorem
field: dynamical-systems
msc: ["37E15", "37E05"]
level: undergrad
summary: 구간에서 자기 자신으로 가는 연속함수가 주기 m 인 점을 가지면, 샤르콥스키 순서에서 m 뒤에 오는 모든 수 n 에 대하여 주기 n인 점을 갖는다. 앞의 세 결과를 2 의 거듭제곱 번 반복한 함수에 써서 증명하고, 나타날 수 있는 주기 전체의 집합이 어떤 모양인지 정한다.
requires: [set, subset, function, even-and-odd, divisibility, greatest-common-divisor, mathematical-induction, order-properties-of-reals, absolute-value, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, maximum-of-finite-set, iterates-of-a-map, periodic-point-of-a-map, monotone-interval-maps, period-three-implies-all-periods, sharkovsky-order, period-two-from-longer-periods, odd-periods-force-longer-periods]
sources:
  - ref: du-sharkovsky-proofs
    loc: "1절 Introduction, 정리의 (1)–(3) (pp.1–2); 13절 A proof of Sharkovsky's theorem, 첫 문단 (p.18)"
    checked: original
    note: "출처의 정리 (1)이 이 항목의 (1)이다. 홀수 주기와 주기 2 에 관한 세 사실을 f 의 2 의 거듭제곱 번 반복에 써서 조립하는 길이 같다. 출처의 정리는 콤팩트 구간에서 진술하고, 이 항목은 궤도의 양 끝으로 값을 자르는 1단계를 더해 아무 구간에서 진술한다. 출처는 한 번에 m 에서 m + 2 로 가며 f 의 주기로 옮기고, 이 항목은 홀수를 다 올린 뒤에 한 번 옮긴다."
  - ref: ruette-chaos-on-the-interval
    loc: "3.3절, Theorem 3.13 과 그 앞의 Remarks on graph maps (p.41); 3.3.2소절 Proof of Sharkovsky's Theorem (pp.45–46); 3.3.3소절, 첫 문단과 Definition 3.19 (p.46)"
    checked: original
    note: "출처의 증명도 2 의 거듭제곱을 떼어 세 경우로 나눈다. (2)는 출처가 Definition 3.19 앞에서 순서의 모양에서 나온다고 적는 것이고, 출처는 이 모양으로 구간 사상의 'type' 을 정의한다. 반례 '평면의 회전'처럼 회전에서 모든 점이 같은 주기를 갖는 예를 출처는 원의 1/n 바퀴 회전으로 든다(p.41)."
  - ref: teschl-ode-dynamical-systems
    loc: "11.2절 Sarkovskii's theorem, Theorem 11.2 (p.295)"
    checked: original
    note: "출처의 정리가 (1)이다. 출처는 콤팩트 구간에서 진술하고 증명은 길다고 하여 싣지 않는다."
  - ref: planetmath-dynamical-systems
    loc: "Sharkovskii's theorem, 37E05-SharkovskiisTheorem.tex:56"
    checked: original
    note: "출처는 아무 구간 I 에서 ℝ 로 가는 연속함수로 진술하고 증명은 적지 않는다. 이 항목의 함수는 I 에서 I 로 간다."
  - ref: dionne-numerical-analysis
    loc: "부록 Logistic Map, discrete_dyn.tex:616–628"
    checked: original
    note: "출처는 ℝ 에서 ℝ 로 가는 연속함수로 (1)을 진술하고 증명은 적지 않는다. 앞선 수를 큰 쪽으로 보아 3 ≫ 5 로 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 $n$인 점은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것, 곧 가장 작은 주기가 정확히 $n$인 점이다. "앞선다"와 $\prec_{\mathrm S}$는 [[sharkovsky-order|샤르콥스키 순서]]의 것이다. $I$가 [[interval|구간]]이고(닫힌구간이 아니어도 된다) $f : I \to I$가 연속함수라 하자. $m$, $n$은 자연수이다.

1. (**샤르콥스키 정리**) $f$가 주기 $m$인 점을 갖고 $m \prec_{\mathrm S} n$이면, $f$는 주기 $n$인 점을 갖는다.
2. (주기 전체의 집합) $f$가 주기 $n$인 점을 갖는 자연수 $n$ 전체의 집합을 $A$라 하면, 다음 셋 가운데 정확히 하나가 성립한다.
   - (i) $A = \emptyset$이다.
   - (ii) 자연수 $n$이 있어 $A = \{n\} \cup \{k \in \mathbb{N} : n \prec_{\mathrm S} k\}$이다. 이 $n$은 하나뿐이다.
   - (iii) $A = \{2^k : k \in \mathbb{Z},\ k \ge 0\}$이다.

   $I$가 닫힌구간이면 $1 \in A$이므로 (i)은 일어나지 않는다.
3. ($2$의 거듭제곱이 아닌 주기) $f$가 $2$의 거듭제곱이 아닌 수를 주기로 갖는 점을 가지면, $0$ 이상인 모든 정수 $k$에 대하여 $f$는 주기 $2^k$인 점을 갖는다.
:::

:::english
Let $I$ be an interval (not necessarily closed), $f : I \to I$ continuous; "period" means least period and $\prec_{\mathrm S}$ is the Sharkovsky order. (1) **Sharkovsky's theorem**: if $f$ has a point of period $m$ and $m \prec_{\mathrm S} n$, then $f$ has a point of period $n$. (2) The set $A$ of all periods of $f$ is exactly one of the following: (i) empty; (ii) $\{n\} \cup \{k : n \prec_{\mathrm S} k\}$ for a unique $n \in \mathbb{N}$; (iii) $\{2^k : k \ge 0\}$. If $I$ is a closed interval, then $1 \in A$ and (i) does not occur. (3) If $f$ has a point whose period is not a power of $2$, then it has points of period $2^k$ for all $k \ge 0$.
:::

## 직관

[[period-three-implies-all-periods|주기 3이 모든 주기를 끌고 온다]]는 것은 이미 보았습니다. 이 정리는 주기 $5$는 무엇을, 주기 $12$는 무엇을 끌고 오는지를 한꺼번에 답합니다. 모든 답이 한 줄에 놓이고, 어느 주기가 있으면 그 줄에서 뒤에 있는 주기가 모두 있습니다.

재료는 세 가지입니다. 닫힌구간에는 고정점이 있습니다. 주기가 $3$ 이상이면 [[period-two-from-longer-periods|주기 2가 있습니다]]. 주기가 $3$ 이상의 홀수이면 [[odd-periods-force-longer-periods|더 큰 홀수와 모든 짝수가 주기로 나타납니다]]. 줄의 첫 부분, 곧 홀수들의 줄과 그 뒤는 셋째 재료가 곧바로 말해 줍니다.

나머지는 함수를 $2^i$번 반복한 $f^{2^i}$에 같은 재료를 써서 얻습니다. $f$에 주기 $2^i q$가 있으면 $f^{2^i}$에는 주기 $q$가 있습니다. 거기서 홀수인 $q$에 셋째 재료를 쓰고, 얻은 주기를 다시 $f$의 주기로 옮깁니다. 옮길 때 짝수 주기 $n$은 $2^i n$으로 깔끔하게 옮겨집니다. 홀수 주기는 $2^j n$($j \le i$)까지만 알 수 있습니다. $j$가 $i$보다 작게 나온다면 원하던 수보다 줄의 더 앞에 있는 주기가 나온 것이므로, 거기서 다시 짝수 주기를 얻어 목표에 닿습니다.

구간이 닫혀 있지 않아도 되는 까닭은 주기 궤도의 양 끝 사이만 보면 되기 때문입니다. 양 끝을 넘어가는 값을 끝값으로 잘라 내면 닫힌구간의 함수가 됩니다. 잘린 값을 지나는 궤도는 원래의 주기 궤도 하나뿐이어서, 다른 주기점은 모두 자르기 전 함수의 주기점입니다.

이 정리는 거꾸로도 빈틈이 없습니다. (2)의 (ii)와 (iii)에 적힌 집합은 모두 실제로 어떤 함수의 주기 전체가 됩니다. 그것은 [[truncated-tent-maps|잘린 텐트 사상]]에서 증명합니다.

## 증명

:::idea
주기 $m$인 궤도의 양 끝으로 값을 잘라 닫힌구간의 함수로 바꾼다. $m = 2^i q$에서 $q \ge 3$이면 $f^{2^i}$에 홀수 주기의 정리를 쓰고, $m$이 $2$의 거듭제곱이면 $f^{2^{r-2}}$에 주기 $2$의 정리를 써서 한 칸씩 내려간다.
:::

:::hint
$P$가 $f$의 주기 $m$인 주기 궤도이면, $f$의 값을 $[\min P, \max P]$로 잘라 낸 함수의 주기 궤도 가운데 $\min P$나 $\max P$를 지나는 것은 $P$뿐이다.
:::

:::hint
$x$가 $f^{2^i}$의 주기 $n$인 점이면 $f$의 주기는 $n$이 짝수일 때 $2^i n$이고, 홀수일 때 $0 \le j \le i$인 어떤 $j$의 $2^j n$이다.
:::

:::proof
[[periodic-point-of-a-map|주기점과 가장 작은 주기]]를 "주기 항목"이라 부른다.

**1의 증명.** $m \prec_{\mathrm S} n$이면 $n \ne m$이고, $1$보다 뒤에 있는 수는 없으므로([[sharkovsky-order|샤르콥스키 순서]]의 (1), (2)) $m \ge 2$이다.

*1단계: 닫힌구간으로 줄이기.* $P$를 $f$의 주기 $m$인 주기 궤도라 하자. $P$는 원소가 $m \ge 2$개인 유한집합이므로 $\alpha = \min P$, $\beta = \max P$가 있고 $\alpha < \beta$이다. $J = [\alpha, \beta] \subseteq I$로 두고, $x \in J$에 대하여
$$
f_1(x) = \max\{\alpha, \min\{f(x), \beta\}\}
$$
로 정한다($\max$와 $\min$은 [[absolute-value|두 수의 최대와 최소]]이다). $\alpha \le f_1(x) \le \beta$이므로 $f_1 : J \to J$이다. 실수 $s$, $t$에 대하여 $\max\{s, t\} = \frac12(s + t + |s - t|)$, $\min\{s, t\} = \frac12(s + t - |s - t|)$이므로, [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 $f_1$은 연속이고 $J$ 위의 구간 사상이다. $\alpha \le f(x) \le \beta$이면 $f_1(x) = f(x)$이다. $\alpha < f_1(x) < \beta$일 때도 $f_1(x) = f(x)$이다. $f(x) \le \alpha$이면 $f_1(x) = \alpha$이고 $f(x) \ge \beta$이면 $f_1(x) = \beta$이기 때문이다.

$x \in P$이면 $f(x) \in P \subseteq J$이므로 $f_1(x) = f(x)$이다. 따라서 $P$는 $f_1$의 주기 $m$인 주기 궤도이기도 하다.

이제 $f_1$이 주기 $n$인 점을 갖는다고 하고($n \ne m$) 그 궤도를 $Q$라 하자. $Q \ne P$이므로 주기 항목의 (3)에 의해 $Q \cap P = \emptyset$이고, 특히 $\alpha, \beta \notin Q$이다. $x \in Q$이면 $f_1(x) \in Q$이므로 $\alpha < f_1(x) < \beta$이고 $f(x) = f_1(x)$이다. 곧 $Q$ 위에서 $f$와 $f_1$이 같고 $Q$는 두 함수에 대해 불변이므로, 주기 항목의 (8)에 의해 $Q$의 점은 $f$의 주기 $n$인 점이다. 그러므로 $f_1$이 주기 $n$인 점을 갖는다는 것을 보이면 된다. 아래에서 $g = f_1$로 쓴다. $g$는 닫힌구간 $J$ 위의 구간 사상이고, 모든 자연수 $k$에서 $g^k$도 그렇다([[iterates-of-a-map|함수의 반복과 궤도]]의 (3)). 자연수 $i$, $j$에 대하여 $(g^i)^j = g^{ij}$라는 것도 쓴다(같은 항목의 (1)).

*2단계: $2$의 거듭제곱에서 한 칸 내려가기.* $r \ge 1$이고 $g$가 주기 $2^r$인 점을 가지면 $g$는 주기 $2^{r-1}$인 점을 갖는다. $r = 1$이면 [[monotone-interval-maps|단조인 함수의 반복]]의 (1)에 의해 $g$는 고정점, 곧 주기 $1$인 점을 갖는다. $r \ge 2$이면, $\gcd(2^r, 2^{r-2}) = 2^{r-2}$이므로 주기 항목의 (4)에 의해 $g^{2^{r-2}}$은 주기 $4$인 점을 갖고, [[period-two-from-longer-periods|더 긴 주기에서 나오는 주기 2]]의 (1)에 의해 주기 $2$인 점을 갖는다. $2$는 짝수이므로 주기 항목의 (6)에 의해 이 점은 $g$의 주기 $2^{r-2} \cdot 2 = 2^{r-1}$인 점이다.

되풀이하면, $g$가 주기 $2^r$인 점을 가질 때 $0 \le s \le r$인 모든 정수 $s$에 대하여 주기 $2^s$인 점을 갖는다.

*3단계: $m$이 $2$의 거듭제곱인 경우.* $m = 2^r$이면 $m \prec_{\mathrm S} n$이므로 $n = 2^s$, $s < r$이다. 2단계에 의해 $g$는 주기 $n$인 점을 갖는다.

*4단계: $m$이 $2$의 거듭제곱이 아닌 경우.* $m = 2^i q$, $i \ge 0$, $q \ge 3$은 홀수라 하고 $h = g^{2^i}$으로 둔다. $\gcd(2^i q, 2^i) = 2^i$이므로 주기 항목의 (4)에 의해 $h$는 주기 $q$인 점을 갖는다. $n = 2^s q'$($q'$은 홀수)으로 쓰면, $m \prec_{\mathrm S} n$이므로 다음 셋 가운데 하나이다.

- (가) $s = i$이고 $q' > q$이다.
- (나) $s > i$이다.
- (다) $s \le i$이고 $q' = 1$이다.

실제로 $q' \ge 3$이면 $i < s$이거나 $i = s$, $q < q'$이고, $q' = 1$이면 (나)나 (다)이다.

(나)의 경우. $2^{s-i}q'$은 짝수이므로 [[odd-periods-force-longer-periods|홀수 주기에서 나오는 더 긴 주기]]의 (2)에 의해 $h$는 주기 $2^{s-i}q'$인 점을 갖는다. 주기 항목의 (6)에 의해 이 점은 $g$의 주기 $2^i \cdot 2^{s-i}q' = n$인 점이다.

(다)의 경우. (나)를 $n = 2^{i+1}$에 쓰면 $g$는 주기 $2^{i+1}$인 점을 갖고, $s \le i + 1$이므로 2단계에 의해 주기 $2^s$인 점을 갖는다.

(가)의 경우. 홀수 주기 항목의 (1)에 의해 $h$는 주기 $q'$인 점 $x$를 갖는다. $q'$은 홀수이므로 주기 항목의 (6)에 의해 $0 \le j \le i$인 정수 $j$가 있어 $x$는 $g$의 주기 $2^j q'$인 점이다. $j = i$이면 주기가 $n$이다. $j < i$이면 $\gcd(2^j q', 2^j) = 2^j$이므로 $g^{2^j}$은 주기 $q'$인 점을 갖는다. $q' \ge 3$은 홀수이고 $2^{i-j}q'$은 짝수이므로, 홀수 주기 항목의 (2)에 의해 $g^{2^j}$은 주기 $2^{i-j}q'$인 점을 갖고, 주기 항목의 (6)에 의해 이 점은 $g$의 주기 $2^j \cdot 2^{i-j}q' = 2^i q' = n$인 점이다.

세 경우 모두 $g$가 주기 $n$인 점을 가지므로 1단계에 의해 $f$도 그렇다.

**2의 증명.** (1)에 의해 $m \in A$이고 $m \prec_{\mathrm S} n$이면 $n \in A$이다. $A \ne \emptyset$이면 샤르콥스키 순서의 (5)에 의해 (ii)와 (iii) 가운데 정확히 하나가 성립하고 (ii)의 $n$은 하나뿐이다. (ii)와 (iii)의 집합은 공집합이 아니므로 (i)과 함께 성립하지 않는다. $I$가 닫힌구간이면 [[monotone-interval-maps|단조인 함수의 반복]]의 (1)에 의해 고정점이 있어 $1 \in A$이다.

**3의 증명.** 샤르콥스키 순서의 (4)에 의해 $2$의 거듭제곱이 아닌 수는 모든 $2$의 거듭제곱보다 앞선다. (1)을 쓴다.
:::

## 예시와 반례

:::example[주기 12가 있을 때]
구간 사상에 주기 $12 = 2^2 \cdot 3$인 점이 있으면, 지수가 $2$이고 홀수 부분이 $5$ 이상인 $20, 28, 36, \dots$과 지수가 $3$ 이상인 $24, 40, 48, \dots$, 그리고 모든 $2$의 거듭제곱이 주기로 나타납니다. $4$의 배수가 모두 나타나고 여기에 $1$과 $2$가 더해지는 셈입니다. 주기 $3$, $5$, $6$, $10$은 $12$보다 앞서므로 정리가 보장하지 않습니다.
:::

:::example[닫힌구간이 아닐 때의 빈 집합]
$\mathbb{R}$에서 $f(x) = x + 1$은 연속이고 주기점이 하나도 없습니다. (2)의 (i)입니다. 그러나 닫힌구간이 아니어도 주기 $m$인 점이 하나 있으면 (1)은 그대로 성립합니다. 예를 들어 $\mathbb{R}$에서 자신으로 가는 연속함수에 주기 $3$인 점이 있으면 모든 주기가 있습니다.
:::

:::counterexample[평면의 회전]
복소평면에서 $f(z) = iz$로 정한 함수는 연속이고, $0$을 뺀 모든 점이 주기 $4$이며 $0$은 고정점입니다. 주기 $2$인 점은 없습니다. $4 \prec_{\mathrm S} 2$이므로 정리의 결론은 평면에서는 성립하지 않습니다. 증명의 첫 재료인 사잇값 정리가 점들이 한 줄로 놓였을 때의 말이기 때문입니다.
:::

:::counterexample[서로 다른 두 함수의 주기]
정리는 한 함수의 주기들 사이의 관계입니다. $[1, 4]$에서 $1 \to 3 \to 2 \to 4 \to 1$인 꺾은선 함수의 주기 전체는 $\{1, 2, 4\}$이고, $[1, 5]$에서 $1 \to 3 \to 4 \to 2 \to 5 \to 1$인 꺾은선 함수에는 주기 $5$가 있지만 $3$은 없습니다. 첫째 함수에 $5$가 없고 둘째 함수에 $5$가 있는 것은 서로 상관이 없습니다.
:::

## 확인 질문

:::check[주기 6이 없는 함수]
닫힌구간 위의 구간 사상에 주기 $6$인 점이 없습니다. 주기 전체의 집합에 대해 무엇을 말할 수 있을까요?

---

(1)의 대우에 의해 $6$보다 앞선 수, 곧 $3$ 이상의 홀수는 주기가 아닙니다. (2)에 의해 주기 전체의 집합은 $6$보다 뒤에 있는 어떤 $n$에서 시작하는 뒷부분이거나 $2$의 거듭제곱 전체입니다. 예를 들어 $\{1\}$, $\{1, 2, 4\}$나, $10$과 $10$보다 뒤에 있는 수 전체일 수 있습니다. 세 집합 모두 [[truncated-tent-maps|잘린 텐트 사상]]의 주기 전체로 나타납니다.
:::

:::check[주기가 유한 개뿐인 함수]
구간 사상의 주기가 유한 개뿐이면 그 집합은 어떤 모양일까요?

---

공집합이거나, 어떤 $k \ge 0$에 대하여 $\{1, 2, 4, \dots, 2^k\}$입니다. $2$의 거듭제곱이 아닌 주기가 하나라도 있으면 (3)에 의해 주기가 무한히 많기 때문입니다. (2)의 (ii)에서 $n = 2^k$이면 $n$과 그 뒤의 수가 바로 이 집합입니다.
:::
