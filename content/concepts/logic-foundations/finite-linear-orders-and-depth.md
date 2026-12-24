---
title: 유한한 순서와 양화사 깊이
title_en: Finite linear orders and quantifier depth
aliases: [유한 전순서의 게임, 짝수 개인 유한 순서, finite linear orders, games on finite orders, even length orders]
kind: theorem
field: logic-foundations
msc: ["03C13", "03C07"]
level: undergrad
summary: 원소가 m 개와 m′ 개인 두 유한한 순서는 m 과 m′ 이 같거나 둘 다 2ⁿ − 1 이상일 때, 그리고 그때에만 깊이가 n 이하인 문장으로 구별되지 않는다. 몇 개의 원소를 이미 짝지었을 때는 그 사이사이에 있는 원소의 개수로 같은 말을 한다. 이것으로 유한한 순서에서 문장 하나로 말할 수 있는 개수의 조건을 모두 찾고, 원소가 짝수 개라는 것이 거기 들지 않음을 보인다.
requires: [partial-order, orders-and-graphs-as-structures, quantifier-depth, ehrenfeucht-fraisse-game, finite-set, prime-power-divisors, mathematical-induction, well-ordered-set, partial-isomorphism, ehrenfeucht-fraisse-theorem]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Partial Isomorphisms 절, I_n 의 Definition 과 Corollary cor:b-n-f, content/model-theory/basics/partial-iso.tex:143–158, 215–221"
    checked: original
    note: "이 항목이 쓰는 재귀적 정의와, 언어가 유한할 때 그것이 ≡_n 과 같다는 결과가 여기 있다. 이 항목은 이것을 유한한 순서에 쓴다."
  - ref: pikhurko-verbitsky-logical-complexity
    loc: "1.1절, 식 (4)와 그 다음 문단, p.4; 1.4절 Other structures, p.8; 3절, Lemma 3.2 와 그 증명, pp.12–13, 경로 P_n 에 관한 문단, p.14"
    checked: original
    note: "출처는 그래프의 거리를 가운데 꼭짓점으로 나누어 깊이를 log₂ 로 줄이고, 첫째가 가운데 꼭짓점을 골라 두 거리의 차이를 log₂ 판 만에 드러낸다. (2)의 역방향에서 구간을 가운데쯤에서 자르는 것이 순서에서의 같은 생각이다. p.14 는 꼭짓점이 n 개와 n + 1 개인 경로를 ⌊log n⌋ − 1 판까지 둘째가 버틴다고 적고 자세한 것은 다른 책을 가리킨다. 이 항목은 경로가 아니라 순서를 다루며 정확한 문턱을 준다. p.8 은 선형순서에서 정의에 드는 깊이 같은 값을 연구한 문헌으로 Grohe 와 Schweikardt 의 논문을 가리킨다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
전순서집합, 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]]의 것이고, 순서의 언어 $L_<$와 전순서집합을 $L_<$-구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이다. 양화사 깊이 $\operatorname{qr}$과 $\equiv_n$은 [[quantifier-depth|양화사 깊이]]의 것이고, $\operatorname{EF}_n$은 [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 것이다. 유한집합과 "원소를 $m$개 갖는다"는 [[finite-set|유한집합과 원소의 개수]]의 것이고, $0$ 이상인 정수를 지수로 하는 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다. 아래에서 $n$은 $0$ 이상인 정수이다. **유한한 순서**는 정의역이 유한집합이고 공집합이 아닌 전순서집합을 $L_<$-구조로 본 것이다.

**$n$에 대해 비슷한 두 개수.** $p$, $q$가 $0$ 이상인 정수일 때, $p = q$이거나 $p$와 $q$가 모두 $2^n - 1$ 이상이면 $p \approx_n q$로 쓴다. 이 기호는 이 단원에서만 쓰고, 정수 사이의 관계이다.

**사이사이의 원소.** $(D, \preceq)$가 유한한 순서이고 $a_1 \prec \cdots \prec a_r$이 $D$의 원소라 하자($r \ge 0$). $D - \{a_1, \dots, a_r\}$을 $r + 1$개의 집합
$$
\begin{gathered}
\{x : x \prec a_1\}, \\
\{x : a_i \prec x \prec a_{i+1}\} \ (1 \le i < r), \\
\{x : a_r \prec x\}
\end{gathered}
$$
으로 나누고 차례로 $0$번째부터 $r$번째까지의 **칸**이라 한다. $r = 0$이면 칸은 $0$번째의 $D$ 하나이다. $i$번째 칸의 원소의 개수를 $l_i$로 쓰고, $l_0, \dots, l_r$을 $a_1, \dots, a_r$의 **칸의 크기**라 한다. $0$이어도 된다.

다음이 성립한다.

1. (하나를 빼고 나누기) $p$, $q$가 $0$ 이상인 정수이면, $p \approx_{n+1} q$인 것은 정확히 다음 두 조건이 모두 성립할 때이다. $i$, $j$, $i'$, $j'$은 $0$ 이상인 정수이다.
   - 모든 $i + 1 + j = p$에 대하여 $i' + 1 + j' = q$, $i \approx_n i'$, $j \approx_n j'$인 $i'$, $j'$이 있다.
   - 모든 $i' + 1 + j' = q$에 대하여 $i + 1 + j = p$, $i \approx_n i'$, $j \approx_n j'$인 $i$, $j$가 있다.
2. (칸의 크기로 하는 판정) $(D, \preceq)$와 $(D', \preceq')$이 유한한 순서이고 $a_1 \prec \cdots \prec a_r$은 $D$의, $b_1 \prec' \cdots \prec' b_r$은 $D'$의 원소이며 칸의 크기가 $l_0, \dots, l_r$과 $l_0', \dots, l_r'$이라 하자. $\{(a_1, b_1), \dots, (a_r, b_r)\} \in \operatorname{EF}_n$인 것은 정확히 $0 \le i \le r$인 모든 $i$에서 $l_i \approx_n l_i'$일 때이다.
3. (깊이 $n$까지의 구별) 원소가 $m$개, $m'$개인 두 유한한 순서가 $\equiv_n$인 것은 정확히 $m \approx_n m'$일 때, 곧 $m = m'$이거나 $m$과 $m'$이 모두 $2^n - 1$ 이상일 때이다.
4. (깊이 $n$ 이하로 말할 수 있는 개수) $S \subseteq \mathbb{N}$이라 하자. $\operatorname{qr}(A) \le n$인 $L_<$-문장 $A$로서 "모든 유한한 순서에서 $A$가 참인 것은 정확히 원소의 개수가 $S$의 원소일 때"인 것이 있는 것은, 정확히 $2^n - 1$ 이상인 자연수가 모두 $S$의 원소이거나 하나도 $S$의 원소가 아닐 때이다.
5. (문장으로 말할 수 있는 개수)
   - (i) $m \ge 2$인 자연수 $m$에 대하여, 유한한 순서에서 "원소가 $m$개 이상이다"와 같은 뜻이고 깊이가 $n$ 이하인 $L_<$-문장이 있는 것은 정확히 $m \le 2^n - 1$일 때이다.
   - (ii) 유한한 순서에서 "원소의 개수가 $S$의 원소이다"와 같은 뜻인 $L_<$-문장이 있는 것은 정확히 $S$나 $\mathbb{N} - S$가 유한집합일 때이다. 특히 유한한 순서에서 "원소가 짝수 개이다"와 같은 뜻인 $L_<$-문장은 없다.
:::

:::english
Let $n \ge 0$ be an integer. A **finite order** is a nonempty finite totally ordered set regarded as an $L_<$-structure.

**Numbers alike for $n$.** For integers $p, q \ge 0$ we write $p \approx_n q$ if $p = q$ or both $p$ and $q$ are at least $2^n - 1$. This notation is used only in this unit, and it is a relation between integers.

**The elements in between.** Let $(D, \preceq)$ be a finite order and let $a_1 \prec \cdots \prec a_r$ be elements of $D$ ($r \ge 0$). We divide $D - \{a_1, \dots, a_r\}$ into the $r + 1$ sets
$$
\begin{gathered}
\{x : x \prec a_1\}, \\
\{x : a_i \prec x \prec a_{i+1}\} \ (1 \le i < r), \\
\{x : a_r \prec x\},
\end{gathered}
$$
called the $0$th to the $r$th **gap**. If $r = 0$ the only gap is the $0$th, $D$ itself. Let $l_i$ be the number of elements of the $i$th gap; $l_0, \dots, l_r$ are the **gap sizes** of $a_1, \dots, a_r$. They may be $0$.

The following hold.

1. (Removing one element and splitting) For integers $p, q \ge 0$, $p \approx_{n+1} q$ if and only if both of the following hold, where $i$, $j$, $i'$, $j'$ are integers $\ge 0$.
   - For all $i + 1 + j = p$ there are $i'$, $j'$ with $i' + 1 + j' = q$, $i \approx_n i'$ and $j \approx_n j'$.
   - For all $i' + 1 + j' = q$ there are $i$, $j$ with $i + 1 + j = p$, $i \approx_n i'$ and $j \approx_n j'$.
2. (A test by gap sizes) Let $(D, \preceq)$ and $(D', \preceq')$ be finite orders, let $a_1 \prec \cdots \prec a_r$ in $D$ and $b_1 \prec' \cdots \prec' b_r$ in $D'$ have gap sizes $l_0, \dots, l_r$ and $l_0', \dots, l_r'$. Then $\{(a_1, b_1), \dots, (a_r, b_r)\} \in \operatorname{EF}_n$ if and only if $l_i \approx_n l_i'$ for all $i$ with $0 \le i \le r$.
3. (Distinguishing up to rank $n$) Two finite orders with $m$ and $m'$ elements satisfy $\equiv_n$ if and only if $m \approx_n m'$, that is, $m = m'$ or both $m$ and $m'$ are at least $2^n - 1$.
4. (Sizes expressible with rank at most $n$) Let $S \subseteq \mathbb{N}$. There is an $L_<$-sentence $A$ with $\operatorname{qr}(A) \le n$ that is true in a finite order exactly when its number of elements belongs to $S$ if and only if either all or none of the natural numbers $\ge 2^n - 1$ belong to $S$.
5. (Sizes expressible by a sentence)
   - (i) For a natural number $m \ge 2$ there is an $L_<$-sentence of rank at most $n$ equivalent, in finite orders, to "there are at least $m$ elements" if and only if $m \le 2^n - 1$.
   - (ii) There is an $L_<$-sentence equivalent, in finite orders, to "the number of elements belongs to $S$" if and only if $S$ or $\mathbb{N} - S$ is finite. In particular no $L_<$-sentence is equivalent, in finite orders, to "the number of elements is even".
:::

## 직관

줄을 선 사람들의 수를 세지 못하고, 한 번에 한 사람씩 가리키며 "앞에 있는가, 뒤에 있는가"만 물을 수 있다고 합시다. 한 사람을 가리키면 줄이 앞뒤 두 토막으로 갈리고, 다음 물음은 그중 한 토막 안에서 일어납니다. 줄이 길면 토막도 길어서, 남은 물음의 수가 적으면 길이가 정확히 얼마인지 알아낼 수 없습니다.

문턱이 $2^n - 1$인 까닭은 토막 내기를 거꾸로 하면 보입니다. 판이 하나도 남지 않으면 아무 길이도 구별하지 못하므로 문턱은 $0$입니다. 양쪽 토막이 모두 문턱 $t$ 이상이려면 전체가 $t + 1 + t$ 이상이어야 합니다. 그래서 다음 문턱은 $2t + 1$이고, $0, 1, 3, 7, 15, \dots$가 됩니다.

순서를 쓰지 않는 문장 $A_{\ge m}$은 원소가 $m$개 이상이라고 말하는 데 깊이를 $m$ 씁니다. 순서가 있으면 가운데 원소를 잡아 양쪽을 따로 말할 수 있어 깊이가 $\log_2 m$쯤으로 줄어듭니다. 그래도 문장 하나의 깊이는 정해져 있으므로, 어느 길이부터는 모든 순서가 그 문장에게 똑같이 보입니다. 짝수와 홀수는 아무리 길어져도 번갈아 나오니 문장 하나로는 따라갈 수 없습니다.

## 증명

:::idea
(1)은 정수에 관한 셈이다. 문턱을 $t = 2^n - 1$로 쓰면 다음 문턱은 $2t + 1$이다. (2)는 $n$에 대한 귀납이고, 첫째가 어느 칸에서 원소를 고르는 일이 그 칸의 크기 $p$를 $i + 1 + j$로 나누는 일과 같으므로 (1)이 한 판을 옮겨 준다.
:::

:::hint
$p$와 $q$가 모두 $2t + 1$ 이상이고 $p = i + 1 + j$이다. $i < t$이면 $i'$을 무엇으로 잡아야 하는가? 그때 $j'$은 문턱을 넘는가?
:::

:::hint
$p < q$이고 $p \le 2t$라 하자. $q$를 $i' + 1 + j'$으로 나누되 $i' < t$가 되게 하면, 비슷한 $i$는 하나뿐이다.
:::

:::proof
$t = 2^n - 1$로 두면 $t \ge 0$이고 $2^{n+1} - 1 = 2t + 1$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)). $p \approx_{n+1} q$이면 $p \approx_n q$이다.

**(1)** $p \approx_{n+1} q$라 하자. $p = q$이면 $i' = i$, $j' = j$로 두면 된다. $p$와 $q$가 모두 $2t + 1$ 이상이고 $i + 1 + j = p$라 하자. $i < t$이면 $j = p - 1 - i > t$이다. $i' = i$, $j' = q - 1 - i$로 두면 $j' > t$이므로 된다. $j < t$이면 $j' = j$, $i' = q - 1 - j$로 두고 같은 말을 한다. $i \ge t$이고 $j \ge t$이면 $i' = t$, $j' = q - 1 - t \ge t$로 두면 된다. 둘째 조건은 $p$와 $q$를 바꾼 것이다.

거꾸로 $p \approx_{n+1} q$가 아니라 하자. 두 조건은 $p$와 $q$를 바꾸면 서로 바뀌므로 $p < q$라 해도 된다. 그러면 $p \le 2t$이다. $q \ge 2t + 1$이면 $i' = t$, $j' = q - 1 - t$로 나눈다. $j' \ge t$이다. $i \approx_n i'$, $j \approx_n j'$이면 $i \ge t$, $j \ge t$이므로 $i + 1 + j \ge 2t + 1 > p$이다. 따라서 둘째 조건이 거짓이다. $q \le 2t$이면 $q \ge 1$이므로 $t \ge 1$이다. $t - 1$과 $q - 1$ 가운데 크지 않은 것을 $i'$, $j' = q - 1 - i'$이라 하면, $0 \le i' < t$이고 $0 \le j' \le t$이다($i' = q - 1$이면 $j' = 0$, $i' = t - 1$이면 $j' = q - t \le t$). $i \approx_n i'$이면 $i' < t$이므로 $i = i'$이다. $j \approx_n j'$이면 $j' < t$일 때 $j = j'$이고 $j' = t$일 때 $j \ge t$이므로 어느 경우나 $j \ge j'$이다. 그러면 $i + 1 + j \ge q > p$이므로 둘째 조건이 거짓이다.

**(2)** 먼저 유한한 전순서집합 $K$의 원소가 $p$개이고 $i + 1 + j = p$이면, 앞에 있는 원소가 $i$개, 뒤에 있는 원소가 $j$개인 $K$의 원소가 있다. $i$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $i = 0$이면 최소 원소이다([[well-ordered-set|정렬집합]]의 (7)의 (iii)). $i \ge 1$이면 $K$에서 최소 원소를 뺀 것에 $i - 1$과 $j$로 귀납 가정을 쓴다. 거꾸로 $K$의 원소 $a$의 앞에 $i$개, 뒤에 $j$개가 있으면 $i + 1 + j = p$이다.

$h = \{(a_1, b_1), \dots, (a_r, b_r)\}$로 두고 $n$에 대한 귀납법으로 모든 $r$과 모든 원소에서 한꺼번에 보인다. $h$는 순서를 지키므로 [[partial-isomorphism|부분 동형사상]]의 (3)의 (ii)에 의해 $h \in \operatorname{EF}_0$이고, $\approx_0$은 늘 성립하므로 $n = 0$이면 양쪽이 모두 참이다. $n$에서 성립한다고 하자.

모든 $i$에서 $l_i \approx_{n+1} l_i'$이라 하고 $a \in D$라 하자. $a$가 어떤 $a_i$이면 $b = b_i$로 두면 $h \cup \{(a, b)\} = h$이고, $l_i \approx_n l_i'$이므로 귀납 가정에 의해 $\operatorname{EF}_n$의 원소이다. 그렇지 않으면 $a$는 어느 칸, $i$번째라 하자, 의 원소이고 그 칸의 크기를 $l_i = u + 1 + v$로 나눈다($u$, $v$는 그 칸에서 $a$의 앞과 뒤에 있는 원소의 개수). (1)에 의해 $l_i' = u' + 1 + v'$, $u \approx_n u'$, $v \approx_n v'$인 $u'$, $v'$이 있고, $D'$의 $i$번째 칸에서 앞에 $u'$개, 뒤에 $v'$개가 있는 $b$를 잡는다. $a$와 $b$를 더한 두 열의 칸의 크기는 $l_i$, $l_i'$ 자리에 $u, v$와 $u', v'$이 들어간 것이고 나머지는 그대로이므로, 귀납 가정에 의해 $h \cup \{(a, b)\} \in \operatorname{EF}_n$이다. $b \in D'$이 먼저 주어져도 같다. [[ehrenfeucht-fraisse-game|에렌포이히트–프라이세 게임]]의 (4)에 의해 $h \in \operatorname{EF}_{n+1}$이다.

거꾸로 $h \in \operatorname{EF}_{n+1}$이고 $0 \le i \le r$이라 하자. $p = l_i$, $q = l_i'$에 대하여 (1)의 두 조건을 확인한다. $u + 1 + v = l_i$이면 $D$의 $i$번째 칸에서 앞에 $u$개, 뒤에 $v$개가 있는 $a$를 잡는다. $h \cup \{(a, b)\} \in \operatorname{EF}_n$인 $b$가 있고, 이것은 순서를 지키는 부분함수이므로 $b$는 $D'$의 $i$번째 칸의 원소이다. $b$의 앞과 뒤에 있는 그 칸의 원소의 개수를 $u'$, $v'$이라 하면 $u' + 1 + v' = l_i'$이고 귀납 가정에 의해 $u \approx_n u'$, $v \approx_n v'$이다. 둘째 조건은 (뒤로)를 써서 같다. (1)에 의해 $l_i \approx_{n+1} l_i'$이다.

**(3)** (2)를 $r = 0$에 쓰면 $\emptyset \in \operatorname{EF}_n$인 것은 정확히 $m \approx_n m'$일 때이다. $L_<$는 유한하고 함수 기호가 없으므로 [[ehrenfeucht-fraisse-theorem|에렌포이히트–프라이세 정리]]의 (3)을 쓸 수 있다.

**(4)** 그 정리의 (5)를, $\mathcal{Q}$를 "유한한 순서이다", $\mathcal{P}$를 "원소의 개수가 $S$의 원소이다"로 두고 쓴다. (3)에 의해 그 (나)는 "$m, m' \in \mathbb{N}$, $m \approx_n m'$이고 $m \in S$이면 $m' \in S$이다"이다. 원소가 $m$개인 유한한 순서는 모든 자연수 $m$에 대해 있기 때문이다. $m \approx_n m'$이고 $m \ne m'$인 것은 둘 다 $2^n - 1$ 이상이라는 것이므로, 이것은 적은 조건과 같다.

**(5)** (i) $S = \{s \in \mathbb{N} : s \ge m\}$에 (4)를 쓴다. $2^n - 1$ 이상인 자연수 가운데 $S$의 원소가 있으므로, 조건은 $2^n - 1$ 이상인 자연수가 모두 $m$ 이상이라는 것이다. $n = 0$이면 $1$이 $m$ 이상이 아니므로 거짓이고 $m \le 2^0 - 1 = 0$도 거짓이다. $n \ge 1$이면 $2^n - 1$이 그런 자연수 가운데 가장 작으므로 $m \le 2^n - 1$과 같다.

(ii) 같은 뜻인 문장 $A$가 있으면 $n = \operatorname{qr}(A)$에 (4)를 써서, $S$나 $\mathbb{N} - S$의 원소는 모두 $2^n - 1$보다 작다. 그런 자연수는 유한 개이다. 거꾸로 둘 가운데 하나가 유한집합이면, 그 원소가 모두 $2^n - 1$보다 작은 $n$이 있고($2^n - 1 \ge n$이므로 원소보다 큰 $n$을 잡으면 된다) (4)를 쓴다. 짝수인 자연수와 홀수인 자연수는 둘 다 무한히 많다.
:::

## 예시와 반례

:::example[원소가 15개까지인 순서를 깊이로 나누기]
깊이 $1$ 이하인 문장은 유한한 순서를 하나도 구별하지 못합니다. 모든 원소의 개수가 $2^1 - 1 = 1$ 이상이기 때문입니다. 깊이 $2$ 이하이면 원소가 $1$개, $2$개, $3$개 이상의 세 가지로, 깊이 $3$ 이하이면 $1$개부터 $6$개까지와 $7$개 이상의 일곱 가지로, 깊이 $4$ 이하이면 $1$개부터 $14$개까지와 $15$개 이상의 열다섯 가지로 나뉩니다.
:::

:::example[원소가 7개 이상이라고 말하는 깊이 3인 문장]
원소가 $3$개 이상이라는 것은 $\exists x_1$ 뒤에 "앞에 원소가 있고 뒤에 원소가 있다"를 적어 깊이 $2$로 말합니다. 같은 문장을 한 원소의 앞과 뒤에서 각각 말하면 깊이 $3$으로 $3 + 1 + 3 = 7$개 이상을 말합니다. 앞에서만 말한다는 것은 양화하는 원소마다 "$x_1$보다 앞이다"를 덧붙이는 것이고, 이렇게 해도 깊이는 늘지 않습니다. (5)의 (i)에 의해 깊이 $3$으로 $8$개 이상을 말할 수는 없습니다. 순서를 쓰지 않는 $A_{\ge 7}$의 깊이는 $7$입니다.
:::

:::example[두 원소를 이미 짝지은 뒤]
$\{1, \dots, 9\}$에서 $2$와 $6$을, $\{1, \dots, 12\}$에서 $2$와 $7$을 짝지었다고 합시다. 칸의 크기는 $1, 3, 3$과 $1, 4, 5$입니다. $1 = 1$이고 $3, 4$와 $3, 5$는 모두 $2^2 - 1 = 3$ 이상이므로 두 판이 남았을 때 둘째가 이기게 둘 수 있습니다. 세 판이 남았으면 문턱이 $7$이므로 첫째가 이기게 둘 수 있습니다.
:::

:::counterexample[전체의 개수만 맞추면 안 되는 경우]
$\{1, \dots, 9\}$에서 $1$을, 같은 순서에서 $5$를 짝지으면 두 순서의 원소의 개수는 같지만 칸의 크기는 $0, 8$과 $4, 4$입니다. $0 \approx_1 4$가 아니므로 한 판만 남아도 첫째가 이기게 둘 수 있습니다. $5$의 앞에서 원소를 고르면 됩니다. (2)는 짝지은 원소가 있으면 칸마다 견주어야 한다고 말합니다.
:::

## 확인 질문

:::check[유한한 순서에서 "원소가 정확히 $6$개이다"를 깊이 $3$인 문장으로 말할 수 있는가? "정확히 $7$개이다"는?]
$S = \{6\}$이면 $7$ 이상인 자연수가 하나도 $S$의 원소가 아니므로 (4)에 의해 깊이 $3$ 이하로 말할 수 있습니다. $S = \{7\}$이면 $7$은 원소이고 $8$은 아니므로 깊이 $3$ 이하로는 말할 수 없습니다. 깊이 $4$이면 됩니다.
:::

:::check[콤팩트성을 써서 "유한한 순서에서 원소가 짝수 개이다"를 문장 하나로 말할 수 없다고 하려면 무엇이 막히는가?]
콤팩트성은 문장들의 모형을 하나 만들어 줄 뿐, 그 모형이 유한하다고 말해 주지 않습니다. 원소가 많은 유한한 순서들에서 출발하면 무한한 모형이 나올 수 있고, 거기서는 짝수 개라는 말에 뜻이 없습니다. 게임은 유한한 순서 둘을 직접 견줍니다.
:::

:::check[(1)의 증명에서 $q \le 2t$일 때 $i' < t$가 되게 자른 까닭은?]
문턱보다 작은 수와 비슷한 수는 자기 자신뿐입니다. 한쪽 토막의 크기를 정확히 알려지게 만들면 두 수의 차이가 다른 토막으로 모두 넘어갑니다. 첫째가 짧은 쪽 토막을 정확히 셀 수 있는 자리를 고르는 것과 같습니다.
:::
