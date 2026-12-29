---
title: 법 p의 등차수열 더하기
title_en: Adding an Arithmetic Progression Modulo p
aliases: [법 p 의 등차수열, ℤ_p 의 등차수열, arithmetic progression modulo p, arithmetic progressions in Z_p]
kind: lemma
field: combinatorics
msc: ["11P70", "11B13", "11B25"]
level: undergrad
summary: 소수 p 에 대하여 법 p 의 정수에서 등차수열을 정의하고, 두 원소 0 과 d 를 더해 크기가 꼭 하나만 느는 집합은 정확히 공차가 d 인 등차수열이라는 것을 증명한다. 이것으로 임계쌍의 한 집합이나 덧셈집합이 등차수열이면 두 집합이 모두 같은 공차의 등차수열이라는 것을 얻는다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, well-ordering-principle, prime-number, euclids-lemma, coprime-to-modulus, number-groups, integers-modulo-n, power-in-a-group, laws-of-exponents, absolute-value, sumset, sumsets-of-integers, cauchy-davenport-theorem, critical-pairs-modulo-p]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "D.1 Unrestricted sumsets, Theorem D.8, p. 179; Proof of Theorem D.8, p. 397"
    checked: original
    note: "두 곳은 ℤ_p 의 원소 a, g 에 대하여 a, a + g, …, a + (m − 1)g 로 된 집합을 등차수열(arithmetic progression)이라 부르고, 397쪽은 그 h 겹 덧셈집합이 다시 공차 g 인 등차수열이라는 계산을 적는다. 이 항목의 정의는 g 가 0 이 아니라는 것과 길이가 p 이하라는 것을 조건으로 적은 것이고, (2)는 두 집합으로 한 같은 계산이다. (3)–(5)의 증명은 이 사이트가 코시–대븐포트 정리에서 이끌어 냈다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $\mathbb{Z}_p$가 [[integers-modulo-n|법 p의 정수]]의 덧셈군([[number-groups|수로 이루어진 군]]의 (4))이라 하자. 정수 $i$와 $d \in \mathbb{Z}_p$에 대하여 $i \cdot d$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 $i$배이고, 덧셈집합, 평행이동 $x + A$, 집합 $-A$는 [[sumset|덧셈집합]]의 것이다.

**정의.** $d \in \mathbb{Z}_p$가 $[0]$이 아니고 $k$가 $1 \le k \le p$인 정수일 때, $\mathbb{Z}_p$의 부분집합이 **길이 $k$, 공차 $d$인 등차수열**(arithmetic progression)인 것은 정확히 그것이 어떤 $a \in \mathbb{Z}_p$에 대하여
$$
\{a + i \cdot d : i \in \mathbb{Z},\ 0 \le i \le k - 1\}
$$
일 때이다. 길이 $k$를 말하지 않을 때는 **공차 $d$인 등차수열**이라 하고, 공차도 말하지 않을 때는 **등차수열**이라 한다. [[sumsets-of-integers|정수의 덧셈집합]]에서처럼 등차수열은 항 전체의 집합이고, $a$와 $d$는 집합 하나에 여럿일 수 있다.

아래에서 $d \in \mathbb{Z}_p$는 $[0]$이 아니고, $A$, $B$는 $\mathbb{Z}_p$의 부분집합이며 $x \in \mathbb{Z}_p$이다. 다음이 성립한다.

1. (기본 성질)
   - (i) $0 \le i \le p - 1$인 정수 $i$에 대한 $i \cdot d$는 서로 다르고, $\mathbb{Z}_p = \{i \cdot d : 0 \le i \le p - 1\}$이다. 따라서 길이 $k$인 등차수열의 원소는 $k$개이고, 길이 $p$인 등차수열은 $\mathbb{Z}_p$이다.
   - (ii) $A$가 길이 $k$, 공차 $d$인 등차수열이면 $x + A$와 $-A$도 그렇다. 또 $A$는 길이 $k$, 공차 $-d$인 등차수열이다.
   - (iii) $A$가 $\emptyset$도 $\mathbb{Z}_p$도 아니면, $A$가 공차 $d$인 등차수열인 것은 정확히 $\mathbb{Z}_p - A$가 공차 $d$인 등차수열일 때이다.
   - (iv) 원소가 $1$개인 집합, 원소가 $p - 1$개인 집합, $\mathbb{Z}_p$는 모두 공차 $d$인 등차수열이다. $b, b' \in \mathbb{Z}_p$이고 $b \ne b'$이면 $\{b, b'\}$은 공차 $b' - b$인 등차수열이다.
   - (v) $a$, $c$가 정수이고 $p \nmid c$이면 $\{[a + ic] : 0 \le i \le k - 1\}$은 길이 $k$, 공차 $[c]$인 등차수열이다($1 \le k \le p$).
2. (덧셈집합) $A$가 길이 $u$, 공차 $d$인 등차수열이고 $B$가 길이 $v$, 공차 $d$인 등차수열이면, $A + B$는 길이 $\min\{p, u + v - 1\}$, 공차 $d$인 등차수열이다.
3. (판정) $B \ne \emptyset$이고 $B \ne \mathbb{Z}_p$이면 $|B + \{[0], d\}| \ge |B| + 1$이다. 등호가 성립하는 것은 정확히 $B$가 공차 $d$인 등차수열일 때이다.
4. (한 집합이 등차수열인 경우) $A$가 공차 $d$인 등차수열이고 $|A| \ge 2$, $B \ne \emptyset$이며 $|A + B| = |A| + |B| - 1 < p$이면, $B$도 공차 $d$인 등차수열이다.
5. (덧셈집합이 등차수열인 경우) $(A, B)$가 [[critical-pairs-modulo-p|임계쌍]]이고 $A + B$가 공차 $d$인 등차수열이면, $A$와 $B$도 공차 $d$인 등차수열이다.
:::

:::english
Let $p$ be a prime number and let $\mathbb{Z}_p$ be the additive group of integers modulo $p$ (by (4) of the entry on groups of numbers). For an integer $i$ and $d \in \mathbb{Z}_p$, $i \cdot d$ is the $i$-th multiple as in (4) of the entry on powers in a group, and sumsets, translates $x + A$ and the set $-A$ are as in the entry on sumsets.

**Definition.** Let $d \in \mathbb{Z}_p$ with $d \ne [0]$ and let $k$ be an integer with $1 \le k \le p$. A subset of $\mathbb{Z}_p$ is called an **arithmetic progression of length $k$ and common difference $d$** exactly when it is
$$
\{a + i \cdot d : i \in \mathbb{Z},\ 0 \le i \le k - 1\}
$$
for some $a \in \mathbb{Z}_p$. When the length $k$ is not mentioned we say **arithmetic progression with common difference $d$**, and when the common difference is not mentioned either we say **arithmetic progression**. As in the entry on sumsets of integers, an arithmetic progression is the set of all its terms, and one set may have several $a$ and $d$.

Below, $d \in \mathbb{Z}_p$ is not $[0]$, $A$ and $B$ are subsets of $\mathbb{Z}_p$ and $x \in \mathbb{Z}_p$. The following hold.

1. (Basic properties)
   - (i) The elements $i \cdot d$ for integers $i$ with $0 \le i \le p - 1$ are distinct, and $\mathbb{Z}_p = \{i \cdot d : 0 \le i \le p - 1\}$. Hence an arithmetic progression of length $k$ has $k$ elements, and an arithmetic progression of length $p$ is $\mathbb{Z}_p$.
   - (ii) If $A$ is an arithmetic progression of length $k$ and common difference $d$, then so are $x + A$ and $-A$. Moreover $A$ is an arithmetic progression of length $k$ and common difference $-d$.
   - (iii) If $A$ is neither $\emptyset$ nor $\mathbb{Z}_p$, then $A$ is an arithmetic progression with common difference $d$ exactly when $\mathbb{Z}_p - A$ is one.
   - (iv) Sets with $1$ element, sets with $p - 1$ elements and $\mathbb{Z}_p$ are all arithmetic progressions with common difference $d$. If $b, b' \in \mathbb{Z}_p$ and $b \ne b'$, then $\{b, b'\}$ is an arithmetic progression with common difference $b' - b$.
   - (v) If $a$, $c$ are integers and $p \nmid c$, then $\{[a + ic] : 0 \le i \le k - 1\}$ is an arithmetic progression of length $k$ and common difference $[c]$ ($1 \le k \le p$).
2. (Sumsets) If $A$ is an arithmetic progression of length $u$ and common difference $d$ and $B$ is one of length $v$ and common difference $d$, then $A + B$ is an arithmetic progression of length $\min\{p, u + v - 1\}$ and common difference $d$.
3. (Criterion) If $B \ne \emptyset$ and $B \ne \mathbb{Z}_p$, then $|B + \{[0], d\}| \ge |B| + 1$. Equality holds exactly when $B$ is an arithmetic progression with common difference $d$.
4. (When one of the sets is a progression) If $A$ is an arithmetic progression with common difference $d$, $|A| \ge 2$, $B \ne \emptyset$ and $|A + B| = |A| + |B| - 1 < p$, then $B$ is also an arithmetic progression with common difference $d$.
5. (When the sumset is a progression) If $(A, B)$ is a critical pair and $A + B$ is an arithmetic progression with common difference $d$, then $A$ and $B$ are also arithmetic progressions with common difference $d$.
:::

## 직관

$\mathbb{Z}_p$의 점 $p$개를 $[0]$이 아닌 $d$만큼씩 건너뛰며 이으면 모든 점을 한 번씩 지나는 고리 하나가 됩니다($p$가 소수이기 때문입니다). 공차 $d$인 등차수열은 이 고리에서 끊기지 않고 이어진 한 토막입니다.

전체가 아닌 $B$에 $\{[0], d\}$를 더하는 것은 $B$의 점마다 고리에서 바로 다음 점을 함께 넣는 것입니다. 새로 들어오는 점은 토막이 끝나는 자리마다 하나씩이므로, 늘어난 개수가 곧 $B$를 이루는 토막의 수입니다. 하나만 늘었다면 토막이 하나이고, 이것이 (3)입니다.

길이가 $k$인 등차수열을 더하는 것은 이 조작을 $k - 1$번 되풀이하는 것과 같습니다. 덧셈집합이 전체가 아니면 한 번에 적어도 하나씩 늘어나는데, 모두 합쳐 $k - 1$개만 늘었다면 매번 꼭 하나씩 늘었고 첫 번째에도 그랬습니다. 그래서 (4)가 나옵니다. (5)는 덧셈집합의 여집합을 거쳐 (4)로 돌아가는 것입니다.

## 증명

:::idea
(3)이 중심입니다. $b + d \notin B$인 $b \in B$의 개수가 늘어난 크기이고, $B$의 원소에서 $d$씩 나아가면 언젠가 그런 $b$에 닿습니다. 그런 $b$가 하나뿐이면 $B$의 모든 원소가 한 줄로 이어집니다.
:::

:::hint
$b \in B$에서 시작해 $b + d, b + 2 \cdot d, \dots$로 나아가면 처음으로 $B$를 벗어나기 직전의 원소는 무엇인가요?
:::

:::hint
(4)에서는 $\{[0], d, \dots, j \cdot d\}$를 $j = 0, 1, \dots$의 차례로 $B$에 더하며 크기를 따라가 보세요.
:::

:::hint
(5)에서는 $\mathbb{Z}_p - (A + B)$와 $-A$의 쌍을 보세요.
:::

:::proof
$i \cdot d + j \cdot d = (i + j) \cdot d$, $-(i \cdot d) = (-i) \cdot d = i \cdot (-d)$이다([[laws-of-exponents|지수법칙]]의 (6)).

**(1)** (i) $d = [u]$인 정수 $u$를 잡으면 $d \ne [0]$이므로 $p \nmid u$이고, $i \cdot d = [iu]$이다(군의 거듭제곱의 (7)). $0 \le i, j \le p - 1$이고 $i \cdot d = j \cdot d$이면 $p \mid (i - j)u$이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $p \mid i - j$이고, [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 $i = j$이다. 따라서 $\{i \cdot d : 0 \le i \le p - 1\}$은 원소가 $p$개인 $\mathbb{Z}_p$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\mathbb{Z}_p$이다. $k \le p$이므로 $a + i \cdot d$($0 \le i \le k - 1$)도 서로 다르고, $k = p$이면 이 집합은 $a + \mathbb{Z}_p = \mathbb{Z}_p$이다.

(ii) $A = \{a + i \cdot d : 0 \le i \le k - 1\}$이라 하자. $x + A$는 $a$를 $x + a$로 바꾼 것이다. $i = k - 1 - i'$으로 두면 $a + i \cdot d = (a + (k - 1) \cdot d) + i' \cdot (-d)$이고 $i'$도 $0$부터 $k - 1$까지 지나므로, $A$는 길이 $k$, 공차 $-d$인 등차수열이다. $-A = \{-a + i \cdot (-d) : 0 \le i \le k - 1\}$은 길이 $k$, 공차 $-d$인 등차수열이므로, 방금 보인 것을 $-A$와 $-d$에 쓰면 공차 $-(-d) = d$인 등차수열이기도 하다.

(iii) $A = \{a + i \cdot d : 0 \le i \le k - 1\}$이고 $A \ne \mathbb{Z}_p$라 하자. (i)에 의해 $k \le p - 1$이고 $\mathbb{Z}_p = \{a + i \cdot d : 0 \le i \le p - 1\}$이며 이 원소들은 서로 다르다. 따라서 $\mathbb{Z}_p - A = \{a + i \cdot d : k \le i \le p - 1\}$이고, 이것은 $a + k \cdot d$에서 시작하는 길이 $p - k$, 공차 $d$인 등차수열이다. $\mathbb{Z}_p - A$도 $\emptyset$도 $\mathbb{Z}_p$도 아니고 그 여집합은 $A$이므로, 거꾸로도 같은 논증으로 성립한다.

(iv) $\{b\}$는 길이 $1$인 등차수열이고, $\mathbb{Z}_p$는 (i)에 의해 길이 $p$인 등차수열이다. 원소가 $p - 1$개인 집합의 여집합은 원소가 하나이고 $p \ge 2$이므로 그 집합은 $\emptyset$도 $\mathbb{Z}_p$도 아니다. 따라서 (iii)에 의해 공차 $d$인 등차수열이다. $\{b, b'\} = \{b, b + (b' - b)\}$는 길이 $2$이다. (v) $[a + ic] = [a] + i \cdot [c]$이고 $[c] \ne [0]$이다.

**(2)** 두 집합의 첫 항을 $a$, $b$라 하자. $0 \le i \le u - 1$, $0 \le j \le v - 1$일 때 $i + j$는 $0$부터 $u + v - 2$까지의 모든 정수를 지나고 그 밖의 값은 갖지 않는다. 따라서
$$
\begin{aligned}
&A + B \\
&\quad = \{(a + b) + n \cdot d : \\
&\qquad\quad 0 \le n \le u + v - 2\}
\end{aligned}
$$
이다. $u + v - 1 \le p$이면 이것은 길이 $u + v - 1$, 공차 $d$인 등차수열이다. $u + v - 1 > p$이면 (i)에 의해 $0 \le n \le p - 1$인 것만으로 이미 $\mathbb{Z}_p$이므로 $A + B = \mathbb{Z}_p$이고, 이것은 길이 $p$, 공차 $d$인 등차수열이다.

**(3)** $|\{[0], d\}| = 2$이고 $|B| \le p - 1$이므로 [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (1)에 의해 $|B + \{[0], d\}| \ge \min\{p, |B| + 1\} = |B| + 1$이다. $B$가 공차 $d$인 등차수열이면 (2)에 의해 $|B + \{[0], d\}| = \min\{p, |B| + 1\} = |B| + 1$이다.

거꾸로 $|B + \{[0], d\}| = |B| + 1$이라 하자. $B + \{[0], d\} = B \cup (d + B)$이므로([[sumset|덧셈집합]]의 (2)의 (ii)) [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $(d + B) - B$의 원소는 꼭 하나이다. $d + b \notin B$인 $b \in B$와 $(d + B) - B$의 원소 $d + b$는 하나씩 짝지어지므로, $c + d \notin B$인 $c \in B$가 꼭 하나 있다. 이 $c$를 고정한다.

$b \in B$라 하자. $b + (n + 1) \cdot d \notin B$인 정수 $n \ge 0$ 가운데 $n \le p - 1$인 것이 있다. 그렇지 않으면 $1 \le m \le p$인 모든 $m$에서 $b + m \cdot d \in B$이고, $p \cdot d = [0] = 0 \cdot d$이므로 (1)의 (i)에 의해 $B = \mathbb{Z}_p$가 되기 때문이다. 그런 $n$ 가운데 가장 작은 것을 $n(b)$라 하자([[well-ordering-principle|정렬 원리]]의 3). 그러면 $0 \le n(b) \le p - 1$이고, 가장 작다는 것과 $b \in B$에 의해
$$
\begin{gathered}
b + m \cdot d \in B \\
(0 \le m \le n(b))
\end{gathered}
$$
이다. 원소 $b + n(b) \cdot d$는 $B$에 속하고 $d$를 더하면 $B$를 벗어나므로 $c$와 같다. 곧 $b = c - n(b) \cdot d$이다.

$B$는 공집합이 아닌 유한집합이므로 $n(b)$($b \in B$)의 최댓값 $N$이 있다. $n(b_0) = N$인 $b_0 \in B$를 잡으면 $b_0 = c - N \cdot d$이다. 모든 $b \in B$는 $b = b_0 + (N - n(b)) \cdot d$이고 $0 \le N - n(b) \le N$이다. 거꾸로 $0 \le m \le N$이면 $b_0 + m \cdot d \in B$이다. 따라서 $B = \{b_0 + m \cdot d : 0 \le m \le N\}$이고, $N + 1 \le p$이므로 $B$는 길이 $N + 1$, 공차 $d$인 등차수열이다.

**(4)** $k = |A| \ge 2$라 하고 $A = \{a + i \cdot d : 0 \le i \le k - 1\}$로 쓴다. $0 \le j \le k - 1$인 정수 $j$마다
$$
\begin{aligned}
D_j &= \{i \cdot d : 0 \le i \le j\}, \\
B_j &= B + D_j
\end{aligned}
$$
라 하자. $B_0 = B$이고 $A + B = a + B_{k-1}$이다. $D_{j+1} = D_j + \{[0], d\}$이므로 $B_{j+1} = B_j + \{[0], d\}$이다. $B_j \subseteq B_{k-1}$이고 $|B_{k-1}| = |A + B| < p$이므로 $B_j$는 모두 $\emptyset$도 $\mathbb{Z}_p$도 아니다. 따라서 (3)에 의해 $0 \le j \le k - 2$에서 $|B_{j+1}| \ge |B_j| + 1$이고, $j = 1, \dots, k - 2$의 부등식을 이으면
$$
|B_{k-1}| \ge |B_1| + (k - 2)
$$
이다($k = 2$이면 등호이다). $|B_{k-1}| = |A + B| = |B| + k - 1$이므로 $|B_1| \le |B| + 1$이고, $B_1 = B + \{[0], d\}$이므로 (3)의 부등식에 의해 등호이다. (3)의 등호 조건에 의해 $B$는 공차 $d$인 등차수열이다.

**(5)** $C = \mathbb{Z}_p - (A + B)$라 하자. $A + B$는 $\emptyset$도 $\mathbb{Z}_p$도 아니므로 (1)의 (iii)에 의해 $C$는 공차 $d$인 등차수열이다. [[critical-pairs-modulo-p|임계쌍과 여집합]]의 (2)에 의해 $(C, -A)$는 임계쌍이다. 특히 $|C| \ge 2$이고 $|C + (-A)| = |C| + |-A| - 1 < p$이므로 (4)에 의해 $-A$는 공차 $d$인 등차수열이고, (1)의 (ii)에 의해 $A = -(-A)$도 그렇다. $(A, B)$에 다시 (4)를 쓰면 $B$도 공차 $d$인 등차수열이다.
:::

## 예시와 반례

:::example[법 7에서 공차 찾기]
$\mathbb{Z}_7$에서 $B = \{[0], [1], [3], [4]\}$라 합시다. $[1]$을 옮겨 더하면 $B + \{[0], [1]\} = \{[0], [1], [2], [3], [4], [5]\}$로 두 개가 늘었으므로 $B$는 공차 $[1]$인 등차수열이 아닙니다. $B + \{[0], [3]\} = \{[0], [1], [3], [4], [6]\}$은 하나만 늘었으므로 (3)에 의해 $B$는 공차 $[3]$인 등차수열입니다. 실제로 $[1], [4], [7] = [0], [3]$의 차례로 이어집니다.
:::

:::example[크기순으로 보면 흩어진 등차수열]
$\mathbb{Z}_{13}$에서 $A = \{[1], [3], [6], [11]\}$은 $[1], [6], [11], [16] = [3]$이므로 길이 $4$, 공차 $[5]$인 등차수열입니다. $B = \{[0], [5], [10]\}$은 길이 $3$, 공차 $[5]$입니다. (2)에 의해 $A + B$는 길이 $6$, 공차 $[5]$이고, 직접 세면 $\{[0], [1], [3], [6], [8], [11]\}$입니다.
:::

:::counterexample[법이 소수가 아닌 경우의 판정]
$\mathbb{Z}_6$에서 $B = \{[0], [1], [2], [4]\}$이면 $B + \{[0], [2]\} = \{[0], [1], [2], [3], [4]\}$로 하나만 늘어납니다. 그러나 $[0] = [6]$이므로 $[2]$씩 나아가면 세 걸음 만에 제자리로 돌아오고, $a, a + [2], a + [4], a + [6]$은 서로 다른 네 원소가 되지 못합니다. $[2]$의 배수가 $\mathbb{Z}_6$ 전체를 지나지 않아 (1)의 (i)이 깨지기 때문입니다.
:::

:::counterexample[덧셈집합이 전체인 경우]
$\mathbb{Z}_7$에서 $A = \{[0], [1], [2]\}$, $B = \{[0], [1], [2], [4], [6]\}$이면 $A + B = \mathbb{Z}_7$이고 $|A + B| = 7 = |A| + |B| - 1$입니다. $A$는 공차 $[1]$인 등차수열이지만, $B + \{[0], [1]\} = \mathbb{Z}_7$은 $B$보다 두 개가 많으므로 $B$는 공차 $[1]$인 등차수열이 아닙니다. (4)에서 $|A| + |B| - 1 < p$라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_7$에서 $\{[0], [1], [3], [4]\}$의 여집합도 공차 $[3]$인 등차수열인가요?]
여집합은 $\{[2], [5], [6]\}$이고 $[6], [9] = [2], [5]$의 차례로 $[3]$씩 이어집니다. (1)의 (iii)이 말하는 대로입니다.
:::

:::check[$\mathbb{Z}_{11}$에서 $|B| = 4$이고 $|B + \{[0], [2], [4]\}| = 6$이면 $B$는 어떤 집합인가요?]
$\{[0], [2], [4]\}$는 길이 $3$, 공차 $[2]$인 등차수열이고 $6 = 3 + 4 - 1 < 11$입니다. (4)에 의해 $B$는 길이 $4$, 공차 $[2]$인 등차수열, 곧 $\{a, a + [2], a + [4], a + [6]\}$ 꼴입니다.
:::
