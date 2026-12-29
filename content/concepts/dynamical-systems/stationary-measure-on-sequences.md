---
title: 무한 열 위의 정상인 확률과 시프트
title_en: Stationary Probabilities on Sequences and the Shift
aliases: [정상인 일관된 함수, 정상 확률, 베르누이 시프트, 베르누이 확률, 마르코프 시프트, 마르코프 확률, stationary measure, shift-invariant measure, Bernoulli shift, Bernoulli measure, Markov shift, Markov measure]
kind: theorem
field: dynamical-systems
msc: ["37A05", "37A50", "60G10"]
level: undergrad
summary: "글자의 무한 열의 공간에서 첫 글자를 지우는 이동 사상이 확률을 보존하는 것이 낱말의 확률에 관한 등식 하나와 같다는 것을 증명하고, 글자를 서로 상관없이 고르는 베르누이 시프트와 전이행렬이 정하는 마르코프 시프트에서 그 등식이 언제 성립하는지를 정한다."
requires: [probability-on-infinite-sequences, measure-preserving-map, shift-map, iterates-of-a-map, sum-of-nonnegative-terms-over-a-set, finite-product-of-reals, discrete-probability-space, stochastic-matrix, fixed-vector-of-an-ergodic-chain, null-sets-for-a-set-algebra]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: 4.3절 (p.16–17), Exercise 4.2 (p.17)
    checked: original
    note: "출처는 글자가 2개 이상 유한 개인 한쪽 무한 열의 공간에서 자리마다 글자의 확률을 곱하여 베르누이 측도를 정하고, 그것이 잘 정해지고 이동 사상에서 보존된다는 것을 Exercise 4.2 로 둔다. (3)의 (i)이 그것에 해당한다. 이 항목은 글자가 자연수 전체인 경우와 하나뿐인 경우도 다룬다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: 12절 식 (12.6) (p.114); 부록 B, 식 (B.32)–(B.40)과 Exercise B.8 (p.224)
    checked: original
    note: "출처는 상태가 유한 개인 정상 마르코프 연쇄에서 처음 몇 상태의 확률이 처음 분포와 전이확률의 곱이라는 식 (B.37)과 처음 분포가 고정벡터라는 식 (B.39), 그리고 거꾸로 그런 분포와 확률행렬이 정상 마르코프 연쇄를 정한다는 것을 Exercise B.8 로 둔다. (4)의 (ii)가 이것에 해당한다. 출처는 이어서 확률이 0 인 상태는 어느 때에 나오든 확률이 0 이라는 것((4)의 (iii))과, 독립이고 같은 분포를 갖는 경우에는 전이확률이 지금 상태에 관계없다는 식 (B.40)((4)의 (v))을 적는다. 식 (12.6)은 한쪽 무한 열의 이동 사상이다."
  - ref: shi-ergodic-theory-notes
    loc: Example 2.1, 2.3 (p.4)
    checked: original
    note: "출처는 양쪽으로 무한한 열의 베르누이 시프트가 에르고딕이라는 것과 한쪽 무한 열의 것이 그 인자라는 것을 다룬다. 이 항목은 한쪽 무한 열에서 확률이 보존된다는 것까지만 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
글자의 집합 $S$($\{1, \dots, N\}$이거나 $\mathbb{N}$), 무한 열의 공간 $S^{\mathbb{N}}$, 낱말과 $S^n$, $S^*$, $[W]_n$, 기둥집합 $[u]$, 집합대수 $\mathcal{C}_S$, 일관된 함수 $p$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다. 일관된 함수 $p$에 대하여 모든 낱말 $u$에서 $\mu([u]) = p(u)$인 $\mathcal{C}_S$ 위의 확률 $\mu$는 그 항목의 (2)의 (ii)에 의해 하나뿐이고, 이것을 **$p$가 정하는 확률**이라 한다. 집합 $A$ 위의 $0$ 이상인 항의 합 $\sum_{x \in A}$는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고, 실수의 곱 $c_1 c_2 \cdots c_n$(빈 곱은 $1$)은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]]의 것이고 반복 $T^k$은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이며, $\mu$-영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다.

**이동 사상.** $x \in S^{\mathbb{N}}$에 대하여 $i$번째 글자가 $x_{i+1}$인 열을 $\operatorname{shift}(x)$로 쓰고, 이렇게 정한 함수 $\operatorname{shift} : S^{\mathbb{N}} \to S^{\mathbb{N}}$을 **이동 사상** 또는 **시프트**(shift)라 한다. $S = \{1, \dots, N\}$이면 [[shift-map|이동 사상]]의 것과 같다.

**정상인 일관된 함수.** 일관된 함수 $p : S^* \to \mathbb{R}$가 **정상**(stationary)이라는 것은 정확히 모든 낱말 $u$에서
$$
p(u) = \sum_{a \in S} p(au)
$$
일 때이다. 일관되다는 조건에서는 글자를 낱말의 뒤에 붙이고, 이 조건에서는 앞에 붙인다.

다음이 성립한다.

1. (이동 사상의 역상) $k$, $n$이 $0$ 이상인 정수라 하자.
   - (i) 모든 $x \in S^{\mathbb{N}}$과 자연수 $i$에서 $\operatorname{shift}^k(x)$의 $i$번째 글자는 $x_{k+i}$이다. $\operatorname{shift}$는 전사이고, 단사인 것은 정확히 $S = \{1\}$일 때이다.
   - (ii) $W \subseteq S^n$이고 $W_k = \{vu : v \in S^k,\ u \in W\}$라 하면
     $$
     \begin{aligned}
     &\operatorname{shift}^{-k}([W]_n) \\
     &= \{x : (x_{k+1}, \dots, x_{k+n}) \\
     &\qquad \in W\} \\
     &= [W_k]_{k+n}
     \end{aligned}
     $$
     이다. 따라서 $A \in \mathcal{C}_S$이면 $\operatorname{shift}^{-k}(A) \in \mathcal{C}_S$이다.
2. (정상인 것과 보측변환) $p$가 일관된 함수이고 $\mu$가 $p$가 정하는 확률이면 다음 셋은 같은 말이다.
   - (a) $\operatorname{shift}$는 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$의 보측변환이다.
   - (b) $p$는 정상이다.
   - (c) 모든 낱말 $u$와 $0$ 이상인 모든 정수 $k$에서 $p(u) = \sum_{v \in S^k} p(vu)$이다.

   이때 $0$ 이상인 모든 정수 $k$, $n$과 $W \subseteq S^n$에서 $\mu(\{x : (x_{k+1}, \dots, x_{k+n}) \in W\}) = \sum_{u \in W} p(u)$이다.
3. (베르누이 시프트) $(S, \rho)$가 [[discrete-probability-space|이산 확률공간]]이라 하자. 곧 $\rho : S \to \mathbb{R}$의 값이 $0$ 이상이고 $\sum_{a \in S} \rho(a) = 1$이다. 길이 $n$인 낱말 $u$에서
   $$
   p_\rho(u) = \rho(u_1)\,\rho(u_2) \cdots \rho(u_n)
   $$
   으로 정한다. 빈 낱말에서는 $1$이다.
   - (i) $p_\rho$는 정상인 일관된 함수이고, 모든 낱말 $u$, $v$에서 $p_\rho(uv) = p_\rho(u)\,p_\rho(v)$이다. $p_\rho$가 정하는 확률 $\mu_\rho$를 $\rho$의 **베르누이 확률**이라 하고, 보측계 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_\rho, \operatorname{shift})$를 $\rho$의 **베르누이 시프트**(Bernoulli shift)라 한다.
   - (ii) 모든 자연수 $i$와 $a \in S$에서 $\mu_\rho(\{x : x_i = a\}) = \rho(a)$이다.
4. (마르코프 시프트) $S = \{1, \dots, r\}$이고 $w$가 $1 \times r$ 확률벡터, $P$가 $r \times r$ 전이행렬이라 하자([[stochastic-matrix|확률벡터와 전이행렬]]). $p(u)$와 헷갈리지 않도록 $P$의 $(i, j)$ 성분을 $P_{i,j}$로 쓴다. 자연수 $n$과 길이 $n$인 낱말 $u$에서
   $$
   \begin{aligned}
   &p_{w,P}(u) \\
   &\quad = w_{u_1}\,P_{u_1, u_2}\,P_{u_2, u_3} \cdots P_{u_{n-1}, u_n}
   \end{aligned}
   $$
   으로 정하고($n = 1$이면 $w_{u_1}$이다) 빈 낱말에서는 $1$로 정한다.
   - (i) $p_{w,P}$는 일관된 함수이다.
   - (ii) $p_{w,P}$가 정상인 것은 정확히 $wP = w$일 때이다. 이때 $p_{w,P}$가 정하는 확률 $\mu_{w,P}$를 $w$와 $P$의 **마르코프 확률**이라 하고, 보측계 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_{w,P}, \operatorname{shift})$를 $w$와 $P$의 **마르코프 시프트**(Markov shift)라 한다. 모든 자연수 $i$와 상태 $j$에서 $\mu_{w,P}(\{x : x_i = j\}) = w_j$이다.
   - (iii) $wP = w$이고 $w_j = 0$이면, 글자 $j$가 한 번이라도 나오는 열 전체의 집합은 $\mu_{w,P}$-영집합이다.
   - (iv) $P$가 에르고딕 연쇄이면 $wP = w$인 확률벡터 $w$가 정확히 하나 있고 $w$의 성분은 모두 양수이다.
   - (v) $w$가 확률벡터이고 $P$의 모든 행이 $w$이면 $wP = w$이고, $\rho(j) = w_j$로 둔 베르누이 확률에 대하여 $\mu_{w,P} = \mu_\rho$이다.
:::

:::english
The set $S$ of letters (either $\{1, \dots, N\}$ or $\mathbb{N}$), the space $S^{\mathbb{N}}$ of infinite sequences, words and $S^n$, $S^*$, $[W]_n$, the cylinders $[u]$, the algebra of sets $\mathcal{C}_S$ and consistent functions $p$ are as in the entry on probabilities on spaces of infinite sequences. For a consistent function $p$ there is, by (2)(ii) of that entry, exactly one probability $\mu$ on $\mathcal{C}_S$ with $\mu([u]) = p(u)$ for every word $u$, and it is called the **probability determined by $p$**. The sum $\sum_{x \in A}$ of nonnegative terms over a set $A$ is as in the entry on sums of nonnegative terms over a set, and the product $c_1 c_2 \cdots c_n$ of real numbers (the empty product is $1$) is as in the entry on finite products of real numbers. Measure-preserving maps and $T^{-k}(A)$ are as in the entry on measure-preserving maps, the iterates $T^k$ are as in the entry on iterates and orbits, and $\mu$-null sets are as in the entry on null sets for a set-algebra probability space.

**The shift.** For $x \in S^{\mathbb{N}}$ we write $\operatorname{shift}(x)$ for the sequence whose $i$-th letter is $x_{i+1}$, and the function $\operatorname{shift} : S^{\mathbb{N}} \to S^{\mathbb{N}}$ defined in this way is called the **shift map** or the **shift**. If $S = \{1, \dots, N\}$, it is the same as the one in the entry on the shift map.

**Stationary consistent functions.** A consistent function $p : S^* \to \mathbb{R}$ is **stationary** if and only if for every word $u$
$$
p(u) = \sum_{a \in S} p(au).
$$
In the condition of consistency the letter is appended at the end of the word; in this condition it is put in front.

The following hold.

1. (Preimages under the shift) Let $k$, $n$ be integers $\ge 0$.
   - (i) For every $x \in S^{\mathbb{N}}$ and every natural number $i$, the $i$-th letter of $\operatorname{shift}^k(x)$ is $x_{k+i}$. $\operatorname{shift}$ is surjective, and it is injective if and only if $S = \{1\}$.
   - (ii) If $W \subseteq S^n$ and $W_k = \{vu : v \in S^k,\ u \in W\}$, then
     $$
     \begin{aligned}
     &\operatorname{shift}^{-k}([W]_n) \\
     &= \{x : (x_{k+1}, \dots, x_{k+n}) \\
     &\qquad \in W\} \\
     &= [W_k]_{k+n}.
     \end{aligned}
     $$
     Hence $\operatorname{shift}^{-k}(A) \in \mathcal{C}_S$ if $A \in \mathcal{C}_S$.
2. (Stationarity and measure-preserving maps) If $p$ is a consistent function and $\mu$ is the probability determined by $p$, the following three are equivalent.
   - (a) $\operatorname{shift}$ is a measure-preserving map of $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$.
   - (b) $p$ is stationary.
   - (c) $p(u) = \sum_{v \in S^k} p(vu)$ for every word $u$ and every integer $k \ge 0$.

   In that case $\mu(\{x : (x_{k+1}, \dots, x_{k+n}) \in W\}) = \sum_{u \in W} p(u)$ for all integers $k, n \ge 0$ and $W \subseteq S^n$.
3. (Bernoulli shifts) Let $(S, \rho)$ be a discrete probability space; that is, the values of $\rho : S \to \mathbb{R}$ are $\ge 0$ and $\sum_{a \in S} \rho(a) = 1$. For a word $u$ of length $n$ put
   $$
   p_\rho(u) = \rho(u_1)\,\rho(u_2) \cdots \rho(u_n).
   $$
   At the empty word the value is $1$.
   - (i) $p_\rho$ is a stationary consistent function, and $p_\rho(uv) = p_\rho(u)\,p_\rho(v)$ for all words $u$, $v$. The probability $\mu_\rho$ determined by $p_\rho$ is called the **Bernoulli probability** of $\rho$, and the measure-preserving system $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_\rho, \operatorname{shift})$ is called the **Bernoulli shift** of $\rho$.
   - (ii) $\mu_\rho(\{x : x_i = a\}) = \rho(a)$ for every natural number $i$ and every $a \in S$.
4. (Markov shifts) Let $S = \{1, \dots, r\}$, let $w$ be a $1 \times r$ probability vector and let $P$ be an $r \times r$ transition matrix, as in the entry on probability vectors and transition matrices. To avoid confusion with $p(u)$ we write $P_{i,j}$ for the $(i, j)$ entry of $P$. For a natural number $n$ and a word $u$ of length $n$ put
   $$
   \begin{aligned}
   &p_{w,P}(u) \\
   &\quad = w_{u_1}\,P_{u_1, u_2}\,P_{u_2, u_3} \cdots P_{u_{n-1}, u_n}
   \end{aligned}
   $$
   (this is $w_{u_1}$ if $n = 1$), and let the value at the empty word be $1$.
   - (i) $p_{w,P}$ is a consistent function.
   - (ii) $p_{w,P}$ is stationary if and only if $wP = w$. In that case the probability $\mu_{w,P}$ determined by $p_{w,P}$ is called the **Markov probability** of $w$ and $P$, and the measure-preserving system $(S^{\mathbb{N}}, \mathcal{C}_S, \mu_{w,P}, \operatorname{shift})$ is called the **Markov shift** of $w$ and $P$. Then $\mu_{w,P}(\{x : x_i = j\}) = w_j$ for every natural number $i$ and every state $j$.
   - (iii) If $wP = w$ and $w_j = 0$, then the set of all sequences in which the letter $j$ occurs at least once is a $\mu_{w,P}$-null set.
   - (iv) If $P$ is an ergodic chain, there is exactly one probability vector $w$ with $wP = w$, and all entries of $w$ are positive.
   - (v) If $w$ is a probability vector and every row of $P$ is $w$, then $wP = w$, and $\mu_{w,P} = \mu_\rho$ for the Bernoulli probability with $\rho(j) = w_j$.
:::

## 직관

글자가 하나씩 적히는 끝없는 기록이 있습니다. 이동 사상은 첫 글자를 지우고 둘째 글자부터 읽는 일입니다. 이것이 확률을 보존한다는 것은, 기록을 언제부터 읽기 시작해도 같은 낱말을 볼 확률이 같다는 말입니다. "정상"이라는 이름은 이렇게 시간이 지나도 분포가 변하지 않는다는 뜻입니다.

이 조건을 낱말의 확률로 옮기면 등식 하나가 됩니다. 둘째 자리부터 $u$가 보일 확률은, 지워질 첫 글자 $a$가 무엇인지로 나누어 $p(au)$를 모두 더한 것입니다. 이것이 처음부터 $u$가 보일 확률 $p(u)$와 같으면 됩니다. 무한 열의 공간에 관한 물음이 유한한 낱말에 관한 셈으로 바뀝니다.

동전을 되풀이해 던지는 것처럼 글자를 매번 앞의 글자들과 상관없이 같은 분포에 따라 고르면 이 등식은 저절로 성립합니다. 다음 글자의 확률이 지금 글자에 따라 달라지는 마르코프 연쇄에서는 첫 글자를 고르는 확률 $w$를 잘 잡아야 합니다. 한 걸음 뒤의 분포 $wP$가 처음의 분포 $w$와 같아야 한다는 것이 그 조건입니다.

## 증명

:::idea
$\operatorname{shift}^{-1}([u])$는 $[au]$들의 합집합이다. $S$가 무한집합이면 이것은 유한 개의 합집합이 아니므로 유한 가법성을 쓰지 않고, 앞 $n + 1$자리로 정해지는 집합의 확률이 낱말의 확률의 합이라는 식을 쓴다.
:::

:::hint
(2)의 (b)에서 (a)로 갈 때 $W$의 원소 $u$와 글자 $a$의 순서쌍 전체에 걸쳐 $p(au)$를 더한다. 어느 쪽을 먼저 더해도 된다.
:::

:::hint
(4)에서 길이가 $1$ 이상인 낱말 $u$의 확률은 $w_{u_1}$에 $u$만으로 정해지는 수를 곱한 것이다. $au$의 확률은 $w_a P_{a,u_1}$에 같은 수를 곱한 것이다.
:::

:::proof
[[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 번호는 "열의 (n)"으로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호는 "합의 (n)"으로 인용한다.

**(1)** (i) $\operatorname{shift}^0(x) = x$이고, $\operatorname{shift}^k(x)$의 $i$번째 글자가 모든 $i$에서 $x_{k+i}$이면 $\operatorname{shift}^{k+1}(x) = \operatorname{shift}(\operatorname{shift}^k(x))$의 $i$번째 글자는 $x_{k+i+1}$이다. $a \in S$이면 $y$ 앞에 $a$를 붙인 열을 $\operatorname{shift}$는 $y$로 보내므로 전사이다. $S = \{1\}$이면 $S^{\mathbb{N}}$의 원소가 하나이므로 단사이고, $S$에 서로 다른 글자 $a$, $b$가 있으면 같은 열 앞에 $a$를 붙인 열과 $b$를 붙인 열이 같은 곳으로 간다.

(ii) (i)에 의해 $\operatorname{shift}^k(x) \in [W]_n$인 것은 정확히 $(x_{k+1}, \dots, x_{k+n}) \in W$일 때이고, 이것은 정확히 $x$의 처음 $k + n$글자로 된 낱말이 $W_k$의 원소일 때이다. $\mathcal{C}_S$의 모든 원소는 $[W]_n$ 꼴이므로(열의 (1)의 (i)) 끝 문장이 성립한다.

**(2)** (a) ⇒ (c). $u \in S^n$이라 하자. [[measure-preserving-map|보측변환]]의 (1)의 (ii)에 의해 $p(u) = \mu([u]) = \mu(\operatorname{shift}^{-k}([u]))$이다. (1)의 (ii)와 열의 (2)의 (ii)에 의해 이것은 $\{vu : v \in S^k\}$ 위의 $p$의 합이다. $v$에 $vu$를 대응시키는 함수는 $S^k$에서 이 집합으로의 전단사이므로 합의 (7)에 의해 $\sum_{v \in S^k} p(vu)$와 같다.

(c) ⇒ (b). $k = 1$로 둔다.

(b) ⇒ (a). $A = [W]_n$이고 $W \subseteq S^n$이라 하자. $\operatorname{shift}^{-1}(A) = [W_1]_{n+1} \in \mathcal{C}_S$이다. 순서쌍 $(a, u)$에 $au$를 대응시키는 함수는 $S \times W$에서 $W_1$로의 전단사이므로, 열의 (2)의 (ii)와 합의 (7), (9)에 의해
$$
\begin{aligned}
\mu(\operatorname{shift}^{-1}(A)) &= \sum_{(a, u) \in S \times W} p(au) \\
&= \sum_{u \in W} \sum_{a \in S} p(au) \\
&= \sum_{u \in W} p(u) = \mu(A)
\end{aligned}
$$
이다.

끝 문장은 $\operatorname{shift}^k$이 보측변환이라는 것과 (1)의 (ii), 열의 (2)의 (ii)에서 나온다.

**(3)** (i) $0 \le \rho(a) \le 1$이므로([[discrete-probability-space|이산 확률공간]]의 (1)) $p_\rho$의 값은 $0$ 이상 $1$ 이하이다. $p_\rho(uv) = p_\rho(u)\,p_\rho(v)$는 [[finite-product-of-reals|실수의 유한 곱]]의 (2)이다. 따라서 합의 (4)에 의해 $\sum_{a \in S} p_\rho(ua) = p_\rho(u) \sum_{a \in S} \rho(a) = p_\rho(u)$이고, 같은 식으로 $\sum_{a \in S} p_\rho(au) = p_\rho(u)$이다. 곧 $p_\rho$는 일관되고 정상이다.

(ii) (2)의 끝 문장을 $k = i - 1$, $n = 1$, $W = \{a\}$에 쓴 것이다.

**(4)** 길이 $n \ge 1$인 낱말 $u$에서 $\theta(u) = P_{u_1, u_2} \cdots P_{u_{n-1}, u_n}$($n = 1$이면 빈 곱 $1$)이라 하면 $p_{w,P}(u) = w_{u_1}\theta(u)$이다.

(i) $w$와 $P$의 성분은 $0$ 이상 $1$ 이하이므로(확률벡터와 전이행렬의 (1)의 (iii)) $p_{w,P}$의 값도 그렇다. 빈 낱말에서는 $\sum_{a \in S} p_{w,P}(a) = \sum_{a \in S} w_a = 1$이고, 길이 $n \ge 1$인 낱말 $u$에서는 $p_{w,P}(ua) = p_{w,P}(u)\,P_{u_n, a}$이고 $P$의 $u_n$번째 행의 합이 $1$이므로 $\sum_{a \in S} p_{w,P}(ua) = p_{w,P}(u)$이다.

(ii) 빈 낱말에서 정상의 등식은 $\sum_{a \in S} w_a = 1$이므로 늘 성립한다. 길이 $1$ 이상인 낱말 $u$에서 $j = u_1$이라 하면
$$
\begin{aligned}
\sum_{a \in S} p_{w,P}(au) &= \sum_{a \in S} w_a P_{a,j}\,\theta(u) \\
&= (wP)_j\,\theta(u)
\end{aligned}
$$
이다. $wP = w$이면 이것은 $p_{w,P}(u)$이다. 거꾸로 정상이면 길이 $1$인 낱말 $j$에서 $\theta(j) = 1$이므로 $(wP)_j = w_j$이고, $j$는 임의의 상태이다. 끝 문장은 (2)의 끝 문장을 $k = i - 1$, $n = 1$, $W = \{j\}$에 쓴 것이다.

(iii) $\mu_{w,P}([j]) = w_j = 0$이므로 $[j]$는 영집합이다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (i)). 글자 $j$가 한 번이라도 나온다는 것은 $\operatorname{shift}^k(x) \in [j]$인 정수 $k \ge 0$이 있다는 것이므로 보측변환의 (4)의 (ii)에서 나온다.

(iv) [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정벡터]]의 (1)이다.

(v) 모든 $i$에서 $P_{i,j} = w_j$이므로 $(wP)_j = \sum_{i \in S} w_i w_j = w_j$이고, 모든 낱말 $u$에서 $p_{w,P}(u) = p_\rho(u)$이다.
:::

## 예시와 반례

:::example[2 가 잇달아 나올 확률이 0 인 마르코프 시프트]
$r = 2$이고
$$
P = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} \\ 1 & 0 \end{pmatrix}, \qquad
w = \begin{pmatrix} \tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix}
$$
이라 합시다. $wP$의 첫 성분은 $\tfrac{1}{3} + \tfrac{1}{3} = \tfrac{2}{3}$, 둘째 성분은 $\tfrac{1}{3} + 0 = \tfrac{1}{3}$이므로 $wP = w$입니다. $\mu_{w,P}([22]) = \tfrac{1}{3} \cdot 0 = 0$이고 $\mu_{w,P}([121]) = \tfrac{2}{3} \cdot \tfrac{1}{2} \cdot 1 = \tfrac{1}{3}$입니다.

낱말 $21$에서 정상의 등식을 확인하면, $p_{w,P}(21) = \tfrac{1}{3}$이고 $p_{w,P}(121) + p_{w,P}(221) = \tfrac{1}{3} + 0$입니다. $\mu_{w,P}([22]) = 0$이므로, 보측변환의 (4)의 (ii)에 의해 어느 자리에서든 $22$가 한 번이라도 나오는 열 전체의 집합은 영집합입니다.
:::

:::example[글자가 자연수 전체인 베르누이 시프트]
$S = \mathbb{N}$이고 $\rho(a) = (\tfrac{1}{2})^a$이면 $\sum_{a \in \mathbb{N}} \rho(a) = 1$입니다. 셋째 글자가 짝수일 확률은 (2)의 끝 문장을 $k = 2$, $n = 1$에 써서 $\sum_{b=1}^{\infty} (\tfrac{1}{4})^b = \tfrac{1}{3}$입니다. 넷째 글자든 백째 글자든 같습니다.
:::

:::counterexample[처음 분포가 고정벡터가 아닌 마르코프 연쇄]
첫 예의 $P$에 $w' = \begin{pmatrix} 1 & 0 \end{pmatrix}$을 쓰면 $p_{w',P}$는 일관되지만 정상이 아닙니다. $\mu$를 $p_{w',P}$가 정하는 확률이라 하면 $\mu([2]) = 0$이지만, 둘째 글자가 $2$일 확률은 $\mu(\operatorname{shift}^{-1}([2])) = p_{w',P}(12) + p_{w',P}(22) = \tfrac{1}{2} + 0$입니다. 기록을 첫 글자부터 읽는 것과 둘째 글자부터 읽는 것이 다릅니다.
:::

## 확인 질문

:::check[$p$가 정상인 일관된 함수이면 모든 글자 $a$, $b$에서 $p(ab) = p(ba)$인가?]
그렇지 않을 수 있습니다. $r = 3$이고 $P_{1,2} = P_{2,3} = P_{3,1} = 1$, 나머지 성분은 $0$, $w$의 성분은 모두 $\tfrac{1}{3}$이라 합시다. $wP = w$이므로 $p_{w,P}$는 정상입니다. 그런데 $p_{w,P}(12) = \tfrac{1}{3}$이고 $p_{w,P}(21) = 0$입니다. 정상이라는 것은 읽기 시작하는 때를 바꾸어도 같다는 것이고, 거꾸로 읽어도 같다는 것은 아닙니다.
:::

:::check[글자가 자연수 전체일 때 모든 글자의 확률이 같은 베르누이 시프트가 있는가?]
없습니다. 모든 $\rho(a)$가 같은 수 $c$이면 $\sum_{a \in \mathbb{N}} \rho(a)$는 $c = 0$일 때 $0$이고 $c > 0$일 때 $\infty$이어서 $1$이 될 수 없습니다.
:::
