---
title: 코시–대븐포트 정리의 예
title_en: Examples for the Cauchy–Davenport Theorem
aliases: [법 p 의 k제곱의 합, 법 p 의 웨어링 문제, sums of k-th powers modulo p, Waring problem modulo p]
kind: proposition
field: combinatorics
msc: ["11P05", "11P70", "11A15"]
level: undergrad
summary: 코시–대븐포트 정리로 법 p 의 모든 수가 gcd(k, p − 1) 개의 k제곱의 합이라는 것을 증명하고, 이 개수가 더 줄지 않는 경우와 더 줄어드는 경우를 계산한다. 공차가 같은 등차수열에서는 정리의 어림이 언제나 등호라는 것도 증명한다.
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, absolute-value, divisibility, greatest-common-divisor, prime-number, euclids-lemma, fermats-little-theorem, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, integers-modulo-n, number-groups, euler-phi-function, primitive-root-modulo-prime, power-residue-criterion, sumset, iterated-sumset, cauchy-davenport-theorem]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "p. 15 (웨어링 문제의 설명); D.1 Unrestricted sumsets, Corollary D.4, p. 177, Theorem D.8, p. 179; Proof of Theorem D.8, p. 397"
    checked: original
    note: "15쪽은 양의 정수를 k제곱의 합으로 쓰는 데 필요한 개수를 묻는 웨어링 문제를 소개한다. 이 항목의 (1)과 (2)는 같은 물음을 법 p 에서 다룬 것이고, 증명은 이 사이트가 코시–대븐포트 정리에서 이끌어 냈다. 397쪽은 등차수열 A 의 h 겹 덧셈집합이 첫 항 ha, 공차 g 이고 항이 hm − h + 1 개인 등차수열이라는 계산을 적으며, (3)은 두 집합으로 한 같은 계산이다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/CauchyDavenport.lean:16–21 (설명)"
    checked: original
    note: "정수의 구간 {0, …, m} 과 {0, …, n} 의 덧셈집합이 {0, …, m + n} 이어서 등호가 성립한다는 예를 적는다. (3)은 법 p 에서의 같은 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $k$가 자연수라 하자. $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]], $P^{+s}$는 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다. 정수의 거듭제곱 $x^k$는 [[congruence-arithmetic|합동의 계산]]의 것이고
$$
P = \{[x^k] : x \in \mathbb{Z}\} \subseteq \mathbb{Z}_p
$$
로 두고 $P$의 원소를 $\mathbb{Z}_p$의 **$k$제곱**이라 한다. $[0] = [0^k]$도 $k$제곱이다. $\mathbb{Z}_p$의 원소가 $k$제곱 $s$개의 합이라는 것은 $P^{+s}$에 속한다는 것이다. $d = \gcd(k, p - 1)$이라 하고 $p - 1 = d \cdot m$인 자연수 $m$을 잡는다. 다음이 성립한다.

1. ($k$제곱의 합)
   - (i) $|P| = m + 1$이다.
   - (ii) $s$가 자연수이면 $|P^{+s}| \ge \min\{p,\ sm + 1\}$이다.
   - (iii) $P^{+d} = \mathbb{Z}_p$이다. 곧 $\mathbb{Z}_p$의 모든 원소는 $d$개의 $k$제곱의 합이다. 특히 $\mathbb{Z}_p$의 모든 원소는 제곱 두 개의 합이다.
2. (필요한 개수)
   - (i) $p = 2k + 1$이면 $d = k$, $P = \{[-1], [0], [1]\}$이고, $P^{+s} = \mathbb{Z}_p$인 가장 작은 $s \ge 0$은 $k$이다.
   - (ii) $k = p - 1$이면 $d = p - 1$, $P = \{[0], [1]\}$이고, $P^{+s} = \mathbb{Z}_p$인 가장 작은 $s \ge 0$은 $p - 1$이다.
   - (iii) $p = 13$, $k = 3$이면 $d = 3$이지만 $P^{+2} = \mathbb{Z}_{13}$이다.
3. (등호의 예) $a$, $b$, $c$가 정수이고 $p \nmid c$이며 $1 \le u \le p$, $1 \le v \le p$인 정수 $u$, $v$에 대하여
   $$
   \begin{aligned}
   A &= \{[a + ic] : 0 \le i \le u - 1\}, \\
   B &= \{[b + jc] : 0 \le j \le v - 1\}
   \end{aligned}
   $$
   라 하면 $|A| = u$, $|B| = v$이고 $|A + B| = \min\{p,\ u + v - 1\}$이다.
:::

:::english
Let $p$ be a prime number and $k$ a natural number. $\mathbb{Z}_p$ is the set of integers modulo $p$, and $P^{+s}$ is as in the entry on iterated sumsets. The power $x^k$ of an integer is as in the entry on arithmetic of congruences. Put
$$
P = \{[x^k] : x \in \mathbb{Z}\} \subseteq \mathbb{Z}_p
$$
and call the elements of $P$ the **$k$-th powers** in $\mathbb{Z}_p$. $[0] = [0^k]$ is also a $k$-th power. An element of $\mathbb{Z}_p$ is a sum of $s$ $k$-th powers when it belongs to $P^{+s}$. Let $d = \gcd(k, p - 1)$ and take the natural number $m$ with $p - 1 = d \cdot m$. The following hold.

1. (Sums of $k$-th powers)
   - (i) $|P| = m + 1$.
   - (ii) If $s$ is a natural number, then $|P^{+s}| \ge \min\{p,\ sm + 1\}$.
   - (iii) $P^{+d} = \mathbb{Z}_p$. That is, every element of $\mathbb{Z}_p$ is a sum of $d$ $k$-th powers. In particular every element of $\mathbb{Z}_p$ is a sum of two squares.
2. (The number that is needed)
   - (i) If $p = 2k + 1$, then $d = k$, $P = \{[-1], [0], [1]\}$, and the smallest $s \ge 0$ with $P^{+s} = \mathbb{Z}_p$ is $k$.
   - (ii) If $k = p - 1$, then $d = p - 1$, $P = \{[0], [1]\}$, and the smallest $s \ge 0$ with $P^{+s} = \mathbb{Z}_p$ is $p - 1$.
   - (iii) If $p = 13$ and $k = 3$, then $d = 3$ but $P^{+2} = \mathbb{Z}_{13}$.
3. (An example of equality) Let $a$, $b$, $c$ be integers with $p \nmid c$, let $u$, $v$ be integers with $1 \le u \le p$ and $1 \le v \le p$, and put
   $$
   \begin{aligned}
   A &= \{[a + ic] : 0 \le i \le u - 1\}, \\
   B &= \{[b + jc] : 0 \le j \le v - 1\}.
   \end{aligned}
   $$
   Then $|A| = u$, $|B| = v$ and $|A + B| = \min\{p,\ u + v - 1\}$.
:::

## 직관

법 $p$에서 $k$제곱은 드문드문 있습니다. $0$이 아닌 것은 $p - 1$개 가운데 $d$분의 $1$뿐입니다. 그래도 여러 개를 더하면 코시–대븐포트 정리 때문에 덧셈집합이 한 번에 적어도 $m$개씩 커집니다. $0$ 하나에서 시작하여 $m$개씩 $d$번 커지면 $1 + dm = p$개가 되어 전체를 덮습니다.

이 계산은 $k$제곱들이 어디에 놓여 있는지를 전혀 쓰지 않고 개수만 씁니다. 그래서 최악의 경우에만 정확합니다. $k$제곱이 $-1, 0, 1$처럼 이어져 있으면 정말로 $d$개가 필요하고, 흩어져 있으면 더 적은 개수로 충분할 수 있습니다.

## 증명

:::idea
$k$제곱의 개수를 거듭제곱 잉여의 개수로 세고, 그 집합을 되풀이해 더하면서 코시–대븐포트 정리를 씁니다.
:::

:::hint
$0$이 아닌 $k$제곱은 몇 개인가요? 법 $p$의 원시근이 있다는 것을 쓰세요.
:::

:::hint
$s$가 얼마이면 $sm + 1$이 $p$ 이상이 되나요?
:::

:::proof
**(1)** (i) $p \mid x$이면 $[x^k] = [0]$이다. $p \nmid x$이면 [[euclids-lemma|유클리드 보조정리]]의 2에 의해 $p \nmid x^k$이다. 따라서 $P$의 원소 가운데 $[0]$이 아닌 것은 정확히 $1 \le a \le p - 1$이고 $x^k \equiv a \pmod p$인 정수 $x$가 있는 $a$에 대한 $[a]$이다. 이런 $a$는 $\gcd(a, p) = 1$을 만족하므로 법 $p$의 $k$제곱 잉여이고, $a = 0$은 $\gcd(0, p) = p \ne 1$이므로 $k$제곱 잉여가 아니다. 법 $p$의 원시근이 있고([[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)) $\varphi(p) = p - 1 = d \cdot m$이므로([[euler-phi-function|오일러 피 함수]]의 (4)), [[power-residue-criterion|거듭제곱 잉여 판정법]]의 (3)에 의해 그런 $a$는 $m$개이다. $0 \le a \le p - 1$에서 $[a]$는 서로 다르므로 $|P| = 1 + m$이다.

(ii) [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (3)에 의해 $|P^{+s}| \ge \min\{p, s(m + 1) - s + 1\} = \min\{p, sm + 1\}$이다.

(iii) $s = d$이면 $dm + 1 = p$이므로 $|P^{+d}| \ge p$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $P^{+d} = \mathbb{Z}_p$이다. $k = 2$이면 $d$는 $2$의 양의 약수이므로 $1$이나 $2$이다. $[0] \in P$이므로 여러 겹 덧셈집합의 (4)의 (ii)에 의해 두 경우 모두 $P^{+2} = \mathbb{Z}_p$이다.

**(2)** (i) $p - 1 = 2k$이므로 $k$는 $k$와 $p - 1$의 공약수이고, $d = k$, $m = 2$이다. $p \nmid x$이면 [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $x^k \cdot x^k = x^{p-1} \equiv 1 \pmod p$이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)) $p \mid (x^k - 1)(x^k + 1)$이고, 유클리드 보조정리의 1에 의해 $[x^k]$는 $[1]$이거나 $[-1]$이다. 따라서 $P \subseteq \{[-1], [0], [1]\}$이고, (1)의 (i)에 의해 $|P| = 3$이므로 등호이다. $s \ge 0$이면 $P^{+s}$의 원소는 $-s \le t \le s$인 정수 $t$에 대한 $[t]$ 꼴이므로 $|P^{+s}| \le 2s + 1$이다. $s < k$이면 $2s + 1 < p$이므로 $P^{+s} \ne \mathbb{Z}_p$이다. $s = k$일 때는 (1)의 (iii)이다.

(ii) $\gcd(p - 1, p - 1) = p - 1$이고 $m = 1$이다. 페르마의 소정리의 1에 의해 $p \nmid x$이면 $[x^{p-1}] = [1]$이므로 $P = \{[0], [1]\}$이다. $P^{+s}$의 원소는 $0 \le t \le s$인 정수 $t$에 대한 $[t]$ 꼴이므로 $|P^{+s}| \le s + 1$이고, $s < p - 1$이면 $P^{+s} \ne \mathbb{Z}_p$이다. $s = p - 1$일 때는 (1)의 (iii)이다.

(iii) $\gcd(3, 12) = 3$이고 $m = 4$이다. 법 $13$에서 $1^3 \equiv 1$, $2^3 = 8$, $(-2)^3 = -8 \equiv 5$, $(-1)^3 \equiv 12$이므로, (1)의 (i)에 의해 $P = \{[0], [1], [5], [8], [12]\}$이다. 다음 합은 $\mathbb{Z}_{13}$의 원소를 모두 준다.
$$
\begin{gathered}
0 + 0 = 0, \quad 0 + 1 = 1, \\
1 + 1 = 2, \quad 8 + 8 \equiv 3, \\
5 + 12 \equiv 4, \quad 0 + 5 = 5, \\
1 + 5 = 6, \quad 8 + 12 \equiv 7, \\
0 + 8 = 8, \quad 1 + 8 = 9, \\
5 + 5 = 10, \quad 12 + 12 \equiv 11, \\
0 + 12 = 12
\end{gathered}
$$

**(3)** $0 \le l < l' \le p - 1$이면 $0 < l' - l < p$이므로 $p \nmid l' - l$이고, 유클리드 보조정리의 1에 의해 $p \nmid (l' - l)c$이다. 따라서 임의의 정수 $t$에 대하여 $[t], [t + c], \dots, [t + (p-1)c]$는 서로 다르다. 이것으로 $|A| = u$, $|B| = v$이다. $A + B$의 원소는 $[a + b + (i + j)c]$ 꼴이고, $i + j$는 $0$부터 $u + v - 2$까지의 모든 정수를 지난다. 따라서 $A + B = \{[a + b + lc] : 0 \le l \le u + v - 2\}$이다. $u + v - 1 \le p$이면 이 원소들은 서로 다르므로 $|A + B| = u + v - 1$이다. $u + v - 1 > p$이면 $l = 0, \dots, p - 1$에서 이미 서로 다른 원소 $p$개를 얻으므로 $|A + B| = p$이다.
:::

## 예시와 반례

:::example[법 7의 세제곱]
$p = 7$, $k = 3$이면 $7 = 2 \cdot 3 + 1$이므로 (2)의 (i)의 경우이고 $P = \{[0], [1], [6]\}$입니다. $P^{+2} = \{[0], [1], [2], [5], [6]\}$에는 $[3]$과 $[4]$가 없습니다. 세 개를 더하면 $1 + 1 + 1 = 3$이고 $6 + 6 + 6 = 18 \equiv 4$이므로 전체가 됩니다.
:::

:::example[법 11의 제곱]
$p = 11$, $k = 2$이면 $d = 2$, $m = 5$이고 $P = \{[0], [1], [3], [4], [5], [9]\}$입니다. (1)의 (iii)에 의해 모든 원소가 제곱 두 개의 합입니다. 제곱이 아닌 것을 써 보면 $2 = 1 + 1$, $6 = 1 + 5$, $7 = 3 + 4$, $8 = 3 + 5$, $10 = 1 + 9$입니다.
:::

:::counterexample[정수에서는 제곱 두 개로 모자란다]
(1)의 (iii)은 법 $p$에서의 말입니다. 정수 $3$은 정수의 제곱 두 개의 합이 아닙니다. $3$ 이하인 제곱은 $0$과 $1$뿐이고, 둘을 더하면 $2$ 이하이기 때문입니다.
:::

:::counterexample[법이 소수가 아니면 깨지는 예]
$\mathbb{Z}_4$에서 제곱은 $[0]$과 $[1]$뿐이므로 제곱 두 개의 합은 $[0], [1], [2]$이고 $[3]$은 나오지 않습니다. (1)의 (iii)에서 법이 소수라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$p = 11$, $k = 3$이면 세제곱 몇 개로 모든 원소를 만들 수 있나요?]
$d = \gcd(3, 10) = 1$이므로 (1)의 (iii)에 의해 한 개로 충분합니다. (1)의 (i)로도 $m = 10$이고 $|P| = 11$이므로 모든 원소가 세제곱입니다.
:::

:::check[$p = 2$일 때 (2)의 (ii)는 무엇을 말하나요?]
$k = 1$이고 $P = \{[0], [1]\} = \mathbb{Z}_2$입니다. 필요한 개수는 $p - 1 = 1$이고, $s = 0$이면 $P^{+0} = \{[0]\}$이므로 전체가 아닙니다.
:::
