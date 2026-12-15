---
title: 사전식 곱과 이어 붙인 합의 정렬
title_en: Well-Orders on Lexicographic Products and Ordered Sums
aliases: [사전식 곱의 정렬, 이어 붙인 합의 정렬, 정렬의 곱과 합, 자연수 위의 여러 정렬, well-order of lexicographic product, well-order of ordered sum]
kind: theorem
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 두 정렬집합의 사전식 곱과 이어 붙인 합이 다시 정렬집합임을 증명하고, 순서동형사상이 최소 원소·최대 원소·다음 원소·극한 원소를 옮긴다는 것을 써서 자연수 집합 위의 서로 순서동형이 아닌 세 정렬과, 붙이는 차례를 바꾸면 순서동형이 아니게 되는 이어 붙인 합을 보인다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, even-and-odd, prime-number, well-ordering-principle, natural-numbers-are-infinite, inverse-function, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, lexicographic-and-ordered-sum, well-ordered-set, initial-segments-of-well-ordered-sets, strictly-order-preserving-maps-on-well-ordered-sets, comparison-of-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Addition 절, content/set-theory/ord-arithmetic/addition.tex:25–28 (disjoint sum), 32–44 (reverse lexicographic ordering), 57–64 (Lemma ordsumlessiswo), 71–81 (α + 1), 184–203 (Proposition ordsumnotcommute 와 설명); Ordinal Multiplication 절, content/set-theory/ord-arithmetic/multiplication.tex:18–36 (Lemma ordtimeslessiswo); The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:8–62"
    checked: original
    note: "출처는 꼬리표 0, 1 로 서로소인 합 A ⊔ B = (A × {0}) ∪ (B × {1}) 을 정의하고(addition.tex:25–28), 둘째 성분을 먼저 비교하는 '거꾸로 된 사전식 순서'를 서수의 쌍에 정의해(addition.tex:32–44), ⟨α ⊔ β, 그 순서⟩ 가 정렬임을 'X 의 원소 가운데 둘째 성분이 가장 작은 것들을 모은 뒤 그 가운데 첫째 성분이 가장 작은 것을 고른다'는 증명으로 보인다(addition.tex:57–64). 곱 α × β 의 정렬도 같은 순서로 정의하고 증명은 '덧셈과 똑같다'고 적는다(multiplication.tex:18–36). 이 항목은 lexicographic-and-ordered-sum 의 ⪯_lex(첫째 성분을 먼저 비교)와 ⪯_sum 을 쓰므로 비교하는 성분의 차례가 출처와 반대이고, 서수가 아닌 아무 정렬집합에 대해 (1)과 (2)를 증명한다. (1)의 증명은 출처의 증명과 같은 발상(먼저 한 성분의 최소, 그다음 다른 성분의 최소)을 분리 공리로 정한 두 집합의 최소 원소로 적은 것이다. (4)의 세 정렬 가운데 (ii)와 (iii)은 출처 idea.tex:8–62 의 '0 을 맨 뒤로 옮긴 순서'와 '짝수 뒤에 홀수를 둔 순서'와 같은 모양이다(출처는 0 부터 세는 자연수이고 이 사이트는 1 부터이므로 맨 뒤로 보내는 수가 1 이다). 출처는 보통의 순서에는 마지막 원소가 없고 0 을 맨 뒤로 옮긴 순서에는 있다고 적고(idea.tex:35–37), 짝수 뒤에 홀수를 둔 순서를 'ω-sequence 뒤에 또 하나의 ω-sequence'라고 적는다(idea.tex:61–62). 출처의 Proposition(α + 1 은 α 의 다음 서수, addition.tex:71–81)은 α 뒤에 원소 하나를 이어 붙인 합으로 가는 순서동형사상을 f(γ) = (γ, 0), f(α) = (0, 1) 로 준다. (5)의 둘째 부분은 같은 모양(끝없는 줄 뒤에 원소 하나)을 다룬다. (5)는 출처의 Proposition ordsumnotcommute(1 + ω = ω 이고 ω < ω + 1)와 그 설명(앞에 원소 하나를 더해도 순서형이 바뀌지 않는다)과 같은 내용을 서수 없이 순서동형으로 적은 것이다."
  - ref: sep-settheory-early
    loc: "2. Consolidation 절, 'The study of the transfinite ordinals directed Cantor’s attention' 로 시작하는 문단"
    checked: original
    note: "출처는 칸토어가 자연수를 다시 늘어놓아 순서형 ω + 1, ω·2, ω·3 등에 맞출 수 있었다고 적고, 예로 2, 4, 6, …, 5, 15, 25, 35, …, 1, 3, 7, 9, … 가 ω·3 이라고 적는다. (4)의 (iii)(짝수 뒤에 홀수)은 같은 발상으로 자연수를 두 줄로 늘어놓은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$(A, \preceq_A)$와 $(B, \preceq_B)$를 [[well-ordered-set|정렬집합]]이라 하자. 사전식 순서 $\preceq_{\mathrm{lex}}$, 꼬리표를 붙인 합집합 $U = (A \times \{0\}) \cup (B \times \{1\})$, 이어 붙인 순서 $\preceq_{\mathrm{sum}}$, 함수 $u_0$, $u_1$은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 것이고, 최소 원소·최대 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 다음 원소·극한 원소는 [[well-ordered-set|정렬집합]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. 다음이 성립한다.

1. (사전식 곱) $(A \times B, \preceq_{\mathrm{lex}})$는 정렬집합이다. $A \times B$의 공집합이 아닌 부분집합 $E$에서 $a_0 = \min\{a \in A : (a, b) \in E \text{인 } b \in B \text{가 있다}\}$, $b_0 = \min\{b \in B : (a_0, b) \in E\}$로 두면 $(a_0, b_0)$이 $E$의 최소 원소이다.
2. (이어 붙인 합) $(U, \preceq_{\mathrm{sum}})$은 정렬집합이다. $A \times \{0\}$은 $U$의 시작 마디이고, $B \ne \emptyset$이면 $A$는 $(U, \preceq_{\mathrm{sum}})$보다 짧다.
3. (순서동형사상이 옮기는 것) $(W, \preceq)$와 $(W', \preceq')$가 정렬집합이고 $\varphi$가 그 사이의 순서동형사상이며 $a \in W$라 하자.
   - (i) $a$가 $W$의 최소 원소(최대 원소)인 것은 정확히 $\varphi(a)$가 $W'$의 최소 원소(최대 원소)일 때이다.
   - (ii) $c \in W$가 $a$의 다음 원소인 것은 정확히 $\varphi(c)$가 $\varphi(a)$의 다음 원소일 때이다.
   - (iii) $a$가 극한 원소인 것은 정확히 $\varphi(a)$가 극한 원소일 때이다.

   따라서 한쪽에만 최대 원소가 있거나 한쪽에만 극한 원소가 있는 두 정렬집합은 순서동형이 아니다.
4. (자연수 위의 세 정렬) $\mathbb{N}$ 위의 다음 세 관계는 정렬 순서이고, 세 정렬집합 $(\mathbb{N}, \le)$, $(\mathbb{N}, \preceq_1)$, $(\mathbb{N}, \preceq_2)$ 가운데 어느 두 개도 순서동형이 아니다.
   - (i) 보통의 순서 $\le$. 최대 원소도 극한 원소도 없다.
   - (ii) $1$을 맨 뒤로 보낸 순서 $\preceq_1$: $x \preceq_1 y$인 것은 정확히 "$x \ne 1$, $y \ne 1$이고 $x \le y$"이거나 "$y = 1$"일 때이다. $1$이 최대 원소이다.
   - (iii) 짝수 뒤에 홀수를 둔 순서 $\preceq_2$: $x \preceq_2 y$인 것은 정확히 "$x$와 $y$가 둘 다 짝수이거나 둘 다 홀수이고 $x \le y$"이거나 "$x$가 짝수이고 $y$가 홀수"일 때이다. 최대 원소가 없고, $1$은 극한 원소이다.
5. (붙이는 차례) $p$를 아무 대상이라 하고 원소 하나로 된 집합 $\{p\}$ 위의 부분순서 $\preceq_p = \{(p, p)\}$를 둔다. $(\{p\}, \preceq_p)$ 뒤에 $(\mathbb{N}, \le)$를 이어 붙인 정렬집합은 $(\mathbb{N}, \le)$와 순서동형이고, $(\mathbb{N}, \le)$ 뒤에 $(\{p\}, \preceq_p)$를 이어 붙인 정렬집합은 $(\mathbb{N}, \le)$와 순서동형이 아니며 $(\mathbb{N}, \le)$는 그보다 짧다.
:::

:::english
Let $(A, \preceq_A)$ and $(B, \preceq_B)$ be well-ordered sets. The lexicographic order $\preceq_{\mathrm{lex}}$, the tagged union $U = (A \times \{0\}) \cup (B \times \{1\})$, the ordered sum $\preceq_{\mathrm{sum}}$, and the maps $u_0$, $u_1$ are as for lexicographic orders and ordered sums; least and greatest elements are as for partially ordered sets, successors and limit elements as for well-ordered sets, and "shorter" as in the comparison theorem. Then:

1. (Lexicographic product) $(A \times B, \preceq_{\mathrm{lex}})$ is a well-ordered set. For a nonempty subset $E$ of $A \times B$, putting $a_0 = \min\{a \in A : (a, b) \in E \text{ for some } b \in B\}$ and $b_0 = \min\{b \in B : (a_0, b) \in E\}$, the pair $(a_0, b_0)$ is the least element of $E$.
2. (Ordered sum) $(U, \preceq_{\mathrm{sum}})$ is a well-ordered set. $A \times \{0\}$ is an initial segment of $U$, and if $B \ne \emptyset$, then $A$ is shorter than $(U, \preceq_{\mathrm{sum}})$.
3. (What order isomorphisms carry) Let $(W, \preceq)$ and $(W', \preceq')$ be well-ordered sets, $\varphi$ an order isomorphism between them, and $a \in W$.
   - (i) $a$ is the least (greatest) element of $W$ exactly when $\varphi(a)$ is the least (greatest) element of $W'$.
   - (ii) $c \in W$ is the successor of $a$ exactly when $\varphi(c)$ is the successor of $\varphi(a)$.
   - (iii) $a$ is a limit element exactly when $\varphi(a)$ is a limit element.

   Hence two well-ordered sets of which only one has a greatest element, or only one has a limit element, are not order-isomorphic.
4. (Three well-orders on the natural numbers) The following three relations on $\mathbb{N}$ are well-orders, and no two of the well-ordered sets $(\mathbb{N}, \le)$, $(\mathbb{N}, \preceq_1)$, $(\mathbb{N}, \preceq_2)$ are order-isomorphic.
   - (i) The usual order $\le$. It has no greatest element and no limit element.
   - (ii) The order $\preceq_1$ moving $1$ to the end: $x \preceq_1 y$ exactly when "$x \ne 1$, $y \ne 1$ and $x \le y$" or "$y = 1$". Its greatest element is $1$.
   - (iii) The order $\preceq_2$ putting the odd numbers after the even numbers: $x \preceq_2 y$ exactly when "$x$ and $y$ are both even or both odd and $x \le y$" or "$x$ is even and $y$ is odd". It has no greatest element, and $1$ is a limit element.
5. (Order of concatenation) Let $p$ be any object and let $\preceq_p = \{(p, p)\}$ be the partial order on the one-element set $\{p\}$. The well-ordered set obtained by putting $(\mathbb{N}, \le)$ after $(\{p\}, \preceq_p)$ is order-isomorphic to $(\mathbb{N}, \le)$; the one obtained by putting $(\{p\}, \preceq_p)$ after $(\mathbb{N}, \le)$ is not order-isomorphic to $(\mathbb{N}, \le)$, and $(\mathbb{N}, \le)$ is shorter than it.
:::

## 직관

사전식 곱 $A \times B$는 $A$의 원소마다 $B$의 사본을 하나씩 두고, 그 사본들을 $A$의 순서대로 늘어놓은 줄입니다. 그 안에서 맨 앞을 찾으려면, 먼저 "어느 사본에 원소가 있는가"를 보고 가장 앞의 사본 $a_0$을 잡은 뒤, 그 사본 안에서 가장 앞의 원소를 잡으면 됩니다((1)). 두 번 모두 정렬집합의 최소 원소를 쓰므로 아무것도 고르지 않습니다. 이어 붙인 합은 $A$의 줄 뒤에 $B$의 줄을 잇는 것이고, 맨 앞은 $A$ 쪽에 원소가 있으면 거기서, 없으면 $B$ 쪽에서 찾습니다((2)).

같은 집합 $\mathbb{N}$도 순서를 바꾸면 서로 다른 모양의 정렬집합이 됩니다((4)). $1$을 맨 뒤로 보낸 순서는 끝없는 줄 뒤에 원소 하나가 붙은 모양이라 최대 원소가 있고, 짝수 뒤에 홀수를 둔 순서는 끝없는 줄 두 개를 이은 모양이라 둘째 줄의 첫 원소 $1$이 극한 원소입니다. 순서동형사상은 이런 모양을 그대로 옮기므로((3)), 한쪽에만 있는 모양 하나로 순서동형이 아님을 보일 수 있습니다.

(5)는 이어 붙이는 차례가 중요하다는 것입니다. 끝없는 줄의 앞에 원소 하나를 더하면 모두 한 칸씩 밀릴 뿐 모양이 같지만, 뒤에 더하면 최대 원소가 생깁니다.

## 증명

:::idea
(1)과 (2)는 직관에서 말한 대로 최소 원소를 두 번 찾습니다. (4)의 둘째와 셋째 순서는 이어 붙인 합의 정렬을 $\mathbb{N}$으로 당겨 온 것([[well-ordered-set|정렬집합]]의 (5)의 (ii))이어서 정렬 순서이고, 순서동형이 아니라는 것은 (3)으로 보입니다.
:::

:::proof
아래에서 "곱합 (n)"은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호, "마디 (n)"은 [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 번호이다.

**1의 증명.** 곱합 (2)의 (i)에 의해 $\preceq_{\mathrm{lex}}$는 전순서이다. $E \subseteq A \times B$가 공집합이 아니라 하자. $E_1 = \{a \in A : (a, b) \in E \text{인 } b \in B \text{가 있다}\}$는 $A$의 조건으로 정한 부분집합이고, $E$의 원소 $(a, b)$에서 $a \in E_1$이므로 공집합이 아니다. 정렬 (3)의 (i)에 의해 $a_0 = \min E_1$이 있다. $a_0 \in E_1$이므로 $E_2 = \{b \in B : (a_0, b) \in E\}$는 공집합이 아니고 $b_0 = \min E_2$가 있으며 $(a_0, b_0) \in E$이다. $(a, b) \in E$라 하자. $a \in E_1$이므로 $a_0 \preceq_A a$이다. $a_0 \prec_A a$이면 $\preceq_{\mathrm{lex}}$의 정의에 의해 $(a_0, b_0) \preceq_{\mathrm{lex}} (a, b)$이다. $a_0 = a$이면 $b \in E_2$이므로 $b_0 \preceq_B b$이고, 역시 $(a_0, b_0) \preceq_{\mathrm{lex}} (a, b)$이다. 따라서 $(a_0, b_0)$은 $E$의 최소 원소이다.

**2의 증명.** 곱합 (5)에 의해 $\preceq_{\mathrm{sum}}$은 전순서이다. $E \subseteq U$가 공집합이 아니라 하자. $E_0 = \{x \in A : (x, 0) \in E\}$가 공집합이 아니면 $x_0 = \min E_0$이 있고, $(x_0, 0)$이 $E$의 최소 원소이다. $E$의 원소는 곱합 (4)에 의해 $x \in E_0$인 $(x, 0)$이거나 $y \in B$인 $(y, 1)$이고, 앞의 것이면 $x_0 \preceq_A x$이므로 $(x_0, 0) \preceq_{\mathrm{sum}} (x, 0)$이며, 뒤의 것이면 곱합 (6)의 (ii)에 의해 $(x_0, 0) \prec_{\mathrm{sum}} (y, 1)$이다. $E_0 = \emptyset$이면 $E$의 원소는 모두 $(y, 1)$ 꼴이고, $E_1 = \{y \in B : (y, 1) \in E\}$는 공집합이 아니므로 $y_0 = \min E_1$이 있으며, $(y, 1) \in E$이면 $y_0 \preceq_B y$이므로 $(y_0, 1)$이 $E$의 최소 원소이다. 따라서 $(U, \preceq_{\mathrm{sum}})$은 정렬집합이다.

$A \times \{0\}$은 곱합 (6)의 (iii)에 의해 시작 마디이다. $B \ne \emptyset$이면 $b_0 = \min B$가 있고, 곱합 (6)의 (iv)에 의해 $(b_0, 1)$보다 엄격하게 작은 $U$의 원소 전체는 $(A \times \{0\}) \cup (\{y \in B : y \prec_B b_0\} \times \{1\})$인데, 정렬 (3)의 (ii)에 의해 $\{y \in B : y \prec_B b_0\} = \emptyset$이므로 이것은 $A \times \{0\}$이다. 곱합 (6)의 (i)에 의해 $u_0$은 $(A, \preceq_A)$에서 $(A \times \{0\}, \preceq_{\mathrm{sum}}) = (U_{\prec_{\mathrm{sum}} (b_0, 1)}, \preceq_{\mathrm{sum}})$로의 순서동형사상이므로 $A$는 $U$보다 짧다.

**3의 증명.** 동형 (6)의 (ii)를 $E = W$에 쓰면 $a$가 $W$의 최소(최대) 원소인 것은 정확히 $\varphi(a)$가 $\varphi(W) = W'$의 최소(최대) 원소일 때이다. 동형 (6)의 (iv)를 $C = W$에 쓰면 $\varphi(W_{\prec a}) = W'_{\prec' \varphi(a)}$이다. 또 $\varphi$가 전단사이고 동형 (2)의 (c)에 의해 $a \prec x$인 것이 정확히 $\varphi(a) \prec' \varphi(x)$일 때이므로 $\varphi(\{x \in W : a \prec x\}) = \{y \in W' : \varphi(a) \prec' y\}$이다.

(ii) $c$가 $a$의 다음 원소인 것은 정확히 $c$가 $\{x \in W : a \prec x\}$의 최소 원소일 때이고, 동형 (6)의 (ii)를 이 집합에 쓰면 이것은 정확히 $\varphi(c)$가 $\{y \in W' : \varphi(a) \prec' y\}$의 최소 원소, 곧 $\varphi(a)$의 다음 원소일 때이다.

(iii) $W_{\prec a}$가 공집합인 것은 정확히 그 상 $W'_{\prec' \varphi(a)}$가 공집합일 때이고, 동형 (6)의 (ii)를 $E = W_{\prec a}$에 쓰면 $W_{\prec a}$가 최대 원소를 갖는 것은 정확히 $W'_{\prec' \varphi(a)}$가 최대 원소를 가질 때이다. 극한 원소의 정의에 이것을 넣는다.

마지막 문장: 순서동형사상 $\varphi$가 있고 $W$에만 최대 원소 $M$이 있으면 (i)에 의해 $\varphi(M)$이 $W'$의 최대 원소가 되어 어긋난다. $W'$에만 있으면 $\varphi^{-1}$(동형 (4)의 (iii))에 같은 것을 쓴다. 극한 원소도 (iii)으로 같다.

**4의 증명.** 아래의 정수에 관한 사실은 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)이고, 자연수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실이다. 정렬 (4)에 의해 $\mathbb{N}$의 부분집합에 $\le$를 제한한 순서는 정렬 순서이다.

(i) 정렬 (7)의 (i)이다.

(ii) $A = \mathbb{N} - \{1\}$과 $B = \{1\}$에 $\le$를 제한한 정렬집합을 이어 붙인 $(U, \preceq_{\mathrm{sum}})$을 생각하자. 함수 $f : \mathbb{N} \to U$를 $n \ne 1$이면 $f(n) = (n, 0)$, $f(1) = (1, 1)$로 정하면, 곱합 (4)에 의해 $f$는 단사이다. 정렬 (5)의 (ii)에 의해 $R_f = \{(x, y) : f(x) \preceq_{\mathrm{sum}} f(y)\}$는 $\mathbb{N}$ 위의 정렬 순서이다. $R_f$가 $\preceq_1$과 같음을 보인다. $x, y \ne 1$이면 $f(x) \preceq_{\mathrm{sum}} f(y)$는 $x \le y$와 같다. $y = 1$이면 $f(y) = (1, 1)$이고, $x \ne 1$이면 꼬리표가 $0$, $1$이어서, $x = 1$이면 $(1, 1) \preceq_{\mathrm{sum}} (1, 1)$이어서 $f(x) \preceq_{\mathrm{sum}} f(y)$이다. $x = 1$이고 $y \ne 1$이면 $f(x) = (1, 1)$, $f(y) = (y, 0)$이고 꼬리표가 $1$, $0$인 쌍은 $\preceq_{\mathrm{sum}}$의 세 경우 가운데 어느 것도 아니므로 $f(x) \preceq_{\mathrm{sum}} f(y)$가 아니다. 이것은 정확히 $\preceq_1$의 정의이다. 모든 $x$에서 $x \preceq_1 1$이므로 $1$은 최대 원소이다.

(iii) 짝수인 자연수 전체 $A$와 홀수인 자연수 전체 $B$에 $\le$를 제한한 정렬집합을 이어 붙인 $(U, \preceq_{\mathrm{sum}})$을 생각하고, $n$이 짝수이면 $f(n) = (n, 0)$, 홀수이면 $f(n) = (n, 1)$로 정한다. 곱합 (4)에 의해 $f$는 단사이고, (ii)와 같이 경우를 나누면 $R_f$는 $\preceq_2$와 같다. 따라서 정렬 (5)의 (ii)에 의해 $\preceq_2$는 정렬 순서이다. $n \in \mathbb{N}$이면 $n + 2$는 $n$과 같은 쪽(짝수 또는 홀수)이고 (L3)과 (Z6)에 의해 $n < n + 2$이므로 $n \prec_2 n + 2$이다. 따라서 최대 원소가 없다. $\mathbb{N}_{\prec_2 1}$은 짝수 전체이다. 짝수 $x$는 $x \prec_2 1$이고, 홀수 $x \ne 1$은 [[prime-number]]의 (Z1)에 의해 $1 < x$이어서 $1 \prec_2 x$이기 때문이다. 짝수 전체는 $2$를 품어 공집합이 아니고, 그 원소 $x$마다 $x \prec_2 x + 2$인 짝수 $x + 2$가 있어 최대 원소가 없으므로 $1$은 극한 원소이다.

세 정렬 사이: $(\mathbb{N}, \le)$와 $(\mathbb{N}, \preceq_2)$에는 최대 원소가 없고 $(\mathbb{N}, \preceq_1)$에는 있으므로, (3)에 의해 $(\mathbb{N}, \preceq_1)$은 다른 둘과 순서동형이 아니다. $(\mathbb{N}, \preceq_2)$에는 극한 원소가 있고 $(\mathbb{N}, \le)$에는 없으므로 둘은 순서동형이 아니다.

**5의 증명.** $V_1 = (\{p\} \times \{0\}) \cup (\mathbb{N} \times \{1\})$에 $\{p\}$ 뒤에 $\mathbb{N}$을 이어 붙인 순서를 주고, $g : \mathbb{N} \to V_1$을 $g(1) = (p, 0)$, $n \ne 1$이면 $g(n) = (n - 1, 1)$로 정한다. $n \ne 1$이면 정렬 (7)의 (i)의 증명에서처럼 $n - 1 \in \mathbb{N}$이다. $g$는 전단사이다. $V_1$의 원소는 $(p, 0)$이거나 $m \in \mathbb{N}$인 $(m, 1)$이고, $(m, 1) = g(m + 1)$이며 (L3)과 (Z6)에 의해 $1 < m + 1$이어서 $m + 1 \ne 1$이기 때문이다. $g(n) = g(m)$이면, 꼬리표가 같아야 하므로 둘 다 $1$이거나, 둘 다 $1$이 아니고 $n - 1 = m - 1$이어서 $n = m$이다. $x < y$이면, $x = 1$일 때 $g(x) = (p, 0) \prec_{\mathrm{sum}} g(y)$이고, $x \ne 1$일 때 $y \ne 1$이고 (Z7)에 의해 $x - 1 < y - 1$이므로 $g(x) \prec_{\mathrm{sum}} g(y)$이다. 정렬 (7)의 (i)과 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 $g$는 순서동형사상이다.

$V_2 = (\mathbb{N} \times \{0\}) \cup (\{p\} \times \{1\})$에 $\mathbb{N}$ 뒤에 $\{p\}$를 이어 붙인 순서를 주면, 곱합 (7)의 (ii)에 의해 $(p, 1)$이 최대 원소이다. $(\mathbb{N}, \le)$에는 최대 원소가 없으므로 (3)에 의해 둘은 순서동형이 아니다. (2)에 의해 $(\mathbb{N}, \le)$는 $V_2$보다 짧다.
:::

## 확인 질문

:::check[$(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$의 부분집합 $E = \{(2, 5), (2, 3), (4, 1)\}$의 최소 원소는 무엇인가?]
$(2, 3)$입니다. (1)의 방법대로 첫째 성분의 집합 $\{2, 4\}$의 최소 원소 $2$를 잡고, 첫째 성분이 $2$인 원소의 둘째 성분 $\{5, 3\}$의 최소 원소 $3$을 잡습니다. 둘째 성분이 가장 작은 $(4, 1)$이 아닙니다.
:::

:::check[$(\mathbb{N}, \preceq_2)$에서 $4$의 다음 원소와 $3$의 다음 원소는 무엇인가?]
$6$과 $5$입니다. $4$보다 뒤의 원소는 $4$보다 큰 짝수와 모든 홀수이고, 그 가운데 맨 앞은 $6$입니다. $3$보다 뒤의 원소는 $3$보다 큰 홀수이고 그 가운데 맨 앞은 $5$입니다.
:::
