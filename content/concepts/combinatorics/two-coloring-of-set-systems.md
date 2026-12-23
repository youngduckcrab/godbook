---
title: 국소 보조정리로 얻는 부분집합들의 두 색칠
title_en: Two-Colorings of Set Systems by the Local Lemma
aliases: [조금씩만 겹치는 부분집합들의 두 색칠, 성질 B, Property B, two-colorable set system, hypergraph two-coloring]
kind: theorem
field: combinatorics
msc: ["05D40", "05C15", "05D05"]
level: undergrad
summary: 유한집합의 부분집합이 여럿 주어졌고 저마다 원소가 k 개 이상이며 다른 부분집합과 많아야 d 개까지만 만난다고 하자. e·(d + 1) ≤ 2^(k − 1) 이면 부분집합이 몇 개이든 어느 것도 한 색이 되지 않는 두 색칠이 있다. 부분집합의 원소가 모두 k 개이고 원소마다 많아야 k 개의 부분집합에 들며 k 가 9 이상이면 이 조건이 성립한다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, mathematical-induction, adding-or-removing-an-element, finite-set, subset-of-finite-set, number-of-elements-is-unique, power-of-a-real-number, order-properties-of-reals, number-of-functions, sum-over-a-finite-set, double-counting, uniform-distribution, properties-of-probability, real-power, independence-from-a-family-of-events, symmetric-lovasz-local-lemma]
proof: full
sources:
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "6절, Definition 6.1, p. 10; 6.3절 Property B: A More General Bound, Theorem 6.3, p. 11, 증명과 뒤의 따름정리, p. 12"
    checked: original
    note: "Theorem 6.3 이 (1)이다. 출처는 초그래프의 말로 적고, 결론을 Definition 6.1 의 'Property B' 라 부른다. 출처는 (1)의 증명을 말로 설명하고 형식 증명의 뼈대를 싣는다. 겹치지 않는 변의 사건이 독립이라는 것을 긴 보조정리로 따로 증명했다고 적는데, 이 항목에서는 대칭 꼴의 (4)가 그 일을 맡는다. p. 12 는 k 가 9 이상이면 변의 크기가 모두 k 이고 꼭짓점의 차수가 모두 k 인 초그래프가 Property B 를 갖는다는 따름정리를 형식 증명했다고 말로 적는다. (3)이 그것이고, 이 항목은 원소마다 많아야 k 개에 들기만 하면 된다고 둔다. 출처는 자명한 초그래프를 빼는데, 이 항목은 주어진 부분집합이 하나도 없는 경우를 허락한다."
  - ref: alam-lovasz-local-lemma
    loc: "1절 Introduction, p. 1"
    checked: original
    note: "국소 보조정리의 가장 단순한 꼴을 에르되시와 로바스가 초그래프의 색칠에 관한 결과를 증명하려고 처음 내놓았다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 함수 전체의 집합 $\{0, 1\}^V$는 [[number-of-functions|함수의 개수]]의 것이다. 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$V$가 유한집합이고 $\mathcal{E} \subseteq \mathscr{P}(V)$라 하자. $F \in \mathcal{E}$이고 $c : V \to \{0, 1\}$일 때, $c(x) = 0$인 $x \in F$와 $c(y) = 1$인 $y \in F$가 둘 다 있으면 $F$에 **두 색이 다 나온다**고 하자. 다음이 성립한다.

1. (조금씩만 만나는 부분집합들) $k$가 자연수이고 $d$가 $0$ 이상인 정수이며
   $$
   e\,(d + 1) \le 2^{k - 1}
   $$
   이라 하자. 모든 $F \in \mathcal{E}$에서 $|F| \ge k$이고, $F \cap F' \ne \emptyset$인 $F' \in \mathcal{E} - \{F\}$가 많아야 $d$개라 하자. 그러면 모든 $F \in \mathcal{E}$에 두 색이 다 나오는 $c : V \to \{0, 1\}$이 있다.
2. (원소마다 드는 개수로 쓴 꼴) $k$, $r$이 자연수이고
   $$
   e\,\bigl(k(r - 1) + 1\bigr) \le 2^{k - 1}
   $$
   이라 하자. 모든 $F \in \mathcal{E}$에서 $|F| = k$이고, 모든 $x \in V$에서 $x \in F$인 $F \in \mathcal{E}$가 많아야 $r$개라 하자. 그러면 모든 $F \in \mathcal{E}$에 두 색이 다 나오는 $c : V \to \{0, 1\}$이 있다.
3. (두 수가 같은 경우) $k \ge 9$인 정수 $k$에서 $e\,\bigl(k(k - 1) + 1\bigr) \le 2^{k - 1}$이다. 따라서 모든 $F \in \mathcal{E}$에서 $|F| = k$이고 모든 $x \in V$가 많아야 $k$개의 $F \in \mathcal{E}$에 들면, 모든 $F \in \mathcal{E}$에 두 색이 다 나오는 $c : V \to \{0, 1\}$이 있다.

$\mathcal{E} = \emptyset$이나 $V = \emptyset$이어도 된다. 세 가정에는 $|\mathcal{E}|$와 $|V|$가 들어가지 않는다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on them, and the set $\{0, 1\}^V$ of all functions is as in the entry on the number of functions. The number $e$ is as in the entry on real powers of positive numbers.

Let $V$ be a finite set and $\mathcal{E} \subseteq \mathscr{P}(V)$. For $F \in \mathcal{E}$ and $c : V \to \{0, 1\}$ we say that **both colors occur** in $F$ if there are $x \in F$ with $c(x) = 0$ and $y \in F$ with $c(y) = 1$. The following hold.

1. (Subsets that meet few others) Let $k$ be a natural number and $d$ an integer with $d \ge 0$ such that
   $$
   e\,(d + 1) \le 2^{k - 1}.
   $$
   Suppose that for every $F \in \mathcal{E}$ we have $|F| \ge k$ and there are at most $d$ elements $F' \in \mathcal{E} - \{F\}$ with $F \cap F' \ne \emptyset$. Then there is $c : V \to \{0, 1\}$ such that both colors occur in every $F \in \mathcal{E}$.
2. (In terms of the number of subsets containing an element) Let $k$, $r$ be natural numbers with
   $$
   e\,\bigl(k(r - 1) + 1\bigr) \le 2^{k - 1}.
   $$
   Suppose that $|F| = k$ for every $F \in \mathcal{E}$, and that for every $x \in V$ there are at most $r$ elements $F \in \mathcal{E}$ with $x \in F$. Then there is $c : V \to \{0, 1\}$ such that both colors occur in every $F \in \mathcal{E}$.
3. (The case of equal numbers) For every integer $k \ge 9$ we have $e\,\bigl(k(k - 1) + 1\bigr) \le 2^{k - 1}$. Hence, if $|F| = k$ for every $F \in \mathcal{E}$ and every $x \in V$ belongs to at most $k$ elements $F \in \mathcal{E}$, then there is $c : V \to \{0, 1\}$ such that both colors occur in every $F \in \mathcal{E}$.

The cases $\mathcal{E} = \emptyset$ and $V = \emptyset$ are allowed. The numbers $|\mathcal{E}|$ and $|V|$ do not appear in the three hypotheses.
:::

## 직관

원소마다 동전을 던져 두 색 가운데 하나를 칠합니다. 원소가 $k$개인 부분집합 하나가 한 색이 될 확률은 $1/2^{k-1}$입니다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (5)는 부분집합마다 이 확률을 더해, 부분집합이 $2^{k-1}$개보다 적으면 원하는 색칠이 있다고 말합니다. 부분집합이 아주 많으면 이 합이 $1$을 넘으므로 그 방법은 멈춥니다.

그런데 멀리 떨어져 겹치지 않는 부분집합끼리는 서로 방해하지 않습니다. 중요한 것은 부분집합이 모두 몇 개인지가 아니라 하나가 다른 몇 개와 만나는지입니다. [[symmetric-lovasz-local-lemma|로바스 국소 보조정리의 대칭 꼴]]이 이것을 정확한 조건으로 바꿉니다. 만나는 개수에 $1$을 더해 $e$배한 것이 $2^{k-1}$ 이하이면 됩니다. 부분집합의 크기 $k$가 $1$ 커질 때마다 허락되는 만남은 두 배쯤 늘어납니다.

## 증명

:::idea
색칠 전체의 균등 확률공간에서 "$F$가 한 색이다"를 피할 사건으로 둔다. 이 사건은 $F$ 위의 값만으로 정해지므로, 얽히는 것은 $F$와 만나는 부분집합의 사건뿐이다.
:::

:::hint
$|F| = l$이면 $F$의 원소가 모두 $0$으로 칠해지는 색칠은 전체의 몇 분의 일인가?
:::

:::hint
(2)에서 $F$와 만나는 $F'$은 $F$의 어떤 원소를 품습니다. $F$의 원소 하나를 품는 부분집합 가운데 $F$ 자신은 빼야 합니다.
:::

:::proof
**(1)의 증명.** $\Omega = \{0, 1\}^V$ 위의 균등 확률공간을 보고 그 확률을 $P$라 하자. $F \in \mathcal{E}$와 $j \in \{0, 1\}$에 대하여, 모든 $x \in F$에서 $c(x) = j$인 $c \in \Omega$ 전체의 집합을 $D_{F,j}$라 하자. $l = |F|$라 하면 $l \ge k \ge 1$이다. $c \in D_{F,j}$를 [[adding-or-removing-an-element|제한]] $c|_{V - F}$로 보내는 함수는 $D_{F,j}$에서 $\{0, 1\}^{V - F}$로의 전단사이다. $F$에서의 값은 $j$로 정해져 있고 $V - F$에서의 값은 마음대로 줄 수 있기 때문이다. [[number-of-functions|함수의 개수]]의 (3)과 [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
P(D_{F,j}) = \frac{2^{|V| - l}}{2^{|V|}} = \frac{1}{2^l}
$$
이다. $A_F = D_{F,0} \cup D_{F,1}$로 두면 [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해
$$
P(A_F) \le \frac{2}{2^l} = \frac{1}{2^{l - 1}} \le \frac{1}{2^{k - 1}}
$$
이다. $c$가 $A_F$에 드는지는 $c$의 $F$ 위의 값만으로 정해진다. 곧 $A_F$는 $F$ 위의 값으로 정해진다([[independence-from-a-family-of-events|사건들의 모임 전체와 독립인 사건]]).

[[symmetric-lovasz-local-lemma|대칭 꼴]]의 (4)를 $C = \{0, 1\}$, $I = \mathcal{E}$, $K_F = F$, $p = 1/2^{k-1}$로 쓴다. $\mathcal{E}$는 유한집합 $\mathscr{P}(V)$의 부분집합이므로 유한집합이다. 번호가 부분집합 자신이므로 $F$와 다른 번호는 정확히 $\mathcal{E} - \{F\}$의 원소이고, 그 가운데 $F$와 만나는 것은 가정에 의해 많아야 $d$개이다. 또 $e\,p\,(d + 1) = e(d + 1)/2^{k-1} \le 1$이다. 따라서 어느 $A_F$에도 들지 않는 $c : V \to \{0, 1\}$이 있다. $F \in \mathcal{E}$이면 $c \notin D_{F,1}$이므로 $c(x) = 0$인 $x \in F$가 있고, $c \notin D_{F,0}$이므로 $c(y) = 1$인 $y \in F$가 있다.

**(2)의 증명.** $d = k(r - 1)$로 두면 $d \ge 0$이고 $e(d + 1) \le 2^{k-1}$이다. $F \in \mathcal{E}$를 고정하고 $F \cap F' \ne \emptyset$인 $F' \in \mathcal{E} - \{F\}$ 전체의 집합을 $M$이라 하자. (1)에 의해 $|M| \le d$를 보이면 된다. 다음 집합을 [[double-counting|두 가지로 센다]].
$$
R = \{(x, F') \in F \times M : x \in F'\}
$$
$x \in F$이면 $x$를 품는 $\mathcal{E}$의 원소는 많아야 $r$개이고 그 가운데 하나는 $F$이므로, $(x, F') \in R$인 $F'$은 많아야 $r - 1$개이다. $F' \in M$이면 $(x, F') \in R$인 $x$가 적어도 하나 있다. 두 가지로 세기의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해
$$
|M| \le |R| \le k(r - 1) = d
$$
이다.

**(3)의 증명.** $k \ge 9$이면 $3\bigl(k(k - 1) + 1\bigr) \le 2^{k-1}$임을 [[mathematical-induction|귀납법]]으로 보인다. $k = 9$이면 $3 \cdot 73 = 219 \le 256 = 2^8$이다. $k$에서 성립하면
$$
\begin{aligned}
&2\bigl(k(k - 1) + 1\bigr) \\
&\quad - \bigl((k + 1)k + 1\bigr) \\
&\qquad = k(k - 3) + 1 > 0
\end{aligned}
$$
이므로
$$
\begin{aligned}
&3\bigl((k + 1)k + 1\bigr) \\
&\quad \le 2 \cdot 3\bigl(k(k - 1) + 1\bigr) \\
&\quad \le 2 \cdot 2^{k - 1} = 2^k
\end{aligned}
$$
이고, 이것은 $k + 1$에서의 부등식이다. 양수의 실수 거듭제곱의 (8)에 의해 $e < 3$이므로 첫째 문장이 나온다. 둘째 문장은 (2)에 $r = k$를 넣은 것이다.
:::

## 예시와 반례

:::example[네 방향으로 이어진 열두 칸]
가로와 세로가 $N$칸인 바둑판에서, 가로, 세로, 두 대각선 방향으로 이어진 $12$칸을 모두 생각합시다. 어느 $12$칸도 한 색이 되지 않게 칸을 두 색으로 칠할 수 있을까요? 흔한 체스판 무늬는 대각선 방향의 $12$칸이 한 색이라 맞지 않습니다.

칸 하나를 품는 $12$칸은 방향마다 많아야 $12$개이므로 모두 많아야 $48$개입니다. (2)에 $k = 12$, $r = 48$을 넣으면 $e\,(12 \cdot 47 + 1) = 565e$이고, 이것은 약 $1535.8$로 $2^{11} = 2048$ 이하입니다. 따라서 $N$이 얼마이든 그런 색칠이 있습니다. 확률을 모두 더하는 방법은 이런 $12$칸이 $2048$개보다 적을 때, 곧 $N \le 31$일 때만 쓸 수 있습니다. $N = 31$이면 $2040$개이고 $N = 32$이면 $2226$개입니다.
:::

:::example[허락되는 만남의 개수]
(1)의 조건 $e(d + 1) \le 2^{k-1}$이 허락하는 가장 큰 $d$를 계산하면 다음과 같습니다.

| $k$ | $d$ |
|---|---|
| 3 | 0 |
| 4 | 1 |
| 5 | 4 |
| 6 | 10 |
| 7 | 22 |
| 8 | 46 |
| 9 | 93 |
| 10 | 187 |

$k = 1$과 $k = 2$에서는 $2^{k-1} \le 2 < e$이므로 (1)의 가정을 만족하는 $d$가 없습니다. $k = 10$에서는 부분집합이 백만 개여도, 저마다 다른 $187$개까지만 만나면 정리를 쓸 수 있습니다.
:::

:::counterexample[원소가 셋인 부분집합 일곱 개]
(3)은 $k = 3$에서 거짓입니다. $V = \{0, 1, \dots, 6\}$이라 하고, $i \in V$마다 $i$, $i + 1$, $i + 3$을 $7$로 나눈 나머지 셋으로 된 부분집합 $F_i$를 잡읍시다. 일곱 집합은 모두 원소가 셋이고, 원소마다 정확히 세 집합에 들며, 서로 다른 두 원소를 함께 품는 집합은 정확히 하나입니다.

모든 $F_i$에 두 색이 다 나오는 색칠이 있다고 합시다. 두 색 가운데 적게 쓴 색의 원소의 집합을 $A$라 하면 $|A| \le 3$이고 $A$는 일곱 집합과 모두 만나야 합니다. 그런데 원소가 둘 이하인 집합은 많아야 $6$개와 만납니다. $|A| = 3$이고 $A$가 어느 $F_i$도 아니면, 세 원소가 세 번씩 드는 $9$번에서 두 원소를 함께 품는 집합 셋이 두 번씩 세어졌으므로 만나는 것은 $6$개뿐입니다. $A$가 어떤 $F_i$이면 그 $F_i$가 한 색입니다. 어느 경우든 모순입니다.
:::

## 확인 질문

:::check[서로 겹치지 않고 원소가 둘인 부분집합들에 (1)을 쓸 수 있는가?]
쓸 수 없습니다. $k = 2$, $d = 0$이면 조건은 $e \le 2$이고 이것은 거짓입니다. 그러나 결론은 성립합니다. 부분집합마다 한 원소를 $0$으로, 다른 원소를 $1$로 칠하면 됩니다. (1)의 조건은 충분조건일 뿐입니다.
:::

:::check[(1)에서 부분집합의 크기가 서로 달라도 되는 까닭은 무엇인가?]
원소가 $l$개인 부분집합이 한 색이 될 확률은 $1/2^{l-1}$이고, $l \ge k$이면 이 값은 $1/2^{k-1}$ 이하입니다. 대칭 꼴은 모든 사건의 확률이 하나의 수 $p$ 이하이기만 하면 되므로 $p = 1/2^{k-1}$로 둘 수 있습니다. 큰 부분집합은 다른 것과 만나기 쉽지만, 그 만남은 $d$를 셀 때 들어갑니다.
:::
