---
title: 순서형과 서수
title_en: "Order Types and Ordinals"
aliases: [서수, 순서형, X의 서수, ordinal, order type]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "집합 X 로 단사로 들어가는 정렬집합 W 에 X 의 부분집합 위의 정렬의 동치류 하나를 짝지어 X 에서의 순서형으로 정하고, 그런 동치류 전체 H(X) 의 원소를 X 의 서수라 부르며, 서수 α 가 자기 앞의 서수들의 순서형이라는 것과 순서형의 대소가 \"짧다\"와 같다는 것을 치환 공리 없이 증명한다."
requires: [well-orders-on-subsets, well-ordered-set, hartogs-theorem, comparing-cardinalities, comparison-of-well-ordered-sets, order-preserving-map, properties-of-cardinality-comparison, strictly-order-preserving-maps-on-well-ordered-sets, chain-and-initial-segment]
sources:
  - ref: open-logic-project-text
    loc: "Ordinals as Order-Types 절, 순서형의 정의와 Corollary ordtypesworklikeyouwant, content/set-theory/ordinals/ordtype.tex:48–77"
    checked: original
    note: "출처는 정렬집합의 순서형을 그것과 순서동형인 하나뿐인 폰 노이만 서수로 정하고(48–52), 순서형이 같은 것은 순서동형일 때이며 순서형이 작은 것은 상대의 진부분 시작 마디와 순서동형일 때라는 것을 보인다(56–77). 순서형이 언제나 있다는 앞의 정리(thmOrdinalRepresentation, 10–43)의 증명은 치환 공리를 쓴다. 이 항목은 폰 노이만 서수 대신 H(X) 의 원소를 쓰고, 정렬집합이 X 로 단사로 들어갈 때만 순서형을 정한다. (1)과 (2)의 앞 문장이 출처의 Corollary 의 두 줄에 해당한다."
  - ref: mathlib4-set-theory
    loc: "Ordinal, type, type_eq, type_le_iff', type_lt_iff, type_set_le, typein, typein_surj, SetTheory/Ordinal/Basic.lean:95–110, 129, 315, 319, 323, 336–345, 389"
    checked: original
    note: "출처도 서수를 정렬의 순서동형류로 정한다(95–103). 한 우주의 정렬 전체를 나누는 것이 출처이고, 집합 X 의 부분집합 위의 정렬만 나누는 것이 이 항목이다. (1)은 type_eq, (2)는 type_lt_iff 와 type_le_iff', (4)는 typein 과 typein_surj, (5)는 type_set_le 와 같은 내용이다."
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:85–115"
    checked: original
    note: "보통의 정의를 견주는 데 썼다. 출처의 서수는 추이적이고 ∈ 로 정렬된 집합이고(89–92), 정렬집합의 순서형은 그것과 순서동형인 하나뿐인 서수이다(113–115). 이 항목의 0 은 출처의 가장 작은 서수 ∅ 에 해당한다."
  - ref: open-logic-project-text
    loc: "The General Idea of an Ordinal 절, content/set-theory/ordinals/idea.tex:19–39"
    checked: original
    note: "출처는 0 부터 시작하는 자연수에서 0 만 맨 뒤로 보내, 같은 원소를 다르게 세운 줄이 ω+1 꼴이 되는 보기를 든다. 둘째 확인 질문의 보기와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 집합이라 하자. $\mathcal{W}(X)$, 동치류 $[p]$, $H(X)$와 그 위의 순서 $\preceq_H$, $\prec_H$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이고, $(H(X), \preceq_H)$가 [[well-ordered-set|정렬집합]]이라는 것은 [[hartogs-theorem|하르톡스 정리]]의 (1)이다. 이 강의에서는 첨자 $H$를 빼고 $\preceq$, $\prec$로 쓰며, $\alpha \in H(X)$이면 $H(X)_{\prec \alpha} = \{\beta \in H(X) : \beta \prec \alpha\}$이다. $|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]]의 표기이고, "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이며, 정렬집합의 부분집합에는 늘 제한한 순서를 준다.

**서수.** $H(X)$의 원소를 **$X$의 서수**(ordinal of $X$)라 한다. 어느 집합 $X$의 서수인지를 늘 밝히거나 문맥에서 분명하게 한다.

**순서형.** $(W, \preceq_W)$가 정렬집합이고 $|W| \le |X|$이면, $(W, \preceq_W)$와 순서동형인 $p \in \mathcal{W}(X)$가 있고 그런 $p$의 동치류 $[p]$는 모두 같다. 이 동치류를 $(W, \preceq_W)$의 $X$에서의 **순서형**(order type)이라 하고 $\operatorname{ot}_X(W, \preceq_W)$로 쓴다. 순서가 분명하면 $\operatorname{ot}_X(W)$로 줄여 쓴다. $|W| \le |X|$가 아니면 $\operatorname{ot}_X(W)$를 정하지 않는다.

다음이 성립한다. $(W, \preceq_W)$와 $(W', \preceq_{W'})$는 정렬집합이고, (1)–(6)에서 $|W| \le |X|$, $|W'| \le |X|$이다.

1. (같은 순서형) $\operatorname{ot}_X(W) = \operatorname{ot}_X(W')$인 것은 정확히 $W$와 $W'$이 순서동형일 때이다. 또 $p \in \mathcal{W}(X)$이면 $\operatorname{ot}_X(p) = [p]$이고, 따라서 $X$의 서수는 모두 $X$의 어떤 부분집합 위의 정렬의 순서형이다.
2. (작은 순서형) $\operatorname{ot}_X(W) \prec \operatorname{ot}_X(W')$인 것은 정확히 $W$가 $W'$보다 짧을 때이다. $\operatorname{ot}_X(W) \preceq \operatorname{ot}_X(W')$인 것은 정확히 $W$에서 $W'$으로의 엄격하게 순서를 지키는 함수가 있을 때이다.
3. (자기 앞의 서수들) $\alpha \in H(X)$이면 $|H(X)_{\prec \alpha}| \le |X|$이고 $\operatorname{ot}_X(H(X)_{\prec \alpha}) = \alpha$이다.
4. (서수로 번호 매기기) $\alpha = \operatorname{ot}_X(W)$이면 $W$에서 $H(X)_{\prec \alpha}$로의 순서동형사상이 정확히 하나 있고, $w \in W$에서의 값은 $\operatorname{ot}_X(W_{\prec w})$이다. 특히 $\beta \prec \alpha$인 $\beta \in H(X)$마다 $\operatorname{ot}_X(W_{\prec w}) = \beta$인 $w \in W$가 정확히 하나 있다.
5. (부분집합) $Q \subseteq W$이면 $|Q| \le |X|$이고 $\operatorname{ot}_X(Q) \preceq \operatorname{ot}_X(W)$이다.
6. (가장 작은 서수) $\operatorname{ot}_X(\emptyset)$은 $H(X)$의 최소 원소이다. 이것을 $0$으로 쓴다. $\operatorname{ot}_X(W) = 0$인 것은 정확히 $W = \emptyset$일 때이다. $X = \emptyset$이면 $H(X) = \{0\}$이다.
7. (순서형이 정해지는 범위) 정렬집합 $W$에 대하여 $|W| \le |X|$인 것은 정확히 $W$가 $H(X)$보다 짧을 때이다. $|H(X)| \le |X|$가 아니므로 $\operatorname{ot}_X(H(X))$는 정해지지 않는다.
:::

:::english
Let $X$ be a set, with $\mathcal{W}(X)$, $[p]$, $H(X)$, $\preceq_H$ and $\prec_H$ as in the entry on well-orders on subsets; $(H(X), \preceq_H)$ is a well-ordered set by Hartogs' theorem. In this course the subscript $H$ is dropped, and $H(X)_{\prec \alpha} = \{\beta \in H(X) : \beta \prec \alpha\}$ for $\alpha \in H(X)$. "Shorter" is as in the comparison theorem, and subsets of well-ordered sets carry the restricted order.

**Ordinals.** An element of $H(X)$ is called an *ordinal of $X$*. The set $X$ is always stated or clear from the context.

**Order types.** If $(W, \preceq_W)$ is a well-ordered set with $|W| \le |X|$, there is $p \in \mathcal{W}(X)$ order-isomorphic to it, and all such $p$ have the same class $[p]$. This class is the *order type* of $(W, \preceq_W)$ in $X$, written $\operatorname{ot}_X(W, \preceq_W)$ or $\operatorname{ot}_X(W)$. If $|W| \le |X|$ fails, $\operatorname{ot}_X(W)$ is not defined.

The following hold for well-ordered sets $W$ and $W'$, where $|W| \le |X|$ and $|W'| \le |X|$ in (1)–(6).

1. (Equal order types) $\operatorname{ot}_X(W) = \operatorname{ot}_X(W')$ exactly when $W$ and $W'$ are order-isomorphic. For $p \in \mathcal{W}(X)$ we have $\operatorname{ot}_X(p) = [p]$, so every ordinal of $X$ is the order type of a well-order on some subset of $X$.
2. (Smaller order types) $\operatorname{ot}_X(W) \prec \operatorname{ot}_X(W')$ exactly when $W$ is shorter than $W'$, and $\operatorname{ot}_X(W) \preceq \operatorname{ot}_X(W')$ exactly when there is a strictly order-preserving map from $W$ to $W'$.
3. (Ordinals below an ordinal) For $\alpha \in H(X)$ we have $|H(X)_{\prec \alpha}| \le |X|$ and $\operatorname{ot}_X(H(X)_{\prec \alpha}) = \alpha$.
4. (Numbering by ordinals) If $\alpha = \operatorname{ot}_X(W)$, there is exactly one order isomorphism from $W$ onto $H(X)_{\prec \alpha}$, and its value at $w$ is $\operatorname{ot}_X(W_{\prec w})$. In particular, for each $\beta \prec \alpha$ in $H(X)$ there is exactly one $w \in W$ with $\operatorname{ot}_X(W_{\prec w}) = \beta$.
5. (Subsets) If $Q \subseteq W$, then $|Q| \le |X|$ and $\operatorname{ot}_X(Q) \preceq \operatorname{ot}_X(W)$.
6. (The least ordinal) $\operatorname{ot}_X(\emptyset)$ is the least element of $H(X)$ and is written $0$. We have $\operatorname{ot}_X(W) = 0$ exactly when $W = \emptyset$. If $X = \emptyset$, then $H(X) = \{0\}$.
7. (Where the order type is defined) For a well-ordered set $W$, $|W| \le |X|$ holds exactly when $W$ is shorter than $H(X)$. Since $|H(X)| \le |X|$ fails, $\operatorname{ot}_X(H(X))$ is not defined.
:::

## 직관

정렬집합 두 개가 순서동형이면 원소의 이름만 다르고 늘어선 모양은 같습니다. 순서형은 그 모양에 붙인 이름입니다. 앞 강의는 $X$의 부분집합 위의 정렬들을 모양이 같은 것끼리 묶어 $H(X)$를 만들었고, 이 항목은 그 묶음 하나하나를 서수라고 부르며, $X$에 단사로 들어가는 정렬집합이면 어디에 있는 것이든 그 모양에 해당하는 묶음을 찾아 줍니다.

(3)과 (4)가 이 이름을 쓰기 편하게 만듭니다. 서수 $\alpha$ 앞에 선 서수들은 그 자체로 모양이 $\alpha$인 정렬집합입니다. 그래서 모양이 $\alpha$인 정렬집합의 원소에는 $\alpha$보다 작은 서수가 하나씩 차례로 번호로 붙습니다. $w$에 붙는 번호는 "$w$ 앞에 선 원소들의 모양"입니다.

보통의 교재는 서수를 특별한 집합(폰 노이만 서수)으로 정하고, 모든 정렬집합에 서수가 하나씩 있다는 것을 치환 공리로 증명합니다. 이 사이트는 치환 공리를 받아들이지 않으므로 집합 $X$를 먼저 정하고 $X$에 들어가는 모양만 모읍니다. 폰 노이만 서수에서 "$\alpha$는 $\alpha$보다 작은 서수 전체의 집합"이 하던 일을 여기서는 $H(X)_{\prec \alpha}$가 합니다. 대신 "모든 서수"를 한꺼번에 말하지 않고, 어느 $X$의 서수인지를 늘 밝힙니다.

## 증명

:::idea
순서형이 정해진다는 것과 (1), (2)는 $H(X)$의 정의를 옮겨 읽은 것입니다. (3)은 하르톡스 정리가 준 "$[p]$ 앞의 원소 전체는 $p$와 순서동형이다"이고, 나머지는 (1)–(3)과 비교 정리에서 나옵니다.
:::

:::proof
아래에서 "부분 (n)"은 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 번호, "하르톡스 (n)"은 [[hartogs-theorem|하르톡스 정리]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호, "동형 (n)"은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 번호이다. $|A| \le |B|$이고 $|B| \le |C|$이면 $|A| \le |C|$라는 것과 $A \subseteq B$이면 $|A| \le |B|$라는 것은 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (3)과 (4)이다.

**순서형이 정해진다는 것.** $|W| \le |X|$이면 $W$에서 $X$로의 단사가 있으므로, 부분 (2)에 의해 $W$와 순서동형인 $p \in \mathcal{W}(X)$가 있다. $p' \in \mathcal{W}(X)$도 $W$와 순서동형이면 동형 (5)에 의해 $p$와 $p'$이 순서동형이고, 부분 (3)에 의해 $[p] = [p']$이다.

**1의 증명.** $W$와 순서동형인 $p \in \mathcal{W}(X)$와 $W'$과 순서동형인 $p' \in \mathcal{W}(X)$를 잡자. 부분 (3)에 의해 $[p] = [p']$인 것은 정확히 $p$와 $p'$이 순서동형일 때이고, 동형 (5)에 의해 이것은 정확히 $W$와 $W'$이 순서동형일 때이다. $p = (S, R) \in \mathcal{W}(X)$이면 $S \subseteq X$이므로 $|S| \le |X|$이고, $p$는 $p$와 순서동형이므로 $\operatorname{ot}_X(p) = [p]$이다. $H(X)$의 원소는 모두 $[p]$ 꼴이므로 마지막 문장도 성립한다.

**2의 증명.** $p$, $p'$을 (1)의 증명에서처럼 잡자. 부분 (4)에 의해 $[p] \prec [p']$인 것은 정확히 $p$가 $p'$보다 짧을 때이고, 비교 (4)의 (ii)에 의해 이것은 정확히 $W$가 $W'$보다 짧을 때이다. $\operatorname{ot}_X(W) \preceq \operatorname{ot}_X(W')$은 "$\operatorname{ot}_X(W) \prec \operatorname{ot}_X(W')$이거나 $\operatorname{ot}_X(W) = \operatorname{ot}_X(W')$"이므로, 방금 보인 것과 (1)에 의해 "$W$가 $W'$보다 짧거나 $W$와 $W'$이 순서동형이다"와 같다. 비교 (5)에 의해 이것은 $W$에서 $W'$으로의 엄격하게 순서를 지키는 함수가 있다는 것과 같다.

**3의 증명.** $\alpha = [p]$인 $p = (S, R) \in \mathcal{W}(X)$를 잡자. 하르톡스 (2)에 의해 $p$와 $H(X)_{\prec \alpha}$는 순서동형이다. 따라서 전단사 $H(X)_{\prec \alpha} \to S$가 있고 $S \subseteq X$이므로 $|H(X)_{\prec \alpha}| \le |X|$이다. $p$가 $H(X)_{\prec \alpha}$와 순서동형인 $\mathcal{W}(X)$의 원소이므로 $\operatorname{ot}_X(H(X)_{\prec \alpha}) = [p] = \alpha$이다.

**4의 증명.** (3)과 (1)에 의해 $W$와 $H(X)_{\prec \alpha}$는 순서동형이다. 순서동형사상이 하나뿐이라는 것은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (3)이다. 그것을 $\varphi$라 하고 $w \in W$, $\beta = \varphi(w)$로 두자. $\beta \prec \alpha$이므로 [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $(H(X)_{\prec \alpha})_{\prec \beta} = H(X)_{\prec \beta}$이고, 동형 (6)의 (i)과 (iv)에 의해 $\varphi$의 제한은 $W_{\prec w}$에서 $H(X)_{\prec \beta}$로의 순서동형사상이다. $|W_{\prec w}| \le |W| \le |X|$이므로 (1)과 (3)에 의해 $\operatorname{ot}_X(W_{\prec w}) = \operatorname{ot}_X(H(X)_{\prec \beta}) = \beta$이다. 마지막 문장은 $\varphi$가 $W$에서 $H(X)_{\prec \alpha}$로의 전단사라는 것이다.

**5의 증명.** $Q \subseteq W$이므로 $|Q| \le |W| \le |X|$이다. $Q$의 원소를 그대로 $W$의 원소로 보는 함수는 엄격하게 순서를 지키므로 (2)에 의해 $\operatorname{ot}_X(Q) \preceq \operatorname{ot}_X(W)$이다.

**6의 증명.** $(\emptyset, \emptyset) \in \mathcal{W}(X)$이므로(부분 (1)의 (i)) (1)에 의해 $\operatorname{ot}_X(\emptyset) = [(\emptyset, \emptyset)]$이고, 하르톡스 (1)에 의해 이것이 $H(X)$의 최소 원소이다. (1)에 의해 $\operatorname{ot}_X(W) = 0$인 것은 정확히 $W$와 $\emptyset$이 순서동형일 때이고, $W$에서 $\emptyset$으로의 전단사가 있는 것은 정확히 $W = \emptyset$일 때이다. $X = \emptyset$이면 $X$의 부분집합은 $\emptyset$뿐이고 $\emptyset \times \emptyset = \emptyset$이므로 $\mathcal{W}(X) = \{(\emptyset, \emptyset)\}$이고 $H(X) = \{0\}$이다.

**7의 증명.** 첫 문장은 하르톡스 (4)의 (i)이고, $|H(X)| \le |X|$가 성립하지 않는다는 것은 하르톡스 (3)이다.
:::

## 예시와 반례

:::example[원소가 둘인 집합의 서수]
$X = \{x, y\}$이고 $x \ne y$라 합시다. $\mathcal{W}(X)$의 원소는 $\emptyset$ 위의 정렬 하나, $\{x\}$와 $\{y\}$ 위의 정렬 하나씩, $X$ 위의 정렬 둘($x$가 앞인 것과 $y$가 앞인 것)로 모두 다섯입니다. $\{x\}$ 위의 정렬과 $\{y\}$ 위의 정렬은 순서동형이고, $X$ 위의 두 정렬은 $x$와 $y$를 맞바꾸는 함수로 순서동형입니다. 그래서 $X$의 서수는 셋이고, 원소가 $0$개, $1$개, $2$개인 정렬의 순서형입니다. $H(X)$ 자신은 원소가 셋이므로 $X$로의 단사가 없고, (7)에서 말한 대로 $\operatorname{ot}_X(H(X))$는 정해지지 않습니다.
:::

:::example[정수의 부분집합의 순서형]
$X = \mathbb{N}$이고 $W = \{-7, 0, 4\} \subseteq \mathbb{Z}$에 보통의 순서를 줍니다. $W$는 $\mathbb{N}$의 부분집합이 아니지만 $-7, 0, 4$를 차례로 $1, 2, 3$으로 보내는 단사가 있으므로 순서형이 정해지고, $\operatorname{ot}_{\mathbb{N}}(W) = \operatorname{ot}_{\mathbb{N}}(\{1, 2, 3\}, \le)$입니다. (4)의 번호를 매기면 $-7$에는 $\operatorname{ot}_{\mathbb{N}}(\emptyset) = 0$이, $0$에는 원소 하나짜리 정렬의 순서형이, $4$에는 원소 둘짜리 정렬의 순서형이 붙습니다.
:::

:::counterexample[진부분집합과 더 작은 순서형]
(5)에서 $Q$가 $W$의 진부분집합이어도 $\operatorname{ot}_X(Q) \prec \operatorname{ot}_X(W)$라고는 할 수 없습니다. $W = (\mathbb{N}, \le)$이고 $Q = \{2, 3, 4, \dots\}$이면 $n$을 $n + 1$로 보내는 함수가 $W$에서 $Q$로의 순서동형사상이므로 $\operatorname{ot}_{\mathbb{N}}(Q) = \operatorname{ot}_{\mathbb{N}}(W)$입니다. $Q$가 진부분 시작 마디이면 사정이 다릅니다. 그때는 $Q$가 $W$보다 짧으므로 (2)에 의해 순서형이 엄격하게 작아집니다.
:::

## 확인 질문

:::check[$X$의 서수 $\alpha$와 $\beta$에 대하여 $H(X)_{\prec \alpha}$와 $H(X)_{\prec \beta}$가 순서동형이면 $\alpha = \beta$인가?]
그렇습니다. (3)에 의해 두 집합의 순서형은 각각 $\alpha$와 $\beta$이고, (1)에 의해 순서동형인 정렬집합의 순서형은 같습니다. 서수가 자기 앞에 선 서수들의 모양으로 완전히 정해진다는 뜻입니다.
:::

:::check[같은 집합 $W$에 정렬 순서를 둘 주면 순서형도 둘인가?]
같을 수도 있고 다를 수도 있습니다. 원소가 둘인 집합의 두 정렬은 순서형이 같습니다. $\mathbb{N}$에 보통의 순서를 준 것과 $1$만 맨 뒤로 보낸 순서를 준 것은 뒤의 것에만 최대 원소가 있어 순서동형이 아니므로 순서형이 다릅니다. 순서형은 집합이 아니라 정렬 순서까지 준 정렬집합에 붙습니다.
:::
