---
title: 유한열 전체는 가산
title_en: The Set of Finite Sequences Is Countable
aliases: [길이가 유한한 경로 전체, 유한열의 집합, 유한열의 부호, finite sequences are countable, countability of finite paths]
kind: theorem
field: probability
msc: ["03E10", "60J10"]
level: undergrad
summary: 길이 ℓ 이 0 이상인 정수이고 ω 가 상태 1, …, r 위의 ℓ단계 경로인 쌍 (ℓ, ω) 전체의 집합이 가산이라는 것을, 짝짓기 함수를 재귀적으로 거듭 써서 만든 단사 부호로 증명하고, 길이가 L 이하인 쌍 전체가 유한집합이며 모든 유한 부분집합이 그런 집합에 들어 있다는 것을 함께 진술한다.
requires: [set, cartesian-product, function, injective-surjective-bijective, mathematical-induction, prime-number, well-ordering-principle, natural-numbers-are-infinite, finite-set, image-of-finite-set, countably-infinite-set, operations-on-countable-sets, recursion-theorem, pairing-of-natural-numbers, sum-over-a-finite-set, maximum-of-finite-set, order-properties-of-reals, matrix-power-as-path-sum]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 1.2절 Discrete Probability Distributions, 소절 Infinite Sample Spaces (p.28–29); 12.1절 Random Walks in Euclidean Space, 소절 Probability of Eventual Return 의 Example 12.1 (p.475)
    checked: original
    note: "출처는 소절 Infinite Sample Spaces(p.28)에서 표본공간이 'countably infinite' 인 것을 원소를 양의 정수와 'one-to-one correspondence' 로 놓을 수 있는 것으로 정의하고, 가산 무한인 표본공간에서는 확률 질량 함수를 유한인 경우처럼 정의한다고 적는다(p.29). Example 12.1(p.475)은 원점으로 언젠가 돌아오는 일을 다루며 'the sample space seems to be the set of all walks of infinite length, and this set is non-denumerable' 이라 적고, 그 대신 길이 n 인 걸음 전체의 유한집합 위의 확률 w_n 과 그 극한을 쓴다. 이 항목의 진술과 증명, 기호 𝒲_r 과 부호 F 는 이 사이트가 썼다. 출처 전체에서 'countabl'(18건), 'denumerab'(1건, 위 Example 12.1), 'finite sequence'(0건, 'infinite sequence' 3건만), 'enumerat'(3건, 경우를 세는 뜻), 'one-to-one correspondence'(2건)를 찾아 모두 읽었고, 1.2절 연습문제를 처음부터 읽었다. 길이가 유한한 열 전체가 가산이라는 명제는 이 검색에 걸리지 않았다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유한열 항목 메모의 출처 주장('countabl' 등 세 검색어 22건)을 다시 찾아 표본 확인했다."
added: 2026-12-03
---

:::statement
가산은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 곱집합과 순서쌍은 [[cartesian-product]], 함수와 단사, 전단사는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 짝짓기 함수 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$은 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. $0$ 이상인 정수 $\ell$에 대하여 $\{0, \dots, \ell\}$, $\ell$단계 경로와 그 전체의 집합 $\Omega_\ell = \{1, \dots, r\}^{\{0, \dots, \ell\}}$은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 것이다. 아래에서 $r$은 자연수이다.

**길이가 유한한 경로의 집합.** $\ell$이 $0$ 이상인 정수이고 $\omega \in \Omega_\ell$인 순서쌍 $(\ell, \omega)$ 전체의 집합을 $\mathcal{W}_r$로 쓰고, $(\ell, \omega)$의 $\ell$을 그 **길이**라 한다. $0$ 이상인 정수 $L$에 대하여 길이가 $L$ 이하인 원소 전체의 집합을 $\mathcal{W}_r(L) = \{(\ell, \omega) \in \mathcal{W}_r : \ell \le L\}$로 쓴다.

**부호.** $(\ell, \omega) \in \mathcal{W}_r$라 하자. $\{1, \dots, r\} \subseteq \mathbb{N}$이므로, 자연수 $n$과 $y$에 대하여 $n \le \ell$이면 $\pi(y, \omega(n))$, $n > \ell$이면 $\pi(y, 1)$을 값으로 하는 함수 $g_\omega : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$가 있다. [[recursion-theorem|재귀 정리]]에 의해
$$
\begin{gathered}
x_\omega(1) = \omega(0), \\
x_\omega(n + 1) = g_\omega(n, x_\omega(n))
\end{gathered}
$$
인 함수 $x_\omega : \mathbb{N} \to \mathbb{N}$가 정확히 하나 있다. 곧 $1 \le n \le \ell$이면 $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n))$이다. $(\ell, \omega)$의 **부호**를
$$
F(\ell, \omega) = \pi\bigl(\ell + 1,\ x_\omega(\ell + 1)\bigr)
$$
로 정한다. 이것으로 함수 $F : \mathcal{W}_r \to \mathbb{N}$가 정해진다.

다음이 성립한다.

1. (부호는 단사) $F : \mathcal{W}_r \to \mathbb{N}$은 단사이다.
2. (가산) $\mathcal{W}_r$은 가산이고, $\mathcal{W}_r$의 모든 부분집합은 가산이다.
3. (길이로 자르기)
   - (i) $0$ 이상인 모든 정수 $L$에서 $\mathcal{W}_r(L)$은 유한집합이다.
   - (ii) $E$가 $\mathcal{W}_r$의 유한 부분집합이면 $E \subseteq \mathcal{W}_r(L)$인 $0$ 이상인 정수 $L$이 있다.
:::

:::english
Countable is as in the entry on countably infinite sets; Cartesian products and ordered pairs, functions, injections and bijections are as in the corresponding entries. The pairing function $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$, $\pi(k, l) = 2^{k-1}(2l - 1)$, is that of the entry on a bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$. For an integer $\ell \ge 0$, the set $\{0, \dots, \ell\}$, $\ell$-step paths and the set of all of them $\Omega_\ell = \{1, \dots, r\}^{\{0, \dots, \ell\}}$ are as in the entry on matrix powers as sums over paths. Below, $r$ is a natural number.

**The set of paths of finite length.** Let $\mathcal{W}_r$ be the set of all ordered pairs $(\ell, \omega)$ with $\ell$ an integer $\ge 0$ and $\omega \in \Omega_\ell$; the number $\ell$ is called the **length** of $(\ell, \omega)$. For an integer $L \ge 0$ we write $\mathcal{W}_r(L) = \{(\ell, \omega) \in \mathcal{W}_r : \ell \le L\}$ for the set of elements of length at most $L$.

**Code.** Let $(\ell, \omega) \in \mathcal{W}_r$. Since $\{1, \dots, r\} \subseteq \mathbb{N}$, there is a function $g_\omega : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$ whose value at natural numbers $n$ and $y$ is $\pi(y, \omega(n))$ if $n \le \ell$ and $\pi(y, 1)$ if $n > \ell$. By the recursion theorem there is exactly one function $x_\omega : \mathbb{N} \to \mathbb{N}$ with
$$
\begin{gathered}
x_\omega(1) = \omega(0), \\
x_\omega(n + 1) = g_\omega(n, x_\omega(n))
\end{gathered}
$$
so that $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n))$ for $1 \le n \le \ell$. The **code** of $(\ell, \omega)$ is
$$
F(\ell, \omega) = \pi\bigl(\ell + 1,\ x_\omega(\ell + 1)\bigr).
$$
This defines a function $F : \mathcal{W}_r \to \mathbb{N}$.

The following hold.

1. (The code is injective) $F : \mathcal{W}_r \to \mathbb{N}$ is injective.
2. (Countable) $\mathcal{W}_r$ is countable, and every subset of $\mathcal{W}_r$ is countable.
3. (Cutting by length)
   - (i) For every integer $L \ge 0$, $\mathcal{W}_r(L)$ is a finite set.
   - (ii) If $E$ is a finite subset of $\mathcal{W}_r$, then there is an integer $L \ge 0$ with $E \subseteq \mathcal{W}_r(L)$.
:::

## 직관

길이가 정해진 경로는 유한 개뿐입니다. $\ell$단계 경로는 $r^{\ell + 1}$개이기 때문입니다. 길이를 정하지 않으면 경로는 끝없이 많아지지만, 그래도 자연수에 번호를 매기듯 하나씩 셀 수 있다는 것이 이 정리입니다. 상태의 집합 $A$에 처음 닿을 때까지의 경로처럼 길이가 미리 정해지지 않은 경로를 표본공간으로 삼으려면, 이산 확률공간의 표본공간이 가산이어야 하므로 이 사실이 필요합니다.

부호는 경로를 한 칸씩 읽으며 지금까지의 수와 다음 상태를 짝짓기 함수 $\pi$로 묶어 하나의 자연수로 만드는 것입니다. 전화번호를 한 자리씩 누르면 앞자리들과 새 자리가 합쳐져 하나의 번호가 되는 것과 비슷합니다. 다만 $\pi$는 전단사이므로 마지막 수에서 거꾸로 한 칸씩 풀어 경로 전체를 되찾을 수 있습니다. 비유와 다른 점은 번호의 자릿수, 곧 길이를 따로 묶어 넣어야 한다는 것입니다. 길이를 넣지 않으면 서로 다른 경로가 같은 수를 받을 수 있습니다(아래 반례).

경로마다 번호를 "고르는" 일은 없습니다. 부호는 경로마다 식과 재귀로 하나로 정해지므로 선택 공리가 필요하지 않습니다.

## 증명

:::idea
$\pi$가 단사이므로, 부호가 같으면 먼저 길이가 같고, 이어서 $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n))$에서 한 칸씩 거꾸로 상태가 같다는 것을 얻는다. 가산성은 자연수로의 단사에서 나온다.
:::

:::hint
$x_\omega(n) = x_{\omega'}(n)$이면 $m \le n$인 모든 $m$에서 $x_\omega(m) = x_{\omega'}(m)$이라는 것을 $n$에 대한 귀납법으로 보여라.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8)로 다룬다.

**부호가 정해진다는 것.** $(\ell, \omega) \in \mathcal{W}_r$이면 $\omega$의 값은 $\{1, \dots, r\}$에 있고 그 원소는 자연수이다. 자연수 $n$, $y$마다 (Z5)에 의해 $n \le \ell$과 $n > \ell$ 가운데 정확히 하나가 성립하고, 어느 경우에도 $\pi$의 두 자리에 자연수가 들어가므로 $g_\omega(n, y)$는 자연수로 하나 정해진다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g_\omega$는 $\mathbb{N} \times \mathbb{N}$에서 $\mathbb{N}$으로의 함수이고, 재귀 정리($X = \mathbb{N}$, $a = \omega(0)$)에 의해 $x_\omega$가 정확히 하나 있다. 따라서 $F(\ell, \omega)$는 $(\ell, \omega)$에 대한 식으로 하나 정해지고, 재귀 정리의 (1)에 의해 $F$는 $\mathcal{W}_r$에서 $\mathbb{N}$으로의 함수이다($\ell + 1$은 (Z1)에 의해 자연수이다).

**(1)의 증명.** $(\ell, \omega), (\ell', \omega') \in \mathcal{W}_r$이고 $F(\ell, \omega) = F(\ell', \omega')$라 하자. [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 $\pi$는 단사이므로 두 순서쌍 $(\ell + 1, x_\omega(\ell + 1))$과 $(\ell' + 1, x_{\omega'}(\ell' + 1))$은 같고, [[cartesian-product]]의 순서쌍의 같음에 의해 $\ell + 1 = \ell' + 1$, 곧 $\ell = \ell'$이고 $x_\omega(\ell + 1) = x_{\omega'}(\ell + 1)$이다.

이제 $1 \le n \le \ell + 1$인 정수 $n$에 대하여 다음 명제 $S(n)$을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

> $S(n)$: $x_\omega(n) = x_{\omega'}(n)$이면, $0 \le m \le n - 1$인 모든 정수 $m$에서 $\omega(m) = \omega'(m)$이다.

$n = 1$일 때: $x_\omega(1) = \omega(0)$, $x_{\omega'}(1) = \omega'(0)$이므로 $x_\omega(1) = x_{\omega'}(1)$이면 $\omega(0) = \omega'(0)$이고, $0 \le m \le 0$인 정수 $m$은 $0$뿐이다.

$1 \le n \le \ell$이고 $S(n)$이 성립한다고 하자. $x_\omega(n + 1) = x_{\omega'}(n + 1)$이라 하면, $n \le \ell$이므로 $x_\omega(n + 1) = \pi(x_\omega(n), \omega(n))$이고 $x_{\omega'}(n + 1) = \pi(x_{\omega'}(n), \omega'(n))$이다($\ell' = \ell$). $\pi$가 단사이므로 $x_\omega(n) = x_{\omega'}(n)$이고 $\omega(n) = \omega'(n)$이다. 앞의 것과 $S(n)$에 의해 $0 \le m \le n - 1$인 모든 $m$에서 $\omega(m) = \omega'(m)$이고, 여기에 $\omega(n) = \omega'(n)$을 더하면 $0 \le m \le n$인 모든 $m$에서 같다((Z1)에 의해 정수 $m \le n$은 $m \le n - 1$이거나 $m = n$이다). 곧 $S(n + 1)$이 성립한다.

따라서 $S(\ell + 1)$이 성립하고, $x_\omega(\ell + 1) = x_{\omega'}(\ell + 1)$이므로 $\{0, \dots, \ell\}$의 모든 원소에서 $\omega$와 $\omega'$의 값이 같다. 둘은 정의역 $\{0, \dots, \ell\}$과 공역 $\{1, \dots, r\}$이 같으므로 [[function]]의 함수의 같음에 의해 $\omega = \omega'$이고, $(\ell, \omega) = (\ell', \omega')$이다. 따라서 $F$는 단사이다.

**(2)의 증명.** [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 $\mathbb{N}$은 가산이고, (1)에 의해 $F : \mathcal{W}_r \to \mathbb{N}$은 단사이므로 같은 항목의 (2)의 (ii)에 의해 $\mathcal{W}_r$은 가산이다. 같은 항목의 (1)에 의해 그 부분집합도 가산이다.

**(3)의 증명.** (i) $L$에 대한 수학적 귀납법으로 보인다. [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (1)의 (i)에 의해 모든 $\ell$에서 $\Omega_\ell$은 유한집합이고, $\{\ell\}$은 원소 하나인 유한집합([[finite-set]])이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 곱집합 $\{\ell\} \times \Omega_\ell$은 유한집합이다. 정수 $\ell \ge 0$이 $\ell \le 0$이면 $\ell = 0$이므로((L2)) $\mathcal{W}_r(0) = \{0\} \times \Omega_0$이고 유한집합이다. $\mathcal{W}_r(L)$이 유한집합이라 하자. 정수 $\ell$이 $\ell \le L + 1$인 것은 정확히 $\ell \le L$이거나 $\ell = L + 1$일 때이므로((Z1), (Z5), (Z6)) $\mathcal{W}_r(L + 1) = \mathcal{W}_r(L) \cup (\{L + 1\} \times \Omega_{L+1})$이고, 유한집합의 합의 (5)의 (iv)에 의해 유한집합이다.

(ii) $E = \emptyset$이면 $L = 0$으로 둔다. $E \ne \emptyset$이면 $(\ell, \omega)$에 $\ell$을 대응시키는 함수에 의한 $E$의 상 $D$는 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 공집합이 아닌 유한집합이고 정수로 이루어진다. 정수는 실수이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $D$는 최댓값 $L$을 갖는다. $L$은 $D$의 원소이므로 $0$ 이상인 정수이고, 같은 항목의 (5)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 $E$의 모든 원소의 길이는 $L$ 이하이다. 따라서 $E \subseteq \mathcal{W}_r(L)$이다.
:::

## 예시와 반례

:::example[두 상태에서 길이 1 이하인 경로의 부호]
$r = 2$이면 $\mathcal{W}_2(1)$은 길이 $0$인 원소 $2$개와 길이 $1$인 원소 $4$개, 모두 $6$개입니다. 경로 $\omega$를 값의 열 $(\omega(0), \dots, \omega(\ell))$로 적으면 부호는 다음과 같습니다.

- 길이 $0$: $(1)$은 $x_\omega(1) = 1$이고 $F = \pi(1, 1) = 1$, $(2)$는 $F = \pi(1, 2) = 3$입니다.
- 길이 $1$: $(1, 1)$은 $x_\omega(2) = \pi(1, 1) = 1$이고 $F = \pi(2, 1) = 2$, $(1, 2)$는 $x_\omega(2) = \pi(1, 2) = 3$이고 $F = \pi(2, 3) = 10$입니다. $(2, 1)$은 $x_\omega(2) = \pi(2, 1) = 2$이고 $F = \pi(2, 2) = 6$, $(2, 2)$는 $x_\omega(2) = \pi(2, 2) = 6$이고 $F = \pi(2, 6) = 22$입니다.

여섯 값 $1, 3, 2, 10, 6, 22$는 모두 다릅니다. 부호는 전사가 아닙니다. 예컨대 $5 = \pi(1, 3)$인데, $F(\ell, \omega) = 5$이면 $\pi$가 단사이므로 $\ell + 1 = 1$이고 $x_\omega(1) = \omega(0) = 3$이어야 하지만 $r = 2$에서는 $\omega(0) \in \{1, 2\}$입니다.
:::

:::counterexample[길이를 묶지 않은 부호]
부호에서 길이를 빼고 $x_\omega(\ell + 1)$만 쓰면 단사가 아닙니다. $r = 1$이든 $r = 2$이든 길이 $0$인 경로 $(1)$은 $x_\omega(1) = 1$이고, 길이 $1$인 경로 $(1, 1)$도 $x_\omega(2) = \pi(1, 1) = 2^0 \cdot 1 = 1$입니다. 두 경로는 길이가 달라 서로 다른데 같은 수를 받습니다. (1)의 증명에서 $\pi$의 첫째 자리로 길이가 같다는 것을 먼저 얻어야 거꾸로 풀어 가는 단계의 수가 정해집니다.
:::

## 확인 질문

:::check[r = 1 이면 부호는 어떤 수들인가?]
상태가 하나이므로 길이 $\ell$인 경로는 모든 시각에 $1$인 것 하나뿐입니다. $x_\omega(1) = 1$이고 $\pi(1, 1) = 1$이므로 귀납법으로 $1 \le n \le \ell + 1$인 모든 $n$에서 $x_\omega(n) = 1$입니다. 따라서 $F(\ell, \omega) = \pi(\ell + 1, 1) = 2^{\ell}$이고, 부호의 값은 $1, 2, 4, 8, \dots$, 곧 $2$의 거듭제곱 전체입니다.
:::

:::check[상태가 둘일 때 길이가 2 이하인 원소는 몇 개인가?]
길이 $\ell$인 원소는 $\Omega_\ell$의 원소와 하나씩 대응하고 $\Omega_\ell$은 원소를 $2^{\ell + 1}$개 가지므로([[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (1)의 (i)), 길이 $0$, $1$, $2$인 원소는 $2 + 4 + 8 = 14$개입니다. 서로 다른 길이의 원소는 순서쌍의 첫째 성분이 달라 겹치지 않습니다.
:::
