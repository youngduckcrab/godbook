---
title: 회전과 b배 사상의 엔트로피
title_en: Entropy of Rotations and of the Times b Map
aliases: [회전의 엔트로피, b배 사상의 엔트로피, 단위구간의 눈금, 첫 숫자 분할, entropy of a rotation, entropy of the times b map, zero entropy]
kind: theorem
field: dynamical-systems
msc: ["37A35", "28D20", "37E10"]
level: undergrad
summary: "단위구간의 회전은 각이 유리수이든 무리수이든 엔트로피가 0 이고, b배 사상의 엔트로피는 ln b 라는 것을 증명한다. 회전에서는 이름의 개수가 길이에 비례해서만 늘고, b배 사상에서는 첫 숫자로 나눈 분할이 생성 분할이다."
requires: [kolmogorov-sinai-entropy, entropy-of-a-map-and-a-partition, entropy-of-a-partition, measure-preserving-map-examples, measure-preserving-map, algebra-of-intervals-in-unit-interval, increasing-listing-of-finite-set, floor-function, division-theorem, dense-orbits-of-irrational-rotations, finite-set, number-of-functions, injective-surjective-bijective, mathematical-induction, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, x-log-x-function, continuous-function, basic-limits, geometric-sequence-limit, limit-of-sum-and-product, limits-preserve-inequalities]
proof: full
sources:
  - ref: unakafov-keller-conditional-entropy-of-ordinal-patterns
    loc: "3.4절 Theorem 6 과 Example 5 (p.13–14)"
    checked: original
    note: "출처는 거의 모든 점이 주기점이고 주기가 유계인 변환의 콜모고로프–시나이 엔트로피가 0 이라는 정리를 적고, α 가 유리수인 회전을 그 예로 든다. (2)의 (iii)의 유리수인 경우에 해당한다. 무리수인 경우까지 한꺼번에 이름의 개수로 보이는 증명은 이 사이트에서 세운 것이다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 10: Theorem 10.9 의 (1) (p.19)"
    checked: original
    note: "(3)의 (iii)은 이 정리에 해당하는 콜모고로프–시나이 엔트로피의 (2)의 (ii)를 첫 숫자 분할에 쓴 것이다. 첫 숫자 분할이 생성 분할이라는 것을 눈금으로 보이는 증명은 이 사이트에서 세운 것이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.10)–(12.15) (p.115–116)"
    checked: original
    note: "2배 사상을 구간 [0, 1/2), [1/2, 1) 로 나누어 적은 이름이 이진 전개의 숫자 열이라는 것을 적는다. (3)의 (i)에서 b = 2 인 경우에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$[0, 1)$ 위의 집합대수 $\mathcal{I}$와 길이 $\lambda$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 것이고, 회전 $R_\alpha$와 $b$배 사상 $T_b$는 [[measure-preserving-map-examples|보측변환의 예]]의 것이다. 유한 분할과 $\operatorname{H}$는 [[entropy-of-a-partition|유한 분할의 엔트로피]], 이름 $\xi_{T,n}$은 [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]], $\operatorname{ent}(T)$와 생성 분할은 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 것이다. 이 항목의 유한 분할은 모두 $\mathcal{I}$에 대한 $[0, 1)$의 유한 분할이고 엔트로피는 모두 $\lambda$에 관한 것이다. $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 값이고 로그는 [[natural-logarithm|자연로그]]이다.

**눈금과 칸.** $C$가 $0$을 원소로 갖는 $[0, 1)$의 유한 부분집합이고 $0 = c_1 < c_2 < \cdots < c_m$이 그 원소를 크기순으로 늘어놓은 것이라 하자([[increasing-listing-of-finite-set|유한집합의 크기순 나열]]). $c_{m+1} = 1$로 두고, $m$개의 구간 $[c_i, c_{i+1})$($1 \le i \le m$)을 $C$의 **칸**이라 한다. 칸들은 서로소이고 합집합이 $[0, 1)$이다. $[0, 1)$ 위의 함수 $\xi$가 $C$의 칸마다 상수함수이면 $C$를 $\xi$의 **눈금**이라 한다.

다음이 성립한다. $\alpha$는 실수이고 $b$, $n$은 자연수이다.

1. (눈금) $\xi$가 유한 분할이면 $\xi$의 눈금이 있다. $C$가 $\xi$의 눈금이면 $\operatorname{H}(\xi) \le \ln |C|$이다.
2. (회전) $\xi$가 유한 분할이고 $C$가 $\xi$의 눈금이라 하자.
   - (i) $\bigcup_{k=0}^{n-1} R_\alpha^{-k}(C)$는 이름의 분할 $\xi_{R_\alpha,n}$의 눈금이고 원소가 $n|C|$개 이하이다.
   - (ii) $\operatorname{H}(\xi_{R_\alpha,n}) \le \ln (n|C|)$이다.
   - (iii) $\operatorname{ent}(R_\alpha, \xi) = 0$이다. 따라서 $\operatorname{ent}(R_\alpha) = 0$이다.
3. (b배 사상) $x \in [0, 1)$에서의 값이 $\lfloor bx \rfloor + 1$인 함수 $\delta_b : [0, 1) \to \{1, \dots, b\}$를 **첫 숫자 분할**이라 한다. 글자 $j$는 $x$의 $b$진 전개의 첫 숫자가 $j - 1$이라는 뜻이다. $\{1, \dots, b\}$의 원소의 길이 $n$인 열 $u$에 대하여
   $$
   m(u) = \sum_{i=1}^{n} (u_i - 1)\, b^{n-i}
   $$
   으로 둔다.
   - (i) $\delta_b$는 유한 분할이다. $u$에 $m(u)$를 대응시키는 함수는 길이 $n$인 열 전체의 집합에서 $\{0, 1, \dots, b^n - 1\}$로의 전단사이고
     $$
     \begin{aligned}
     &\{(\delta_b)_{T_b,n} = u\} \\
     &\quad = \Bigl[\frac{m(u)}{b^n},\ \frac{m(u) + 1}{b^n}\Bigr)
     \end{aligned}
     $$
     이다. 따라서 $\operatorname{H}((\delta_b)_{T_b,n}) = n \ln b$이다.
   - (ii) $\zeta : [0, 1) \to L$이 유한 분할이고 $C$가 $\zeta$의 눈금이면
     $$
     \operatorname{H}(\zeta \mid (\delta_b)_{T_b,n}) \le \frac{|C|}{b^n} \ln |L|
     $$
     이다. 따라서 $b \ge 2$이면 $\delta_b$는 $T_b$의 생성 분할이다.
   - (iii) $\operatorname{ent}(T_b) = \ln b$이다.
:::

:::english
The algebra of sets $\mathcal{I}$ on $[0, 1)$ and the length $\lambda$ are as in the entry on the algebra of intervals in the unit interval; the rotation $R_\alpha$ and the times $b$ map $T_b$ are as in the entry on examples of measure-preserving maps. Finite partitions and $\operatorname{H}$, names $\xi_{T,n}$, and $\operatorname{ent}(T)$ and generating partitions are as in the entries on the entropy of a finite partition, on the entropy of a map with respect to a partition, and on Kolmogorov–Sinai entropy. All finite partitions in this entry are finite partitions of $[0, 1)$ with respect to $\mathcal{I}$, and all entropies are taken with respect to $\lambda$. $\lfloor x \rfloor$ is the value of the floor function, and the logarithm is the natural logarithm.

**Marks and cells.** Let $C$ be a finite subset of $[0, 1)$ containing $0$, and let $0 = c_1 < c_2 < \cdots < c_m$ be its elements listed in increasing order. Put $c_{m+1} = 1$ and call the $m$ intervals $[c_i, c_{i+1})$ ($1 \le i \le m$) the **cells** of $C$. The cells are pairwise disjoint and their union is $[0, 1)$. If a function $\xi$ on $[0, 1)$ is constant on each cell of $C$, we call $C$ a **set of marks** for $\xi$.

The following hold. Here $\alpha$ is a real number and $b$, $n$ are natural numbers.

1. (Marks) Every finite partition $\xi$ has a set of marks. If $C$ is a set of marks for $\xi$, then $\operatorname{H}(\xi) \le \ln |C|$.
2. (Rotations) Let $\xi$ be a finite partition and $C$ a set of marks for $\xi$.
   - (i) $\bigcup_{k=0}^{n-1} R_\alpha^{-k}(C)$ is a set of marks for the partition into names $\xi_{R_\alpha,n}$ and has at most $n|C|$ elements.
   - (ii) $\operatorname{H}(\xi_{R_\alpha,n}) \le \ln (n|C|)$.
   - (iii) $\operatorname{ent}(R_\alpha, \xi) = 0$. Hence $\operatorname{ent}(R_\alpha) = 0$.
3. (The times $b$ map) The function $\delta_b : [0, 1) \to \{1, \dots, b\}$ whose value at $x \in [0, 1)$ is $\lfloor bx \rfloor + 1$ is called the **first-digit partition**. The letter $j$ means that the first digit of the base-$b$ expansion of $x$ is $j - 1$. For a sequence $u$ of length $n$ of elements of $\{1, \dots, b\}$ put
   $$
   m(u) = \sum_{i=1}^{n} (u_i - 1)\, b^{n-i} .
   $$
   - (i) $\delta_b$ is a finite partition. The function assigning $m(u)$ to $u$ is a bijection from the set of all sequences of length $n$ onto $\{0, 1, \dots, b^n - 1\}$, and
     $$
     \begin{aligned}
     &\{(\delta_b)_{T_b,n} = u\} \\
     &\quad = \Bigl[\frac{m(u)}{b^n},\ \frac{m(u) + 1}{b^n}\Bigr) .
     \end{aligned}
     $$
     Hence $\operatorname{H}((\delta_b)_{T_b,n}) = n \ln b$.
   - (ii) If $\zeta : [0, 1) \to L$ is a finite partition and $C$ is a set of marks for $\zeta$, then
     $$
     \operatorname{H}(\zeta \mid (\delta_b)_{T_b,n}) \le \frac{|C|}{b^n} \ln |L| .
     $$
     Hence $\delta_b$ is a generating partition for $T_b$ if $b \ge 2$.
   - (iii) $\operatorname{ent}(T_b) = \ln b$.
:::

## 직관

회전은 구간을 옮기기만 합니다. 가까운 두 점은 언제까지나 가깝습니다. 두 점의 이름이 달라지는 것은 두 점 사이로 눈금이 지나갈 때뿐이고, 한 번 돌릴 때마다 새로 생기는 눈금의 개수는 늘 같은 수 이하입니다. 그래서 길이 $n$인 이름은 많아야 $n$의 상수배만큼 있습니다. 이름이 $n$의 상수배만큼 있으면 엔트로피는 많아야 $\ln n$쯤이고, $n$으로 나누면 $0$으로 갑니다.

$b$배 사상은 $b \ge 2$일 때 구간을 늘입니다. 가까운 두 점도 되풀이하면 멀어지고, 이름은 한 글자마다 $b$배로 늘어 $b^n$개가 됩니다. 모두 확률이 같으므로 한 글자에 드는 엔트로피는 $\ln b$입니다. 이름을 $n$글자까지 알면 점이 길이 $b^{-n}$인 구간 안에 놓이므로, 다른 유한 분할의 답도 거의 모두 정해집니다.

## 증명

:::idea
회전에서는 이름의 개수를 세고, 엔트로피가 값의 개수의 로그 이하라는 것을 쓴다. $b$배 사상에서는 이름의 조각이 길이가 같은 $b^n$개의 구간임을 보인다. 다른 분할의 눈금이 안에 든 구간은 몇 개뿐이므로 조건부 엔트로피가 $0$으로 간다.
:::

:::hint[1]
$\xi \circ R_\alpha^k$의 값이 바뀔 수 있는 곳은 $R_\alpha^k$으로 옮겨 $\xi$의 눈금에 닿는 점뿐이다. $R_\alpha^k$의 값이 끊어지는 곳도 그 가운데 있는가?
:::

:::hint[2]
$\ln n / n = \operatorname{nlog}(1/n)$이다.
:::

:::hint[3]
길이 $b^{-n}$인 구간 가운데 안쪽에 $\zeta$의 눈금이 있는 것은 많아야 몇 개인가? 나머지 구간에서 $\zeta$는 어떤 함수인가?
:::

:::proof
[[entropy-of-a-partition|유한 분할의 엔트로피]]의 번호를 "분할의 (3)"처럼, [[measure-preserving-map-examples|보측변환의 예]]의 번호를 "예의 (1)"처럼 쓴다.

**(1)** $\xi : [0, 1) \to J$라 하자. $j \in J$마다 $\{\xi = j\}$는 유한 개의 $[c, d)$($0 \le c < d \le 1$)의 합집합이다([[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 (1)의 (iii)). 이 끝점들 가운데 $1$이 아닌 것 전체와 $0$으로 된 유한집합을 $C$라 하자. 칸 $[c_i, c_{i+1})$의 안쪽에는 끝점이 없으므로 이 칸은 각 $[c, d)$에 포함되거나 그것과 서로소이다. 따라서 각 $\{\xi = j\}$에 대해서도 그러하고, $\xi$는 칸마다 상수함수이다.

$C$가 $\xi$의 눈금이면 $\xi$의 값 전체의 집합 $V$의 원소는 칸의 개수 $|C|$개 이하이다. 분할의 (1)의 (iii)에 의해 $\xi$를 $V$에 값을 갖는 분할로 보아도 엔트로피가 같으므로, 분할의 (3)의 (i)에 의해 $\operatorname{H}(\xi) \le \ln |V| \le \ln |C|$이다.

**(2)** (i) $D = \bigcup_{k=0}^{n-1} R_\alpha^{-k}(C)$라 하자. $k = 0$인 항이 $C$이므로 $0 \in D$이다. $R_\alpha^k$은 전단사이므로(예의 (1)의 (iii)) $|R_\alpha^{-k}(C)| = |C|$이고 $|D| \le n|C|$이다.

$0 \le k < n$이라 하고 $D$의 칸 $[d, d')$을 하나 잡자. 예의 (1)에 의해 $0 \le \gamma < 1$인 $\gamma$가 있어 $R_\alpha^k = R_\gamma$이고, 이 함수는 $[0, 1 - \gamma)$에서 $\gamma$를 더하고 $[1 - \gamma, 1)$에서 $\gamma - 1$을 더한다. $\gamma > 0$이면 $R_\gamma(1 - \gamma) = 0 \in C$이므로 $1 - \gamma \in D$이다. 그러므로 $1 - \gamma$는 칸 $[d, d')$의 안쪽에 있지 않고, $R_\alpha^k$은 이 칸에서 일정한 수 $s$를 더하는 함수이다. $\gamma = 0$이면 $s = 0$이다. 상 $[d + s, d' + s)$의 안쪽에 $C$의 점 $c$가 있으면 $c - s$가 $R_\alpha^{-k}(C) \subseteq D$의 점이면서 $[d, d')$의 안쪽에 있게 되어 모순이다. 따라서 상은 $C$의 칸 하나에 포함되고, $\xi \circ R_\alpha^k$은 $[d, d')$에서 상수함수이다. 모든 $k$에서 그러하므로 $\xi_{R_\alpha,n}$도 $D$의 칸마다 상수함수이다.

(ii) (i)과 (1)이다.

(iii) (ii)와 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\begin{aligned}
0 &\le \frac{\operatorname{H}(\xi_{R_\alpha,n})}{n} \\
&\le \frac{\ln n}{n} + \frac{\ln |C|}{n}
\end{aligned}
$$
이다. $\ln n / n = -\frac1n \ln \frac1n = \operatorname{nlog}(\frac1n)$이다. [[x-log-x-function|함수 −x ln x]]의 (1)에 의해 $\operatorname{nlog}$는 $0$에서 연속이고 값이 $0$이므로, 양의 실수 $\varepsilon$마다 $0 \le t < \tau$이면 $|\operatorname{nlog}(t)| < \varepsilon$인 $\tau > 0$이 있다. $\frac1n$은 $0$으로 수렴하므로 $\operatorname{nlog}(\frac1n)$도 $0$으로 수렴한다. 오른쪽이 $0$으로 수렴하므로 $\operatorname{ent}(R_\alpha, \xi) = 0$이다. $\xi$는 임의의 유한 분할이므로 $\operatorname{ent}(R_\alpha) = 0$이다.

**(3)** (i) $0 \le x < 1$이면 $0 \le bx < b$이므로 $\delta_b$의 값은 $\{1, \dots, b\}$에 들고, $\{\delta_b = j\} = [\frac{j-1}{b}, \frac{j}{b}) \in \mathcal{I}$이다.

$n$에 대한 [[mathematical-induction|귀납법]]으로 나머지를 보인다. $n = 1$이면 $m(u) = u_1 - 1$이고 방금 본 것이다. $n$에서 성립한다고 하고, 길이 $n + 1$인 열을 글자 $j$와 길이 $n$인 열 $v$를 이은 $jv$로 쓰자. $m(jv) = (j - 1) b^n + m(v)$이다. $0 \le m(v) < b^n$이므로 [[floor-function|바닥 함수]]의 (4)에 의해 $j - 1$과 $m(v)$는 $m(jv)$를 $b^n$으로 나눈 몫과 나머지이다. $0$ 이상 $b^{n+1}$ 미만인 정수마다 그런 몫과 나머지가 정확히 한 쌍 있으므로([[division-theorem|나눗셈 정리]]), 귀납 가정에 의해 $m$은 전단사이다. 또 $c = \frac{m(v)}{b^n}$, $d = \frac{m(v) + 1}{b^n}$으로 두면 귀납 가정에 의해
$$
\begin{aligned}
&\{(\delta_b)_{T_b,n+1} = jv\} \\
&\quad = \{\delta_b = j\} \cap T_b^{-1}([c, d))
\end{aligned}
$$
이다. 예의 (2)의 (i)에 의해 $T_b^{-1}([c, d))$는 $i = 0, \dots, b - 1$에 대한 $[\frac{i + c}{b}, \frac{i + d}{b})$의 합집합이고, 이 가운데 $[\frac{j-1}{b}, \frac{j}{b})$에 포함되는 것은 $i = j - 1$인 것이며 나머지는 그것과 서로소이다. 따라서 위의 집합은
$$
\begin{aligned}
&\Bigl[\frac{j - 1 + c}{b},\ \frac{j - 1 + d}{b}\Bigr) \\
&\quad = \Bigl[\frac{m(jv)}{b^{n+1}},\ \frac{m(jv) + 1}{b^{n+1}}\Bigr)
\end{aligned}
$$
이다.

이름의 조각은 $b^n$개이고 확률이 모두 $b^{-n}$이므로 분할의 (3)의 (i)에 의해 엔트로피는 $\ln (b^n) = n \ln b$이다.

(ii) $u$를 길이 $n$인 열, $I_u = \{(\delta_b)_{T_b,n} = u\}$라 하자. $I_u$의 안쪽(왼쪽 끝을 뺀 것)에 $C$의 점이 없으면 $I_u$는 $C$의 칸 하나에 포함되고 $\zeta$는 $I_u$에서 상수함수이다. 이때 $I_u$에서의 $\zeta$의 조건부 분포는 한 값에서 $1$이므로 엔트로피가 $0$이다. $I_u$들은 서로소이므로 안쪽에 $C$의 점이 있는 $u$는 $|C|$개 이하이고, 그런 $u$에서 조건부 분포의 엔트로피는 $\ln |L|$ 이하이다. 각 $u$의 확률이 $b^{-n}$이므로 조건부 엔트로피의 정의에서 부등식이 나온다. $b \ge 2$이면 [[geometric-sequence-limit|등비수열의 극한]]에 의해 오른쪽이 $0$으로 수렴하므로 $\delta_b$는 생성 분할이다.

(iii) $b = 1$이면 $T_1$은 항등함수이므로 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 (4)의 (ii)에 의해 $\operatorname{ent}(T_1) = 0 = \ln 1$이다. $b \ge 2$이면 그 항목의 (2)의 (ii)와 이 항목의 (i)에 의해 $\operatorname{ent}(T_b) = \operatorname{ent}(T_b, \delta_b) = \ln b$이다.
:::

## 예시와 반례

:::example[반으로 나눈 분할과 회전]
$\xi$를 $[0, \tfrac12)$에서 $1$, $[\tfrac12, 1)$에서 $2$라 하면 $C = \{0, \tfrac12\}$가 눈금입니다. $\alpha = \tfrac25$이면 $R_\alpha^{-1}(C) = \{\tfrac35, \tfrac1{10}\}$입니다. 길이 $2$인 이름의 눈금은 $0, \tfrac1{10}, \tfrac12, \tfrac35$이고, 칸마다 이름은 차례로 $(1, 1)$, $(1, 2)$, $(2, 2)$, $(2, 1)$입니다. $R_\alpha^5$은 항등함수이므로 $n$을 키워도 눈금은 $\tfrac1{10}$의 배수 $10$개를 넘지 않습니다. $\alpha$가 무리수이면 눈금이 끝없이 늘 수 있지만 $2n$개를 넘지 않으므로 $\operatorname{H}(\xi_{R_\alpha,n}) \le \ln (2n)$입니다.
:::

:::example[2배 사상에서 세 구간으로 나눈 분할]
$\zeta$가 $[0, \tfrac13)$, $[\tfrac13, \tfrac23)$, $[\tfrac23, 1)$에서 차례로 $1, 2, 3$인 분할이면 $C = \{0, \tfrac13, \tfrac23\}$이 눈금입니다. 이진 숫자를 $n$개 알 때 $\zeta$의 값이 정해지지 않는 구간은 $\tfrac13$이나 $\tfrac23$이 안쪽에 든 것뿐입니다. $n \ge 2$이면 그런 구간은 둘이고 저마다 $\zeta$의 값을 둘만 가지므로 $\operatorname{H}(\zeta \mid (\delta_2)_{T_2,n}) \le 2^{1-n} \ln 2$입니다.
:::

:::counterexample[이름이 점을 모두 구별하지만 엔트로피가 0 인 회전]
$\alpha$가 무리수이고 $\xi$가 반으로 나눈 분할이라 합시다. $x < y$이면 $x$와 $y - \tfrac12$보다 크고 $y$와 $x + \tfrac12$보다 작은 $z = R_\alpha^{-k}(\tfrac12)$, $k \ge 1$이 있습니다([[dense-orbits-of-irrational-rotations|무리수만큼의 회전과 조밀한 궤도]]의 (3)). $R_\alpha^k$은 $z$를 $\tfrac12$로 옮기고, $x$는 $\tfrac12$보다 $z - x$만큼 앞, $y$는 $y - z$만큼 뒤로 옮깁니다. 두 거리가 모두 $\tfrac12$보다 작으므로 $x$와 $y$의 이름은 $k + 1$번째 글자에서 다릅니다. 이렇게 이름은 모든 점을 구별하지만, 이름의 개수가 천천히 늘기 때문에 엔트로피는 $0$입니다.
:::

## 확인 질문

:::check[$T_6$의 엔트로피는 $T_2$와 $T_3$의 엔트로피와 어떤 관계인가?]
$T_6 = T_2 \circ T_3$이고 $\operatorname{ent}(T_6) = \ln 6 = \ln 2 + \ln 3 = \operatorname{ent}(T_2) + \operatorname{ent}(T_3)$입니다. 이 등식은 세 값을 따로 계산해서 얻은 것입니다. $T_4 = T_2^2$에서는 $\operatorname{ent}(T_4) = 2 \ln 2$이고, 이것은 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 (4)의 (i)에서도 나옵니다.
:::

:::check[첫 숫자 분할 $\delta_b$는 $b = 1$일 때도 $T_b$의 생성 분할인가?]
아닙니다. $\delta_1$은 상수함수이고 $T_1$은 항등함수이므로 이름이 모든 점에서 같습니다. $\zeta$를 $[0, \tfrac12)$과 그 밖으로 나눈 분할이라 하면 모든 $n$에서 $\operatorname{H}(\zeta \mid (\delta_1)_{T_1,n}) = \ln 2$입니다. (3)의 (ii)의 부등식은 $b = 1$이면 오른쪽이 $n$에 따라 줄어들지 않습니다.
:::
