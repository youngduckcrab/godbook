---
title: 조밀 순서와 라도 그래프의 양화사 제거
title_en: Quantifier elimination for dense orders and the Rado graph
aliases: [끝점 없는 조밀 순서의 양화사 제거, 라도 그래프의 양화사 제거, quantifier elimination for DLO, quantifier elimination for the random graph]
kind: theorem
field: logic-foundations
msc: ["03C10", "06A05"]
level: undergrad
summary: 끝점 없는 조밀 순서의 이론, 확장 공리의 이론, 무한집합의 이론은 저마다 자기 언어에서 양화사를 제거한다. 세 이론에서 존재 양화사 하나가 어떤 양화사 없는 논리식으로 바뀌는지 식으로 적고, 정수의 순서나 최소 원소가 있는 순서의 이론은 순서의 언어에서 양화사를 제거하지 못함을 증명한다.
requires: [first-order-language, term-and-first-order-formula, structure-for-a-language, satisfaction-depends-on-free-variables, formula-with-parameters, quantifier-free-formulas-and-embeddings, quantifier-elimination, quantifier-elimination-criterion, theory-and-elementary-equivalence, theories-that-decide-every-sentence, substructure, elementary-substructure, sentences-about-size, orders-and-graphs-as-structures, dense-linear-order-without-endpoints, extension-axioms-for-graphs, uniqueness-of-the-rado-graph, partial-order, bounds-in-a-partially-ordered-set, subset-of-finite-set, image-of-finite-set, finite-set, rado-graph]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Rich models 장, The theory of rich models, and quantifier elimination 절, 양화사 제거의 정의와 Theorem thm_tutteleimmersionisonoelementari_QE 와 그 다음 문단, rich.tex:249–270; Some relational structures 장, Corollary corol_DLO_QE, relational.tex:161–170, Corollary corol_RG_QE, relational.tex:287–291; Preservation theorems 장, Quantifier elimination by back-and-forth 절, Corollary corol_QE_back_and_forth, elimination.tex:256–266, 연습문제 ex_discrete_lo, elimination.tex:281–294, Model-completeness 절, elimination.tex:349"
    checked: original
    note: "rich.tex:270 이 T_dlo 와 T_rg 가 양화사를 제거한다고 적으며, (1)의 (i), (ii)이다. 출처는 가산인 모형 사이의 부분 동형사상이 모든 논리식의 참을 지킨다는 두 따름정리를 양화사 제거의 판정으로 바꾸어 읽는다. (3)은 rich.tex:259–265 의 정리의 (2)를 두 이론과 무한집합의 이론에 쓴 것의 일부이다. 이 항목은 양화사 제거의 판정의 (4)의 (ii)에서 원소 하나를 더 보내는 것만 확인한다. Corollary corol_QE_back_and_forth 의 (2)가 원소를 하나씩 더 보내는 조건인데 출처는 포화된 모형에서 말하고, 이 강의는 그 개념을 쓰지 않는다. 연습문제 ex_discrete_lo 는 바로 앞과 바로 다음 원소가 언제나 있는 전순서의 이론이, 두 원소 사이에 원소가 n 개 이상 있다는 논리식들과 그 부정을 원자 논리식처럼 쓰면 양화사를 제거함을 보이라고 한다. (4)의 (i)은 그런 것 없이 순서 기호만으로는 되지 않는다는 것이다. elimination.tex:349 도 이 이론이 양화사를 제거하지 않는다고 적는다."
  - ref: cameron-random-graph
    loc: "1.5 Homogeneity and categoricity 절, Theorem 4 다음 문단, p.9"
    checked: original
    note: "출처는 라도 그래프의 두 n-열이 같은 궤도에 있는 것이 정확히 x_i 를 y_i 로 보내는 것이 유도 부분그래프의 동형일 때라고 적는다. (1)의 (ii)가 쓰는 사실, 곧 같은 원자 논리식을 만족시키는 두 열은 원소를 하나 더해도 짝이 맞는다는 것과 같은 까닭에서 나온다."
  - ref: mathlib4-model-theory
    loc: "Order.exists_between_finsets, Order_CountableDenseLinearOrder.lean:41–46"
    checked: original
    note: "출처의 진술은 끝점 없는 조밀 순서에서 유한집합 lo 의 원소가 모두 유한집합 hi 의 원소보다 작으면 둘 사이에 원소가 있다는 것이고, 두 집합이 공집합인 경우도 넣는다. (2)의 (i)에서 아래 논리식이 위 논리식을 귀결하는 쪽이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어와 상수 기호는 [[first-order-language|1차 언어]]의 것이고, 원자 논리식과 $\top$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $n$-논리식과 유한 연언 $\bigwedge$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며 빈 유한 연언은 $\top$이다. 양화사 없는 논리식은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이고, "$T$에서 동치"와 "양화사를 제거한다"는 [[quantifier-elimination|양화사 제거]]의 것이며, $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이다. $\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것이다. $L_<$, $L_{\mathrm{gr}}$, $T_{\mathrm{lin}}$, $T_{\mathrm{gr}}$, 전순서집합을 $L_<$-구조로 본다는 말은 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, $T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 것이며, $T_{\mathrm{rg}}$는 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이다. 매장은 [[substructure|부분구조와 매장]], 초등 매장과 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]], 최소 원소는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다. $n$은 $0$ 이상인 정수이다.

다음이 성립한다.

1. (양화사를 제거하는 세 이론)
   - (i) $L_<$-이론 $T_{\mathrm{dlo}}$는 양화사를 제거한다.
   - (ii) $L_{\mathrm{gr}}$-이론 $T_{\mathrm{rg}}$는 양화사를 제거한다.
   - (iii) 언어 $\emptyset$의 이론 $\Gamma_\infty$는 양화사를 제거한다.
2. (존재 양화사 하나를 없애는 식) $I$와 $J$가 $\{1, \dots, n\}$의 부분집합이고, 유한 연언은 아래첨자를 한 가지 순서로 늘어놓아 만든다고 하자.
   - (i) $T_{\mathrm{dlo}}$에서 다음 두 논리식은 동치이다.
     $$
     \begin{gathered}
     \begin{aligned}
     &\exists x_{n+1} \Bigl(\textstyle\bigwedge_{i \in I} x_i \mathrel{\dot{<}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} x_{n+1} \mathrel{\dot{<}} x_j\Bigr),
     \end{aligned} \\
     \textstyle\bigwedge_{(i, j) \in I \times J} x_i \mathrel{\dot{<}} x_j
     \end{gathered}
     $$
   - (ii) $T_{\mathrm{rg}}$에서 다음 두 논리식은 동치이다.
     $$
     \begin{gathered}
     \begin{aligned}
     &\exists x_{n+1} \Bigl(\textstyle\bigwedge_{i \in I} x_i \mathrel{\tilde{R}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} \neg\, x_j \mathrel{\tilde{R}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} \neg\, x_j \doteq x_{n+1}\Bigr),
     \end{aligned} \\
     \textstyle\bigwedge_{(i, j) \in I \times J} \neg\, x_i \doteq x_j
     \end{gathered}
     $$
   - (iii) $\Gamma_\infty$에서 $\exists x_{n+1} \bigwedge_{j \in J} \neg\, x_j \doteq x_{n+1}$은 $\top$과 동치이다.
3. (모형 사이의 매장) $T$가 $T_{\mathrm{dlo}}$, $T_{\mathrm{rg}}$, $\Gamma_\infty$ 가운데 하나이면, $T$의 모형에서 $T$의 모형으로의 매장은 모두 초등 매장이다. 특히 $T$의 모형 $\mathfrak{M}$의 부분구조가 $T$의 모형이면 그것은 $\mathfrak{M}$의 초등 부분구조이다.
4. (제거하지 못하는 이론)
   - (i) $\mathfrak{Z}_<$가 $(\mathbb{Z}, \le)$를 $L_<$-구조로 본 것이면 $\operatorname{Th}(\mathfrak{Z}_<)$는 양화사를 제거하지 않는다. "$x_1$보다 크고 $x_2$보다 작은 원소가 있다"를 적은 $\exists x_3 (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2)$는 이 이론에서 어떤 양화사 없는 $2$-논리식과도 동치가 아니다.
   - (ii) $(D, \preceq)$가 원소가 둘 이상이고 최소 원소가 있는 전순서집합이고 $\mathfrak{M}$이 이것을 $L_<$-구조로 본 것이면, $\operatorname{Th}(\mathfrak{M})$은 양화사를 제거하지 않는다. "$x_1$은 최소 원소이다"를 적은 $\forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$은 이 이론에서 어떤 양화사 없는 $1$-논리식과도 동치가 아니다.
   - (iii) $T_{\mathrm{lin}}$, $T_{\mathrm{gr}}$와 언어 $\emptyset$의 이론 $\emptyset$은 양화사를 제거하지 않는다.
:::

:::english
Let $n \ge 0$ be an integer. The empty finite conjunction is $\top$.

1. (Three theories with quantifier elimination)
   - (i) The $L_<$-theory $T_{\mathrm{dlo}}$ has quantifier elimination.
   - (ii) The $L_{\mathrm{gr}}$-theory $T_{\mathrm{rg}}$ has quantifier elimination.
   - (iii) The theory $\Gamma_\infty$ in the language $\emptyset$ has quantifier elimination.
2. (Formulas removing one existential quantifier) Let $I$ and $J$ be subsets of $\{1, \dots, n\}$; the finite conjunctions are formed by listing the indices in some fixed order.
   - (i) The following two formulas are equivalent in $T_{\mathrm{dlo}}$.
     $$
     \begin{gathered}
     \begin{aligned}
     &\exists x_{n+1} \Bigl(\textstyle\bigwedge_{i \in I} x_i \mathrel{\dot{<}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} x_{n+1} \mathrel{\dot{<}} x_j\Bigr),
     \end{aligned} \\
     \textstyle\bigwedge_{(i, j) \in I \times J} x_i \mathrel{\dot{<}} x_j
     \end{gathered}
     $$
   - (ii) The following two formulas are equivalent in $T_{\mathrm{rg}}$.
     $$
     \begin{gathered}
     \begin{aligned}
     &\exists x_{n+1} \Bigl(\textstyle\bigwedge_{i \in I} x_i \mathrel{\tilde{R}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} \neg\, x_j \mathrel{\tilde{R}} x_{n+1} \\
     &\quad \land \textstyle\bigwedge_{j \in J} \neg\, x_j \doteq x_{n+1}\Bigr),
     \end{aligned} \\
     \textstyle\bigwedge_{(i, j) \in I \times J} \neg\, x_i \doteq x_j
     \end{gathered}
     $$
   - (iii) In $\Gamma_\infty$ the formula $\exists x_{n+1} \bigwedge_{j \in J} \neg\, x_j \doteq x_{n+1}$ is equivalent to $\top$.
3. (Embeddings between models) If $T$ is one of $T_{\mathrm{dlo}}$, $T_{\mathrm{rg}}$, $\Gamma_\infty$, then every embedding of a model of $T$ into a model of $T$ is an elementary embedding. In particular, a substructure of a model $\mathfrak{M}$ of $T$ that is itself a model of $T$ is an elementary substructure of $\mathfrak{M}$.
4. (Theories without quantifier elimination)
   - (i) If $\mathfrak{Z}_<$ is $(\mathbb{Z}, \le)$ regarded as an $L_<$-structure, then $\operatorname{Th}(\mathfrak{Z}_<)$ does not have quantifier elimination. The formula $\exists x_3 (x_1 \mathrel{\dot{<}} x_3 \land x_3 \mathrel{\dot{<}} x_2)$, "there is an element greater than $x_1$ and less than $x_2$", is not equivalent in this theory to any quantifier-free $2$-formula.
   - (ii) If $(D, \preceq)$ is a linearly ordered set with at least two elements and with a least element, and $\mathfrak{M}$ is this set regarded as an $L_<$-structure, then $\operatorname{Th}(\mathfrak{M})$ does not have quantifier elimination. The formula $\forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$, "$x_1$ is the least element", is not equivalent in this theory to any quantifier-free $1$-formula.
   - (iii) $T_{\mathrm{lin}}$, $T_{\mathrm{gr}}$ and the theory $\emptyset$ in the language $\emptyset$ do not have quantifier elimination.
:::

## 직관

유리수 몇 개를 짚어 놓고 다른 유리수를 하나 찾아 달라고 부탁한다고 합시다. "이것들보다 크고 저것들보다 작은 수를 찾아라"는 부탁은, 이것들이 모두 저것들보다 작기만 하면 언제나 들어줄 수 있습니다. 그래서 그런 수가 있느냐고 묻는 대신 짚어 놓은 수들의 순서만 확인하면 됩니다. 존재에 관한 물음이 이미 손에 쥔 것들에 관한 물음으로 바뀝니다.

라도 그래프에서는 확장 공리가 같은 일을 합니다. 인접할 꼭짓점과 인접하지 않을 꼭짓점이 겹치지만 않으면 찾는 꼭짓점이 있습니다. 정수의 순서에서는 이 일이 되지 않습니다. $0 < 1$이고 $0 < 2$이지만 $0$과 $1$ 사이에는 정수가 없고 $0$과 $2$ 사이에는 있습니다. 순서 기호로 두 원소를 견주기만 해서는 사이가 비었는지 알 수 없습니다.

## 증명

:::idea
(1)에는 [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (4)의 (ii)를 쓴다. 세 언어는 유한하고 함수 기호가 없으므로, 원자 논리식을 똑같이 만족하는 두 열에 한쪽 원소를 하나 더했을 때 다른 쪽에도 짝이 있는지만 보면 된다. (4)에서는 원자 논리식을 똑같이 만족하지만 다르게 행동하는 두 열을 보인다.
:::

:::hint[1]
세 언어의 원자 $(n+1)$-논리식을 모두 적어 보십시오. $x_{n+1}$이 나오는 것은 어떤 꼴입니까?
:::

:::hint[2]
(4)의 (i)에서 열 $\langle 0, 1 \rangle$과 $\langle 0, 2 \rangle$는 같은 원자 $2$-논리식을 만족합니까?
:::

:::proof
**(1)** 세 언어 $L_<$, $L_{\mathrm{gr}}$, $\emptyset$은 유한집합이고 항 기호를 갖지 않는다. 양화사 제거의 판정의 (4)의 (ii)에 의해, $T$의 두 모형 $\mathfrak{M}$, $\mathfrak{M}'$의 정의역 $D$, $D'$이 가산이고 길이 $n$인 두 열 $\vec{a}$, $\vec{a}'$이 원자 논리식인 $n$-논리식을 똑같이 만족하며 $b \in D$일 때, $\vec{a} \frown \langle b \rangle$와 $\vec{a}' \frown \langle b' \rangle$이 원자 논리식인 $(n+1)$-논리식을 똑같이 만족하는 $b' \in D'$을 찾으면 된다. 가산이라는 가정은 쓰지 않는다.

(i) 두 구조가 전순서집합 $(D, \preceq)$, $(D', \preceq')$을 본 것이라 하자. 원자 $L_<$-논리식은 $\bot$과 $x_i \doteq x_j$, $x_i \mathrel{\dot{<}} x_j$ 꼴이다. 가정에 의해 $a_i \prec a_j$인 것은 정확히 $a'_i \prec' a'_j$일 때이다. 끝점 없는 조밀 순서의 (4)의 (ii)에 의해, $1 \le i \le n$인 모든 $i$에서 $a_i$와 $b$ 사이의 순서와 같음이 $a'_i$와 $b'$ 사이의 것과 같은 $b' \in D'$이 있다. $x_{n+1} \doteq x_{n+1}$은 양쪽에서 참이고 $x_{n+1} \mathrel{\dot{<}} x_{n+1}$은 양쪽에서 거짓이다. 따라서 이 $b'$이 찾는 것이다.

(ii) [[uniqueness-of-the-rado-graph|라도 그래프의 유일성과 균질성]]의 (1)의 (ii)이다.

(iii) $\Gamma_\infty$의 모형의 정의역은 크기를 말하는 문장의 (8)에 의해 무한집합이다. 언어 $\emptyset$의 원자 논리식은 $\bot$과 $x_i \doteq x_j$ 꼴이다. $b = a_i$인 $i$가 있으면 $b' = a'_i$로 둔다. 그런 $i$가 여럿이어도 가정에 의해 $a'_i$는 모두 같고, $a_j \ne b$이면 $a'_j \ne b'$이다. 그런 $i$가 없으면 $\{a'_1, \dots, a'_n\}$이 유한집합이고 $D'$이 무한집합이므로 $D' - \{a'_1, \dots, a'_n\}$의 원소 $b'$이 있다.

**(2)** 모형의 정의역의 원소의 길이 $n$인 열 $\vec{a}$를 잡고 $U = \{a_i : i \in I\}$, $W = \{a_j : j \in J\}$로 두자. 두 집합은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다.

(i) 앞의 논리식이 $\vec{a}$에서 성립하는 것은 정확히 $U$의 모든 원소보다 크고 $W$의 모든 원소보다 작은 $d$가 있을 때이다. 그런 $d$가 있으면 추이성에 의해 모든 $u \in U$, $w \in W$에서 $u \prec w$이고, 거꾸로는 끝점 없는 조밀 순서의 (3)이다. 이것은 둘째 논리식이 $\vec{a}$에서 성립한다는 것이다.

(ii) $T_{\mathrm{gr}}$의 모형에서 어느 원소도 자신과 인접하지 않으므로, $U$의 모든 원소와 인접한 꼭짓점은 $U$의 원소가 아니다. 따라서 앞의 논리식이 $\vec{a}$에서 성립하는 것은 정확히 $U$의 모든 원소와 인접하고 $W$의 어느 원소와도 인접하지 않으며 $U \cup W$에 들지 않는 $d$가 있을 때이다. 그런 $d$가 있으면 $U \cap W = \emptyset$이다. 거꾸로 $U \cap W = \emptyset$이면 그래프의 확장 공리의 (1)에 의해 $(U, W)$에 맞는 꼭짓점 $d$가 있다. $U \cap W = \emptyset$이라는 것은 둘째 논리식이 $\vec{a}$에서 성립한다는 것이다.

(iii) 정의역이 무한집합이고 $W$가 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 정의역은 $W$의 부분집합이 아니다. 곧 $W$에 들지 않는 원소가 있다.

**(3)** (1)과 [[quantifier-elimination|양화사 제거]]의 (5)의 (ii)에서 나온다.

**(4)** (i) $\mathfrak{Z}_<$에서 $\vec{a} = \langle 0, 1 \rangle$, $\vec{a}' = \langle 0, 2 \rangle$로 두자. $0 < 1$이고 $0 < 2$이므로 $1 \le i, j \le 2$인 모든 $i$, $j$에서 $a_i < a_j$인 것은 정확히 $a'_i < a'_j$일 때이고, $a_i = a_j$인 것은 정확히 $a'_i = a'_j$일 때이다. 곧 두 열은 원자 $2$-논리식을 똑같이 만족하고, [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (5)에 의해 양화사 없는 $2$-논리식도 똑같이 만족한다. 그런데 $0$과 $1$ 사이에는 정수가 없고 $0$과 $2$ 사이에는 $1$이 있으므로, 진술의 논리식은 $\vec{a}$에서 성립하지 않고 $\vec{a}'$에서 성립한다. $\mathfrak{Z}_<$는 $\operatorname{Th}(\mathfrak{Z}_<)$의 모형이므로 이 논리식은 어떤 양화사 없는 $2$-논리식과도 동치가 아니다.

(ii) $a$가 최소 원소이고 $a'$이 다른 원소라 하자. 원자 $1$-논리식은 $\bot$, $x_1 \doteq x_1$, $x_1 \mathrel{\dot{<}} x_1$이고, 차례로 모든 원소에서 거짓, 참, 거짓이다. 따라서 $\langle a \rangle$와 $\langle a' \rangle$은 양화사 없는 $1$-논리식을 똑같이 만족한다. 진술의 논리식은 $a$에서 성립하고, $a \prec a'$이므로 $a'$에서는 성립하지 않는다. 나머지는 (i)과 같다.

(iii) 세 언어에는 상수 기호가 없으므로, 양화사를 제거한다면 양화사 제거의 (6)의 (ii)에 의해 모든 문장을 갈라야 한다. $T_{\mathrm{lin}}$과 $T_{\mathrm{gr}}$는 순서와 그래프를 구조로 보기의 (5)에 의해 그렇지 않다. 언어 $\emptyset$의 이론 $\emptyset$은 정의역이 원소 하나인 모형과 원소 둘인 모형을 가지므로 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (6)에 의해 모든 문장을 가르지 않는다.
:::

## 예시와 반례

:::example[양화사를 하나씩 없애 보기]
$T_{\mathrm{dlo}}$에서 $\exists x_4 \bigl((x_1 \mathrel{\dot{<}} x_4 \land x_4 \mathrel{\dot{<}} x_2) \land x_4 \mathrel{\dot{<}} x_3\bigr)$을 봅시다. $I = \{1\}$, $J = \{2, 3\}$인 (2)의 (i)이므로 $x_1 \mathrel{\dot{<}} x_2 \land x_1 \mathrel{\dot{<}} x_3$과 동치입니다. $x_2$와 $x_3$ 가운데 어느 것이 작은지는 물을 필요가 없습니다. 이제 앞에 $\exists x_1$을 붙이면, $x_1$보다 큰 것들만 적혀 있고 $x_1$보다 작은 것에 관한 조건은 없으므로 $\top$과 동치입니다. 가장 작은 원소가 없기 때문입니다.
:::

:::example[부정이 섞인 논리식]
$T_{\mathrm{dlo}}$에서 "$x_1$은 $x_2$의 바로 앞이다", 곧 $x_1 \mathrel{\dot{<}} x_2$이고 둘 사이에 원소가 없다는 논리식을 봅시다. 사이에 원소가 있다는 논리식은 (2)의 (i)에 의해 $x_1 \mathrel{\dot{<}} x_2$와 동치이므로, 전체는 $x_1 \mathrel{\dot{<}} x_2 \land \neg\, x_1 \mathrel{\dot{<}} x_2$와 동치이고 이것은 $\bot$과 동치입니다. 조밀한 순서에는 바로 앞의 원소가 없습니다.
:::

:::example[라도 그래프에서 이웃을 견주기]
$T_{\mathrm{rg}}$에서 "$x_1$과 인접한 꼭짓점은 모두 $x_2$와 인접한다"를 봅시다. 부정은 $x_1$과 인접하고 $x_2$와 인접하지 않은 꼭짓점이 있다는 것입니다. $x_1$과 $x_2$의 값이 다르면 (2)의 (ii)에 의해 그런 꼭짓점이 있고, 같으면 없습니다. 따라서 이 논리식은 $x_1 \doteq x_2$와 동치입니다. 이웃의 집합이 다른 꼭짓점의 이웃의 집합에 들어가는 일은 두 꼭짓점이 같을 때뿐입니다.
:::

:::counterexample[자연수의 순서]
$(\mathbb{N}, \le)$에는 최소 원소 $1$이 있으므로 (4)의 (ii)에 의해 그 이론은 $L_<$에서 양화사를 제거하지 않습니다. $\{q \in \mathbb{Q} : 0 \le q\}$의 순서도 마찬가지입니다. 뒤의 것은 조밀한 순서이므로, 조밀하다는 것만으로는 부족하고 끝점이 없다는 것이 필요합니다.
:::

:::counterexample[초등 부분구조가 아닌 유도 부분그래프]
(3)에서 부분구조가 $T$의 모형이라는 가정을 빼면 거짓이 됩니다. [[rado-graph|라도 그래프]]에서 꼭짓점 $0$과 $1$만 남긴 유도 부분그래프에서는 $0$이 다른 모든 꼭짓점과 인접합니다. 라도 그래프에서 $0$은 $2$와 인접하지 않습니다. "$x_1$은 다른 모든 꼭짓점과 인접한다"의 참이 달라지므로 이 부분구조는 초등 부분구조가 아닙니다.
:::

## 확인 질문

:::check[$T_{\mathrm{dlo}}$에서 $\exists x_3 (x_1 \mathrel{\dot{<}} x_3 \land x_2 \mathrel{\dot{<}} x_3)$은 어떤 양화사 없는 논리식과 동치인가?]
$\top$과 동치입니다. (2)의 (i)에서 $I = \{1, 2\}$, $J = \emptyset$인 경우이고, $I \times J = \emptyset$이므로 오른쪽은 빈 유한 연언입니다. 최대 원소가 없으므로 두 원소보다 큰 원소가 언제나 있습니다.
:::

:::check[(2)의 (ii)에서 $\neg\, x_j \doteq x_{n+1}$을 빼면 답이 달라질 수 있는가?]
같은 양화사 없는 논리식이 나옵니다. $U \cap W \ne \emptyset$이면 $U$의 모든 원소와 인접하고 $W$의 어느 원소와도 인접하지 않는 꼭짓점은 $W$의 원소까지 허락해도 없습니다. $U \cap W$의 원소와 인접하면서 인접하지 않을 수는 없기 때문입니다. $U \cap W = \emptyset$이면 $(U, W)$에 맞는 꼭짓점이 두 조건을 모두 만족합니다.
:::

:::check[(4)의 (ii)에서 원소가 둘 이상이라는 가정은 왜 필요한가?]
원소가 하나이면 $x_1$이 최소 원소라는 논리식이 그 하나의 원소에서 참이므로 $\top$과 동치가 되어, 두 원소를 견주는 논법을 쓸 수 없습니다. 실제로 이 구조의 이론의 모형은 모두 원소가 하나이고, 모든 $n$-논리식의 참이 $n \ge 0$과 관계없이 한 가지로 정해지므로 $\top$이나 $\bot$과 동치입니다. 이 이론은 양화사를 제거합니다.
:::
