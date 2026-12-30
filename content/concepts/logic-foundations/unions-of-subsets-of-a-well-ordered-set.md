---
title: 정렬집합의 부분집합들의 합집합
title_en: "Unions of Subsets of a Well-Ordered Set"
aliases: [작은 집합들의 합집합, unions of well-ordered sets]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "한 정렬집합의 부분집합들은 모양이 하나로 정해지므로, 크기나 순서형이 눌려 있으면 단사를 고르지 않고도 합집합의 크기를 누를 수 있다는 것을 증명한다. 단사의 족이 주어진 경우와 순서형을 아는 경우는 K 로, 크기만 아는 경우는 H(K) 로 눌린다."
requires: [comparing-cardinalities, equal-cardinality, well-ordered-set, comparison-of-well-ordered-sets, order-type-in-a-hartogs-set, initial-ordinals, countably-infinite-set, square-of-an-infinite-well-orderable-set, self-pairing-set, strictly-order-preserving-maps-on-well-ordered-sets, nested-hartogs-sets, successor-limit-and-supremum-of-ordinals, natural-numbers-are-infinite, operations-on-countable-sets, injections-and-surjections-compared]
sources:
  - ref: open-logic-project-text
    loc: "Simplifying Addition and Multiplication 절의 명제 kappaunionkappasize, content/set-theory/card-arithmetic/simp.tex:126–143"
    checked: original
    note: "출처는 무한 기수 a 개의, 크기가 a 이하인 집합들의 합집합이 크기가 a 이하라고 적고, 집합마다 단사를 하나씩 고정한다. 각주에서 그 단사들을 어떻게 고정하는지를 묻고 가산 선택을 다루는 절을 가리킨다. (1)은 단사들이 함수로 주어진 경우이고, (2)–(5)는 정렬집합의 부분집합이어서 단사가 하나로 정해지는 경우이다. (1)의 증명은 출처의 단사와 같은 식을 쓴다."
  - ref: mathlib4-set-theory
    loc: "mk_iUnion_le, SetTheory/Cardinal/Basic.lean:753"
    checked: original
    note: "출처는 합집합의 크기를 첨자의 크기와 집합들의 크기의 상한의 곱으로 누른다. (1)과 견줄 수 있다."
  - ref: open-logic-project-text
    loc: "Countable Choice 절, content/set-theory/choice/countablechoice.tex:87–119"
    checked: original
    note: "출처는 가산집합 가산 개의 합집합이 가산이라는 정리를 가산 선택으로 증명하고, 선택 없이는 그렇지 않을 수 있다고 적는다. (5)와 둘째 확인 질문은 이 정리를 한 정렬집합의 부분집합들에 대하여 가산 선택 없이 어디까지 말할 수 있는지를 다룬다."
  - ref: stacks-project-sets
    loc: "Cofinality 절(태그 000E), proposition-exist-ordinals-large-cofinality 의 증명, sets.tex:231–236"
    checked: original
    note: "출처의 증명은 크기가 κ 이하인 서수들을 κ 개 이하로 모은 합집합의 크기를 κ ⊗ κ 로 누른다. (3)과 견줄 수 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]], $H(K)$와 $\operatorname{ot}_X$는 [[order-type-in-a-hartogs-set|순서형과 서수]], $\operatorname{card}_K(K)$는 [[initial-ordinals|초기 서수와 기수]]의 것이다.

$I$를 정렬할 수 있는 집합, $Z$를 집합, $A : I \to \mathscr{P}(Z)$를 함수라 하고 $i \in I$에서의 값을 $A_i$로 쓴다. $\bigcup_{i \in I} A_i = \{x \in Z : x \in A_i \text{인 } i \in I \text{가 있다}\}$로 쓴다. 다음이 성립한다.

1. (단사의 족이 주어진 합집합) $K$가 집합이고, $e$가 $I$에서 $\mathscr{P}(Z \times K)$로의 함수로서 모든 $i \in I$에서 $e(i)$가 $A_i$에서 $K$로의 단사라 하자. 그러면 $|\bigcup_{i \in I} A_i| \le |I \times K|$이다. $K$가 정렬할 수 있는 무한집합이고 $|I| \le |K|$이면 $|\bigcup_{i \in I} A_i| \le |K|$이다.

(2)–(5)에서는 $Z = W$이고 $(W, \preceq)$는 정렬집합이며 $A_i$에는 제한한 순서를 준다. 단사의 족은 가정하지 않는다.

2. (모양으로 누르기) $(V, \preceq_V)$가 정렬집합이고, 모든 $i \in I$에서 $V$가 $A_i$보다 짧지 않다고 하자. 그러면 $i \in I$마다 상이 $V$의 시작 마디이고 엄격하게 순서를 지키는 함수 $e(i) : A_i \to V$가 정확히 하나 있고, 이 $e$는 (1)의 단사의 족이다($K = V$). 따라서 $|\bigcup_{i \in I} A_i| \le |I \times V|$이다.
3. (순서형이 기수 이하인 집합들) $K$가 정렬할 수 있는 무한집합이고 $\kappa = \operatorname{card}_K(K)$라 하자. $|I| \le |K|$이고 모든 $i \in I$에서 $H(K)_{\prec \kappa}$가 $A_i$보다 짧지 않으면 $|\bigcup_{i \in I} A_i| \le |K|$이다. $X$가 $|W| \le |X|$, $|K| \le |X|$인 집합이면, 이 둘째 조건은 정확히 "모든 $i \in I$에서 $\operatorname{ot}_X(A_i) \preceq \operatorname{card}_X(K)$"이다.
4. (크기만 아는 집합들) $K$가 집합이고 모든 $i \in I$에서 $|A_i| \le |K|$이면 $|\bigcup_{i \in I} A_i| \le |I \times H(K)|$이다. $I$의 크기에는 가정이 없다. $K$가 무한집합이고 $|I| \le |H(K)|$이면 $|\bigcup_{i \in I} A_i| \le |H(K)|$이다.
5. (가산집합들) $I$가 [[countably-infinite-set|가산]]이고, 모든 $i \in I$와 $x \in A_i$에서 $(A_i)_{\prec x}$가 유한집합이면 $\bigcup_{i \in I} A_i$는 가산이다. $|I| \le |H(\mathbb{N})|$이고 모든 $i \in I$에서 $A_i$가 가산이면 $|\bigcup_{i \in I} A_i| \le |H(\mathbb{N})|$이다.
:::

:::english
The notations for sizes are those of the entries on comparing cardinalities and on equal cardinality; well-orderability, "shorter", $H(K)$, $\operatorname{ot}_X$ and $\operatorname{card}_K(K)$ are as in the earlier entries.

Let $I$ be a well-orderable set, $Z$ a set and $A : I \to \mathscr{P}(Z)$ a function, with value $A_i$ at $i \in I$. Write $\bigcup_{i \in I} A_i = \{x \in Z : x \in A_i \text{ for some } i \in I\}$. The following hold.

1. (Unions with a given family of injections) Let $K$ be a set and let $e$ be a function from $I$ to $\mathscr{P}(Z \times K)$ such that $e(i)$ is an injection from $A_i$ to $K$ for every $i \in I$. Then $|\bigcup_{i \in I} A_i| \le |I \times K|$. If $K$ is an infinite well-orderable set and $|I| \le |K|$, then $|\bigcup_{i \in I} A_i| \le |K|$.

In (2)–(5), $Z = W$ where $(W, \preceq)$ is a well-ordered set, and each $A_i$ carries the restricted order. No family of injections is assumed.

2. (Bound by shape) Let $(V, \preceq_V)$ be a well-ordered set such that $V$ is not shorter than $A_i$ for any $i \in I$. Then for each $i \in I$ there is exactly one strictly order-preserving map $e(i) : A_i \to V$ whose image is an initial segment of $V$, and this $e$ is a family of injections as in (1), with $K = V$. Hence $|\bigcup_{i \in I} A_i| \le |I \times V|$.
3. (Sets whose order type is at most a cardinal) Let $K$ be an infinite well-orderable set and $\kappa = \operatorname{card}_K(K)$. If $|I| \le |K|$ and $H(K)_{\prec \kappa}$ is not shorter than $A_i$ for any $i \in I$, then $|\bigcup_{i \in I} A_i| \le |K|$. If $X$ is a set with $|W| \le |X|$ and $|K| \le |X|$, the second condition says exactly that $\operatorname{ot}_X(A_i) \preceq \operatorname{card}_X(K)$ for every $i \in I$.
4. (Sets of which only the size is known) If $K$ is a set and $|A_i| \le |K|$ for every $i \in I$, then $|\bigcup_{i \in I} A_i| \le |I \times H(K)|$. Nothing is assumed about the size of $I$. If $K$ is infinite and $|I| \le |H(K)|$, then $|\bigcup_{i \in I} A_i| \le |H(K)|$.
5. (Countable sets) If $I$ is countable and $(A_i)_{\prec x}$ is finite for all $i \in I$ and $x \in A_i$, then $\bigcup_{i \in I} A_i$ is countable. If $|I| \le |H(\mathbb{N})|$ and $A_i$ is countable for every $i \in I$, then $|\bigcup_{i \in I} A_i| \le |H(\mathbb{N})|$.
:::

## 직관

크기가 $K$ 이하인 집합이 $K$개 있을 때 합집합도 $K$ 이하라고 말하고 싶습니다. 집합마다 $K$로 가는 단사를 하나씩 잡아 두면, 합집합의 원소 $x$를 "몇 번째 집합에서 처음 나오는가"와 "그 집합에서 몇 번 자리인가"의 쌍으로 적을 수 있습니다. 문제는 "하나씩 잡아 두면"입니다. 단사가 있다는 것만 알 때 무한히 많은 집합에서 한꺼번에 하나씩 고르는 일은 선택입니다.

집합들이 모두 한 정렬집합 $W$의 부분집합이면 사정이 다릅니다. $A_i$는 $W$에서 물려받은 순서로 이미 줄을 서 있습니다. 원소 $x$의 자리는 $A_i$에서 $x$ 앞에 선 줄의 모양으로 정해지므로 고를 것이 없습니다. 이 자리들이 모두 한 정렬집합 $V$ 안에 들어가면 $x$를 $I \times V$의 원소로 적을 수 있습니다.

그러면 $V$로 무엇을 쓸 수 있는지가 남습니다. 순서형을 알면 그만큼 짧은 $V$를 쓰면 됩니다. 크기만 알면 $A_i$의 줄이 얼마나 길지 알지 못하지만, $K$로 단사로 들어가는 정렬집합은 모두 $H(K)$보다 짧으므로 $V = H(K)$로 충분합니다. 이때 잃는 것은 $K$와 $H(K)$ 사이의 한 단계입니다.

## 증명

:::idea
$I$를 정렬해 두고 $x$에 "$x \in A_i$인 가장 작은 $i$"와 "$e(i)$에서의 $x$의 값"의 쌍을 짝짓습니다. 정렬집합의 부분집합에서는 $V$의 시작 마디로 가는 순서동형사상이 하나뿐이므로 $e$가 고르기 없이 정해집니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]]의 번호이다. $U = \bigcup_{i \in I} A_i$라 하고 $I$ 위의 정렬 순서를 하나 잡는다. $C$가 정렬할 수 있는 무한집합이고 $|I| \le |C|$, $|V| \le |C|$이면 $|I \times V| \le |C|$이다. [[square-of-an-infinite-well-orderable-set|정렬할 수 있는 무한집합의 제곱]]의 (2)에 의해 $C$가 짝지을 수 있는 집합이므로 [[self-pairing-set|짝지을 수 있는 집합]]의 (3)의 (i)을 쓸 수 있기 때문이다.

**1의 증명.** $x \in U$이면 $\{i \in I : x \in A_i\}$는 공집합이 아니므로 최소 원소 $i(x)$가 있다. $g(x) = (i(x), e(i(x))(x))$로 함수 $g : U \to I \times K$를 정한다. $g(x) = g(y)$이면 $i(x) = i(y)$이고, 이것을 $i$라 하면 $x, y \in A_i$이고 $e(i)(x) = e(i)(y)$이다. $e(i)$가 단사이므로 $x = y$이다. 따라서 $|U| \le |I \times K|$이다. 둘째 문장은 위에서 $C = V = K$로 둔 것이다.

**2의 증명.** $i \in I$라 하자. $V$가 $A_i$보다 짧지 않으므로 비교 (4)의 (iv)에 의해 $A_i$는 $V$와 순서동형이거나 어떤 $V_{\prec v}$와 순서동형이다. 이 순서동형사상을 $V$로의 함수로 보면 엄격하게 순서를 지키고 상이 $V$의 시작 마디이다. [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합에서 엄격하게 순서를 지키는 함수]]의 (3)에 의해 그런 함수는 하나뿐이므로 이것을 $e(i)$로 정할 수 있다. $e(i) \subseteq A_i \times V \subseteq W \times V$이므로 $e$는 $I$에서 $\mathscr{P}(W \times V)$로의 함수이고, $e(i)$는 단사이다. $K = V$로 둔 (1)을 쓴다.

**3의 증명.** $V = H(K)_{\prec \kappa}$라 하자. $V$는 정렬집합이고 기수 (1)에 의해 $|V| = |K|$이다. (2)에 의해 $|U| \le |I \times V|$이고, 위에서 $C = K$로 두면 $|I \times V| \le |K|$이다.

$|W| \le |X|$, $|K| \le |X|$라 하자. $|A_i| \le |W| \le |X|$이고 $|V| = |K| \le |X|$이므로 $\operatorname{ot}_X(A_i)$와 $\operatorname{ot}_X(V)$가 정해진다. 순서형 (2)에 의해 $V$가 $A_i$보다 짧지 않은 것은 정확히 $\operatorname{ot}_X(A_i) \preceq \operatorname{ot}_X(V)$일 때이다. $\operatorname{ot}_X(V)$는 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{K,X}(\kappa)$이고, 기수 (7)의 (ii)에 의해 이것은 $\operatorname{card}_X(K)$이다.

**4의 증명.** $A_i$는 정렬집합이고 $|A_i| \le |K|$이므로 순서형 (7)에 의해 $A_i$는 $H(K)$보다 짧다. 비교 (4)의 (iv)에 의해 $H(K)$는 $A_i$보다 짧지 않으므로, $V = H(K)$로 둔 (2)에 의해 $|U| \le |I \times H(K)|$이다.

$K$가 무한집합이면 [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (4)에 의해 $H(K)$에는 최대 원소가 없다. 공집합이 아닌 유한 전순서집합에는 최대 원소가 있으므로(거꾸로 된 순서에 [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 쓴다) $H(K)$는 무한집합이다. $H(K)$는 정렬집합이므로 $|I| \le |H(K)|$이면 위에서 $C = V = H(K)$로 두어 $|I \times H(K)| \le |H(K)|$를 얻는다.

**5의 증명.** 첫 문장의 가정 아래에서 $(\mathbb{N}, \le)$가 $A_i$보다 짧으면 $\mathbb{N}$이 어떤 $(A_i)_{\prec x}$와 순서동형인데, $\mathbb{N}$은 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]) 가정에 어긋난다. $V = \mathbb{N}$으로 둔 (2)에 의해 $|U| \le |I \times \mathbb{N}|$이다. $I \times \mathbb{N}$은 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (3)) $U$도 가산이다. 둘째 문장은 $K = \mathbb{N}$으로 둔 (4)이다. 가산인 것은 정확히 $\mathbb{N}$으로의 단사가 있을 때이기 때문이다([[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)).
:::

## 예시와 반례

:::example[줄 하나에 늘어선 $\mathbb{N}$의 사본들]
$W = \mathbb{N} \times \mathbb{N}$에 사전식 순서를 주고 $A_n = \{n\} \times \mathbb{N}$이라 합시다. $A_n$의 원소 $(n, k)$ 앞에는 $A_n$의 원소가 $k - 1$개 있으므로 (5)의 첫 문장에 의해 합집합 $\mathbb{N} \times \mathbb{N}$은 가산입니다. 증명의 $e(n)$은 $(n, k)$를 $k$로 보내는 함수입니다.
:::

:::example[(4)의 $H(K)$가 필요한 경우]
$W = I = H(\mathbb{N})$이고 $A_\alpha = H(\mathbb{N})_{\prec \alpha}$라 합시다. $A_\alpha$는 모두 가산입니다. $H(\mathbb{N})$에는 최대 원소가 없으므로 어느 $\beta$도 $\beta \prec \alpha$인 $\alpha$를 갖고, 합집합은 $H(\mathbb{N})$ 전체입니다. 따라서 (5)의 둘째 부등식에서 등호가 성립합니다. 가산집합들의 합집합이지만 첨자가 $H(\mathbb{N})$만큼 많으므로 합집합이 비가산이 됩니다.
:::

:::counterexample[첨자가 너무 많은 경우]
(3)에서 $|I| \le |K|$를 빼면 성립하지 않습니다. $W = I = H(\mathbb{N})$이고 $A_\alpha = \{\alpha\}$이면 모든 $A_\alpha$가 한 점이어서 $K = \mathbb{N}$에 대한 순서형 조건은 만족하지만, 합집합 $H(\mathbb{N})$은 비가산입니다.
:::

:::counterexample[$I$나 $K$가 작은 경우]
(1)의 둘째 문장에서 $K$가 무한집합이라는 가정을 빼면 성립하지 않습니다. $K = I = \{1, 2\}$이고 $A_1 = \{1, 2\}$, $A_2 = \{3, 4\}$이면 $|I| \le |K|$이고 두 집합 모두 $K$로 단사로 들어가지만 합집합은 원소가 넷입니다. 첫 문장의 $|I \times K|$는 원소가 넷이므로 맞습니다.
:::

## 확인 질문

:::check[$I = \emptyset$이면 각 부등식은 무엇을 말하는가?]
합집합도 $\emptyset$이고 $I \times K$, $I \times V$, $I \times H(K)$도 $\emptyset$입니다. 공집합의 크기는 어느 집합의 크기보다도 크지 않으므로 다섯 결론이 모두 성립합니다. 집합이 하나도 없으므로 $e$는 빈 함수입니다.
:::

:::check[$A_i$가 모두 가산이고 $I = \mathbb{N}$일 때, 왜 (5)의 첫 문장으로 합집합이 가산이라고 하지 않는가?]
첫 문장은 $A_i$의 원소마다 그 앞에 $A_i$의 원소가 유한 개일 때의 것입니다. 가산이라는 것만으로는 $A_i$의 줄이 $(\mathbb{N}, \le)$보다 길 수 있습니다. 예를 들어 $H(\mathbb{N})_{\prec \omega + 1}$은 가산이지만 $\omega$ 앞에 무한히 많은 원소가 있습니다. 단사의 족이 주어져 있지 않을 때 이 항목이 이런 $A_i$에 대하여 주는 것은 둘째 문장의 $|\bigcup_{i \in I} A_i| \le |H(\mathbb{N})|$입니다.
:::
