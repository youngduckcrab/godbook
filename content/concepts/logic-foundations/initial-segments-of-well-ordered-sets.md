---
title: 정렬집합의 시작 마디
title_en: Initial Segments of Well-Ordered Sets
aliases: [정렬집합의 시작 마디, 시작 마디의 집합, initial segments of a well-ordered set, initial segment]
kind: theorem
field: logic-foundations
msc: ["06A05"]
level: intro
proof: full
summary: 정렬집합 W 의 진부분 시작 마디는 모두 W_{≺a} 꼴이고 그 a 는 하나뿐이라는 것, 시작 마디 전체의 집합 Seg(W) 가 포함 관계로 정렬집합이고 a 에 W_{≺a} 를 대응시키는 함수가 W 에서 진부분 시작 마디 전체로의 순서동형사상이라는 것, 시작 마디 위의 정렬과 W_{⪯a}, 극한 원소에서 시작 마디가 앞의 시작 마디들의 합집합이 된다는 것을 증명한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, family-of-sets, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, order-properties-of-reals, well-ordered-set]
sources:
  - ref: open-logic-project-text
    loc: "Order-Isomorphisms 절, A_a 의 Definition, content/set-theory/ordinals/iso.tex:62–67; Theorem thm:woalwayscomparable 의 증명, content/set-theory/ordinals/iso.tex:146–158"
    checked: original
    note: "출처는 정렬 ⟨A, <⟩ 와 a ∈ A 에 대하여 A_a = {x ∈ A : x < a} 를 '진부분 시작 마디'(proper initial segment)라 부르고 A 자신을 진부분이 아닌 시작 마디로 허락한다(iso.tex:62–67). 곧 출처의 '시작 마디'는 A_a 꼴과 A 뿐이다. 이 사이트의 '시작 마디'는 chain-and-initial-segment 의 일반 꼴(아래로 닫힌 부분집합)이고, (1)은 정렬집합에서 두 뜻이 같다는 것이다. 출처는 비교 정리의 증명(iso.tex:152–158)에서 dom f 가 아래로 닫혀 있음을 보인 뒤 'A − dom f 의 <-최소 원소를 a 라 하면 dom f = A_a' 라고 쓰는데, (1)은 이 단계를 진술로 올리고 chain-and-initial-segment (8)로 증명한 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계 경우, OL 원문 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
$(W, \preceq)$를 [[well-ordered-set|정렬집합]]이라 하고 $\prec$를 엄격한 부분이라 하자. 시작 마디, 진부분 시작 마디, $W_{\prec a}$, $W_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것($C = W$)이고, 최소 원소, 다음 원소, 극한 원소는 [[well-ordered-set|정렬집합]]의 것이다. $W$의 시작 마디 전체의 집합을
$$
\begin{aligned}
\operatorname{Seg}(W) = \{&S \in \mathscr{P}(W) : \\
&S \text{는 } W \text{의 시작 마디}\}
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (진부분 시작 마디의 꼴) $S$가 $W$의 진부분 시작 마디이면 $a = \min(W - S)$가 있고 $S = W_{\prec a}$이다. 또 $S = W_{\prec b}$인 $b \in W$는 이 $a$ 하나뿐이다. 거꾸로 $a \in W$이면 $W_{\prec a}$는 $W$의 진부분 시작 마디이다. 따라서 $W$의 시작 마디는 $W$ 자신이거나, 어떤 $a \in W$에 대한 $W_{\prec a}$이다.
2. (아래 마디의 비교) $a, b \in W$이면 $a \preceq b$인 것은 정확히 $W_{\prec a} \subseteq W_{\prec b}$일 때이고, $a \prec b$인 것은 정확히 $W_{\prec a} \subseteq W_{\prec b}$이고 $W_{\prec a} \ne W_{\prec b}$일 때이며, $a = b$인 것은 정확히 $W_{\prec a} = W_{\prec b}$일 때이다.
3. (시작 마디 전체의 정렬) $\operatorname{Seg}(W)$에 포함 관계 $\subseteq$를 주면([[partial-order|부분순서와 전순서]]의 (6)의 (iii)의 순서를 제한한 것) 다음이 성립한다.
   - (i) $(\operatorname{Seg}(W), \subseteq)$는 정렬집합이다. 최소 원소는 $\emptyset$이고 최대 원소는 $W$이다.
   - (ii) $\operatorname{Seg}(W)$의 공집합이 아닌 부분집합 $\mathcal{A}$의 최소 원소는 $W$의 집합족으로 본 교집합 $\bigcap \mathcal{A}$이다.
   - (iii) $\operatorname{Seg}(W)$의 부분집합 $\mathcal{A}$는 $(\operatorname{Seg}(W), \subseteq)$에서 상한을 갖고, 그 상한은 $\bigcup \mathcal{A}$이다.
   - (iv) $a \in W$에 $W_{\prec a}$를 대응시키는 함수 $\sigma_W : W \to \operatorname{Seg}(W) - \{W\}$는 $(W, \preceq)$에서 제한한 순서 $(\operatorname{Seg}(W) - \{W\}, \subseteq)$로의 순서동형사상이다.
4. (시작 마디 위의 정렬) $S$가 $W$의 시작 마디이면 제한한 순서 $(S, \preceq)$는 정렬집합이고 다음이 성립한다.
   - (i) $T \subseteq S$일 때, $T$가 $(S, \preceq)$의 시작 마디인 것은 정확히 $T$가 $W$의 시작 마디일 때이다.
   - (ii) $b \in S$이면 $S_{\prec b} = W_{\prec b}$이다.
   - (iii) 특히 $a \in W$이고 $S = W_{\prec a}$이면, $(W_{\prec a}, \preceq)$의 시작 마디는 $W_{\prec a}$ 자신과 $c \prec a$인 $c$에 대한 $W_{\prec c}$이다.
5. ($W_{\preceq a}$) $a \in W$이면 $W_{\preceq a} = W_{\prec a} \cup \{a\}$이다. $W_{\preceq a} = W$인 것은 정확히 $a$가 $W$의 최대 원소일 때이다. $a$가 최대 원소가 아니고 $c$가 $a$의 다음 원소이면 $W_{\preceq a} = W_{\prec c}$이다.
6. (합집합 꼴)
   - (i) $S$가 $W$의 시작 마디이면 $S = \bigcup \{W_{\preceq b} : b \in S\}$이다.
   - (ii) $a \in W$이면 $W_{\prec a} = \bigcup \{W_{\prec b} : b \in W_{\prec a}\}$인 것은 정확히 $a$가 $W$의 최소 원소이거나 극한 원소일 때이다. $a$가 $b$의 다음 원소이면 $b$는 $W_{\prec a}$에 속하지만 $\bigcup \{W_{\prec x} : x \in W_{\prec a}\}$에는 속하지 않는다.
:::

:::english
Let $(W, \preceq)$ be a well-ordered set with strict part $\prec$. Initial segments, proper initial segments, $W_{\prec a}$, and $W_{\preceq a}$ are as for chains and initial segments (with $C = W$), and least elements, successors, and limit elements are as for well-ordered sets. Write
$$
\begin{aligned}
\operatorname{Seg}(W) = \{&S \in \mathscr{P}(W) : S \text{ is an} \\
&\text{initial segment of } W\}
\end{aligned}
$$
for the set of all initial segments of $W$. Then:

1. (Form of proper initial segments) If $S$ is a proper initial segment of $W$, then $a = \min(W - S)$ exists and $S = W_{\prec a}$; moreover, this $a$ is the only $b \in W$ with $S = W_{\prec b}$. Conversely, for $a \in W$, $W_{\prec a}$ is a proper initial segment of $W$. Hence every initial segment of $W$ is either $W$ itself or $W_{\prec a}$ for some $a \in W$.
2. (Comparing lower segments) For $a, b \in W$: $a \preceq b$ exactly when $W_{\prec a} \subseteq W_{\prec b}$; $a \prec b$ exactly when $W_{\prec a} \subseteq W_{\prec b}$ and $W_{\prec a} \ne W_{\prec b}$; and $a = b$ exactly when $W_{\prec a} = W_{\prec b}$.
3. (The well-order of initial segments) Give $\operatorname{Seg}(W)$ the inclusion order $\subseteq$ (the restriction of the order in (6)(iii) of partial orders). Then:
   - (i) $(\operatorname{Seg}(W), \subseteq)$ is a well-ordered set, with least element $\emptyset$ and greatest element $W$;
   - (ii) the least element of a nonempty subset $\mathcal{A}$ of $\operatorname{Seg}(W)$ is the intersection $\bigcap \mathcal{A}$, taken as a family of subsets of $W$;
   - (iii) every subset $\mathcal{A}$ of $\operatorname{Seg}(W)$ has a supremum in $(\operatorname{Seg}(W), \subseteq)$, namely $\bigcup \mathcal{A}$;
   - (iv) the map $\sigma_W : W \to \operatorname{Seg}(W) - \{W\}$ sending $a$ to $W_{\prec a}$ is an order isomorphism from $(W, \preceq)$ to the restricted order $(\operatorname{Seg}(W) - \{W\}, \subseteq)$.
4. (Well-orders on initial segments) If $S$ is an initial segment of $W$, then the restricted order $(S, \preceq)$ is a well-ordered set, and:
   - (i) for $T \subseteq S$, $T$ is an initial segment of $(S, \preceq)$ exactly when $T$ is an initial segment of $W$;
   - (ii) if $b \in S$, then $S_{\prec b} = W_{\prec b}$;
   - (iii) in particular, if $a \in W$ and $S = W_{\prec a}$, the initial segments of $(W_{\prec a}, \preceq)$ are $W_{\prec a}$ itself and the sets $W_{\prec c}$ with $c \prec a$.
5. ($W_{\preceq a}$) For $a \in W$, $W_{\preceq a} = W_{\prec a} \cup \{a\}$. We have $W_{\preceq a} = W$ exactly when $a$ is the greatest element of $W$. If $a$ is not the greatest element and $c$ is the successor of $a$, then $W_{\preceq a} = W_{\prec c}$.
6. (Union forms)
   - (i) If $S$ is an initial segment of $W$, then $S = \bigcup \{W_{\preceq b} : b \in S\}$.
   - (ii) For $a \in W$, $W_{\prec a} = \bigcup \{W_{\prec b} : b \in W_{\prec a}\}$ exactly when $a$ is the least element of $W$ or a limit element. If $a$ is the successor of $b$, then $b$ belongs to $W_{\prec a}$ but not to $\bigcup \{W_{\prec x} : x \in W_{\prec a}\}$.
:::

## 직관

사슬의 시작 마디는 "어떤 원소를 품으면 그보다 앞의 원소도 모두 품는" 부분집합이었습니다. 일반적인 전순서에서는 이런 집합이 꼭 "어떤 원소 앞의 것 전부"인 것은 아닙니다. $0$ 이하인 실수에서 $-1$ 이하인 수 전체는 시작 마디이지만, 경계 $-1$은 집합 안에 들어 있고 바깥의 수들에는 가장 작은 것이 없어서, 이 집합은 "$a$보다 작은 수 전체"의 꼴이 아닙니다(반례 '0 이하인 실수 전체'). 정렬집합에서는 진부분 시작 마디의 바깥에 원소가 있고 그 가운데 맨 앞의 것 $a$가 늘 있으므로, 진부분 시작 마디는 정확히 "$a$보다 앞의 원소 전체" $W_{\prec a}$입니다((1)).

그래서 정렬집합의 진부분 시작 마디는 원소와 하나씩 짝지어집니다. 원소 $a$에 $W_{\prec a}$를 대응시키면, 뒤의 원소일수록 시작 마디가 큽니다((3)의 (iv)). 시작 마디 전체를 포함 관계로 늘어놓은 $\operatorname{Seg}(W)$는 $W$의 원소들의 줄 맨 뒤에 $W$ 자신을 하나 더 붙인 줄과 같은 모양입니다.

(6)의 (ii)는 원소의 종류에 따라 $W_{\prec a}$가 앞의 시작 마디들로 어떻게 얻어지는지를 말합니다. 극한 원소 $a$에서는 $W_{\prec a}$가 앞의 시작 마디들의 합집합이고, 다음 원소 $a$에서는 합집합에 바로 앞 원소 $b$ 하나가 모자랍니다. 대신 (5)에 의해 $W_{\prec a} = W_{\preceq b} = W_{\prec b} \cup \{b\}$입니다.

## 증명

:::idea
(1)은 [[chain-and-initial-segment|사슬과 시작 마디]]의 (8)에 최소 원소를 넣은 것입니다. (3)은 (1)과 사슬과 시작 마디의 (9)로 $\operatorname{Seg}(W)$의 진부분 시작 마디들을 $W$의 원소와 짝짓고, 정렬집합 $W$의 최소 원소로 $\mathcal{A}$의 최소 원소를 찾습니다.
:::

:::hint
(3)의 (ii)에서 $\mathcal{A}$의 원소가 모두 $W$이면 답은 $W$입니다. 그렇지 않으면 $W_{\prec a} \in \mathcal{A}$인 $a$ 전체의 집합을 생각해 보세요.
:::

:::proof
아래에서 "사슬 (n)"은 [[chain-and-initial-segment|사슬과 시작 마디]]의 번호, "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "유계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호이다. $\preceq$가 전순서이므로 사슬 (1)의 (ii)에 의해 $W$는 사슬이고, 사슬에 대한 사슬 (6)–(9)를 $C = W$에 쓸 수 있다.

**1의 증명.** $S$가 진부분 시작 마디이면 $W - S$는 공집합이 아니므로 정렬 (3)의 (i)에 의해 $a = \min(W - S)$가 있고, 사슬 (8)에 의해 $S = W_{\prec a}$이다. $S = W_{\prec b}$이면 $W_{\prec a} = W_{\prec b}$이므로 사슬 (9)의 (ii)에 의해 $a = b$이다. $a \in W$이면 사슬 (3)에 의해 $W_{\prec a}$는 $W$의 진부분 시작 마디이다. 시작 마디는 $W$이거나 진부분 시작 마디이므로 마지막 문장이 따른다.

**2의 증명.** 사슬 (9)의 (i), (iii), (ii)를 $C = W$에 쓴 것이다.

**3의 증명.** $\operatorname{Seg}(W)$는 [[power-set|멱집합]] $\mathscr{P}(W)$의 조건으로 정한 부분집합이다. 순서 (6)의 (iii)과 순서 (4)에 의해 $(\operatorname{Seg}(W), \subseteq)$는 부분순서집합이다.

(iv) [[set|집합]]의 조건으로 정한 부분집합 $\sigma_W = \{(a, S) \in W \times \mathscr{P}(W) : S = W_{\prec a}\}$는 $a \in W$마다 $(a, W_{\prec a})$ 하나를 원소로 가지므로 함수이고, (1)에 의해 그 값 $W_{\prec a}$는 $\operatorname{Seg}(W) - \{W\}$에 속한다. (1)에 의해 $\operatorname{Seg}(W) - \{W\}$의 원소, 곧 진부분 시작 마디는 모두 어떤 $W_{\prec a}$이므로 $\sigma_W$는 전사이고, (2)에 의해 단사이다. (2)에 의해 $a \preceq b$인 것은 정확히 $\sigma_W(a) \subseteq \sigma_W(b)$일 때이므로 $\sigma_W$는 순서동형사상이다.

(ii) $\mathcal{A} \subseteq \operatorname{Seg}(W)$가 공집합이 아니라 하자. $\mathcal{A}$의 원소가 모두 $W$이면 $\mathcal{A} = \{W\}$이고 $W$가 최소 원소이며 $\bigcap \mathcal{A} = W$이다. 그렇지 않으면 $E = \{a \in W : W_{\prec a} \in \mathcal{A}\}$는 (1)에 의해 공집합이 아니고, 정렬 (3)의 (i)에 의해 $a_0 = \min E$가 있다. $W_{\prec a_0} \in \mathcal{A}$이다. $A \in \mathcal{A}$이면, $A = W$이거나 $A = W_{\prec b}$인 $b \in E$가 있고, 후자이면 $a_0 \preceq b$이므로 (2)에 의해 $W_{\prec a_0} \subseteq A$이다. 어느 경우에도 $W_{\prec a_0} \subseteq A$이므로 $W_{\prec a_0}$는 $\mathcal{A}$의 최소 원소이다. 또 [[family-of-sets|집합족]]의 (1)에 의해 $\bigcap \mathcal{A} \subseteq W_{\prec a_0}$이고, $W_{\prec a_0}$가 $\mathcal{A}$의 모든 원소에 포함되므로 $W_{\prec a_0} \subseteq \bigcap \mathcal{A}$이다. 따라서 최소 원소는 $\bigcap \mathcal{A}$이다.

(i) 사슬 (6)에 의해 $\operatorname{Seg}(W)$의 어느 두 원소도 $\subseteq$로 비교 가능하므로 $\subseteq$는 전순서이고, (ii)에 의해 공집합이 아닌 부분집합마다 최소 원소가 있으므로 정렬 순서이다. 사슬 (3)에 의해 $\emptyset, W \in \operatorname{Seg}(W)$이고, $\operatorname{Seg}(W)$의 원소 $S$는 $\emptyset \subseteq S \subseteq W$이므로 $\emptyset$이 최소 원소, $W$가 최대 원소이다.

(iii) 사슬 (5)에 의해 $\bigcup \mathcal{A} \in \operatorname{Seg}(W)$이다. 집합족 (1)에 의해 $\mathcal{A}$의 원소는 모두 $\bigcup \mathcal{A}$에 포함되므로 $\bigcup \mathcal{A}$는 $\mathcal{A}$의 상계이다. $U \in \operatorname{Seg}(W)$가 $\mathcal{A}$의 상계이면 $\mathcal{A}$의 원소가 모두 $U$에 포함되므로 $\bigcup \mathcal{A} \subseteq U$이다. 따라서 $\bigcup \mathcal{A}$는 상계 가운데 가장 작은 것, 곧 상한이다.

**4의 증명.** 정렬 (4)에 의해 $(S, \preceq)$는 정렬집합이다.

(i) $T$가 $(S, \preceq)$의 시작 마디이면 사슬 (4)의 (i)에 의해 $W$의 시작 마디이다. $T \subseteq S$가 $W$의 시작 마디이면 $T \subseteq S \subseteq W$이므로 사슬 (4)의 (ii)에 의해 $T$는 $S$의 시작 마디이다.

(ii) $S_{\prec b} = \{x \in S : x \prec b\} \subseteq W_{\prec b}$이다. $x \in W_{\prec b}$이면 $x \preceq b$이고 $b \in S$이며 $S$가 시작 마디이므로 $x \in S$이고, 따라서 $x \in S_{\prec b}$이다.

(iii) $(W_{\prec a}, \preceq)$는 정렬집합이므로 (1)을 이 정렬집합에 쓰면, 그 시작 마디는 $W_{\prec a}$ 자신이거나 어떤 $c \in W_{\prec a}$에 대한 $(W_{\prec a})_{\prec c}$이고, (ii)에 의해 $(W_{\prec a})_{\prec c} = W_{\prec c}$이다. 거꾸로 $c \prec a$이면 $c \in W_{\prec a}$이므로 $W_{\prec c} = (W_{\prec a})_{\prec c}$는 $(W_{\prec a}, \preceq)$의 시작 마디이다.

**5의 증명.** $x \in W_{\preceq a}$이면 $x \preceq a$이므로 $x = a$이거나 $x \prec a$이고, 거꾸로도 성립한다. $a$가 최대 원소이면 모든 $x \in W$에서 $x \preceq a$이므로 $W_{\preceq a} = W$이고, $W_{\preceq a} = W$이면 $W$의 모든 원소가 $a$ 이하이고 $a \in W$이므로 $a$가 최대 원소이다. 마지막 문장은 정렬 (6)의 (i)이다.

**6의 증명.** (i) $b \in S$이면 $b \in W_{\preceq b}$이므로 $S$의 원소는 오른쪽 합집합에 속한다. 거꾸로 $x \in W_{\preceq b}$이고 $b \in S$이면 $x \preceq b$이고 $S$가 시작 마디이므로 $x \in S$이다.

(ii) $U = \bigcup \{W_{\prec b} : b \in W_{\prec a}\}$로 둔다. $b \in W_{\prec a}$이면 $b \preceq a$이므로 (2)에 의해 $W_{\prec b} \subseteq W_{\prec a}$이고, 따라서 늘 $U \subseteq W_{\prec a}$이다.

$a$가 최소 원소이면 정렬 (3)의 (ii)에 의해 $W_{\prec a} = \emptyset$이고, 집합족이 비어 있으므로 $U = \emptyset$이다. $a$가 극한 원소라 하고 $x \in W_{\prec a}$라 하자. $W_{\prec a}$는 최대 원소를 갖지 않으므로 $x$는 $W_{\prec a}$의 상계가 아니고, $x \preceq b$가 아닌 $b \in W_{\prec a}$가 있다. 순서 (3)의 (ii)에 의해 $x \prec b$이므로 $x \in W_{\prec b} \subseteq U$이다. 따라서 $W_{\prec a} = U$이다.

$a$가 $b$의 다음 원소라 하자. 정렬 (6)의 (i)에 의해 $b \prec a$이므로 $b \in W_{\prec a}$이다. $b \in U$라고 하면 $b \prec x$인 $x \in W_{\prec a}$가 있어 $b \prec x \prec a$가 되고, 이는 정렬 (6)의 (i)에 어긋난다. 따라서 $b \notin U$이고 $W_{\prec a} \ne U$이다. 정렬 (6)의 (ii)에 의해 모든 $a$는 최소 원소, 다음 원소, 극한 원소 가운데 하나이므로 "정확히 ~일 때"가 따른다.
:::

## 예시와 반례

:::example[자연수의 시작 마디]
$(\mathbb{N}, \le)$의 시작 마디는 (1)에 의해 $\mathbb{N}$ 자신과 자연수 $n$에 대한 $\mathbb{N}_{< n}$이고, [[well-ordered-set|정렬집합]]의 (7)의 (i)에 의해 $\mathbb{N}_{< n} = \{1, \dots, n - 1\}$입니다. 곧 시작 마디는 $\mathbb{N}$과 $\emptyset, \{1\}, \{1, 2\}, \dots$입니다.

$(\operatorname{Seg}(\mathbb{N}), \subseteq)$에서 $\mathbb{N}$은 극한 원소입니다. (3)의 (iv)에 의해 $\operatorname{Seg}(\mathbb{N}) - \{\mathbb{N}\}$은 $(\mathbb{N}, \le)$와 순서동형이고 $(\mathbb{N}, \le)$에는 최대 원소가 없으므로, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (ii)에 의해 $\operatorname{Seg}(\mathbb{N})$에서 $\mathbb{N}$보다 작은 원소 전체 $\operatorname{Seg}(\mathbb{N}) - \{\mathbb{N}\}$에도 최대 원소가 없습니다. 또 이 집합은 $\emptyset$을 품어 공집합이 아닙니다. (6)의 (i)과 맞게 $\mathbb{N}$은 $\{1, \dots, n\}$들의 합집합입니다.
:::

:::counterexample[0 이하인 실수 전체]
(1)에서 정렬집합이라는 가정은 뺄 수 없습니다. $P = \{x \in \mathbb{R} : x \le 0\}$에 실수의 $\le$를 제한한 전순서를 주고 $S = \{x \in P : x \le -1\}$로 둡니다. $x \in P$, $y \in S$, $x \le y$이면 $x \le -1$이므로 $S$는 시작 마디이고, $0 \notin S$이므로 진부분 시작 마디입니다.

그러나 $S = P_{< a}$인 $a \in P$는 없습니다. 그런 $a$가 있다고 하면 $a \notin P_{< a}$이므로 $a \notin S$, 곧 $-1 < a$입니다. [[order-properties-of-reals|실수의 순서에 관한 성질]]의 (8)에 의해 $c = \tfrac{-1 + a}{2}$는 $-1 < c < a$이고, $c \le a \le 0$이므로 $c \in P_{< a} = S$인데 $-1 < c$이므로 $c \notin S$입니다. 이 모순이 결론입니다. 실제로 $P - S = \{x : -1 < x \le 0\}$에는 최소 원소가 없어서 [[chain-and-initial-segment|사슬과 시작 마디]]의 (8)을 쓸 $a$가 없습니다.
:::

## 확인 질문

:::check[$(\mathbb{N}, \le)$에서 $\mathbb{N}_{\le 5}$를 $\mathbb{N}_{< c}$ 꼴로 쓰면 $c$는 무엇인가?]
$c = 6$입니다. $5$는 $\mathbb{N}$의 최대 원소가 아니고 그 다음 원소는 $6$이므로, (5)에 의해 $\mathbb{N}_{\le 5} = \mathbb{N}_{< 6} = \{1, 2, 3, 4, 5\}$입니다.
:::

:::check[$\{1, 2, 3\}$에 $\le$를 준 정렬집합의 시작 마디는 몇 개인가?]
$4$개입니다. (1)에 의해 시작 마디는 $\{1, 2, 3\}$ 자신과 $W_{< 1} = \emptyset$, $W_{< 2} = \{1\}$, $W_{< 3} = \{1, 2\}$이고, (2)에 의해 뒤의 셋은 서로 다릅니다.
:::
