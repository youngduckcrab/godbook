---
title: 하르톡스 정리
title_en: Hartogs' Theorem
aliases: [하르톡스 보조정리, 하르톡스의 정렬집합, 하르톡스 수, Hartogs' lemma, Hartogs number, Hartogs' theorem]
kind: theorem
field: logic-foundations
msc: ["03E10", "03E25"]
level: intro
proof: full
summary: "집합 X 의 부분집합 위의 정렬들을 같은 순서형으로 묶은 집합 H(X) 가 \"짧다\"로 준 순서로 정렬집합이 되고, 동치류 [p] 앞의 원소 전체가 p 와 순서동형이며, H(X) 에서 X 로의 단사가 없다는 것을 선택 공리와 치환 공리 없이 증명하고, 정렬집합이 X 로 단사로 들어가는 것은 H(X) 보다 짧을 때뿐임을 보인다."
requires: [set, subset, cartesian-product, power-set, function, injective-surjective-bijective, image-and-preimage, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, comparing-cardinalities, recursion-theorem, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, well-ordered-set, initial-segments-of-well-ordered-sets, strictly-order-preserving-maps-on-well-ordered-sets, comparison-of-well-ordered-sets, well-orders-of-products-and-sums, well-orders-on-subsets]
sources:
  - ref: open-logic-project-text
    loc: "Comparability and Hartogs' Lemma 절, Lemma HartogsLemma 와 그 증명, content/set-theory/choice/hartogs.tex:8–45"
    checked: original
    note: "출처는 이 결과를 Hartogs(1915, Mathematische Annalen 76 권)의 것으로 소개하고(hartogs.tex:8–10), 'ZF 에서, 모든 집합 A 에 대하여 α 에서 A 로의 단사가 없는 서수 α 가 있다'는 꼴로 진술한다(12–14. 출처의 \\cardnless 는 ⋠ 이다). 증명은 A 의 부분집합 위의 정렬 전체의 집합 C 를 계층 V_{rank(A)+5} 안에서 분리로 만들고(17–24), 치환 공리로 그 순서형 전체의 집합 α 를 만들어 α 가 서수임을 보인 뒤(25–35), 단사 f : α → A 가 있으면 f 로 옮긴 정렬 ⟨ran f, R⟩ 이 C 에 속해 α ∈ α 가 된다는 모순으로 끝낸다(37–44). 이 항목의 (3)의 귀류는 같은 발상이다: 단사로 옮긴 정렬이 𝒲(X) 에 속하고, 그 동치류 앞의 원소 전체가 H(X) 전체와 순서동형이 되어 '정렬집합은 자기의 진부분 시작 마디와 순서동형이 아니다'에 어긋난다. 서수와 치환 대신 동치류의 집합 H(X) 와 (2)를 쓰는 것이 출처와 다르다. 출처의 R = {⟨f(α), f(β)⟩ ∈ A × A : α ∈ β} (41)는 같은 글자 α 를 증명의 서수와 묶인 변수에 함께 쓴다."
  - ref: open-logic-project-text
    loc: "Ordinals as Order-Types 절, Theorem thmOrdinalRepresentation 의 증명, content/set-theory/ordinals/ordtype.tex:14–43; Corollary ordtypesworklikeyouwant, ordtype.tex:56–62; The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:21–39"
    checked: original
    note: "출처는 모든 정렬이 하나뿐인 서수와 순서동형이라는 것을 보일 때 b ∈ B 에 ⟨B_b, ⋖_b⟩ 와 순서동형인 서수 β 를 짝지은 f = {⟨β, b⟩ : …} 를 치환 공리로 만든다(ordtype.tex:25–30). 이 항목의 (2)의 τ_p 는 a ∈ S 에 '(S, R) 를 a 앞까지 자른 정렬'의 동치류를 짝짓는 것으로 같은 발상이고, 값이 H(X) 의 원소이므로 재귀 정리의 (1)로 함수가 된다. 출처의 Corollary 는 'ordtype(A, <) ∈ ordtype(B, ⋖) 인 것은 정확히 어떤 b ∈ B 에 대해 ⟨A, <⟩ 가 ⟨B_b, ⋖_b⟩ 와 순서동형일 때'라고 적고(56–62), H(X) 위의 ≺_H 를 '짧다'로 정한 것은 이것과 같은 꼴이다. 예시 '자연수의 집합'의 순서 (ℕ, ≼₁), 곧 1 을 맨 뒤로 보낸 자연수의 순서는 출처가 자연수의 0 을 맨 뒤로 옮긴 순서(idea.tex:21–39)와 같은 모양이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. OL 오식 세 곳 원문 대조, 짝수 꺼내기 예와 |𝒲(X)|·|H(X)| 재계산."
added: 2026-12-15
---

:::statement
$X$를 집합이라 하자. $\mathcal{W}(X)$, $(S, R)_{\prec a}$, 같은 순서형 $\sim_X$, 동치류 $[p]$, $H(X)$와 그 위의 $\preceq_H$, $\prec_H$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이고, 정렬집합은 [[well-ordered-set|정렬집합]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. $H(X)$의 부분집합에는 $\preceq_H$를 제한한 순서를 주고, $\gamma \in H(X)$이면 $H(X)_{\prec_H \gamma} = \{\alpha \in H(X) : \alpha \prec_H \gamma\}$이다. 다음이 성립한다.

1. (정렬) $(H(X), \preceq_H)$는 정렬집합이고, 그 최소 원소는 $[(\emptyset, \emptyset)]$이다.
2. (동치류 앞의 원소들) $p = (S, R) \in \mathcal{W}(X)$이면, $a \in S$에 $[(S, R)_{\prec a}]$를 대응시키는 함수 $\tau_p : S \to H(X)$의 상은 $H(X)_{\prec_H [p]}$이고, $\tau_p$를 $S$에서 $H(X)_{\prec_H [p]}$로의 함수로 보면 이것은 $(S, R)$에서 $(H(X)_{\prec_H [p]}, \preceq_H)$로의 순서동형사상이다. 특히 $(S, R)$와 $(H(X)_{\prec_H [p]}, \preceq_H)$는 순서동형이다.
3. (하르톡스 정리) $H(X)$에서 $X$로의 단사는 없다. 곧 [[comparing-cardinalities|크기의 비교]]의 뜻으로 $|H(X)| \le |X|$가 성립하지 않는다.
4. ($X$에 들어가는 정렬집합) $(W, \preceq)$가 정렬집합이면 다음이 성립한다.
   - (i) $W$에서 $X$로의 단사가 있는 것은 정확히 $(W, \preceq)$가 $(H(X), \preceq_H)$보다 짧을 때이다.
   - (ii) $W$에서 $X$로의 단사가 없는 것은 정확히 $(H(X), \preceq_H)$가 $(W, \preceq)$와 순서동형이거나 $(W, \preceq)$보다 짧을 때이고, 이것은 정확히 $(H(X), \preceq_H)$에서 $(W, \preceq)$로의 엄격하게 순서를 지키는 함수가 있을 때이다.
:::

:::english
Let $X$ be a set, with $\mathcal{W}(X)$, $(S, R)_{\prec a}$, $\sim_X$, $[p]$, $H(X)$, $\preceq_H$ and $\prec_H$ as in the entry on well-orders on subsets, and "shorter" as in the comparison theorem. Subsets of $H(X)$ carry the restricted order, and $H(X)_{\prec_H \gamma} = \{\alpha \in H(X) : \alpha \prec_H \gamma\}$. The following hold.

1. (Well-order) $(H(X), \preceq_H)$ is a well-ordered set with least element $[(\emptyset, \emptyset)]$.
2. (Elements below a class) For $p = (S, R) \in \mathcal{W}(X)$, the function $\tau_p : S \to H(X)$, $a \mapsto [(S, R)_{\prec a}]$, has image $H(X)_{\prec_H [p]}$ and is an order isomorphism from $(S, R)$ onto $(H(X)_{\prec_H [p]}, \preceq_H)$.
3. (Hartogs' theorem) There is no injection from $H(X)$ to $X$; that is, $|H(X)| \le |X|$ fails.
4. (Well-ordered sets that fit into $X$) Let $(W, \preceq)$ be a well-ordered set. (i) There is an injection from $W$ to $X$ exactly when $(W, \preceq)$ is shorter than $(H(X), \preceq_H)$. (ii) There is no injection from $W$ to $X$ exactly when $(H(X), \preceq_H)$ is order-isomorphic to $(W, \preceq)$ or shorter than it, and this holds exactly when there is a strictly order-preserving map from $(H(X), \preceq_H)$ to $(W, \preceq)$.
:::

## 직관

$H(X)$의 원소 하나는 "$X$ 안에 놓을 수 있는 정렬의 모양 하나"입니다. 이 모양들은 짧은 것부터 한 줄로 늘어서 있고, (2)는 그 줄에서 모양 $[p]$ 앞에 서 있는 모양들이 $p$의 원소들과 하나씩 짝지어진다는 것입니다. $p$의 원소 $a$에는 "$a$ 앞까지 자른 $p$"의 모양이 짝이 됩니다. $0$ 이상인 정수에서 $n$ 앞에 $0, 1, \dots, n - 1$의 $n$개가 있는 것과 같은 그림입니다.

그러면 줄 전체 $H(X)$는 $X$에 들어가지 못합니다. 들어간다면 $H(X)$ 자신의 모양도 $X$ 안에 놓을 수 있는 모양이어서 줄의 어딘가 $[q]$에 서 있어야 하고, (2)에 의해 $H(X)$는 $[q]$ 앞의 부분과 같은 모양이 됩니다. 줄 전체가 자기의 앞부분과 같은 모양일 수는 없습니다.

이 증명은 선택 공리를 쓰지 않습니다. $H(X)$는 $\mathscr{P}(\mathcal{W}(X))$ 안에서 분리로 정한 집합이고, 순서와 함수 $\tau_p$는 모두 조건과 식으로 정해집니다. 그래서 정렬할 수 없는 집합 $X$에 대해서도 $H(X)$는 늘 있고, $X$보다 "크기가 작거나 같다"고 말할 수 없는 정렬집합이 됩니다.

## 증명

:::idea
(2)를 먼저 보입니다. $a$ 앞까지 자른 $p$는 $p$보다 짧으므로 $\tau_p(a) \prec_H [p]$이고, 앞의 원소일수록 짧으므로 $\tau_p$는 순서를 지키며, $[p]$보다 짧은 모양은 비교 정리에 의해 꼭 $p$를 어떤 원소 앞까지 자른 모양입니다. (1)은 $H(X)_{\prec_H \gamma}$가 정렬집합 $p$와 순서동형이라는 것으로, (3)은 귀류로 보입니다.
:::

:::proof
아래에서 "부분 (n)"은 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호, "엄격 (n)"은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 번호이다. 부분 (5)에 의해 $\preceq_H$는 전순서이고 엄격한 부분은 $\prec_H$이다.

**2의 증명.** $a \in S$이면 부분 (1)의 (ii)에 의해 $(S, R)_{\prec a} \in \mathcal{W}(X)$이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $\tau_p$는 함수이다. 비교 (4)의 (v)에 의해 $(S, R)_{\prec a}$는 $(S, R)$보다 짧으므로 부분 (4)에 의해 $\tau_p(a) \prec_H [p]$이다. $a, b \in S$이고 $a \prec_R b$이면 비교 (4)의 (v)에 의해 $(S, R)_{\prec a}$는 $(S, R)_{\prec b}$보다 짧으므로 $\tau_p(a) \prec_H \tau_p(b)$이다. 따라서 $\tau_p : S \to H(X)_{\prec_H [p]}$는 엄격하게 순서를 지키는 함수이다.

전사임을 보이자. $\beta \in H(X)_{\prec_H [p]}$이면 $\beta = [q]$인 $q \in \mathcal{W}(X)$가 있고, 부분 (4)에 의해 $q$는 $p$보다 짧다. "짧다"의 정의에 의해 $q$가 $\bigl(S_{\prec_R a}, R \cap (S_{\prec_R a} \times S_{\prec_R a})\bigr) = (S, R)_{\prec a}$와 순서동형인 $a \in S$가 있다. 곧 $q \sim_X (S, R)_{\prec a}$이므로 부분 (3)에 의해 $\beta = [q] = [(S, R)_{\prec a}] = \tau_p(a)$이다.

$R$는 전순서이므로 동형 (3)의 (ii)에 의해 $\tau_p$는 $(S, R)$에서 $(H(X)_{\prec_H [p]}, \preceq_H)$로의 순서동형사상이다.

**1의 증명.** $\mathcal{A}$를 $H(X)$의 공집합이 아닌 부분집합이라 하고 $\gamma \in \mathcal{A}$를 하나 잡는다. $\gamma = [p]$인 $p \in \mathcal{W}(X)$를 잡자. $\mathcal{A}' = \{\alpha \in \mathcal{A} : \alpha \prec_H \gamma\}$로 둔다.

$\mathcal{A}' = \emptyset$이면, 모든 $\alpha \in \mathcal{A}$에서 $\alpha \prec_H \gamma$가 아니므로 부분 (5)의 (iii)에 의해 $\gamma \preceq_H \alpha$이고, $\gamma$가 $\mathcal{A}$의 최소 원소이다.

$\mathcal{A}' \ne \emptyset$이라 하자. (2)와 동형 (4)의 (iii)에 의해 $(H(X)_{\prec_H \gamma}, \preceq_H)$는 정렬집합 $p$와 순서동형이므로, 정렬 (5)의 (i)에 의해 정렬집합이다. $\mathcal{A}'$은 그 공집합이 아닌 부분집합이므로 최소 원소 $m$을 갖는다. $\alpha \in \mathcal{A}$이면, $\alpha \in \mathcal{A}'$일 때 $m \preceq_H \alpha$이고, $\alpha \notin \mathcal{A}'$일 때 부분 (5)의 (iii)에 의해 $\gamma \preceq_H \alpha$이며 $m \prec_H \gamma$이므로 부분 (5)의 (ii)에 의해 $m \prec_H \alpha$이다. 따라서 $m$은 $\mathcal{A}$의 최소 원소이다.

$\preceq_H$는 전순서이고 공집합이 아닌 모든 부분집합이 최소 원소를 가지므로 $(H(X), \preceq_H)$는 정렬집합이다. 최소 원소: $q = (S, R) \in \mathcal{W}(X)$이고 $S \ne \emptyset$이면 $a = \min S$에서 정렬 (3)의 (ii)에 의해 $S_{\prec_R a} = \emptyset$이므로 $(S, R)_{\prec a} = (\emptyset, \emptyset)$이고, 비교 (4)의 (v)에 의해 $(\emptyset, \emptyset)$은 $q$보다 짧아 $[(\emptyset, \emptyset)] \prec_H [q]$이다. $S = \emptyset$이면 $R \subseteq \emptyset \times \emptyset$이므로 $q = (\emptyset, \emptyset)$이다. 따라서 $H(X)$의 모든 원소 $\beta$에서 $[(\emptyset, \emptyset)] \preceq_H \beta$이다.

**3의 증명.** 단사 $g : H(X) \to X$가 있다고 하자. (1)에 의해 $(H(X), \preceq_H)$는 정렬집합이므로, 부분 (2)에 의해 $(H(X), \preceq_H)$와 순서동형인 $q \in \mathcal{W}(X)$가 있다. (2)에 의해 $q$는 $(H(X)_{\prec_H [q]}, \preceq_H)$와 순서동형이다. 따라서 $(H(X), \preceq_H)$는 $(H(X)_{\prec_H [q]}, \preceq_H)$와 순서동형인데, 이는 엄격 (2)에 어긋난다.

**4의 증명.** (i) 단사 $W \to X$가 있으면 부분 (2)에 의해 $(W, \preceq)$와 순서동형인 $q \in \mathcal{W}(X)$가 있고, (2)에 의해 $q$는 $(H(X)_{\prec_H [q]}, \preceq_H)$와 순서동형이다. 따라서 $(W, \preceq)$는 $H(X)$보다 짧다. 거꾸로 $(W, \preceq)$가 어떤 $\gamma \in H(X)$에 대한 $(H(X)_{\prec_H \gamma}, \preceq_H)$와 순서동형이라 하자. $\gamma = [p]$인 $p \in \mathcal{W}(X)$를 잡으면 (2)에 의해 이것은 $p$와 순서동형이므로, 동형 (5)에 의해 $(W, \preceq)$와 $p$가 순서동형이고 부분 (2)에 의해 단사 $W \to X$가 있다.

(ii) (i)에 의해 단사가 없는 것은 정확히 $W$가 $H(X)$보다 짧지 않을 때이고, 비교 (4)의 (iv)에 의해 이것은 정확히 $H(X)$와 $W$가 순서동형이거나 $H(X)$가 $W$보다 짧을 때이다. 비교 (5)에 의해 이것은 정확히 $(H(X), \preceq_H)$에서 $(W, \preceq)$로의 엄격하게 순서를 지키는 함수가 있을 때이다.
:::

## 예시와 반례

:::example[원소가 셋인 집합]
$X = \{x, y, z\}$이면 $\mathcal{W}(X)$의 원소 $(S, R)$는 $S$의 원소가 $0, 1, 2, 3$개인 것으로 나뉩니다. 원소의 개수가 다른 두 정렬 사이에는 전단사가 없으므로 순서동형이 아닙니다. 원소의 개수가 같은 두 정렬 $p = (S, R)$, $q = (T, R')$은 순서동형입니다. 아니라면 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (1)에 의해 이를테면 $p$가 어떤 $q_{\prec a}$와 순서동형이고, 개수가 같아 생기는 전단사 $T \to S$에 그 순서동형사상을 이으면 $T$에서 진부분집합 $T_{\prec_{R'} a}$로의 단사가 생겨 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 어긋납니다($q$와 $p$의 구실이 바뀐 경우도 같습니다). 그래서 $H(X)$의 원소는 넷이고, 짧은 것부터 원소 $0, 1, 2, 3$개인 정렬의 동치류입니다. $(H(X), \preceq_H)$는 원소 넷인 정렬집합이므로 원소 셋인 $X$로의 단사가 없고, (3)과 맞습니다.
:::

:::example[자연수의 집합]
$X = \mathbb{N}$이라 합시다. $(\mathbb{N}, \le)$와, [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (ii)의 $1$을 맨 뒤로 보낸 순서 $(\mathbb{N}, \preceq_1)$은 둘 다 항등함수로 $\mathbb{N}$에 단사로 들어가므로, (4)의 (i)에 의해 둘 다 $(H(\mathbb{N}), \preceq_H)$보다 짧습니다. 한편 (3)에 의해 $H(\mathbb{N})$에서 $\mathbb{N}$으로의 단사는 없습니다. 그래서 $H(\mathbb{N})$은 $\mathbb{N}$과 크기가 같지 않고, $\mathbb{N}$의 어떤 부분집합과도 크기가 같지 않습니다.
:::

## 확인 질문

:::check[$\gamma \in H(X)$이면 $H(X)_{\prec_H \gamma}$에서 $X$로의 단사가 있는가?]
있습니다. $\gamma = [p]$인 $p = (S, R) \in \mathcal{W}(X)$를 잡으면 (2)의 $\tau_p$의 역함수는 $H(X)_{\prec_H \gamma}$에서 $S$로의 전단사이고, $S \subseteq X$이므로 이것을 $X$로 가는 함수로 보면 단사입니다. (4)의 (i)로 보아도 같습니다. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (4)의 (v)에 의해 $(H(X)_{\prec_H \gamma}, \preceq_H)$는 $(H(X), \preceq_H)$보다 짧기 때문입니다. (3)은 이런 앞부분들을 모두 모은 $H(X)$ 전체에서는 단사가 없다는 것입니다.
:::
