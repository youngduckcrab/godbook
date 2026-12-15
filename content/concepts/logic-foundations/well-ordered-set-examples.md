---
title: 정렬집합의 예와 반례
title_en: Examples of Well-Ordered Sets
aliases: [정렬의 예, 정렬집합의 예, ℕ × ℕ 의 사전식 정렬, 정수의 정렬, examples of well-orderings]
kind: proposition
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 자연수의 순서쌍 전체에 사전식 순서를 준 정렬집합에서 최소 원소·다음 원소·극한 원소를 모두 찾고 자연수가 그보다 짧음을 보이며, 정수의 집합은 보통의 순서로는 정렬집합이 아니지만 정렬할 수 있음을 보이고, 최대 원소가 아닌 원소마다 다음 원소가 있어도 정렬집합이 아닌 예와 전순서가 아닌 순서의 예를 든다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, image-and-preimage, inverse-function, finite-set, even-and-odd, prime-number, well-ordering-principle, natural-numbers-are-infinite, n-and-z-have-equal-cardinality, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, lexicographic-and-ordered-sum, well-ordered-set, initial-segments-of-well-ordered-sets, comparison-of-well-ordered-sets, well-orders-of-products-and-sums]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Multiplication 절, content/set-theory/ord-arithmetic/multiplication.tex:18–36; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:8–62"
    checked: original
    note: "출처는 서수의 곱 α · β 를 α × β 에 둘째 성분을 먼저 비교하는 순서를 준 것의 순서형으로 정의하고 그것이 정렬임을 보인다(multiplication.tex:18–36). 이 항목의 (1)은 ℕ × ℕ 에 첫째 성분을 먼저 비교하는 사이트의 ⪯_lex 를 준 것이다. 두 인수가 모두 자연수이므로, (k, l) 을 (l, k) 로 보내는 함수가 ⪯_lex 에서 출처의 순서(둘째 성분 먼저)를 준 ℕ × ℕ 으로의 순서동형사상이다. 출처는 idea.tex:8–62 에서 자연수를 끝없는 줄 두 개로 늘어놓는 순서(짝수 뒤에 홀수)를 보이는데, (1)의 (ℕ × ℕ, ⪯_lex) 는 그런 끝없는 줄을 자연수만큼 늘어놓은 것이다."
  - ref: sep-settheory-early
    loc: "2. Consolidation 절, 'The study of the transfinite ordinals directed Cantor’s attention' 로 시작하는 문단"
    checked: original
    note: "출처는 칸토어가 자연수를 다시 늘어놓아 순서형 ω + 1, ω·2, ω·3 등에 맞출 수 있었다고 적는다. (2)는 같은 발상으로 정수의 집합을 다시 늘어놓아 (ℕ, ≤) 와 같은 모양의 정렬을 얻는 것이다. 출처가 든 순서형 가운데 ω² 은 (1)처럼 끝없는 줄을 끝없이 이어 붙인 모양이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
정렬집합, 정렬할 수 있다는 것, 다음 원소, 극한 원소는 [[well-ordered-set|정렬집합]]의 것이고, 사전식 순서 $\preceq_{\mathrm{lex}}$는 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. $\mathbb{N}$과 $\mathbb{Z}$의 순서 $\le$는 정수의 순서이다. 다음이 성립한다.

1. (자연수의 순서쌍) $\mathbb{N}$에 $\le$를 준 두 정렬집합의 사전식 곱 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 정렬집합이고 최대 원소가 없다. $k, l \in \mathbb{N}$이라 하자.
   - (i) $(1, 1)$은 최소 원소이다.
   - (ii) $(k, l)$의 다음 원소는 $(k, l + 1)$이다. 따라서 $l \ge 2$이면 $(k, l)$은 $(k, l - 1)$의 다음 원소이다.
   - (iii) $k \ge 2$이면 $(k, 1)$은 극한 원소이고, $(k, 1)$보다 엄격하게 작은 원소 전체는 $\{1, \dots, k - 1\} \times \mathbb{N}$이다.
   - (iv) $(\mathbb{N}, \le)$는 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧다.
2. (정수의 정렬) $(\mathbb{Z}, \le)$는 정렬집합이 아니지만 $\mathbb{Z}$는 정렬할 수 있다. $f : \mathbb{N} \to \mathbb{Z}$를 [[n-and-z-have-equal-cardinality|자연수와 정수의 크기가 같다는 정리]]의 전단사($f(2k) = k$, $f(2k + 1) = -k$)라 하면,
   $$
   \begin{aligned}
   R = \{&(x, y) \in \mathbb{Z} \times \mathbb{Z} : \\
   &f^{-1}(x) \le f^{-1}(y)\}
   \end{aligned}
   $$
   은 $\mathbb{Z}$ 위의 정렬 순서이고 $f$는 $(\mathbb{N}, \le)$에서 $(\mathbb{Z}, R)$로의 순서동형사상이다. 이 순서에서 정수는 $0, 1, -1, 2, -2, 3, -3, \dots$의 차례로 놓인다.
3. ($0$ 이하인 정수) $Z_{\le 0} = \{x \in \mathbb{Z} : x \le 0\}$에 $\le$를 제한한 전순서집합에서, $0$이 아닌 원소 $a$마다 $\{x \in Z_{\le 0} : a < x\}$는 최소 원소 $a + 1$을 갖지만, $Z_{\le 0}$은 최소 원소를 갖지 않는다. 따라서 $(Z_{\le 0}, \le)$는 정렬집합이 아니다.
4. (성분마다 비교하는 순서) [[partial-order|부분순서와 전순서]]의 예시 '성분마다 비교하는 순서'의 부분순서, 곧 $\mathbb{N} \times \mathbb{N}$에서 "$a \le c$이고 $b \le d$"일 때 $(a, b) \preceq (c, d)$로 정한 순서는 정렬 순서가 아니다. 부분집합 $\{(1, 2), (2, 1)\}$이 최소 원소를 갖지 않는다.
:::

:::english
Well-ordered sets, well-orderability, successors and limit elements are as in well-ordered sets; the lexicographic order $\preceq_{\mathrm{lex}}$ is as for lexicographic orders and ordered sums, and "shorter" is as in the comparison theorem. The order $\le$ on $\mathbb{N}$ and $\mathbb{Z}$ is the order of integers. Then:

1. (Pairs of natural numbers) The lexicographic product $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$ of two copies of $(\mathbb{N}, \le)$ is a well-ordered set with no greatest element. Let $k, l \in \mathbb{N}$.
   - (i) $(1, 1)$ is the least element.
   - (ii) The successor of $(k, l)$ is $(k, l + 1)$. Hence if $l \ge 2$, then $(k, l)$ is the successor of $(k, l - 1)$.
   - (iii) If $k \ge 2$, then $(k, 1)$ is a limit element, and the set of elements strictly below $(k, 1)$ is $\{1, \dots, k - 1\} \times \mathbb{N}$.
   - (iv) $(\mathbb{N}, \le)$ is shorter than $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$.
2. (Well-ordering the integers) $(\mathbb{Z}, \le)$ is not a well-ordered set, but $\mathbb{Z}$ is well-orderable. If $f : \mathbb{N} \to \mathbb{Z}$ is the bijection of the theorem that $\mathbb{N}$ and $\mathbb{Z}$ have the same cardinality ($f(2k) = k$, $f(2k + 1) = -k$), then $R = \{(x, y) \in \mathbb{Z} \times \mathbb{Z} : f^{-1}(x) \le f^{-1}(y)\}$ is a well-order on $\mathbb{Z}$, and $f$ is an order isomorphism from $(\mathbb{N}, \le)$ to $(\mathbb{Z}, R)$. In this order the integers come in the sequence $0, 1, -1, 2, -2, 3, -3, \dots$.
3. (Nonpositive integers) In the totally ordered set $Z_{\le 0} = \{x \in \mathbb{Z} : x \le 0\}$ with the restricted order $\le$, for every element $a \ne 0$ the set $\{x \in Z_{\le 0} : a < x\}$ has least element $a + 1$, but $Z_{\le 0}$ has no least element. Hence $(Z_{\le 0}, \le)$ is not well-ordered.
4. (Componentwise order) The partial order of the example "componentwise order" for partial orders, namely $(a, b) \preceq (c, d)$ on $\mathbb{N} \times \mathbb{N}$ when "$a \le c$ and $b \le d$", is not a well-order: the subset $\{(1, 2), (2, 1)\}$ has no least element.
:::

## 직관

$(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 끝없는 줄을 끝없이 이어 붙인 모양입니다. 첫 줄은 $(1, 1), (1, 2), (1, 3), \dots$이고, 그 줄이 끝없이 이어진 뒤에 둘째 줄 $(2, 1), (2, 2), \dots$가 시작합니다. 둘째 줄의 첫 원소 $(2, 1)$ 바로 앞에는 원소가 없습니다. 첫 줄의 어느 원소를 잡아도 그 뒤에 첫 줄의 원소가 또 있기 때문입니다. 그래서 $(2, 1)$, $(3, 1)$, $\dots$이 극한 원소이고, 나머지 원소는 최소 원소이거나 바로 앞 원소의 다음 원소입니다.

정렬은 집합이 아니라 집합과 순서의 짝에 붙는 성질입니다. $\mathbb{Z}$는 보통의 순서로는 맨 앞이 없지만, $0, 1, -1, 2, -2, \dots$로 늘어놓으면 $(\mathbb{N}, \le)$와 같은 모양의 정렬집합이 됩니다((2)).

(3)과 (4)는 정렬의 정의의 두 조건이 각각 빠진 모습입니다. (3)의 순서는 전순서이고 원소마다 바로 다음 원소가 있지만 아래로 끝없이 내려가 맨 앞이 없습니다. (4)의 순서는 비교할 수 없는 두 원소가 있어 전순서가 아닙니다.

## 증명

:::proof
아래에서 "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "곱합 (n)"은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 번호, "곱정렬 (n)"은 [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이다. 정수에 관한 사실은 [[prime-number]]의 (Z1), [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)이고, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다.

**1의 증명.** 정렬 (7)의 (i)에 의해 $(\mathbb{N}, \le)$는 정렬집합이므로 곱정렬 (1)에 의해 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$는 정렬집합이다. 곱합 (1)에 의해 $(a, b) \prec_{\mathrm{lex}} (c, d)$인 것은 정확히 "$a < c$이거나, $a = c$이고 $b < d$"일 때이다.

(i) $(a, b) \in \mathbb{N} \times \mathbb{N}$이면 (Z1)에 의해 $1 \le a$이고 $1 \le b$이다. $1 < a$이면 $(1, 1) \prec_{\mathrm{lex}} (a, b)$이고, $a = 1$이면 $1 \le b$이므로 $(1, 1) \preceq_{\mathrm{lex}} (a, b)$이다.

(ii) $l < l + 1$((L3))이므로 $(k, l) \prec_{\mathrm{lex}} (k, l + 1)$이고, 따라서 $(k, l)$은 최대 원소가 아니며, 이것이 모든 $(k, l)$에서 성립하므로 최대 원소가 없다. $(k, l) \prec_{\mathrm{lex}} (c, d)$라 하자. $k < c$이면 $(k, l + 1) \prec_{\mathrm{lex}} (c, d)$이다. $k = c$이고 $l < d$이면 (Z1)에 의해 $l + 1 \le d$이므로 $(k, l + 1) \preceq_{\mathrm{lex}} (c, d)$이다. 따라서 $(k, l + 1)$은 $\{x : (k, l) \prec_{\mathrm{lex}} x\}$의 최소 원소, 곧 $(k, l)$의 다음 원소이다. $l \ge 2$이면 정렬 (7)의 (i)의 증명에서처럼 $l - 1 \in \mathbb{N}$이고, 방금 보인 것을 $(k, l - 1)$에 쓰면 그 다음 원소는 $(k, l)$이다.

(iii) $k \ge 2$라 하자. $(a, b) \prec_{\mathrm{lex}} (k, 1)$인 것은 "$a < k$"이거나 "$a = k$이고 $b < 1$"일 때인데, 뒤의 것은 (Z1)에 의해 $1 \le b$이어서 (L1)에 의해 일어나지 않는다. 그래서 $(k, 1)$보다 엄격하게 작은 원소 전체는 $\{a \in \mathbb{N} : a < k\} \times \mathbb{N} = \{1, \dots, k - 1\} \times \mathbb{N}$이다(정렬 (7)의 (i)의 $\mathbb{N}_{< k}$). $1 < k$이므로 이 집합은 $(1, 1)$을 품어 공집합이 아니다. 그 원소 $(a, b)$마다 같은 집합의 원소 $(a, b + 1)$이 $(a, b) \prec_{\mathrm{lex}} (a, b + 1)$이므로 최대 원소가 없다. 따라서 $(k, 1)$은 극한 원소이다.

(iv) (iii)에서 $k = 2$로 두면 $(2, 1)$보다 엄격하게 작은 원소 전체는 $\{1\} \times \mathbb{N}$이다. 곱합 (3)의 (i)에 의해 $s_1(b) = (1, b)$로 정한 $s_1$은 $(\mathbb{N}, \le)$에서 $(\{1\} \times \mathbb{N}, \preceq_{\mathrm{lex}})$로의 순서동형사상이므로, $(\mathbb{N}, \le)$는 $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$보다 짧다.

**2의 증명.** $(\mathbb{Z}, \le)$가 정렬집합이 아니라는 것은 정렬 (7)의 (ii)이다. $f$는 전단사이므로 [[inverse-function|역함수]] $f^{-1} : \mathbb{Z} \to \mathbb{N}$은 단사이고, 정렬 (5)의 (ii)를 단사 $f^{-1}$에 쓰면 $R$는 $\mathbb{Z}$ 위의 정렬 순서이고 $f^{-1}$은 $(\mathbb{Z}, R)$에서 $(\mathbb{N}, \le)$로의 순서동형사상이다($f^{-1}$의 상은 $\mathbb{N}$이다). 동형 (4)의 (iii)에 의해 그 역함수 $f$는 $(\mathbb{N}, \le)$에서 $(\mathbb{Z}, R)$로의 순서동형사상이다. $f(1) = f(2 \cdot 0 + 1) = 0$, $f(2) = 1$, $f(3) = -1$, $f(4) = 2$, $f(5) = -2$이고, 순서동형사상은 $(\mathbb{N}, \le)$의 차례를 그대로 옮기므로 정수는 $0, 1, -1, 2, -2, \dots$의 차례로 놓인다.

**3의 증명.** [[partial-order|부분순서와 전순서]]의 (6)의 (i)과 (4)에 의해 $(Z_{\le 0}, \le)$는 전순서집합이다. $a \in Z_{\le 0}$이고 $a \ne 0$이면 $a < 0$이고, (Z1)에 의해 $a + 1 \le 0$이므로 $a + 1 \in Z_{\le 0}$이며, (L3)에 의해 $a < a + 1$이다. $x \in Z_{\le 0}$이고 $a < x$이면 (Z1)에 의해 $a + 1 \le x$이다. 따라서 $a + 1$은 $\{x \in Z_{\le 0} : a < x\}$의 최소 원소이다. $Z_{\le 0}$이 최소 원소 $m$을 갖는다고 하자. (L3)에 의해 $m - 1 < m \le 0$이므로 (Z6)에 의해 $m - 1 \in Z_{\le 0}$이고, $m$이 최소 원소이므로 $m \le m - 1$이다. 이것은 $m - 1 < m$과 함께 (L1)에 어긋난다. 따라서 $Z_{\le 0}$은 공집합이 아닌데 최소 원소를 갖지 않으므로 $(Z_{\le 0}, \le)$는 정렬집합이 아니다.

**4의 증명.** 이 순서가 부분순서라는 것은 [[partial-order|부분순서와 전순서]]의 예시 '성분마다 비교하는 순서'에 있다. $(1, 2) \preceq (2, 1)$이면 $2 \le 1$이어야 하는데 (L3)에 의해 $1 < 2$이므로 (L1)에 어긋난다. 같은 까닭으로 $(2, 1) \preceq (1, 2)$도 아니다. 따라서 $\{(1, 2), (2, 1)\}$의 두 원소 가운데 어느 것도 다른 것 이하가 아니므로 최소 원소가 없다. 정렬 순서는 공집합이 아닌 모든 부분집합이 최소 원소를 가져야 하므로 이 순서는 정렬 순서가 아니다.
:::

## 예시와 반례

:::example[자연수의 순서쌍에서 원소 하나 앞의 원소들]
$(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(3, 2)$보다 엄격하게 작은 원소는 첫째 성분이 $1$이나 $2$인 순서쌍 전체와 $(3, 1)$입니다. 그 가운데 최대 원소는 $(3, 1)$이므로, (ii)대로 $(3, 2)$는 $(3, 1)$의 다음 원소입니다. 한편 $(3, 1)$보다 엄격하게 작은 원소는 첫째 성분이 $1$이나 $2$인 순서쌍 전체이고, 여기에는 최대 원소가 없으므로 $(3, 1)$은 극한 원소입니다.
:::

:::counterexample[$0$ 이하인 정수의 집합]
(3)의 $(Z_{\le 0}, \le)$에서 $0$이 아닌 원소마다 바로 다음 원소가 있고 $0$은 최대 원소입니다. 줄을 위쪽으로만 보면 자연수와 닮았지만, 아래쪽으로 $0, -1, -2, \dots$가 끝없이 내려가 맨 앞 원소가 없습니다. 이 순서를 거꾸로 하면 $(\mathbb{N}, \le)$와 같은 모양이 됩니다. $x$를 $1 - x$로 보내면 $Z_{\le 0}$에서 $\mathbb{N}$으로의 전단사이고, $x \le y$인 것은 정확히 $1 - y \le 1 - x$일 때이기 때문입니다.
:::

:::counterexample[성분마다 비교할 때의 두 순서쌍]
(4)에서 $\{(1, 2), (2, 1)\}$은 최소 원소가 없지만, 두 원소 모두 극소 원소입니다. 각 원소보다 엄격하게 작은 원소가 이 집합 안에 없기 때문입니다. 정렬의 정의는 최소 원소를 요구하므로, 이 부분집합처럼 극소 원소가 있어도 최소 원소가 없으면 정렬 순서의 조건이 깨집니다.
:::

## 확인 질문

:::check[$(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $(3, 5)$의 다음 원소는 무엇이고, $(3, 1)$은 어떤 원소인가?]
$(3, 5)$의 다음 원소는 (1)의 (ii)에 의해 $(3, 6)$입니다. $(3, 1)$은 $3 \ge 2$이므로 (1)의 (iii)에 의해 극한 원소입니다. 그보다 엄격하게 작은 원소는 $\{1, 2\} \times \mathbb{N}$이고 여기에는 최대 원소가 없습니다.
:::

:::check[(2)의 순서 $R$에서 $-3$의 다음 원소는 무엇인가?]
$4$입니다. $-3 = f(7)$이고, $(\mathbb{N}, \le)$에서 $7$의 다음 원소는 $8$이며 $f(8) = 4$입니다. 순서동형사상은 다음 원소를 다음 원소로 옮깁니다([[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (3)의 (ii)).
:::
