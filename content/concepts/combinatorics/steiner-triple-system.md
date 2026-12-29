---
title: 슈타이너 삼중계
title_en: Steiner Triple System
aliases: [Steiner triple system, STS, "STS(v)", 슈타이너 삼중계의 위수]
kind: theorem
field: combinatorics
msc: ["05B07"]
level: undergrad
summary: 유한 개의 점에서 세 점씩 블록을 골라, 서로 다른 두 점이 언제나 정확히 한 블록에 함께 들게 한 것을 슈타이너 삼중계라 한다. 점의 개수를 6으로 나눈 나머지는 1이거나 3이어야 한다. 블록의 개수가 넘치지 않으면 두 점을 담은 블록이 있다는 것만 확인해도 된다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, sum-over-a-finite-set, double-counting, number-of-subsets-of-given-size, prime-number, well-ordering-principle, even-and-odd, divisibility, division-theorem, congruence-modulo-n, integer-cancellation, finite-projective-plane, block-design, t-design]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절의 Steiner triple systems 의 정의, p.190. 18.2절 Theorem 18.1 의 필요조건, p.192–193"
    checked: original
    note: "출처는 필요조건을 t-설계의 나눗셈 조건(Proposition 18.6)에서 얻는다. 파노 평면이라는 이름은 출처의 18.3절 p.195 에도 있다. 이 항목은 v = 3 도 함께 다루려고 두 가지로 세기로 직접 센다. (4)의 판정은 뒤의 구성에서 확인할 것을 줄이려고 따로 적었다."
  - ref: dukes-lamken-kirkman-subdesigns
    loc: "1절 Introduction, p.1"
    checked: original
    note: "점의 집합과 원소가 세 개인 부분집합의 모임으로 정의한다. 출처는 위수 1 도 허락하고, 이 항목은 v ≥ 3 으로 둔다. (3)의 필요조건을 간단한 세기로 얻는다고 적고, (2)의 블록의 개수 v(v − 1)/6 도 적는다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, p.6; Example 1.1, p.7"
    checked: original
    note: "슈타이너가 1853년에 낸 문제와 그보다 앞선 연구에 관한 이야기의 근거이다. p.6 은 t = 2, k = 3 인 슈타이너 설계로 STS(v) 를 정의한다. Example 1.1 의 일곱 블록에서 번호를 1씩 줄이면 '점이 일곱 개일 때'의 일곱 블록과 같다."
  - ref: havlicek-lenz-small-witt-design
    loc: "1절 Introduction, p.1"
    checked: original
    note: "슈타이너의 1853년 문제를 S(2, 3, v) 를 묻는 것으로 읽고, 커크먼이 1847년에 이미 v 를 6으로 나눈 나머지가 1이나 3인 것이 필요하고 충분하다는 것을 증명했다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합 $X$가 유한집합일 때 $\mathscr{P}_3(X)$는 원소가 $3$개인 $X$의 부분집합 전체의 집합이다([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]). 유한집합 $T$로 첨수가 붙은 부분집합의 족과 $2$-$(v, k, \lambda)$ 설계는 [[block-design|블록 설계]]의 것이고, 슈타이너계 $S(t, k, v)$는 [[t-design|t-설계]]의 것이다. $\equiv$는 [[congruence-modulo-n|합동]]이다.

**슈타이너 삼중계.** $v \ge 3$이 정수이고 $X$가 유한집합이며 $\mathcal{L} \subseteq \mathscr{P}_3(X)$라 하자. $(X, \mathcal{L})$이 **위수 $v$인 슈타이너 삼중계**(Steiner triple system of order $v$)인 것은 정확히 $|X| = v$이고, 서로 다른 $x, y \in X$마다 $x \in L$이고 $y \in L$인 $L \in \mathcal{L}$이 정확히 하나 있을 때이다. 이것을 짧게 $\operatorname{STS}(v)$라 한다. $X$의 원소를 **점**, $\mathcal{L}$의 원소를 **블록**이라 한다. $v = 1$, $v = 2$에는 이 말을 쓰지 않는다.

다음이 성립한다.

1. (블록 설계와의 관계)
   - (i) $v = 3$이고 $|X| = 3$이면 $(X, \mathcal{L})$이 $\operatorname{STS}(3)$인 것은 정확히 $\mathcal{L} = \{X\}$일 때이다. 블록 설계는 $v > k$를 요구하므로 이것은 $2$-$(3, 3, 1)$ 설계라 부르지 않는다.
   - (ii) $v \ge 4$이고 $\mathcal{L} \subseteq \mathscr{P}_3(X)$이면, $(X, \mathcal{L})$이 $\operatorname{STS}(v)$인 것, $2$-$(v, 3, 1)$ 설계인 것, 슈타이너계 $S(2, 3, v)$인 것은 서로 같다.
2. (개수) $(X, \mathcal{L})$이 $\operatorname{STS}(v)$이면 $v$는 홀수이고, 한 점을 담은 블록은 어느 점에서나 $\frac{v - 1}{2}$개이며, $|\mathcal{L}| = \frac{v(v - 1)}{6}$이다.
3. (위수의 조건) $\operatorname{STS}(v)$가 있으면 $v \equiv 1 \pmod 6$이거나 $v \equiv 3 \pmod 6$이다.
4. (판정) $v \ge 3$이고 $|X| = v$이며, $T$가 유한집합이고 $(B_t)_{t \in T}$가 $X$의 부분집합의 족이라 하자. 다음 세 조건이 성립한다고 하자.
   - (가) 모든 $t \in T$에서 $|B_t| = 3$이다.
   - (나) 서로 다른 $x, y \in X$마다 $x \in B_t$이고 $y \in B_t$인 $t \in T$가 적어도 하나 있다.
   - (다) $6\,|T| \le v(v - 1)$이다.

   그러면 $t \ne t'$일 때 $B_t \ne B_{t'}$이고, $(X, \{B_t : t \in T\})$는 $\operatorname{STS}(v)$이다.
5. (이름 바꾸기) $(X, \mathcal{L})$이 $\operatorname{STS}(v)$이고 $\varphi : X \to X'$이 [[injective-surjective-bijective|전단사]]이면 $(X', \{\varphi(L) : L \in \mathcal{L}\})$도 $\operatorname{STS}(v)$이다.
:::

:::english
For a finite set $X$, $\mathscr{P}_3(X)$ is the set of all subsets of $X$ with $3$ elements. Families of subsets indexed by a finite set $T$ and $2$-$(v, k, \lambda)$ designs are those of the item on block designs, and Steiner systems $S(t, k, v)$ are those of the item on $t$-designs. The symbol $\equiv$ denotes congruence.

**Steiner triple system.** Let $v \ge 3$ be an integer, $X$ a finite set, and $\mathcal{L} \subseteq \mathscr{P}_3(X)$. The pair $(X, \mathcal{L})$ is a **Steiner triple system of order $v$** if and only if $|X| = v$ and, for any distinct $x, y \in X$, there is exactly one $L \in \mathcal{L}$ with $x \in L$ and $y \in L$. We abbreviate this as $\operatorname{STS}(v)$. The elements of $X$ are called **points** and the elements of $\mathcal{L}$ **blocks**. The term is not used for $v = 1$ or $v = 2$.

The following hold.

1. (Relation to block designs)
   - (i) If $v = 3$ and $|X| = 3$, then $(X, \mathcal{L})$ is an $\operatorname{STS}(3)$ if and only if $\mathcal{L} = \{X\}$. Since block designs require $v > k$, this is not called a $2$-$(3, 3, 1)$ design.
   - (ii) If $v \ge 4$ and $\mathcal{L} \subseteq \mathscr{P}_3(X)$, then the following are the same: $(X, \mathcal{L})$ is an $\operatorname{STS}(v)$, it is a $2$-$(v, 3, 1)$ design, it is a Steiner system $S(2, 3, v)$.
2. (Counts) If $(X, \mathcal{L})$ is an $\operatorname{STS}(v)$, then $v$ is odd, every point lies in exactly $\frac{v - 1}{2}$ blocks, and $|\mathcal{L}| = \frac{v(v - 1)}{6}$.
3. (Condition on the order) If an $\operatorname{STS}(v)$ exists, then $v \equiv 1 \pmod 6$ or $v \equiv 3 \pmod 6$.
4. (A criterion) Let $v \ge 3$ and $|X| = v$, let $T$ be a finite set and let $(B_t)_{t \in T}$ be a family of subsets of $X$. Suppose that the following three conditions hold.
   - (a) $|B_t| = 3$ for every $t \in T$.
   - (b) For any distinct $x, y \in X$ there is at least one $t \in T$ with $x \in B_t$ and $y \in B_t$.
   - (c) $6\,|T| \le v(v - 1)$.

   Then $B_t \ne B_{t'}$ whenever $t \ne t'$, and $(X, \{B_t : t \in T\})$ is an $\operatorname{STS}(v)$.
5. (Renaming) If $(X, \mathcal{L})$ is an $\operatorname{STS}(v)$ and $\varphi : X \to X'$ is a bijection, then $(X', \{\varphi(L) : L \in \mathcal{L}\})$ is also an $\operatorname{STS}(v)$.
:::

## 직관

동아리 회원이 세 명씩 모여 차를 마시기로 했습니다. 어느 두 회원도 꼭 한 번은 같은 자리에 앉고, 두 번은 앉지 않게 하려고 합니다. 이런 모임의 목록이 슈타이너 삼중계입니다. 회원이 점이고 한 번의 모임이 블록입니다.

한 회원의 눈으로 보면 조건은 이렇습니다. 모임에 나갈 때마다 다른 회원을 두 명씩 만나고, 끝까지 나가면 나머지 회원을 한 번씩 모두 만납니다. 그래서 나머지 회원의 수 $v - 1$은 짝수입니다. 전체를 세면 만나야 할 쌍이 $\frac{v(v-1)}{2}$개이고 모임 하나가 쌍을 $3$개씩 처리하므로, 쌍의 수는 $3$의 배수입니다. (3)은 이 두 조건을 합친 것입니다.

(4)는 뒤에서 삼중계를 만들 때 쓰는 판정입니다. 모임의 수가 필요한 만큼을 넘지 않는데 모든 쌍이 한 번은 만났다면, 두 번 만난 쌍은 있을 수 없습니다. 두 번 만난 쌍이 있으면 그만큼 자리가 모자라 만나지 못한 쌍이 생기기 때문입니다. 그래서 "정확히 한 번"을 확인하는 대신 "적어도 한 번"과 모임의 수만 확인하면 됩니다.

## 증명

:::idea
(2)와 (4)는 서로 다른 두 점의 순서쌍과 그 둘을 담은 블록의 짝을 두 가지로 센다. 블록 하나에는 서로 다른 두 점의 순서쌍이 $6$개 들어 있다.
:::

:::hint
점 $x$를 고정하고, $x$가 아닌 점 $y$와 $x$, $y$를 모두 담은 블록의 짝을 세어 보십시오.
:::

:::hint
(3)에서 $v$가 홀수이면 $v$를 $6$으로 나눈 나머지는 $1$, $3$, $5$ 가운데 하나입니다. $5$이면 $v(v - 1)$을 $6$으로 나눈 나머지는 얼마입니까?
:::

:::proof
$|X| = v$일 때 $P = \{(x, y) \in X \times X : x \ne y\}$로 두자. $x$마다 $(x, y) \in P$인 $y$는 $X - \{x\}$의 원소이고 $v - 1$개이므로, [[double-counting|두 가지로 세기]]의 (4)에 의해 $|P| = v(v - 1)$이다. 같은 까닭으로 원소가 $3$개인 집합에서 서로 다른 두 원소의 순서쌍은 $6$개이다.

**(1).** (i) $X$의 부분집합 가운데 원소가 $3$개인 것은 $X$뿐이므로 $\mathcal{L}$은 $\emptyset$이거나 $\{X\}$이다. $X$에는 서로 다른 두 점이 있으므로 $\emptyset$은 조건을 만족하지 않고 $\{X\}$는 만족한다. (ii) $v \ge 4$이면 $v > 3 \ge 2$이고, 블록 설계의 (7)에 의해 $(X, \mathcal{L})$이 $2$-$(v, 3, 1)$ 설계라는 것은 $|X| = v$, 모든 $L \in \mathcal{L}$에서 $|L| = 3$, 서로 다른 두 점을 모두 담은 $L \in \mathcal{L}$이 하나라는 것이다. 이것이 $\operatorname{STS}(v)$의 정의이다. t-설계의 (1)에 의해 이것은 $S(2, 3, v)$와 같다.

**(2).** $x \in X$를 고정하고 $\mathcal{L}_x = \{L \in \mathcal{L} : x \in L\}$이라 하자. $y \in X - \{x\}$와 $L \in \mathcal{L}_x$의 쌍 $(y, L)$ 가운데 $y \in L$인 것을 센다. $y$마다 $L$은 하나이고, $L$마다 $y$는 $L - \{x\}$의 원소이므로 두 개이다. 두 가지로 세기의 (5)에 의해 $v - 1 = 2\,|\mathcal{L}_x|$이다. 따라서 $v$는 홀수이고 $|\mathcal{L}_x| = \frac{v - 1}{2}$이다. 다음으로 $((x, y), L) \in P \times \mathcal{L}$ 가운데 $x, y \in L$인 것을 센다. $(x, y)$마다 $L$은 하나이고 $L$마다 $(x, y)$는 $6$개이므로, 같은 (5)에 의해 $v(v - 1) = 6\,|\mathcal{L}|$이다.

**(3).** (2)에 의해 $v$는 홀수이고 $6 \mid v(v - 1)$이다. [[division-theorem|나눗셈 정리]]에 의해 $v = 6a + s$, $0 \le s \le 5$인 정수 $a$, $s$가 있고, $v$가 홀수이므로 $s$는 $1$, $3$, $5$ 가운데 하나이다. $s = 5$이면
$$
\begin{aligned}
v(v - 1) &= (6a + 5)(6a + 4) \\
&= 6(6a^2 + 9a + 3) + 2
\end{aligned}
$$
이므로 $6 \mid v(v - 1)$에 어긋난다. 따라서 $s = 1$이거나 $s = 3$이다.

**(4).** $(x, y) \in P$에 대하여 $x, y \in B_t$인 $t \in T$의 개수를 $n(x, y)$라 하자. $((x, y), t) \in P \times T$ 가운데 $x, y \in B_t$인 것을 두 가지로 세면, (가)에 의해 $t$마다 $(x, y)$가 $6$개이므로 두 가지로 세기의 (3)에 의해
$$
\sum_{(x, y) \in P} n(x, y) = 6\,|T|
$$
이다. (다)에 의해 오른쪽은 $v(v - 1) = |P|$ 이하이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해
$$
\begin{aligned}
&\sum_{(x, y) \in P} \bigl(n(x, y) - 1\bigr) \\
&\quad = 6\,|T| - |P| \le 0
\end{aligned}
$$
이고, (나)에 의해 왼쪽의 항은 모두 $0$ 이상이다. 항 하나가 $1$ 이상이면 같은 항목의 (5)의 (iii)에 의해 합이 $1$ 이상이 되므로 모든 $(x, y) \in P$에서 $n(x, y) = 1$이다.

$B_t = B_{t'}$이면 (가)에 의해 $B_t$에 서로 다른 두 점 $x$, $y$가 있고, $x, y \in B_t$이고 $x, y \in B_{t'}$이므로 $n(x, y) = 1$에서 $t = t'$이다. 그러므로 서로 다른 $x$, $y$를 모두 담은 $\{B_t : t \in T\}$의 원소도 정확히 하나이다. 원소가 $3$개인 부분집합의 집합이므로 $\operatorname{STS}(v)$이다.

**(5).** $\varphi$가 전단사이므로 $|X'| = v$, $|\varphi(L)| = 3$이고, $x', y' \in X'$이 서로 다르면 $x' = \varphi(x)$, $y' = \varphi(y)$인 $x \ne y$가 하나씩 있다. $x', y' \in \varphi(L)$인 것은 $x, y \in L$인 것과 같고, $\varphi(L)$은 $L$을 정하므로 그런 블록은 정확히 하나이다.
:::

## 예시와 반례

:::example[점이 일곱 개일 때]
점을 $0$부터 $6$까지의 정수로 두고, $i = 0, 1, \dots, 6$마다 $i$, $i + 1$, $i + 3$을 $7$로 나눈 나머지로 블록을 만듭니다.
$$
\begin{aligned}
&\{0, 1, 3\},\ \{1, 2, 4\},\ \{2, 3, 5\}, \\
&\{3, 4, 6\},\ \{4, 5, 0\},\ \{5, 6, 1\}, \\
&\{6, 0, 2\}
\end{aligned}
$$
블록은 $7 = \frac{7 \cdot 6}{6}$개이므로 (4)에 의해 두 점마다 블록이 있는지만 보면 됩니다. 블록 하나에서 두 점의 차를 $7$로 나눈 나머지는 $1$, $2$, $3$과 그 부호를 바꾼 $6$, $5$, $4$입니다. $0$이 아닌 나머지가 모두 나오고 블록을 한 칸씩 옮긴 것도 모두 있으므로, 어느 두 점도 함께 든 블록이 있습니다. (1)과 블록 설계의 (8)에 의해 이 삼중계는 [[finite-projective-plane|위수 2인 유한 사영평면]]이기도 합니다. 이 평면을 파노 평면이라 부릅니다.
:::

:::counterexample[점이 다섯 개나 여섯 개일 때]
$v = 6$이면 한 점이 나머지 다섯 점을 둘씩 묶어 만나야 하므로 안 됩니다. $v = 5$이면 한 점에서는 문제가 없습니다. 나머지 네 점을 두 블록에서 만나면 됩니다. 그런데 블록의 개수가 $\frac{5 \cdot 4}{6}$이어야 하고 이것은 정수가 아닙니다. $v$가 홀수라는 조건만으로는 충분하지 않습니다.
:::

:::counterexample[블록의 개수를 세지 않으면]
점이 네 개인 집합에서 원소가 $3$개인 부분집합 네 개를 모두 블록으로 잡으면 서로 다른 두 점마다 함께 든 블록이 있습니다. 그러나 두 점마다 그런 블록이 두 개씩이므로 슈타이너 삼중계가 아닙니다. (4)의 (다)는 $6 \cdot 4 \le 4 \cdot 3$이라는 것이 되어 성립하지 않습니다. (다)를 뺄 수 없습니다.
:::

## 역사와 맥락

Huber 의 글에 따르면 이 삼중계가 언제 있는지는 기하학자 야코프 슈타이너(Jakob Steiner)가 1853년에 낸 문제입니다. 같은 글은 그보다 앞서 플뤼커(J. Plücker), 울하우스(W. S. B. Woolhouse), 그리고 누구보다 커크먼(T. P. Kirkman)의 연구가 있었다고 적습니다.

## 확인 질문

:::check[$\operatorname{STS}(13)$에서 한 점을 담은 블록과 블록 전체는 몇 개입니까?]
(2)에 의해 한 점을 담은 블록은 $\frac{13 - 1}{2} = 6$개이고 블록 전체는 $\frac{13 \cdot 12}{6} = 26$개입니다.
:::

:::check[$\operatorname{STS}(v)$에서 서로 만나지 않는 두 블록이 있으려면 $v$는 얼마 이상이어야 합니까?]
$v \ge 9$이어야 합니다. 만나지 않는 두 블록이 있으면 $v \ge 6$이므로 (3)에 의해 $v = 7$이거나 $v \ge 9$입니다. 블록 $L$에 들지 않은 점 $x$를 잡으면, $x$와 $L$의 세 점을 잇는 블록 셋은 서로 다릅니다. 둘이 같다면 그 블록과 $L$이 두 점을 함께 담기 때문입니다. $v = 7$이면 $x$를 담은 블록은 셋뿐이므로 $x$를 담은 블록은 모두 $L$과 만납니다. 따라서 $v = 7$에서는 어느 두 블록도 만납니다.
:::
