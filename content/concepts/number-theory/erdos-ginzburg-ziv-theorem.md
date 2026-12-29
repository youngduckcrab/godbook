---
title: 에르되시–긴즈부르크–지브 정리
title_en: Erdős–Ginzburg–Ziv Theorem
aliases: [에르되시-긴즈부르크-지브 정리, EGZ 정리, Erdos-Ginzburg-Ziv theorem, EGZ theorem]
kind: theorem
field: number-theory
msc: ["11B50", "11P70", "11B75"]
level: undergrad
summary: 정수를 2n − 1 개 주면 그 가운데 꼭 n 개를 골라 합이 n 의 배수가 되게 할 수 있고, 2n − 2 개로는 안 되는 경우가 있다. 소수일 때는 코시–대븐포트 정리로, 일반의 n 은 두 수의 곱으로 나누어 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, mathematical-induction, strong-induction, divisibility, prime-number, division-theorem, congruence-modulo-n, integers-modulo-n, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, infinite-subsets-of-naturals, iterated-sumset, cauchy-davenport-theorem]
proof: full
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/ErdosGinzburgZiv.lean:14–18 (진술의 설명), 55–97 (소수의 경우), 109–175 (Int.erdos_ginzburg_ziv), 182 (ZMod.erdos_ginzburg_ziv)"
    checked: original
    note: "109줄의 진술이 (1)이고 182줄의 진술이 (2)이다. 소수가 아닌 n 을 곱으로 나누어 합이 m 의 배수인 묶음을 하나씩 떼어 내는 증명은 이 항목의 2단계와 같다. 소수의 경우는 셰발리–워닝 정리로 증명하고, 이 항목은 코시–대븐포트 정리로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$이 자연수라 하자. 유한집합 $J$ 위의 합 $\sum_{i \in J}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고, "$n$의 배수"는 $n$으로 [[divisibility|나누어떨어지는]] 정수를 뜻한다. $\mathbb{Z}_n$은 [[integers-modulo-n|법 n의 정수]]의 덧셈군이다. 다음이 성립한다.

1. (에르되시–긴즈부르크–지브 정리) $J$가 원소를 $2n - 1$개 이상 갖는 유한집합이고 $j \in J$마다 정수 $a_j$가 정해져 있으면, $|I| = n$이고 $\sum_{i \in I} a_i$가 $n$의 배수인 $I \subseteq J$가 있다. 특히 정수의 길이 $2n - 1$인 열 $a_1, \dots, a_{2n-1}$에서는 번호 $n$개를 골라 그 항들의 합이 $n$의 배수가 되게 할 수 있다. 같은 정수가 여러 번 나와도 된다.
2. (법 $n$의 정수) $J$가 원소를 $2n - 1$개 이상 갖는 유한집합이고 $j \in J$마다 $\mathbb{Z}_n$의 원소 $x_j$가 정해져 있으면, $|I| = n$이고 $\sum_{i \in I} x_i = [0]$인 $I \subseteq J$가 있다.
3. ($2n - 1$은 줄일 수 없다) 정수의 길이 $2n - 2$인 열로서, 번호 $n$개를 어떻게 골라도 그 항들의 합이 $n$의 배수가 아닌 것이 있다. $n = 1$이면 빈 열이 그런 열이고, $n \ge 2$이면 $0$이 $n - 1$번, $1$이 $n - 1$번 나오는 열이 그런 열이다.
:::

:::english
Let $n$ be a natural number. The sum $\sum_{i \in J}$ over a finite set $J$ is as in the entry on sums over a finite set with values in an abelian group, and "a multiple of $n$" means an integer divisible by $n$. $\mathbb{Z}_n$ is the additive group of integers modulo $n$. The following hold.

1. (Erdős–Ginzburg–Ziv theorem) If $J$ is a finite set with at least $2n - 1$ elements and an integer $a_j$ is given for each $j \in J$, then there is $I \subseteq J$ with $|I| = n$ such that $\sum_{i \in I} a_i$ is a multiple of $n$. In particular, in a sequence $a_1, \dots, a_{2n-1}$ of integers of length $2n - 1$ one can choose $n$ indices so that the sum of the corresponding terms is a multiple of $n$. The same integer may occur several times.
2. (Integers modulo $n$) If $J$ is a finite set with at least $2n - 1$ elements and an element $x_j$ of $\mathbb{Z}_n$ is given for each $j \in J$, then there is $I \subseteq J$ with $|I| = n$ and $\sum_{i \in I} x_i = [0]$.
3. ($2n - 1$ cannot be lowered) There is a sequence of integers of length $2n - 2$ such that, however $n$ indices are chosen, the sum of the corresponding terms is not a multiple of $n$. For $n = 1$ the empty sequence is such a sequence, and for $n \ge 2$ the sequence in which $0$ occurs $n - 1$ times and $1$ occurs $n - 1$ times is one.
:::

## 직관

정수가 세 개 있으면 그 가운데 짝수끼리나 홀수끼리 둘이 반드시 있고, 그 둘의 합은 짝수입니다. $n = 2$일 때의 정리입니다. $n = 3$이면 정수 다섯 개 가운데 셋을 골라 합이 $3$의 배수가 되게 할 수 있다는 말입니다. 고르는 개수가 꼭 $n$개로 정해져 있다는 데 어려움이 있습니다.

소수 $p$에서는 이렇게 생각합니다. 나머지가 서로 다른 두 수를 한 짝으로 묶어 짝을 $p - 1$개 만들고, 짝마다 하나씩 고릅니다. 짝마다 고를 길이 둘이므로 나올 수 있는 합이 나머지 $p$가지를 다 채울 때까지는 짝이 하나 늘 때마다 적어도 하나씩 늘어납니다. 코시–대븐포트 정리가 이것을 보장합니다. 짝 $p - 1$개를 다 쓰면 합이 나머지 $p$가지를 모두 지나므로, 남은 하나와 더해 $0$이 되도록 고를 수 있습니다. 짝을 만들 수 없다면 나머지가 같은 수가 $p$개나 있다는 것이고, 그것들을 모두 고르면 됩니다.

일반의 $n$은 두 번 나누어 고릅니다. 예를 들어 $n = 6$이면 먼저 합이 짝수인 두 수씩 묶음을 여럿 만들고, 묶음의 합을 반으로 나눈 수들 가운데 셋을 골라 합이 $3$의 배수가 되게 합니다.

## 증명

:::idea
소수일 때와 곱으로 나누어질 때를 따로 봅니다. 소수일 때는 나머지를 크기순으로 놓고 $p - 1$칸 떨어진 것끼리 짝을 지어 코시–대븐포트 정리를 씁니다.
:::

:::hint
나머지를 $r_1 \le r_2 \le \dots \le r_{2p-1}$로 놓았을 때 $r_i = r_{i+p-1}$이면 무엇을 알 수 있나요?
:::

:::hint
원소가 둘인 집합 $p - 1$개의 덧셈집합은 $\mathbb{Z}_p$에서 원소를 적어도 몇 개 가지나요?
:::

:::proof
합 $\sum_{i \in I} a_i$를 짧게 "$I$의 합"이라 하자. (1)이 자연수 $n$에서 성립한다는 것을 $\mathrm{E}(n)$이라 쓰자. $J$의 원소가 $2n - 1$개보다 많으면 그 가운데 $2n - 1$개만 갖는 부분집합에서 찾으면 되므로, $\mathrm{E}(n)$을 증명할 때는 $|J| = 2n - 1$이라 해도 된다.

**1단계: $p$가 소수이면 $\mathrm{E}(p)$이다.** $|J| = 2p - 1$이므로 $J = \{1, 2, \dots, 2p - 1\}$이라 해도 된다. $j \in J$마다 $a_j$를 $p$로 나눈 나머지를 $u_j$라 하자([[division-theorem|나눗셈 정리]]). $0 \le u_j \le p - 1$이다. $c_j = 2p \cdot u_j + j$로 두자. $1 \le j \le 2p - 1$이므로 $c_j$는 자연수이고, $u_i > u_j$이면 $c_i - c_j \ge 2p + i - j > 0$이다. 또 $u_i = u_j$이고 $i \ne j$이면 $c_i \ne c_j$이다. 따라서 $c_1, \dots, c_{2p-1}$은 서로 다르고, [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (5)에 의해 이들을 커지는 순서로 늘어놓을 수 있다. 그 $i$번째가 $c_{h(i)}$라 하면 $h : J \to J$는 [[injective-surjective-bijective|전단사]]이고, $i < i'$이면 $c_{h(i)} < c_{h(i')}$이므로 $u_{h(i)} \le u_{h(i')}$이다. $r_i = u_{h(i)}$로 두면
$$
0 \le r_1 \le r_2 \le \dots \le r_{2p-1} \le p - 1
$$
이고, 법 $p$의 동치류에서 $[a_{h(i)}] = [r_i]$이다.

$r_i = r_{i+p-1}$인 $1 \le i \le p - 1$이 있으면 $r_i = r_{i+1} = \dots = r_{i+p-1}$이다. $I = \{h(i), h(i+1), \dots, h(i+p-1)\}$은 원소가 $p$개이고, $I$의 합의 동치류는 $[p \cdot r_i] = [0]$이다.

모든 $1 \le i \le p - 1$에서 $r_i \ne r_{i+p-1}$이라 하자. $A_i = \{[r_i], [r_{i+p-1}]\}$은 $\mathbb{Z}_p$의 원소가 둘인 부분집합이다([[integers-modulo-n|법 n의 정수]]의 (1)). [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (2)에 의해
$$
\begin{aligned}
&|A_1 + \cdots + A_{p-1}| \\
&\quad \ge \min\{p, \\
&\qquad 2(p-1) - (p-1) + 1\} \\
&\quad = p
\end{aligned}
$$
이므로 $A_1 + \cdots + A_{p-1} = \mathbb{Z}_p$이다. 따라서 $-[r_{2p-1}]$은 이 덧셈집합에 속하고, $1 \le i \le p - 1$마다 $t_i \in \{i,\ i + p - 1\}$이 있어
$$
[r_{t_1}] + \cdots + [r_{t_{p-1}}] + [r_{2p-1}] = [0]
$$
이다. $t_i \equiv i \pmod{p-1}$이고 $1 \le t_i \le 2p - 2$이므로 $t_1, \dots, t_{p-1}, 2p - 1$은 서로 다르다. $I = \{h(t_1), \dots, h(t_{p-1}), h(2p-1)\}$은 원소가 $p$개이고 $I$의 합은 $p$의 배수이다.

**2단계: $m$, $k$가 자연수이고 $\mathrm{E}(m)$과 $\mathrm{E}(k)$이면 $\mathrm{E}(mk)$이다.** $|J| = 2mk - 1$이라 하자. $0 \le s \le 2k - 1$인 모든 정수 $s$에 대하여, 둘씩 서로소이고 원소가 $m$개이며 합이 $m$의 배수인 $J$의 부분집합의 열 $I_1, \dots, I_s$가 있다는 것을 $s$에 대한 귀납법으로 보인다. $s = 0$이면 빈 열이다. $s \le 2k - 2$이고 그런 열 $I_1, \dots, I_s$가 있으면, $J$에서 이들을 모두 뺀 집합은 원소를
$$
\begin{aligned}
&2mk - 1 - sm \\
&\quad \ge 2mk - 1 - (2k - 2)m \\
&\quad = 2m - 1
\end{aligned}
$$
개 이상 가지므로, $\mathrm{E}(m)$에 의해 그 안에 원소가 $m$개이고 합이 $m$의 배수인 $I_{s+1}$이 있다.

$s = 2k - 1$인 열을 하나 잡고 $I_j$의 합을 $m b_j$($b_j$는 정수)로 쓰자. $\mathrm{E}(k)$에 의해, $|L| = k$이고 $\sum_{j \in L} b_j$가 $k$의 배수인 $L \subseteq \{1, \dots, 2k - 1\}$이 있다. $j \in L$인 $I_j$를 모두 합한 집합을 $I$라 하자. $I_j$들은 둘씩 서로소이므로 $|I| = mk$이고, $I$의 합은 $\sum_{j \in L} m b_j = m \sum_{j \in L} b_j$이므로 $mk$의 배수이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (4)의 (ii)).

**3단계: (1).** $n$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $n = 1$이면 $J$의 원소 하나로 $I$를 만들면 되고, 모든 정수는 $1$의 배수이다. $n \ge 2$가 소수이면 1단계이다. $n \ge 2$가 소수가 아니면 [[prime-number|소수]]의 정의에 의해 $1$도 $n$도 아닌 $n$의 양의 약수 $m$이 있고, $n = mk$, $1 < m < n$, $1 < k < n$이다. 귀납 가정에 의해 $\mathrm{E}(m)$과 $\mathrm{E}(k)$이므로 2단계에 의해 $\mathrm{E}(n)$이다.

**(2)** $x_j$는 $0 \le a_j \le n - 1$이고 $x_j = [a_j]$인 정수 $a_j$를 정확히 하나 갖는다(법 n의 정수의 (1)). (1)이 주는 $I$에 대하여 $\sum_{i \in I} x_i = \bigl[\sum_{i \in I} a_i\bigr] = [0]$이다. 정수 $a$를 $[a]$로 보내는 것이 준동형이므로 첫 등호는 아벨군 값의 유한집합 위의 합의 (5)의 (i)이다.

**(3)** $n = 1$이면 길이가 $0$인 열에서는 번호 하나를 고를 수 없다. $n \ge 2$라 하고 $0$이 $n - 1$번, $1$이 $n - 1$번 나오는 열에서 번호 $n$개를 고르자. 고른 항 가운데 $1$의 개수를 $t$라 하면 합은 $t$이다. $1$은 $n - 1$개뿐이므로 $t \le n - 1$이고, $0$도 $n - 1$개뿐이므로 $t \ge 1$이다. $1 \le t \le n - 1$이므로 $t$는 $n$의 배수가 아니다.
:::

## 예시와 반례

:::example[정수 다섯 개에서 셋 고르기]
$n = 3$이고 정수 $1, 2, 4, 5, 9$를 받았다고 합시다. $3$으로 나눈 나머지는 차례로 $1, 2, 1, 2, 0$입니다. 나머지를 크기순으로 놓으면 $0, 1, 1, 2, 2$이고 $r_1 \ne r_3$, $r_2 \ne r_4$이므로 짝은 $\{[0], [1]\}$과 $\{[1], [2]\}$입니다. 두 짝에서 하나씩 골라 $-[r_5] = [1]$을 만들면 $[0] + [1]$입니다. 고른 나머지는 $0, 1, 2$이고, 예를 들어 $9 + 1 + 2 = 12$는 $3$의 배수입니다.
:::

:::example[묶음으로 나누어 고르기]
$n = 4 = 2 \cdot 2$이고 정수 일곱 개 $1, 1, 2, 3, 3, 4, 6$을 받았다고 합시다. 합이 짝수인 두 수의 묶음 세 개를 $\{1, 1\}$, $\{3, 3\}$, $\{2, 4\}$로 만들면 합은 $2, 6, 6$이고 반으로 나눈 수는 $1, 3, 3$입니다. 이 셋에서 둘을 골라 합이 짝수가 되게 하면 예를 들어 $1$과 $3$이고, 두 묶음을 합치면 $1 + 1 + 3 + 3 = 8$은 $4$의 배수입니다.
:::

:::counterexample[하나 모자라면 안 되는 예]
$n = 3$일 때 정수 네 개 $0, 0, 1, 1$에서는 셋을 고르면 합이 $1$이거나 $2$이므로 $3$의 배수가 되지 않습니다. (3)에서 $n = 3$으로 둔 열입니다.
:::

:::counterexample[개수를 정하지 않으면 다른 문제가 되는 예]
고르는 개수를 $n$으로 정해 두지 않으면 더 적은 정수로도 충분할 수 있습니다. $0, 0, 1, 1$에서 항 하나 $0$만 고르면 합은 $0$이고 $3$의 배수입니다. 이 정리의 $2n - 1$은 꼭 $n$개를 골라야 한다는 조건에서 나옵니다.
:::

## 확인 질문

:::check[정수 $19$개가 있으면 그 가운데 $10$개를 골라 평균이 정수가 되게 할 수 있나요?]
할 수 있습니다. $19 = 2 \cdot 10 - 1$이므로 (1)에 의해 합이 $10$의 배수인 $10$개가 있고, 그 평균은 정수입니다.
:::

:::check[1단계에서 $p = 2$이면 증명은 어떤 모양이 되나요?]
나머지 $r_1 \le r_2 \le r_3$을 놓고 $i = 1$ 하나만 봅니다. $r_1 = r_2$이면 그 둘의 합이 짝수입니다. $r_1 \ne r_2$이면 $r_1 = 0$, $r_2 = r_3 = 1$이고, 짝 $\{[0], [1]\}$에서 $-[r_3] = [1]$을 골라 $1 + 1$이 짝수가 됩니다.
:::
