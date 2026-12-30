---
title: "다음 서수, 극한 서수, 상한"
title_en: "Successor Ordinals, Limit Ordinals, and Suprema"
aliases: [다음 서수, 극한 서수, 서수의 상한, successor ordinal, limit ordinal, supremum of ordinals]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "집합 X 의 서수를 0, 다음 서수, 극한 서수로 나누고, 서수의 집합이 위로 유계일 때 상한을 가지며 최대 원소가 없으면 그 상한이 극한 서수임을 보이고, X 의 서수 가운데 가장 큰 것이 있는 것은 X 가 유한집합일 때뿐임을 선택 공리 없이 증명한다."
requires: [order-type-in-a-hartogs-set, well-ordered-set, bounds-in-a-partially-ordered-set, finite-set, comparison-of-well-ordered-sets, order-preserving-map, nested-hartogs-sets, well-orders-of-products-and-sums, infinite-set-with-choice-function-has-countable-subset, well-orders-on-subsets]
sources:
  - ref: open-logic-project-text
    loc: "Successor and Limit Ordinals 절, 정의와 Proposition, content/set-theory/ordinals/opps.tex:11–39; defsupstrict 와 그 뒤의 Proposition, opps.tex:65–99"
    checked: original
    note: "출처는 α 의 다음 서수를 α ∪ {α} 로, 극한 서수를 공집합도 다음 서수도 아닌 서수로 정한다(11–17). 이 항목은 다음 서수를 H(X) 에서의 다음 원소로 정하고, 두 정의가 맞는다는 것은 (1)의 H(X)_{≺α+1} = H(X)_{≺α} ∪ {α} 와 (2)에 해당한다. 출처의 'least strict upper bound'(65–99)는 엄격한 상계 가운데 가장 작은 것이고, 각주(70–76)는 최대 원소가 있으면 그것이 보통의 상한과 다르다고 적는다. 이 항목의 sup 는 엄격하지 않은 보통의 상한이다."
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:91–102, 109–112"
    checked: original
    note: "출처는 서수의 집합의 상한을 합집합으로 정하고 그것이 모든 원소보다 크거나 같은 가장 작은 서수라고 적는다(109–112). 극한 서수 α 가 α 보다 작은 서수들의 합집합이라는 것(97–102)은 (3)의 (iv)에 해당한다."
  - ref: mathlib4-set-theory
    loc: "succ_le_iff', NoMaxOrder 인스턴스, type_lt_mem_range_succ_iff, isSuccPrelimit_type_lt_iff, SetTheory/Ordinal/Basic.lean:874, 881, 912, 931; zero_or_succ_or_isSuccLimit, SetTheory/Ordinal/Arithmetic.lean:145"
    checked: original
    note: "(5)는 type_lt_mem_range_succ_iff 와 isSuccPrelimit_type_lt_iff 에, (2)의 세 갈래는 zero_or_succ_or_isSuccLimit 에 해당한다. 출처에서는 한 우주의 서수에 최대 원소가 없고(881), 이 항목의 (4)는 집합 X 의 서수에 최대 원소가 있는지를 X 가 유한한지로 가른다."
  - ref: open-logic-project-text
    loc: "The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:19–62"
    checked: original
    note: "출처는 0 부터 시작하는 자연수에서 0 을 맨 뒤로 보낸 순서와 짝수 뒤에 홀수를 둔 순서를 든다. 예시 '자연수 위의 세 정렬'의 뒤의 두 정렬과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 집합이라 하자. $X$의 서수, $\operatorname{ot}_X$, $0$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이고, $H(X)$는 정렬집합이다. 다음 원소와 극한 원소는 [[well-ordered-set|정렬집합]]의 것이고, 상계, 위로 유계, 최대 원소, 상한은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

- $\alpha \in H(X)$가 $H(X)$의 최대 원소가 아니면 $H(X)$에서 $\alpha$의 다음 원소를 $\alpha + 1$로 쓴다. $\alpha$가 최대 원소이면 $\alpha + 1$을 $H(X)$에서 정하지 않는다.
- $\alpha \in H(X)$가 **다음 서수**(successor ordinal)인 것은 정확히 $\alpha = \beta + 1$인 $\beta \in H(X)$가 있을 때이다.
- $\alpha \in H(X)$가 **극한 서수**(limit ordinal)인 것은 정확히 $\alpha$가 $H(X)$의 극한 원소일 때이다.

다음이 성립한다.

1. (다음 서수) $\alpha \in H(X)$가 최대 원소가 아니라 하자. $\alpha \prec \alpha + 1$이고 $H(X)_{\prec \alpha + 1} = H(X)_{\prec \alpha} \cup \{\alpha\}$이다. $\beta \in H(X)$이면 $\alpha \prec \beta$인 것은 정확히 $\alpha + 1 \preceq \beta$일 때이고, $\beta \prec \alpha + 1$인 것은 정확히 $\beta \preceq \alpha$일 때이다. $\beta$도 최대 원소가 아니면, $\alpha \prec \beta$인 것은 정확히 $\alpha + 1 \prec \beta + 1$일 때이고 $\alpha = \beta$인 것은 정확히 $\alpha + 1 = \beta + 1$일 때이다.
2. (세 갈래) $\alpha \in H(X)$이면 "$\alpha = 0$이다", "$\alpha$는 다음 서수이다", "$\alpha$는 극한 서수이다" 가운데 정확히 하나가 성립한다. $\alpha$가 다음 서수이면 $\alpha = \beta + 1$인 $\beta$는 하나뿐이다. $\alpha$가 극한 서수인 것은 정확히 $\alpha \ne 0$이고 $\beta \prec \alpha$인 모든 $\beta \in H(X)$에서 $\beta + 1 \prec \alpha$일 때이다($\beta \prec \alpha$이면 $\beta$는 최대 원소가 아니므로 $\beta + 1$이 있다).
3. (상한) $A \subseteq H(X)$라 하자.
   - (i) $A$의 상한이 $H(X)$에 있는 것은 정확히 $A$가 $H(X)$에서 위로 유계일 때이고, 그때 $\sup A$는 $A$의 상계 전체의 최소 원소이다. $\sup \emptyset = 0$이다.
   - (ii) $A$가 위로 유계이고 $\beta \in H(X)$이면, $\sup A \preceq \beta$인 것은 정확히 모든 $\alpha \in A$에서 $\alpha \preceq \beta$일 때이고, $\beta \prec \sup A$인 것은 정확히 $\beta \prec \alpha$인 $\alpha \in A$가 있을 때이다.
   - (iii) $A$가 공집합이 아니고 위로 유계이며 최대 원소를 갖지 않으면 $\sup A$는 $A$에 속하지 않는 극한 서수이다.
   - (iv) $\alpha$가 $0$이거나 극한 서수이면 $\sup H(X)_{\prec \alpha} = \alpha$이고, $\alpha = \beta + 1$이면 $\sup H(X)_{\prec \alpha} = \beta$이다.
4. (가장 큰 서수) $H(X)$에 최대 원소가 있는 것은 정확히 $X$가 [[finite-set|유한집합]]일 때이다. 따라서 $X$가 무한집합이면 모든 $\alpha \in H(X)$에 대하여 $\alpha + 1 \in H(X)$가 있다. $X$가 원소를 $n$개 가지면 최대 원소는 $\operatorname{ot}_X(\{1, \dots, n\}, \le)$이다.
5. (순서형에서 읽기) $W$가 정렬집합이고 $|W| \le |X|$이며 $\alpha = \operatorname{ot}_X(W)$라 하자.
   - (i) $\alpha$가 다음 서수인 것은 정확히 $W$에 최대 원소가 있을 때이다. $m$이 $W$의 최대 원소이면 $\alpha = \operatorname{ot}_X(W_{\prec m}) + 1$이다.
   - (ii) $\alpha$가 극한 서수인 것은 정확히 $W$가 공집합이 아니고 최대 원소를 갖지 않을 때이다.
:::

:::english
Let $X$ be a set. The ordinals of $X$, $\operatorname{ot}_X$, $0$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals, and $H(X)$ is a well-ordered set. Successors and limit elements are as in the entry on well-ordered sets; upper bounds, bounded above, greatest elements and suprema are as in the entry on bounds.

- If $\alpha \in H(X)$ is not the greatest element of $H(X)$, the successor of $\alpha$ in $H(X)$ is written $\alpha + 1$. If $\alpha$ is the greatest element, $\alpha + 1$ is not defined in $H(X)$.
- $\alpha \in H(X)$ is a *successor ordinal* exactly when $\alpha = \beta + 1$ for some $\beta \in H(X)$.
- $\alpha \in H(X)$ is a *limit ordinal* exactly when it is a limit element of $H(X)$.

The following hold.

1. (Successors) Let $\alpha \in H(X)$ not be the greatest element. Then $\alpha \prec \alpha + 1$ and $H(X)_{\prec \alpha + 1} = H(X)_{\prec \alpha} \cup \{\alpha\}$. For $\beta \in H(X)$, $\alpha \prec \beta$ exactly when $\alpha + 1 \preceq \beta$, and $\beta \prec \alpha + 1$ exactly when $\beta \preceq \alpha$. If $\beta$ is also not the greatest element, then $\alpha \prec \beta$ exactly when $\alpha + 1 \prec \beta + 1$, and $\alpha = \beta$ exactly when $\alpha + 1 = \beta + 1$.
2. (Three cases) For $\alpha \in H(X)$ exactly one of the following holds: $\alpha = 0$; $\alpha$ is a successor ordinal; $\alpha$ is a limit ordinal. If $\alpha$ is a successor ordinal, there is only one $\beta$ with $\alpha = \beta + 1$. $\alpha$ is a limit ordinal exactly when $\alpha \ne 0$ and $\beta + 1 \prec \alpha$ for every $\beta \prec \alpha$ in $H(X)$ (such a $\beta$ is not the greatest element, so $\beta + 1$ exists).
3. (Suprema) Let $A \subseteq H(X)$.
   - (i) $A$ has a supremum in $H(X)$ exactly when $A$ is bounded above in $H(X)$, and then $\sup A$ is the least element of the set of upper bounds of $A$. We have $\sup \emptyset = 0$.
   - (ii) If $A$ is bounded above and $\beta \in H(X)$, then $\sup A \preceq \beta$ exactly when $\alpha \preceq \beta$ for all $\alpha \in A$, and $\beta \prec \sup A$ exactly when $\beta \prec \alpha$ for some $\alpha \in A$.
   - (iii) If $A$ is non-empty, bounded above and has no greatest element, then $\sup A$ is a limit ordinal not belonging to $A$.
   - (iv) If $\alpha$ is $0$ or a limit ordinal, then $\sup H(X)_{\prec \alpha} = \alpha$; if $\alpha = \beta + 1$, then $\sup H(X)_{\prec \alpha} = \beta$.
4. (The greatest ordinal) $H(X)$ has a greatest element exactly when $X$ is finite. Hence if $X$ is infinite, $\alpha + 1 \in H(X)$ exists for every $\alpha \in H(X)$. If $X$ has $n$ elements, the greatest element is $\operatorname{ot}_X(\{1, \dots, n\}, \le)$.
5. (Reading from the order type) Let $W$ be a well-ordered set with $|W| \le |X|$ and $\alpha = \operatorname{ot}_X(W)$.
   - (i) $\alpha$ is a successor ordinal exactly when $W$ has a greatest element. If $m$ is the greatest element of $W$, then $\alpha = \operatorname{ot}_X(W_{\prec m}) + 1$.
   - (ii) $\alpha$ is a limit ordinal exactly when $W$ is non-empty and has no greatest element.
:::

## 직관

서수들은 한 줄로 서 있고, 줄의 각 자리는 세 종류입니다. 맨 앞의 $0$, 바로 앞 자리가 있는 다음 서수, 앞에 서수가 있지만 바로 앞 자리는 없는 극한 서수입니다. 정렬집합 $W$의 모양으로 말하면 다음 서수는 "맨 뒤에 원소 하나가 서 있는 모양"이고 극한 서수는 "비어 있지 않은데 맨 뒤가 없는 모양"입니다. $\alpha + 1$은 모양이 $\alpha$인 줄의 맨 뒤에 원소 하나를 더 세운 모양입니다.

상한은 "이 서수들을 모두 덮는 가장 작은 서수"입니다. $H(X)$는 정렬집합이므로 덮는 서수가 하나라도 있으면 그 가운데 가장 작은 것이 있습니다. 문제는 덮는 서수가 $H(X)$ 안에 있느냐는 것뿐이고, 그래서 (3)은 "위로 유계이면"이라는 조건을 답니다.

(4)는 $X$가 무한집합이면 줄에 끝이 없다는 것입니다. 모양 $\alpha$를 $X$ 안에 놓은 뒤 원소 하나를 더 놓을 자리가 있어야 하는데, $\alpha$가 $X$를 다 써 버렸을 수도 있습니다. 그럴 때는 원소들을 한 칸씩 밀어 자리 하나를 비웁니다.

## 증명

:::idea
(1)–(3)은 정렬집합의 다음 원소, 극한 원소, 최소 원소에 관한 사실을 $H(X)$에서 읽은 것입니다. (5)는 $W$와 $H(X)_{\prec \alpha}$가 순서동형이라는 데서 나옵니다. (4)의 무한한 경우에는 $\alpha$를 $X$의 진부분집합 위의 정렬로 나타낸 뒤, 남은 원소 하나를 맨 뒤에 붙입니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "상계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호이다. $H(X)$의 순서는 전순서이므로 $\gamma \preceq \delta$가 아닌 것은 $\delta \prec \gamma$인 것과 같다.

**1의 증명.** $\alpha + 1$은 $\{\xi \in H(X) : \alpha \prec \xi\}$의 최소 원소이므로 $\alpha \prec \alpha + 1$이고, $\alpha \prec \beta$이면 $\alpha + 1 \preceq \beta$이다. 거꾸로 $\alpha + 1 \preceq \beta$이면 $\alpha \prec \alpha + 1 \preceq \beta$이다. 이 동치의 양쪽을 부정하면 $\beta \prec \alpha + 1$인 것은 정확히 $\beta \preceq \alpha$일 때이고, 따라서 $H(X)_{\prec \alpha + 1} = H(X)_{\prec \alpha} \cup \{\alpha\}$이다. $\beta$도 최대 원소가 아니면, $\alpha \prec \beta$인 것은 정확히 $\alpha + 1 \preceq \beta$일 때이고, 방금 보인 것을 $\beta$에 쓰면 이것은 정확히 $\alpha + 1 \prec \beta + 1$일 때이다. $\alpha$와 $\beta$의 구실을 바꾼 것도 성립하므로 $\alpha = \beta$인 것은 정확히 $\alpha + 1 = \beta + 1$일 때이다.

**2의 증명.** 순서형 (6)에 의해 $0 = \min H(X)$이므로 첫 두 문장은 정렬 (6)의 (ii)이다. $\alpha$가 극한 서수라 하자. 그러면 $\alpha \ne 0$이다. $\beta \prec \alpha$이면 (1)에 의해 $\beta + 1 \preceq \alpha$이고, $\beta + 1 = \alpha$이면 $\alpha$가 다음 서수가 되어 첫 문장에 어긋나므로 $\beta + 1 \prec \alpha$이다. 거꾸로 $\alpha \ne 0$이고 $\beta \prec \alpha$인 모든 $\beta$에서 $\beta + 1 \prec \alpha$라 하자. $\alpha = \beta + 1$인 $\beta$가 있으면 $\beta \prec \alpha$이므로 $\alpha = \beta + 1 \prec \alpha$가 되어 모순이다. 따라서 $\alpha$는 $0$도 다음 서수도 아니고, 첫 문장에 의해 극한 서수이다.

**3의 증명.** (i) 상한은 상계이므로 상한이 있으면 $A$는 위로 유계이다. $A$가 위로 유계이면 $A$의 상계 전체의 집합은 정렬집합 $H(X)$의 공집합이 아닌 부분집합이므로 최소 원소를 갖고, 그것이 상한의 정의를 만족한다. $\sup \emptyset = \min H(X) = 0$은 상계 (7)이다.

(ii) 모든 $\alpha \in A$에서 $\alpha \preceq \beta$라는 것은 $\beta$가 $A$의 상계라는 것이고, $\sup A$는 상계 가운데 최소이므로 이것은 $\sup A \preceq \beta$와 같다(거꾸로 $\sup A \preceq \beta$이면 $\alpha \preceq \sup A \preceq \beta$이다). 양쪽을 부정하면 둘째 동치가 된다.

(iii) $s = \sup A$라 하자. $s \in A$이면 상계 (4)에 의해 $s$가 $A$의 최대 원소가 되므로 $s \notin A$이다. $\alpha \in A$를 하나 잡으면 $\alpha \preceq s$이고 $\alpha \ne s$이므로 $\alpha \prec s$이고, $s \ne 0$이다. $s = \beta + 1$인 $\beta$가 있다고 하자. $\beta \prec s$이므로 (ii)에 의해 $\beta \prec \alpha$인 $\alpha \in A$가 있고, (1)에 의해 $s = \beta + 1 \preceq \alpha \preceq s$가 되어 $s = \alpha \in A$이다. 이는 모순이므로 (2)에 의해 $s$는 극한 서수이다.

(iv) $\alpha = 0$이면 $H(X)_{\prec \alpha} = \emptyset$이고 (i)에 의해 상한은 $0$이다. $\alpha$가 극한 서수이면 $\alpha$는 $H(X)_{\prec \alpha}$의 상계이고, $\beta \prec \alpha$이면 (2)에 의해 $\beta + 1 \in H(X)_{\prec \alpha}$이고 $\beta \prec \beta + 1$이므로 $\beta$는 상계가 아니다. 따라서 $\alpha$가 가장 작은 상계이다. $\alpha = \beta + 1$이면 (1)에 의해 $\beta$가 $H(X)_{\prec \alpha}$의 최대 원소이므로 상계 (4)에 의해 상한은 $\beta$이다.

**5의 증명.** 순서형 (4)에 의해 순서동형사상 $\varphi : W \to H(X)_{\prec \alpha}$가 있고 $\varphi(w) = \operatorname{ot}_X(W_{\prec w})$이다. [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (ii)에 의해 $m$이 $W$의 최대 원소인 것은 정확히 $\varphi(m)$이 $H(X)_{\prec \alpha}$의 최대 원소일 때이다.

(i) 정렬 (6)의 (ii)에 의해 $\alpha$가 다음 서수인 것은 정확히 $H(X)_{\prec \alpha}$가 최대 원소를 가질 때이고, 그때 $\alpha$는 그 최대 원소의 다음 원소이다. 따라서 $W$에 최대 원소 $m$이 있으면 $\alpha = \varphi(m) + 1 = \operatorname{ot}_X(W_{\prec m}) + 1$이다. (ii) 극한 원소의 정의에 의해 $\alpha$가 극한 서수인 것은 정확히 $H(X)_{\prec \alpha}$가 공집합이 아니고 최대 원소를 갖지 않을 때이고, 이것은 $W$에 대한 같은 조건과 같다.

**4의 증명.** $X$가 원소를 $n$개 가지면 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (5)에 의해 $\operatorname{ot}_X(\{1, \dots, n\}, \le)$가 $H(X)$의 최대 원소이다.

$X$가 무한집합이라 하고 $\alpha \in H(X)$라 하자. $\alpha \prec \beta$인 $\beta \in H(X)$를 찾으면 $\alpha$는 최대 원소가 아니다. 순서형 (1)에 의해 $\alpha = \operatorname{ot}_X(S, R)$인 $(S, R) \in \mathcal{W}(X)$가 있다.

먼저 $S \ne X$라 하고 $x \in X - S$를 하나 잡는다. $U = (S \times \{0\}) \cup (\{x\} \times \{1\})$에 $(S, R)$ 뒤에 원소 하나짜리 정렬집합 $\{x\}$를 이어 붙인 순서를 주면, [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (2)에 의해 $U$는 정렬집합이고 $(S, R)$는 $U$보다 짧다. $(s, 0)$을 $s$로, $(x, 1)$을 $x$로 보내는 함수는 $x \notin S$이므로 $U$에서 $X$로의 단사이고 $|U| \le |X|$이다. 순서형 (2)에 의해 $\alpha \prec \operatorname{ot}_X(U)$이다.

이제 $S = X$라 하자. $(X, R)$은 정렬집합이다. $X$가 $(\mathbb{N}, \le)$보다 짧으면 정렬 (7)의 (i)에 의해 $X$에서 어떤 $\{1, \dots, n - 1\}$로의 전단사가 있어 $X$가 유한집합이 되므로, $X$는 $(\mathbb{N}, \le)$보다 짧지 않다. 비교 (5)에 의해 $(\mathbb{N}, \le)$에서 $(X, R)$로의 엄격하게 순서를 지키는 함수 $a$가 있고, $\mathbb{N}$의 순서가 전순서이므로 $a$는 단사이다(순서를 지키는 함수와 순서동형의 (1)의 (iii)). [[infinite-set-with-choice-function-has-countable-subset|선택함수가 있는 무한집합의 가산 무한 부분집합]]의 (3)은 선택함수 없이 이 $a$만으로 $h(X) = X - \{a(1)\}$인 단사 $h : X \to X$를 준다. [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)를 $h$에 쓰면 $(X, R)$과 순서동형인 $(h(X), R') \in \mathcal{W}(X)$가 있고, 순서형 (1)에 의해 $\alpha = \operatorname{ot}_X(h(X), R')$이다. $h(X) \ne X$이므로 앞 문단에 의해 $\alpha \prec \beta$인 $\beta \in H(X)$가 있다.
:::

## 예시와 반례

:::example[자연수 위의 세 정렬]
[[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 세 정렬을 봅시다. 보통의 순서 $(\mathbb{N}, \le)$에는 최대 원소가 없으므로 (5)에 의해 그 순서형은 극한 서수입니다. $1$을 맨 뒤로 보낸 순서에는 최대 원소 $1$이 있고, $1$ 앞의 원소 전체는 $\{2, 3, 4, \dots\}$에 보통의 순서를 준 것이라 $(\mathbb{N}, \le)$와 순서동형입니다. 그래서 그 순서형은 $\operatorname{ot}_{\mathbb{N}}(\mathbb{N}, \le) + 1$입니다. 짝수 뒤에 홀수를 둔 순서에는 최대 원소가 없으므로 순서형이 다시 극한 서수입니다.
:::

:::example[원소가 둘인 집합]
$X$가 원소를 $2$개 가지면 $H(X)$는 원소가 셋이고, 차례로 $0$, $0 + 1$, $(0 + 1) + 1$입니다. 마지막 서수가 최대 원소이고 그 다음 서수는 $H(X)$에 없습니다. $X$를 원소가 $3$개인 집합으로 키우면 그 서수의 다음 서수가 생깁니다. $\alpha + 1$이 있는지는 $\alpha$뿐 아니라 $X$에도 달려 있습니다.
:::

:::counterexample[최대 원소를 가진 집합의 상한]
(3)의 (iii)에서 "최대 원소를 갖지 않으며"를 빼면 결론이 성립하지 않습니다. $X = \mathbb{N}$이고 $A = \{0, 0 + 1\}$이면 $\sup A = 0 + 1$은 $A$에 속하고 다음 서수입니다. "공집합이 아니고"를 빼도 그렇습니다. $\sup \emptyset = 0$은 극한 서수가 아닙니다.
:::

## 확인 질문

:::check[$\alpha$가 극한 서수이고 $\beta \prec \alpha$이면 $\beta$와 $\alpha$ 사이에 서수가 몇 개 있는가?]
무한히 많습니다. $C = \{\gamma \in H(X) : \beta \prec \gamma \prec \alpha\}$는 (2)에 의해 $\beta + 1$을 원소로 가지므로 공집합이 아닙니다. $\gamma \in C$이면 다시 (2)에 의해 $\gamma + 1 \in C$이고 $\gamma \prec \gamma + 1$이므로 $C$에는 최대 원소가 없습니다. 공집합이 아닌 유한한 전순서집합에는 최대 원소가 있으므로 $C$는 무한집합입니다.
:::

:::check[$X$가 무한집합이면 $H(X)$ 전체는 $H(X)$에서 상한을 갖는가?]
갖지 않습니다. $H(X)$의 상계가 $H(X)$ 안에 있으면 그것은 $H(X)$의 최대 원소인데, (4)에 의해 최대 원소가 없습니다. 그래서 (3)의 "위로 유계"라는 조건은 저절로 성립하는 것이 아닙니다.
:::
