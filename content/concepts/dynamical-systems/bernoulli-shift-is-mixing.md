---
title: 베르누이 시프트는 섞임
title_en: Bernoulli Shifts Are Mixing
aliases: [베르누이 시프트의 섞임, 베르누이 시프트의 에르고딕성, 낱말이 나오는 비율, Bernoulli shift is mixing, ergodicity of Bernoulli shifts, frequency of words]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A50", "60G10"]
level: undergrad
summary: "글자를 서로 상관없이 고르는 베르누이 시프트에서는 앞자리로 정해지는 두 사건의 상관이 충분히 뒤에서 곱과 정확히 같으므로 섞임임을 증명한다. 또 에르고딕인 시프트에서는 거의 모든 열에 모든 낱말이 한꺼번에 제 확률만큼의 비율로 나온다."
requires: [probability-on-infinite-sequences, stationary-measure-on-sequences, measure-preserving-map, mixing-map, ergodic-map, null-sets-for-a-set-algebra, time-average-equals-space-average, sum-of-nonnegative-terms-over-a-set, finite-sequences-are-countable, ergodic-map-examples]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 C, Proposition C.13 (p.230), 식 (C.33) (p.233), 부록 D, Theorem D.6 (p.241), Proposition D.7 (p.242)"
    checked: original
    note: "출처는 글자가 유한 개일 때 베르누이 시프트가 섞임이고 따라서 에르고딕임을, 기둥집합 둘의 상관이 충분히 뒤에서 곱과 같다는 것으로 보인다. 기둥집합만 보면 된다는 것은 다른 책을 인용한다. 이 항목은 글자가 자연수 전체인 경우도 다룬다. (C.33)은 시프트가 에르고딕이면 거의 모든 열에서 글자의 비율이 그 확률로 간다는 것으로, (3)에서 길이 1 인 낱말의 경우이다. 부록 D 의 두 결과를 합치면 거의 모든 이진열에 모든 유한 열이 무한히 자주 나온다. 예시 '언젠가는 나오는 낱말'과 같은 이야기이다."
  - ref: ryzhikov-ergodic-transformations
    loc: "1절 An example of a mixing transformation (p.2–3)"
    checked: original
    note: "출처는 글자가 둘인 양쪽 무한 열에서 고른 베르누이 시프트가 섞임임을 같은 방법으로 설명한다."
  - ref: kocsard-ergodic-theory
    loc: "8.1.3소절 Bernoulli shifts, Theorem 8.5 (pp.46–47)"
    checked: original
    note: "출처는 글자가 2개 이상 유한 개이고 확률이 모두 양수일 때 한쪽 무한 열의 베르누이 시프트가 에르고딕임을 보인다. 기둥집합 둘의 상관이 충분히 뒤에서 곱과 같다는 것을 쓰므로 (1)과 같은 방법이다."
  - ref: shi-ergodic-theory-notes
    loc: "Example 2.1, Example 2.3 (p.4)"
    checked: original
    note: "Example 2.1 은 글자가 유한 개인 양쪽 무한 열의 베르누이 시프트가 에르고딕임을, 유한 개의 자리로 정해지는 집합으로 근사하고 충분히 멀리 옮기면 확률이 곱해진다는 것으로 보인다. Example 2.3 은 한쪽 무한 열의 시프트가 그 인자라서 에르고딕이라고 적는다. (2)의 에르고딕에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
글자의 집합 $S$($\{1, \dots, N\}$이거나 $\mathbb{N}$), $S^{\mathbb{N}}$, $\mathcal{C}_S$, 낱말과 $S^n$, 기둥집합 $[u]$, 앞 $n$자리로 정해지는 집합은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이고, $\operatorname{shift}$, 정상인 일관된 함수, $p_\rho$와 베르누이 확률 $\mu_\rho$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다. 섞임은 [[mixing-map|섞임 보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]], $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. (1), (2)에서 $(S, \rho)$는 이산 확률공간이다.

1. (충분히 뒤에서는 정확히 같다) $A \in \mathcal{C}_S$가 앞 $n$자리로 정해지고 $k$가 $n$ 이상인 정수이면, 모든 $B \in \mathcal{C}_S$에서
   $$
   \begin{aligned}
   &\mu_\rho(A \cap \operatorname{shift}^{-k}(B)) \\
   &\quad = \mu_\rho(A)\,\mu_\rho(B)
   \end{aligned}
   $$
   이다.
2. (섞임) $\operatorname{shift}$는 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_\rho)$의 섞임인 보측변환이다. 따라서 에르고딕이다.
3. (모든 낱말의 비율) $p$가 정상인 일관된 함수이고 $\mu$가 $p$가 정하는 확률이며 $\operatorname{shift}$가 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$에서 에르고딕이라 하자. 그러면 $\mu$-거의 모든 $x$에서, 모든 낱말 $u$에 대하여 $0 \le k < n$이고 $\operatorname{shift}^k(x) \in [u]$인 정수 $k$의 개수를 $n$으로 나눈 것이 $n$이 커질 때 $p(u)$로 수렴한다. 특히 $\mu = \mu_\rho$이고 $p = p_\rho$일 때 그렇다.

$u$의 길이가 $m$이면 $\operatorname{shift}^k(x) \in [u]$는 $x$의 $k + 1$번째부터 $k + m$번째까지의 글자가 차례로 $u$라는 뜻이다.
:::

:::english
The letter set $S$ (either $\{1, \dots, N\}$ or $\mathbb{N}$), $S^{\mathbb{N}}$, $\mathcal{C}_S$, words and $S^n$, the cylinders $[u]$ and sets determined by the first $n$ places are as in the entry on probabilities on spaces of infinite sequences; $\operatorname{shift}$, stationary consistent functions, $p_\rho$ and the Bernoulli probability $\mu_\rho$ are as in the entry on stationary probabilities on sequences and the shift. Mixing is as in the entry on mixing maps, ergodic as in the entry on ergodic measure-preserving maps, and "$\mu$-almost everywhere" as in the entry on null sets for a set-algebra probability space. In (1) and (2), $(S, \rho)$ is a discrete probability space.

1. (Exact equality far enough along) If $A \in \mathcal{C}_S$ is determined by the first $n$ places and $k$ is an integer with $k \ge n$, then for every $B \in \mathcal{C}_S$
   $$
   \begin{aligned}
   &\mu_\rho(A \cap \operatorname{shift}^{-k}(B)) \\
   &\quad = \mu_\rho(A)\,\mu_\rho(B).
   \end{aligned}
   $$
2. (Mixing) $\operatorname{shift}$ is a mixing measure-preserving map of $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_\rho)$. Hence it is ergodic.
3. (Frequencies of all words) Let $p$ be a stationary consistent function, $\mu$ the probability determined by $p$, and suppose $\operatorname{shift}$ is ergodic on $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$. Then for $\mu$-almost every $x$ the following holds for every word $u$: the number of integers $k$ with $0 \le k < n$ and $\operatorname{shift}^k(x) \in [u]$, divided by $n$, converges to $p(u)$ as $n$ grows. In particular this holds for $\mu = \mu_\rho$ and $p = p_\rho$.

If $u$ has length $m$, then $\operatorname{shift}^k(x) \in [u]$ means that the letters of $x$ from place $k + 1$ to place $k + m$ are, in order, $u$.
:::

## 직관

동전을 끝없이 던져 적은 열에서, 앞의 열 번으로 정해지는 사건과 스무 번째부터 서른 번째까지로 정해지는 사건은 서로 상관이 없습니다. 같은 자리를 함께 보지 않기 때문입니다. 시프트를 $k$번 되풀이하면 $B$가 보는 자리가 뒤로 $k$칸 밀립니다. $\mathcal{C}_S$의 원소는 모두 앞의 유한 개의 자리만 보므로, 어떤 $A$와 $B$를 잡아도 충분히 밀면 겹치는 자리가 없어집니다. 섞임의 정의는 상관이 곱에 가까워지기만을 요구하는데, 여기서는 어디부터인가 정확히 같습니다.

(3)은 섞임보다 약한 에르고딕만으로 나옵니다. 낱말 하나의 비율은 시간 평균이므로 거의 모든 열에서 확률로 갑니다. 낱말은 무한히 많지만 번호를 붙여 늘어놓을 수 있으므로 예외를 한꺼번에 모아도 영집합입니다. 글자 하나의 비율만이 아니라 "$1$ 다음에 $2$가 오는 비율" 같은 것도 모두 한 열에서 읽을 수 있습니다.

## 증명

:::idea
$A \cap \operatorname{shift}^{-k}(B)$는 $u$로 시작하고 $k$자리 뒤에 $v$가 오는 열의 집합이다. 가운데에 오는 글자들의 확률을 모두 더하면 $1$이다.
:::

:::hint
$A = [W]_n$, $B = [V]_m$으로 적고, $u \in W$, $v \in V$와 가운데 낱말 $t$에 대하여 $p_\rho(utv)$를 더한다.
:::

:::proof
**(1)** $A = [W]_n$이고 $B = [V]_m$인 $W \subseteq S^n$, $V \subseteq S^m$이 있다([[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (1)의 (i)). $\operatorname{shift}^{-k}(B)$는 $(x_{k+1}, \dots, x_{k+m}) \in V$인 $x$ 전체의 집합이고 $k \ge n$이므로
$$
\begin{aligned}
&A \cap \operatorname{shift}^{-k}(B) = [L]_{k+m}, \\
&L = \{utv : u \in W, \\
&\qquad\quad t \in S^{k-n},\ v \in V\}
\end{aligned}
$$
이다. 길이 $k + m$인 낱말을 길이 $n$, $k - n$, $m$인 세 토막으로 나누는 방법은 하나뿐이므로, 같은 항목의 (2)의 (ii)와 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3)의 (i), [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (7), (9)에 의해
$$
\begin{aligned}
&\mu_\rho([L]_{k+m}) \\
&\ = \sum_{u \in W}\ \sum_{t \in S^{k-n}}\ \sum_{v \in V} \\
&\qquad\quad p_\rho(u)\,p_\rho(t)\,p_\rho(v) \\
&\ = \mu_\rho(A) \cdot 1 \cdot \mu_\rho(B)
\end{aligned}
$$
이다. 가운데의 $1$은 $\sum_{t \in S^{k-n}} p_\rho(t) = 1$이다(무한 열의 공간 위의 확률의 (2)의 (i)).

**(2)** $\operatorname{shift}$는 $\mu_\rho$의 보측변환이다(무한 열 위의 정상인 확률과 시프트의 (3)의 (i)). $\mathcal{C}_S$의 모든 원소는 어떤 $n$에 대하여 앞 $n$자리로 정해지므로, (1)에 의해 $k \ge n$이면 상관이 곱과 같고 따라서 곱으로 수렴한다. 에르고딕인 것은 [[mixing-map|섞임 보측변환]]의 (3)의 (i)이다.

**(3)** 빈 낱말에서는 $[u] = S^{\mathbb{N}}$이므로 비율이 언제나 $1 = p(u)$이다. 길이 $m \ge 1$인 낱말 $u$를 $i$에서의 값이 $u_{i+1}$인 $m - 1$단계 경로로 보면 [[finite-sequences-are-countable|유한열 전체는 가산]]의 부호 $F$의 값이 정해진다. 그 식은 상태의 개수 $r$에 기대지 않는다. 두 낱말이 주어지면 모든 글자가 $r$ 이하인 자연수 $r$이 있으므로 그 항목의 (1)에 의해 다른 낱말의 부호는 다르다. 자연수 $j$에 대하여 부호가 $j$인 낱말 $u$가 있으면(많아야 하나이다) $f_j = \chi_{[u]}$, 없으면 $f_j$를 값이 $0$인 상수함수로 둔다. $(f_j)$는 단순함수열이므로 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (3)에 의해, $\mu$-거의 모든 $x$에서 모든 $j$에 대하여 $\operatorname{Av}_n f_j(x)$가 $\int f_j\,d\mu$로 수렴한다. $f_j = \chi_{[u]}$이면 $\operatorname{Av}_n f_j(x)$는 $\operatorname{shift}^k(x) \in [u]$인 $k$의 비율이고([[measure-preserving-map|보측변환]]의 (6)의 (i)) $\int f_j\,d\mu = \mu([u]) = p(u)$이다.
:::

## 예시와 반례

:::example[언젠가는 나오는 낱말]
$p_\rho(u) > 0$인 낱말 $u$의 비율은 거의 모든 열에서 양수로 가므로, $u$는 거의 모든 열에 무한히 자주 나옵니다. 스물여섯 글자를 고르게 고르면 길이 $m$인 낱말 하나의 비율은 $26^{-m}$입니다. 글자를 아무렇게나 끝없이 치면 어떤 책이든 언젠가는 나온다는 이야기가 이것입니다. (3)은 나온다는 것뿐 아니라 얼마나 자주 나오는지도 말합니다.
:::

:::counterexample[자리가 겹치면 상관은 곱과 다를 수 있다]
$S = \{1, 2\}$이고 $\rho(1) = \rho(2) = \tfrac{1}{2}$이라 합시다. $A = B = [11]$은 앞 $2$자리로 정해집니다. $k = 1$이면 $A \cap \operatorname{shift}^{-1}(B) = [111]$이고 확률이 $\tfrac{1}{8}$이어서 $\mu_\rho(A)\,\mu_\rho(B) = \tfrac{1}{16}$과 다릅니다. $k = 2$이면 $[1111]$이고 확률이 $\tfrac{1}{16}$입니다. (1)의 조건 $k \ge n$을 뺄 수 없습니다.
:::

:::counterexample[에르고딕이 아닌 정상 확률에서의 비율]
(3)에서 에르고딕을 뺄 수 없습니다. [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (4)의 확률은 두 베르누이 확률의 평균이고 $p(1) = \tfrac{1}{2}$입니다. 이 확률에서 글자 $1$의 비율이 거의 모든 열에서 $\tfrac{1}{2}$로 간다면, 시간 평균의 $\lVert \cdot \rVert_1$ 극한도 $\tfrac{1}{2}$이어서 $\mu([1] \cap \operatorname{shift}^{-k}([1]))$의 평균이 $\tfrac{1}{4}$로 가야 합니다. 그런데 이 상관은 $k \ge 1$에서 늘 $\tfrac{5}{18}$입니다.
:::

## 확인 질문

:::check[글자가 하나뿐이면 (1)–(3)은 무엇을 말하는가?]
$S = \{1\}$이면 $S^{\mathbb{N}}$의 원소는 $1$만 이어진 열 하나이고 $\mathcal{C}_S = \{\emptyset, S^{\mathbb{N}}\}$입니다. 상관은 $0$이거나 $1$이고 늘 곱과 같습니다. 모든 낱말의 확률이 $1$이고 비율도 $1$입니다.
:::

:::check[$\rho(1) = \rho(2) = \tfrac{1}{2}$일 때, 모든 낱말의 비율이 제 확률로 가는 열에서 $1$이 천 번 이어지는 곳이 있는가?]
있습니다. $1$을 천 번 늘어놓은 낱말의 확률은 $2^{-1000}$으로 양수이므로 그 낱말의 비율이 양수로 가고, 따라서 무한히 자주 나옵니다. $1$이 오래 이어지는 토막이 있다고 해서 치우친 동전이라고 할 수는 없습니다. 오히려 그런 토막이 끝내 없는 열이 예외입니다.
:::
