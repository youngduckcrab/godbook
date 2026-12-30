---
title: 누적 위계의 유한 단계
title_en: "Finite Stages of the Cumulative Hierarchy"
aliases: [유한 단계, V_n, 공집합에서 멱집합을 되풀이한 집합, finite stages, iterated power sets of the empty set]
kind: theorem
field: logic-foundations
msc: ["03E30", "03E10"]
level: undergrad
proof: full
summary: "공집합에서 멱집합을 n 번 되풀이한 집합 Vₙ 을 정수 n 마다 하나씩 만들고, 이것이 원소를 유한 개 갖는 추이적 집합으로 차례로 커진다는 것, 원소의 개수, 원소가 n 개보다 적은 폰 노이만 서수만 들어 있다는 것, 높이가 n 보다 작은 것이 모여 있다는 것을 증명한다."
requires: [recursion-theorem, set, subset, power-set, function, set-operations, relation, finite-set, number-of-elements-is-unique, number-of-functions, subset-of-finite-set, adding-or-removing-an-element, mathematical-induction, family-of-sets, well-ordered-set, chain-and-initial-segment, comparison-of-well-ordered-sets, order-type-in-a-hartogs-set, nested-hartogs-sets, finite-ordinals-and-omega, well-founded-relation, height-function-of-a-well-founded-relation, von-neumann-ordinals, cumulative-hierarchy-in-a-transitive-set]
sources:
  - ref: open-logic-project-text
    loc: "Basic Properties of Stages, Valphabasicprops, Valphanotref, content/set-theory/spine/stagesbasics.tex:13–69; Rank, valphalowerrank, ordsetrankalpha, content/set-theory/spine/rank.tex:28–39, 90–110; Infinity, content/set-theory/z/infinity-again.tex:14–26; The Cumulative-Iterative Approach, content/set-theory/story/cumulative-approach.tex:21–36"
    checked: original
    note: "출처는 모든 서수에 대한 단계를 말하고, 이 항목은 0 이상인 정수 n 에 대한 단계만 하나씩 만든다. 폰 노이만 서수에 관한 (4)는 ordsetrankalpha 와 valphalowerrank 를 이은 것에 대응한다. infinity-again 은 처음 다섯 폰 노이만 서수를 적고 n 이라 이름 붙인 것이 원소를 n 개 가지며 직관적으로 n 번째 단계에 만들어진다고 말한다. cumulative-approach 는 단계 0, 1, 2, 3 에서 쓸 수 있는 집합이 0, 1, 2, 4 개라고 세며, 이것이 (3)의 처음 네 값이다. 확인 문제 '$V_n \\in V_n$인 $n$이 있는가?'는 Valphanotref 와 같은 대상이다."
  - ref: mathlib4-set-theory
    loc: "vonNeumann_zero, vonNeumann_add_one, toZFSet_subset_vonNeumann, card_vonNeumann, SetTheory/ZFC/VonNeumann.lean:117, 121, 131, 138"
    checked: original
    note: "V_0 과 V_{o+1} 의 식, 서수 o 를 집합으로 본 것이 V_o 의 부분집합이라는 것, 단계의 크기를 증명한 곳이다. 이 항목의 (3)은 유한한 경우의 개수를 직접 센 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
멱집합 $\mathscr{P}(A)$는 [[power-set|멱집합]], 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 추이적 집합, 소속 관계 $\in_a$, 원소를 $k$개 갖는 폰 노이만 서수 $\nu_k$는 [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 것이고, 높이는 [[height-function-of-a-well-founded-relation|정초 관계의 높이]]의 것이며, 유한 서수 $k_X$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. $2^k$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]에서 쓰는 정수의 거듭제곱이고 $2^0 = 1$이다.

$n \ge 0$이 정수일 때 다음이 성립한다.

1. (유한 단계) 정의역이 $\{0, 1, \dots, n\}$이고 $s(0) = \emptyset$이며 $0 \le k < n$인 모든 정수 $k$에서 $s(k + 1) = \mathscr{P}(s(k))$인 함수 $s$가 정확히 하나 있다. 이것을 $s_n$으로 쓰면 $0 \le m \le n$일 때 $s_n(m) = s_m(m)$이다.

이 (1)에 의해 $V_n = s_n(n)$으로 정하면 $V_0 = \emptyset$이고 모든 정수 $n \ge 0$에서 $V_{n+1} = \mathscr{P}(V_n)$이다. $V_n$은 정수 $n$ 하나를 정할 때마다 정해지는 집합이고, 모든 $n$에 $V_n$을 대응시키는 함수나 $V_n$을 모두 모은 집합은 말하지 않는다. $m, n \ge 0$이 정수일 때 다음이 성립한다.

2. (커지는 추이적 집합) $V_n$은 추이적 집합이고 $\in_{V_n}$은 정초이다. $m \le n$이면 $V_m \subseteq V_n$이고, $m < n$이면 $V_m \in V_n$이다.
3. (원소의 개수) $V_n$은 유한집합이고 $|V_{n+1}| = 2^{|V_n|}$이다. $|V_0|$, $|V_1|$, $|V_2|$, $|V_3|$, $|V_4|$, $|V_5|$는 차례로 $0$, $1$, $2$, $4$, $16$, $65536$이다.
4. (폰 노이만 서수) $V_n$의 원소인 폰 노이만 서수는 정확히 $\nu_0, \dots, \nu_{n-1}$이다. 곧 폰 노이만 서수 $a$가 $V_n$의 원소인 것은 정확히 $a$가 유한집합이고 $|a| < n$일 때이다. $n = 0$이면 하나도 없다.
5. (높이) $n \le m$이고 $x \in V_m$이며 $\rho$가 $(V_m, \in_{V_m})$의 높이 함수라 하자. $x \in V_n$인 것은 정확히 $0 \le k < n$이고 $\rho(x) = k_{\mathscr{P}(V_m)}$인 정수 $k$가 있을 때이다.
:::

:::english
Let $n \ge 0$ be an integer.

1. There is exactly one function $s$ with domain $\{0, 1, \dots, n\}$ such that $s(0) = \emptyset$ and $s(k + 1) = \mathscr{P}(s(k))$ for $0 \le k < n$. Writing $s_n$ for it, $s_n(m) = s_m(m)$ for $0 \le m \le n$.

Put $V_n = s_n(n)$, so that $V_0 = \emptyset$ and $V_{n+1} = \mathscr{P}(V_n)$ for every $n \ge 0$. The set $V_n$ is defined for one integer $n$ at a time; no function sending every $n$ to $V_n$ and no set collecting all $V_n$ is asserted to exist. For integers $m, n \ge 0$:

2. $V_n$ is transitive and $\in_{V_n}$ is well-founded. If $m \le n$, then $V_m \subseteq V_n$, and if $m < n$, then $V_m \in V_n$.
3. $V_n$ is finite and $|V_{n+1}| = 2^{|V_n|}$. The numbers $|V_0|, \dots, |V_5|$ are $0, 1, 2, 4, 16, 65536$.
4. The von Neumann ordinals in $V_n$ are exactly $\nu_0, \dots, \nu_{n-1}$.
5. Let $n \le m$, $x \in V_m$ and let $\rho$ be the rank function of $(V_m, \in_{V_m})$. Then $x \in V_n$ if and only if $\rho(x) = k_{\mathscr{P}(V_m)}$ for some integer $k$ with $0 \le k < n$.
:::

## 직관

[[cumulative-hierarchy-in-a-transitive-set|추이적 집합 안의 누적 위계]]는 추이적 집합 $M$을 먼저 정해 놓고 그 안에서 단계를 만들었습니다. 유한한 단계는 $M$ 없이도 만들 수 있습니다. $\emptyset$에서 시작해 멱집합을 $n$번 잡으면 되기 때문입니다.

$$
\begin{aligned}
V_1 &= \{\emptyset\}, \\
V_2 &= \{\emptyset, \{\emptyset\}\}, \\
V_3 &= \{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}, \{\emptyset, \{\emptyset\}\}\}
\end{aligned}
$$

$V_4$의 원소는 $V_3$의 부분집합 $16$개이고, $V_5$의 원소는 $V_4$의 부분집합 $65536$개입니다. $V_6$의 원소의 개수 $2^{65536}$은 십진법으로 $19729$자리 수입니다. 그래도 $V_n$은 모두 유한집합입니다.

말하지 않는 것도 있습니다. "$V_0, V_1, V_2, \dots$를 모두 모은 집합"은 $n$마다 $V_n$이 있다는 것만으로는 나오지 않습니다. [[recursion-theorem|재귀 정리]]로 수열을 만들려면 값이 들 집합을 먼저 정해야 하는데, $V_n$들을 모두 원소로 갖는 집합이 주어져 있지 않습니다. 치환 공리가 있으면 그런 집합이 생깁니다. 이 항목은 정해진 $n$까지의 유한한 열만 귀납법으로 하나씩 만듭니다.

(4)는 폰 노이만 서수 $\nu_n$이 정확히 $V_{n+1}$에서 처음 나타난다는 뜻입니다. (5)는 어떤 집합이 $V_n$에 드는지를 그 집합의 높이만 보고 알 수 있다는 뜻입니다.

## 증명

:::idea
(1)은 $n$까지의 열에 순서쌍 하나를 더하는 귀납법입니다. (2)–(4)는 $V_{n+1} = \mathscr{P}(V_n)$에서 귀납법으로 나옵니다. (5)는 $V_0, \dots, V_m$이 $V_m$ 안의 누적 위계의 단계와 같다는 것을 봅니다.
:::

:::proof
귀납법은 모두 [[mathematical-induction|수학적 귀납법]]이다. "추이 (n)"은 [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 번호, "위계 (n)"은 [[cumulative-hierarchy-in-a-transitive-set|추이적 집합 안의 누적 위계]]의 번호이다.

**1의 증명.** *하나뿐이다.* $s$와 $s'$이 $n$에 대한 조건을 만족하면 $s(0) = \emptyset = s'(0)$이고, $k < n$이고 $s(k) = s'(k)$이면 $s(k + 1) = \mathscr{P}(s(k)) = s'(k + 1)$이다. 귀납법에 의해 $0 \le k \le n$인 모든 $k$에서 $s(k) = s'(k)$이고 $s = s'$이다.

*있다.* $n = 0$이면 $\{(0, \emptyset)\}$이다. $s_n$이 있으면 $s_n \cup \{(n + 1, \mathscr{P}(s_n(n)))\}$은 정의역이 $\{0, \dots, n + 1\}$인 함수이고 $n + 1$에 대한 조건을 만족한다. 공역은 $s_n$의 공역에 원소 $\mathscr{P}(s_n(n))$ 하나를 더한 집합이다.

$m \le n$이면 $s_n$을 $\{0, \dots, m\}$으로 제한한 것이 $m$에 대한 조건을 만족하므로 $s_m$과 같고, $s_n(m) = s_m(m)$이다. 따라서 $V_{n+1} = s_{n+1}(n + 1) = \mathscr{P}(s_{n+1}(n)) = \mathscr{P}(V_n)$이다.

**2의 증명.** $V_0 = \emptyset$은 추이적 집합이고, $V_n$이 추이적 집합이면 추이 (1)의 (ii)에 의해 $V_{n+1} = \mathscr{P}(V_n)$도 그렇다. $V_n$의 원소는 모두 $V_n$의 부분집합이므로 $V_n \subseteq \mathscr{P}(V_n) = V_{n+1}$이다. $n$에 대한 귀납법에 의해 $m \le n$이면 $V_m \subseteq V_n$이다. $m < n$이면 $V_m \in \mathscr{P}(V_m) = V_{m+1} \subseteq V_n$이다.

*단계.* $M = V_n$, $W = \{0, 1, \dots, n\}$이라 하고 $W$에 정수의 순서를 주자. $W$는 유한한 전순서집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 정렬집합이다. $k \in W$를 $V_k$로 보내는 함수, 곧 $s_n$이 위계 (1)의 $v$와 같음을 보이자. $k \in W$이고 $x \in M$이라 하자. $x \in V_k$이면 $k \ge 1$이고 $x \subseteq V_{k-1}$이다. 거꾸로 $j < k$이고 $x \subseteq V_j$이면 $x \in V_{j+1} \subseteq V_k$이다. 따라서

$$
\begin{aligned}
V_k = \{&x \in M : x \subseteq V_j \\
&\text{인 } j \in W_{< k} \text{가 있다}\}
\end{aligned}
$$

이고, 위계 (1)의 유일성에 의해 모든 $k \in W$에서 $v(k) = V_k$이다. 이 단계들의 합집합은 $V_n$이므로 위계 (3)에 의해 $\in_{V_n}$은 정초이다.

**3의 증명.** $V_0 = \emptyset$은 유한집합이고 $|V_0| = 0$이다. $V_n$이 유한집합이면 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $V_{n+1}$은 유한집합이고 $|V_{n+1}| = 2^{|V_n|}$이다. $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^4 = 16$, $2^{16} = 65536$이다.

**4의 증명.** *$\nu_n \in V_{n+1}$이다.* $n$에 대한 귀납법으로 $\nu_n \subseteq V_n$을 보이면 된다. $\nu_0 = \emptyset$이면 분명하다. $\nu_n \subseteq V_n$이면 $\nu_n \in V_{n+1}$이고 $\nu_n \subseteq V_n \subseteq V_{n+1}$이므로 $\nu_{n+1} = \nu_n \cup \{\nu_n\} \subseteq V_{n+1}$이다. 따라서 $k < n$이면 $\nu_k \in V_{k+1} \subseteq V_n$이다.

*$\nu_n \notin V_n$이다.* $V_0 = \emptyset$이므로 $n = 0$이면 맞다. $\nu_{n+1} \in V_{n+1}$이면 $\nu_{n+1} \subseteq V_n$이고 $\nu_n \in \nu_{n+1}$이므로 $\nu_n \in V_n$이다. 따라서 $\nu_n \notin V_n$이면 $\nu_{n+1} \notin V_{n+1}$이다. $k > n$이고 $\nu_k \in V_n$이면 추이 (6)에 의해 $\nu_n \in \nu_k$이고 $V_n$이 추이적 집합이므로 $\nu_n \in V_n$이 되어 모순이다. 그러므로 $k \ge n$이면 $\nu_k \notin V_n$이다.

$V_n$의 원소는 $n \ge 1$일 때 유한집합 $V_{n-1}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다. 따라서 $V_n$의 원소인 폰 노이만 서수는 추이 (6)에 의해 어떤 $\nu_k$이고, 위의 두 결과에 의해 $k < n$이다.

**5의 증명.** $W = \{0, \dots, m\}$으로 둔 2의 증명의 *단계*에 의해 $V_n$은 $W$를 따라 만든 $V_m$의 누적 위계의 단계 $v(n)$이다. $H = H(\mathscr{P}(V_m))$이라 하면 위계 (4)의 (i)에 의해 $x \in V_n$인 것은 정확히 $H_{\prec \rho(x)}$가 $W_{< n} = \{0, \dots, n - 1\}$보다 짧을 때이다. 이것은 $H_{\prec \rho(x)}$가 $0 \le k < n$인 어떤 $k$에 대한 $\{0, \dots, k - 1\}$과 순서동형이라는 것이다. $\{0, \dots, k - 1\}$은 원소를 $k$개 갖고, 원소를 $k$개 갖는 정렬집합은 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (5)에 의해 모두 서로 순서동형이므로, 이것은 $H_{\prec \rho(x)}$가 $0 \le k < n$인 어떤 $k$에 대하여 원소를 $k$개 갖는다는 것과 같다. [[finite-ordinals-and-omega|유한 서수와 ω]]의 (1)에 의해 $H_{\prec \rho(x)}$가 원소를 $k$개 갖는 것은 정확히 $\rho(x) = k_{\mathscr{P}(V_m)}$일 때이다.
:::

## 예시와 반례

:::example[셋째 단계의 원소와 높이]
$V_3$의 원소 넷의 높이를 (5)로 읽어 봅시다. $m = 3$입니다. $\emptyset$은 $V_1$의 원소이므로 높이는 $0$입니다. $\{\emptyset\}$은 $V_2$의 원소이고 $V_1$의 원소가 아니므로 높이는 $1$에 해당하는 유한 서수입니다. $\{\{\emptyset\}\}$과 $\{\emptyset, \{\emptyset\}\}$은 $V_2$의 원소가 아니므로 높이는 둘 다 $2$에 해당합니다. 폰 노이만 서수는 $\nu_0 = \emptyset$, $\nu_1 = \{\emptyset\}$, $\nu_2 = \{\emptyset, \{\emptyset\}\}$의 세 개입니다.
:::

:::example[원소의 개수와 높이는 다르다]
$V_3 \in V_4$이고 $V_3 \notin V_3$입니다. $V_3$의 원소는 $4$개이지만, $V_4$ 안에서 $V_3$의 높이는 $3$에 해당하는 유한 서수입니다. $\{\nu_3\}$은 원소가 하나이지만 $\nu_3 \notin V_3$이므로 $\{\nu_3\} \notin V_4$이고, $V_5$에서 높이는 $4$에 해당합니다. 높이는 원소의 개수가 아니라 괄호가 겹친 깊이를 잽니다.
:::

:::counterexample[단계가 아닌 유한한 추이적 집합]
$M = \{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}\}$은 원소가 $3$개인 추이적 집합이지만 어떤 $V_n$과도 같지 않습니다. (3)의 개수 $0, 1, 2, 4, \dots$에 $3$이 없습니다. $M \subseteq V_3$이고, $M$ 안의 누적 위계의 넷째 단계가 $M$입니다. $V_n$은 앞 단계의 부분집합을 하나도 빼지 않고 모은 것입니다.
:::

## 확인 질문

:::check[$x, y \in V_n$이면 $\{x, y\}$는 어느 단계에 있는가?]
$\{x, y\} \subseteq V_n$이므로 $\{x, y\} \in V_{n+1}$입니다. $V_n$에는 들지 않을 수 있습니다. $n = 1$이고 $x = y = \emptyset$이면 $\{\emptyset\} \notin V_1$입니다.
:::

:::check[$x \in V_n$이고 $y \subseteq x$이면 $y \in V_n$인가?]
그렇습니다. $V_n$에 원소가 있으므로 $n \ge 1$이고 $x \subseteq V_{n-1}$입니다. $y \subseteq x \subseteq V_{n-1}$이므로 $y \in V_n$입니다.
:::

:::check[$V_n \in V_n$인 $n$이 있는가?]
없습니다. (2)에 의해 $\in_{V_{n+1}}$은 정초이고 $V_n \in V_{n+1}$이므로, [[well-founded-relation|정초 관계]]의 (3)의 (i)에 의해 $V_n \in V_n$일 수 없습니다.
:::
