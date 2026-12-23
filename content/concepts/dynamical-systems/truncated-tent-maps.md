---
title: 잘린 텐트 사상
title_en: Truncated Tent Maps
aliases: [텐트 사상, 천막 사상, 샤르콥스키 정리의 실현, 샤르콥스키 정리의 역, tent map, truncated tent map, realization of Sharkovsky types, converse of Sharkovsky's theorem]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37E15"]
level: undergrad
summary: 가운데에서 꺾이는 텐트 사상을 정의하고, 기울기가 2 인 경우 n 번 반복의 식과 고정점 2ⁿ 개를 모두 구한다. 텐트의 꼭대기를 알맞은 높이에서 평평하게 자르면 샤르콥스키 정리가 허락하는 주기의 집합이 빠짐없이 나타남을 증명한다. 주기가 정확히 2 의 거듭제곱 전체인 사상도 여기서 얻는다.
requires: [set, subset, function, even-and-odd, divisibility, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, upper-bound-and-supremum, least-upper-bound-property, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, finite-set, subset-of-finite-set, number-of-elements-is-unique, maximum-of-finite-set, iterates-of-a-map, periodic-point-of-a-map, logistic-map, period-three-implies-all-periods, sharkovsky-order, sharkovsky-theorem]
sources:
  - ref: ruette-chaos-on-the-interval
    loc: "3.3.3소절 Interval maps of all types, Remark 3.24 (p.50); Example 2.13 (pp.15–16)"
    checked: original
    note: "출처는 g_λ(x) = min(T₂(x), λ) 의 모임에 모든 형이 나타난다는 짧은 증명이 다른 책(Alsedà, Llibre, Misiurewicz)에 있다고 말하고, 증명은 적지 않는다. (4)–(8)의 증명은 이 사이트가 썼다. 출처 본문은 다른 구성으로 모든 형을 얻는다. 홀수 주기에서는 꺾은선 함수(Example 3.21), 두 배에서는 함수의 'square root'(Example 3.22), 2 의 거듭제곱 전체에서는 작은 구간마다 함수를 이어 붙인 것(Example 3.23)이다."
  - ref: du-sharkovsky-proofs
    loc: "13절 A proof of Sharkovsky's theorem, 둘째 문단 (p.18); 1절, 정리의 (2), (3) (p.2)"
    checked: original
    note: "출처도 텐트 사상 T(x) = 1 − |2x − 1| 을 자르며, Tⁿ(x) = x 의 해가 정확히 2ⁿ 개라고 증명 없이 적는다. 출처는 주기 n인 궤도 가운데 지름 max P − min P 가 가장 작은 것을 골라 위와 아래를 모두 자르고, 이 항목은 최댓값이 가장 작은 궤도로 위만 자른다. 2 의 거듭제곱 전체는 출처에서는 주기 3 · 2ⁱ 인 궤도들의 양 끝에서, 이 항목에서는 주기 2ᵏ 인 궤도들의 최댓값의 상한에서 얻는다."
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, (11.12)–(11.14) 와 그 아래의 문단 (pp.297–298); 11.2절 Sarkovskii's theorem, Theorem 11.2 앞의 문단들 (p.295)"
    checked: original
    note: "텐트 사상 (µ/2)(1 − |2x − 1|) 의 꼴은 출처 (11.12)와 같다. (2)는 출처의 (11.14)이고 출처는 확인이 어렵지 않다고만 적는다. (3)의 개수는 출처가 간격 1/2ⁿ 의 토막마다 Tⁿ(x) = x 의 해가 정확히 하나라고 적는 것과 같다. 참고 '로지스틱 사상과 주기 3'의 1 + 2√2 는 출처 p.295 의 말이고, 출처는 컴퓨터 대수 계산의 결과로 적는다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절 Entropy of classical dynamical systems, (12.16) (p.116)"
    checked: original
    note: "출처는 [0, 1) 위의 텐트 사상을 1 − |2x − 1| 과 두 조각의 식으로 쓴다. (1) 앞의 정의에서 μ = 2 로 둔 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
proof: full
---

:::statement
반복 $f^n$과 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, 주기 $n$인 점과 주기 $n$인 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다(주기는 가장 작은 주기이다). $\prec_{\mathrm S}$는 [[sharkovsky-order|샤르콥스키 순서]]이고, $\min\{a, b\}$는 두 수의 [[absolute-value|최소]]이다.

**텐트 사상.** $\mu$가 실수일 때
$$
\operatorname{tent}_\mu(x) = \frac{\mu}{2}\bigl(1 - |2x - 1|\bigr)
$$
로 정한 함수 $\operatorname{tent}_\mu : \mathbb{R} \to \mathbb{R}$를 **텐트 사상**(tent map)이라 한다. $x \le \frac12$이면 $\operatorname{tent}_\mu(x) = \mu x$이고, $x \ge \frac12$이면 $\operatorname{tent}_\mu(x) = \mu(1 - x)$이다.

1. (구간 $[0, 1]$) $\operatorname{tent}_\mu$는 연속함수이다. $[0, 1]$이 $\operatorname{tent}_\mu$-불변인 것은 정확히 $0 \le \mu \le 2$일 때이다. 이때 $[0, 1]$로 제한한 것은 $[0, 1]$ 위의 구간 사상이고, 이것도 $\operatorname{tent}_\mu : [0, 1] \to [0, 1]$로 쓴다.

아래에서 $T = \operatorname{tent}_2 : [0, 1] \to [0, 1]$이다. 곧 $x \le \frac12$이면 $T(x) = 2x$, $x \ge \frac12$이면 $T(x) = 2 - 2x$이다.

2. ($T^n$의 식) $n \ge 0$과 $0 \le j \le 2^n - 1$이 정수이며 $x$가 $j \le 2^n x \le j + 1$인 실수라 하자. $j$가 짝수이면 $T^n(x) = 2^n x - j$이고, $j$가 홀수이면 $T^n(x) = j + 1 - 2^n x$이다.
3. ($T^n$의 고정점) $n$이 자연수이면 $T^n(x) = x$인 $x \in [0, 1]$은 정확히 $2^n$개이고, 그것은 다음 수들이다.
   $$
   \begin{gathered}
   \frac{2k}{2^n - 1} \quad (0 \le k \le 2^{n-1} - 1), \\
   \frac{2k}{2^n + 1} \quad (1 \le k \le 2^{n-1})
   \end{gathered}
   $$
4. (궤도의 최댓값) 모든 자연수 $n$에 대하여, $T$의 주기 $n$인 주기 궤도는 하나 이상 있고 유한 개이다. 이 궤도들의 최댓값 가운데 가장 작은 것을 $h(n)$으로 쓴다. 최댓값이 $h(n)$인 $T$의 주기 궤도는 하나뿐이고 그 주기는 $n$이다.

$0 \le \lambda \le 1$일 때 $g_\lambda(x) = \min\{T(x), \lambda\}$로 정한 함수 $g_\lambda : [0, 1] \to [0, 1]$을 **잘린 텐트 사상**(truncated tent map)이라 한다. $g_\lambda$는 $[0, 1]$ 위의 구간 사상이다.

5. ($T$의 궤도와 $g_\lambda$의 궤도)
   - (i) $Q$가 $T$의 주기 $n$인 주기 궤도이고 $\max Q \le \lambda$이면, $Q$는 $g_\lambda$의 주기 $n$인 주기 궤도이다.
   - (ii) $Q$가 $g_\lambda$의 주기 $n$인 주기 궤도이고 $\lambda \notin Q$이면, $Q$는 $T$의 주기 $n$인 주기 궤도이고 $\max Q < \lambda$이다.
   - (iii) $\lambda$를 원소로 갖는 $g_\lambda$의 주기 궤도는 많아야 하나이다.
6. (순서) 자연수 $m$, $n$에 대하여 $m \prec_{\mathrm S} n$인 것은 정확히 $h(n) < h(m)$일 때이다.
7. (실현) $n$이 자연수이면, $g_{h(n)}$이 주기 $k$인 점을 갖는 자연수 $k$ 전체의 집합은 $\{n\} \cup \{k \in \mathbb{N} : n \prec_{\mathrm S} k\}$이다.
8. ($2$의 거듭제곱 전체) $h_\infty = \sup\{h(2^k) : k \in \mathbb{Z},\ k \ge 0\}$으로 두면, $g_{h_\infty}$가 주기 $k$인 점을 갖는 자연수 $k$ 전체의 집합은 $\{2^k : k \in \mathbb{Z},\ k \ge 0\}$이다.

(7)과 (8)에 의해 [[sharkovsky-theorem|샤르콥스키 정리]]의 (2)의 (ii), (iii)에 적힌 집합은 모두 닫힌구간 위의 어떤 구간 사상의 주기 전체이다.
:::

:::english
For $\mu \in \mathbb{R}$ the **tent map** is $\operatorname{tent}_\mu(x) = \frac{\mu}{2}(1 - |2x - 1|)$. (1) It is continuous, and $[0, 1]$ is invariant if and only if $0 \le \mu \le 2$. Let $T = \operatorname{tent}_2$ on $[0, 1]$. (2) If $j \le 2^n x \le j + 1$ with $0 \le j \le 2^n - 1$, then $T^n(x) = 2^n x - j$ for even $j$ and $T^n(x) = j + 1 - 2^n x$ for odd $j$. (3) $T^n(x) = x$ has exactly $2^n$ solutions in $[0, 1]$: $\frac{2k}{2^n - 1}$ for $0 \le k \le 2^{n-1} - 1$ and $\frac{2k}{2^n + 1}$ for $1 \le k \le 2^{n-1}$. (4) For every $n$ the map $T$ has at least one and only finitely many periodic orbits of period $n$; let $h(n)$ be the smallest of their maxima. Exactly one periodic orbit of $T$ has maximum $h(n)$, and its period is $n$. For $0 \le \lambda \le 1$ the **truncated tent map** is $g_\lambda(x) = \min\{T(x), \lambda\}$. (5) Periodic orbits of $T$ with maximum at most $\lambda$ are periodic orbits of $g_\lambda$ with the same period; periodic orbits of $g_\lambda$ not containing $\lambda$ are periodic orbits of $T$ with maximum less than $\lambda$; at most one periodic orbit of $g_\lambda$ contains $\lambda$. (6) $m \prec_{\mathrm S} n$ if and only if $h(n) < h(m)$. (7) The set of periods of $g_{h(n)}$ is $\{n\} \cup \{k : n \prec_{\mathrm S} k\}$. (8) With $h_\infty = \sup\{h(2^k) : k \ge 0\}$, the set of periods of $g_{h_\infty}$ is $\{2^k : k \ge 0\}$. Hence every set allowed in part (2)(ii), (iii) of Sharkovsky's theorem occurs for some map of a closed interval.
:::

## 직관

텐트 사상 $T$는 $[0, 1]$을 두 배로 늘인 다음 가운데에서 접어 다시 $[0, 1]$에 포갭니다. $n$번 되풀이하면 그래프는 높이가 $1$인 톱니 $2^{n-1}$개가 되고, 톱니의 오르는 변과 내리는 변 $2^n$개가 저마다 대각선과 한 번씩 만납니다. 그래서 $T^n(x) = x$의 해가 $2^n$개입니다.

$T$에는 모든 주기가 있습니다. 주기를 골라 없애려고 꼭대기를 높이 $\lambda$에서 평평하게 자릅니다. $\lambda$보다 높이 올라가는 궤도는 잘려 나가고, $\lambda$ 아래에만 머무는 궤도는 자르기를 알아차리지 못합니다. 새로 생기는 궤도가 있더라도 평평한 곳을 지나야 하고, 그러면 높이 $\lambda$를 지나야 하므로 많아야 하나입니다.

이제 주기 $n$인 $T$의 궤도 가운데 가장 낮은 것이 겨우 살아남는 높이 $\lambda = h(n)$에서 자릅시다. 주기 $n$이 있으니 샤르콥스키 정리에 의해 순서에서 $n$ 뒤에 오는 주기는 모두 살아 있습니다. 그런데 그 궤도들은 높이 $h(n)$을 지나지 않으므로 $T$의 궤도이고, 그 최댓값은 $h(n)$보다 낮습니다. 이렇게 해서 순서에서 뒤에 있을수록 $h$가 낮다는 (6)이 나옵니다. 앞에 있는 수의 궤도는 모두 $h(n)$보다 높이 올라가므로 잘려 나갔습니다. 정리가 스스로 자기의 역을 증명해 주는 셈입니다.

$2$의 거듭제곱에는 가장 앞선 것이 없으므로 (8)에서는 $h(1) < h(2) < h(4) < h(8) < \cdots$의 상한에서 자릅니다. 모든 $2$의 거듭제곱이 살아남고, 다른 주기가 하나라도 살아남으면 모순이 납니다.

## 증명

:::idea
(2)는 $T^{n+1} = T^n \circ T$로 귀납한다. (5)는 자르기가 $\lambda$를 지나는 점에서만 값을 바꾼다는 것이다. (6)은 $g_{h(m)}$에 샤르콥스키 정리를 쓰고 (5)로 되돌린다. (7)과 (8)은 (5)와 (6)에서 나온다.
:::

:::hint
$2x$나 $2 - 2x$가 $\frac{1}{2^n}$ 간격의 몇째 토막에 들어가는지 보고, 그 번호의 짝홀을 $j$의 짝홀과 견주어라.
:::

:::hint
$g_{h(m)}$은 주기 $m$인 궤도를 갖고 그 궤도가 $h(m)$을 품는다. $m \prec_{\mathrm S} n$이면 $g_{h(m)}$의 주기 $n$인 궤도는 $h(m)$을 품을 수 있는가?
:::

:::hint
(8)에서 $2$의 거듭제곱이 아닌 주기 $M$이 있다면 $2M$도 주기이다. 두 궤도 가운데 하나는 $h_\infty$를 품지 않는다.
:::

:::proof
[[periodic-point-of-a-map|주기점과 가장 작은 주기]]를 "주기 항목"이라 부른다.

**1의 증명.** $x \le \frac12$이면 $|2x - 1| = 1 - 2x$, $x \ge \frac12$이면 $|2x - 1| = 2x - 1$이므로 진술의 두 식을 얻는다. 연속은 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에서 나온다. $x \in [0, 1]$이면 $0 \le |2x - 1| \le 1$이므로, $0 \le \mu \le 2$일 때 $0 \le \operatorname{tent}_\mu(x) \le \frac{\mu}{2} \le 1$이다. $\operatorname{tent}_\mu\left(\frac12\right) = \frac{\mu}{2}$이므로 $\mu < 0$이거나 $\mu > 2$이면 $[0, 1]$은 불변이 아니다.

**2의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $j = 0$이고 $T^0(x) = x$이다. $n$에서 성립한다고 하고, $0 \le j \le 2^{n+1} - 1$, $j \le 2^{n+1}x \le j + 1$이라 하자. [[iterates-of-a-map|함수의 반복과 궤도]]의 (1)에 의해 $T^{n+1}(x) = T^n(T(x))$이다.

$j \le 2^n - 1$이면 $2^{n+1}x \le 2^n$이므로 $x \le \frac12$이고 $T(x) = 2x$이다. $j \le 2^n T(x) \le j + 1$이므로 가정에 의해 $T^{n+1}(x)$는 $j$가 짝수이면 $2^n \cdot 2x - j$, 홀수이면 $j + 1 - 2^n \cdot 2x$이다.

$j \ge 2^n$이면 $2^{n+1}x \ge 2^n$이므로 $x \ge \frac12$이고 $T(x) = 2 - 2x$이다. $j' = 2^{n+1} - 1 - j$로 두면 $0 \le j' \le 2^n - 1$이고, $2^n T(x) = 2^{n+1} - 2^{n+1}x$이므로 $j' \le 2^n T(x) \le j' + 1$이다. $j + j'$은 홀수이므로 $j$와 $j'$의 짝홀은 다르다. $j$가 짝수이면 $j'$은 홀수이고
$$
\begin{aligned}
T^{n+1}(x) &= j' + 1 - 2^n T(x) \\
&= (2^{n+1} - j) \\
&\quad - (2^{n+1} - 2^{n+1}x) \\
&= 2^{n+1}x - j
\end{aligned}
$$
이다. $j$가 홀수이면 $j'$은 짝수이고
$$
\begin{aligned}
T^{n+1}(x) &= 2^n T(x) - j' \\
&= (2^{n+1} - 2^{n+1}x) \\
&\quad - (2^{n+1} - 1 - j) \\
&= j + 1 - 2^{n+1}x
\end{aligned}
$$
이다.

**3의 증명.** $0 \le j \le 2^n - 1$인 정수 $j$마다 $L_j = \{x : j \le 2^n x \le j + 1\}$이라 하자. $[0, 1]$은 $L_0, \dots, L_{2^n - 1}$의 합집합이다.

$j$가 짝수일 때, (2)에 의해 $x \in L_j$가 $T^n(x) = x$를 만족하는 것은 정확히 $(2^n - 1)x = j$일 때이다($n \ge 1$이므로 $2^n - 1 > 0$이다). $x_j = \frac{j}{2^n - 1}$에 대하여 $2^n x_j = j + x_j$이고, $j$는 짝수이고 $2^n - 1$은 홀수이므로 $j \le 2^n - 2$이다. 따라서 $0 \le x_j < 1$이고 $j \le 2^n x_j < j + 1$이다.

$j$가 홀수일 때는 정확히 $(2^n + 1)x = j + 1$일 때이다. $x_j = \frac{j + 1}{2^n + 1}$에 대하여 $2^n x_j = j + 1 - x_j$이고, $0 < x_j < 1$이므로 $j < 2^n x_j < j + 1$이다.

따라서 $L_j$마다 해가 정확히 하나 있고, 그 해는 $j \le 2^n x_j < j + 1$을 만족한다. $j$가 다르면 $x_j$도 다르므로 해는 정확히 $2^n$개이다. 짝수 $j = 2k$는 $0 \le k \le 2^{n-1} - 1$, 홀수 $j = 2k - 1$은 $1 \le k \le 2^{n-1}$이고, 이때의 $x_j$가 진술의 두 줄이다.

**4의 증명.** $T\left(\frac27\right) = \frac47$, $T\left(\frac47\right) = \frac67$, $T\left(\frac67\right) = \frac27$이므로 $\frac27$은 $T$의 주기 $3$인 점이다. [[period-three-implies-all-periods|주기 3 항목]]의 (2)에 의해 $T$는 모든 자연수 $n$에 대하여 주기 $n$인 점을 갖는다. 주기 $n$인 점은 모두 $T^n(x) = x$의 해이므로 (3)에 의해 유한 개이고, 따라서 주기 $n$인 주기 궤도도 유한 개이며 그 최댓값들의 집합은 공집합이 아닌 유한집합이다. [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 최솟값 $h(n)$이 있다. $T$의 두 주기 궤도의 최댓값이 모두 $h(n)$이면 두 궤도는 한 점을 함께 가지므로 주기 항목의 (3)에 의해 같다. $h(n)$은 주기 $n$인 어떤 궤도의 최댓값이므로 그 하나뿐인 궤도의 주기는 $n$이다.

**5의 증명.** $\min\{s, t\} = \frac12(s + t - |s - t|)$이므로 $g_\lambda$는 연속이고, $0 \le g_\lambda(x) \le \lambda \le 1$이므로 $g_\lambda$는 $[0, 1]$ 위의 구간 사상이다. $T(x) \le \lambda$이면 $g_\lambda(x) = T(x)$이고, $g_\lambda(x) \ne \lambda$이면 $g_\lambda(x) = T(x) < \lambda$이다.

(i) $x \in Q$이면 $T(x) \in Q$이므로 $T(x) \le \lambda$이고 $g_\lambda(x) = T(x)$이다. $Q$ 위에서 두 함수가 같고 $Q$가 불변이므로, 주기 항목의 (8)에 의해 $Q$의 점은 $g_\lambda$의 주기 $n$인 점이고 그 궤도는 $Q$이다.

(ii) $x \in Q$이면 $g_\lambda(x) \in Q$이므로 $g_\lambda(x) \ne \lambda$이고, 따라서 $g_\lambda(x) = T(x) < \lambda$이다. (i)과 같은 까닭으로 $Q$는 $T$의 주기 $n$인 주기 궤도이다. $Q$의 모든 점은 $Q$의 어떤 점 $x$의 $g_\lambda(x)$이므로 $\lambda$보다 작고, $Q$는 유한집합이므로 $\max Q < \lambda$이다.

(iii) 서로 다른 두 주기 궤도는 서로소이기 때문이다.

**6의 증명.** $n$마다 $T$의 주기 궤도 가운데 최댓값이 $h(n)$인 것을 $P_n$이라 하자. $m \prec_{\mathrm S} n$이라 하고 $\lambda = h(m)$으로 둔다. (5)의 (i)에 의해 $P_m$은 $g_\lambda$의 주기 $m$인 주기 궤도이고 $\lambda \in P_m$이다. 샤르콥스키 정리의 (1)에 의해 $g_\lambda$는 주기 $n$인 주기 궤도 $Q$를 갖는다. $n \ne m$이므로 $Q \ne P_m$이고, (5)의 (iii)에 의해 $\lambda \notin Q$이다. (5)의 (ii)에 의해 $Q$는 $T$의 주기 $n$인 주기 궤도이고 $\max Q < \lambda$이다. 따라서 $h(n) \le \max Q < h(m)$이다.

거꾸로 $h(n) < h(m)$이면 $m \ne n$이고, $n \prec_{\mathrm S} m$이라면 앞 문단에 의해 $h(m) < h(n)$이 되어 모순이다. 샤르콥스키 순서의 (1)에 의해 $m \prec_{\mathrm S} n$이다.

**7의 증명.** $\lambda = h(n)$이라 하자. (5)의 (i)에 의해 $P_n$은 $g_\lambda$의 주기 $n$인 주기 궤도이고, 샤르콥스키 정리에 의해 $n \prec_{\mathrm S} k$인 모든 $k$가 주기로 나타난다. 거꾸로 $g_\lambda$가 주기 $k$인 주기 궤도 $Q$를 갖고 $k \ne n$이라 하자. $Q \ne P_n$이고 $\lambda \in P_n$이므로 (5)의 (iii)과 (ii)에 의해 $Q$는 $T$의 주기 $k$인 주기 궤도이고 $h(k) \le \max Q < \lambda = h(n)$이다. (6)에 의해 $n \prec_{\mathrm S} k$이다.

**8의 증명.** $\{h(2^k) : k \ge 0\}$은 공집합이 아니고 $1$이 상계이므로 [[least-upper-bound-property|최소상계 성질]]에 의해 $h_\infty$가 있고 $0 \le h_\infty \le 1$이다. $\lambda = h_\infty$라 하자. 모든 $k \ge 0$에서 $h(2^k) \le \lambda$이므로 (5)의 (i)에 의해 $P_{2^k}$은 $g_\lambda$의 주기 $2^k$인 주기 궤도이다.

$g_\lambda$가 $2$의 거듭제곱이 아닌 주기 $M$을 갖는다고 하자. $M = 2^r p$, $p \ge 3$은 홀수이면 $2M = 2^{r+1}p$이므로 $M \prec_{\mathrm S} 2M$이고, 샤르콥스키 정리에 의해 $2M$도 $g_\lambda$의 주기이다. 주기 $M$인 주기 궤도와 주기 $2M$인 주기 궤도를 하나씩 잡으면 서로 다르므로 (5)의 (iii)에 의해 둘 가운데 하나는 $\lambda$를 품지 않는다. 그 주기를 $M'$이라 하면 (5)의 (ii)에 의해 $h(M') < \lambda$이다. $M'$은 $2$의 거듭제곱이 아니므로 모든 $k \ge 0$에서 $M' \prec_{\mathrm S} 2^k$이고(샤르콥스키 순서의 (4)), (6)에 의해 $h(2^k) < h(M')$이다. 곧 $h(M')$은 $\{h(2^k) : k \ge 0\}$의 상계이므로 $\lambda = h_\infty \le h(M')$이다. 이것은 $h(M') < \lambda$에 어긋난다.

마지막 문장은 $[0, 1]$ 위의 구간 사상 $g_{h(n)}$과 $g_{h_\infty}$에서 나온다.
:::

## 예시와 반례

:::example[h 의 값]
(3)의 해를 모두 적고 궤도로 묶으면 $h(n)$을 유한 번의 계산으로 구할 수 있습니다. $n \le 7$에서는 다음과 같습니다.

| $n$ | $h(n)$ | 최댓값이 $h(n)$인 궤도 |
|---|---|---|
| $1$ | $0$ | $0$ |
| $2$ | $\frac45$ | $\frac45 \to \frac25$ |
| $3$ | $\frac67$ | $\frac67 \to \frac27 \to \frac47$ |
| $4$ | $\frac{14}{17}$ | $\frac{14}{17} \to \frac{6}{17} \to \frac{12}{17} \to \frac{10}{17}$ |
| $5$ | $\frac{26}{31}$ | $\frac{26}{31} \to \frac{10}{31} \to \cdots$ |
| $6$ | $\frac{52}{63}$ | $\frac{52}{63} \to \frac{22}{63} \to \cdots$ |
| $7$ | $\frac{106}{127}$ | $\frac{106}{127} \to \frac{42}{127} \to \cdots$ |

큰 것부터 늘어놓으면 $h(3) > h(5) > h(7) > h(6) > h(4) > h(2) > h(1)$이고, $n$의 차례 $3, 5, 7, 6, 4, 2, 1$은 (6)이 말하는 대로 샤르콥스키 순서입니다. $T$의 고정점은 $0$과 $\frac23$이고 작은 쪽이 $h(1) = 0$입니다.
:::

:::example[주기가 하나, 둘, 셋뿐인 잘린 텐트]
(7)에서 $n = 1, 2, 4$로 두면 다음과 같습니다.

- $g_{h(1)} = g_0$은 값이 $0$인 상수함수이고, 주기는 $1$뿐입니다.
- $g_{4/5}$의 주기 전체는 $\{1, 2\}$입니다.
- $g_{14/17}$의 주기 전체는 $\{1, 2, 4\}$입니다. $\frac{14}{17} < \frac67$이므로 $T$의 주기 $3$인 궤도 $\left\{\frac27, \frac47, \frac67\right\}$은 살아남지 못합니다.
:::

:::counterexample[h(2) 보다 낮게 잘라도 남는 주기 2]
$h(n)$은 $g_\lambda$에 주기 $n$이 처음 나타나는 높이가 아닙니다. $\lambda = \frac34$은 $h(2) = \frac45$보다 작지만, $T\left(\frac34\right) = \frac12$이고 $T\left(\frac12\right) = 1 > \frac34$이므로 $g_{3/4}$에서는 $\frac34 \to \frac12 \to \frac34$입니다. 이 주기 $2$인 궤도는 높이 $\lambda$를 지나는 하나뿐인 궤도이고 $T$의 궤도가 아닙니다. (5)의 (ii)에 $\lambda \notin Q$라는 조건이 붙은 까닭입니다.
:::

:::remark[로지스틱 사상과 주기 3]
이 항목의 $g_\lambda$ 대신 [[logistic-map|로지스틱 사상]]에서 $\mu$를 $0$에서 $4$까지 키워도 모든 모양의 주기 집합이 나타난다고 Ruette 의 책(3.3.3소절)은 말합니다. 그 증명은 더 어려운 도구를 쓰고, 이 강의는 다루지 않습니다. Teschl 의 책(11.2절)은 로지스틱 사상에 주기 $3$이 나타나기 시작하는 값이 $\mu = 1 + 2\sqrt2 \approx 3.828$이라고 적습니다. 여기서는 증명하지 않습니다.
:::

## 확인 질문

:::check[T 의 주기 4인 궤도]
$T$의 주기 $4$인 주기 궤도는 모두 몇 개일까요? (3)과 주기의 성질만으로 세어 보세요.

---

$T^4(x) = x$의 해는 $16$개이고, 그 가장 작은 주기는 $4$의 약수 $1$, $2$, $4$ 가운데 하나입니다. $1$이나 $2$인 것은 $T^2(x) = x$의 해 $4$개입니다. 따라서 주기 $4$인 점은 $12$개이고, 궤도 하나에 $4$개씩 들어 있으므로 궤도는 $3$개입니다.
:::

:::check[h(9) 와 h(10)]
계산하지 않고 $h(9)$와 $h(10)$의 크기를 견주어 보세요. $h(8)$은 어떨까요?

---

$9$는 $3$ 이상의 홀수이고 $10 = 2 \cdot 5$이므로 $9 \prec_{\mathrm S} 10$이고, $8 = 2^3$은 $10$보다 뒤에 있습니다. (6)에 의해 $h(8) < h(10) < h(9)$입니다. 실제 값은 $h(8) = \frac{212}{257}$, $h(10) = \frac{844}{1023}$, $h(9) = \frac{426}{511}$이고, 소수로는 $0.8249$, $0.8250$, $0.8337$쯤입니다.
:::
