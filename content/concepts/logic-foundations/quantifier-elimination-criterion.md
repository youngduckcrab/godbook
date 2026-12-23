---
title: 양화사 제거의 판정
title_en: A criterion for quantifier elimination
aliases: [유한 개의 논리식으로 정해지는 존재, 원자 논리식의 진릿값, 양화사 제거 판정법, 다음 수의 이론, quantifier elimination test, one-point extension criterion]
kind: theorem
field: logic-foundations
msc: ["03C10"]
level: undergrad
summary: 어떤 논리식의 참이 이론 T 의 가산 모형들에서 유한 개의 양화사 없는 논리식의 참으로 정해지면, 그 논리식은 T 에서 양화사 없는 논리식과 동치이다. 이것으로 양화사 제거의 판정을 세우고, 함수 기호가 없는 유한한 언어에서는 원소를 하나씩 더할 수 있는지만 보면 된다는 것과 정수에서 다음 수를 주는 함수의 이론이 양화사를 제거한다는 것을 증명한다.
requires: [quantifier-elimination, quantifier-free-formulas-and-embeddings, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, downward-lowenheim-skolem-theorem, first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, string-of-symbols, number-of-functions, finite-set, subset-of-finite-set, image-of-finite-set, countably-infinite-set, injective-surjective-bijective, mathematical-induction]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Preservation theorems 장, Quantifier elimination by back-and-forth 절, Corollary corol_QE 와 corol_QE_back_and_forth, elimination.tex:238–266; 같은 절의 연습문제, elimination.tex:270–274"
    checked: original
    note: "출처의 Corollary corol_QE_back_and_forth 는 양화사 제거를, 포화된 두 모형 사이에서 정해진 논리식들을 지키는 유한한 함수가 원소 하나씩 넓어지는 것과 동치라고 한다. 이 항목의 (4)는 함수 기호가 없는 유한한 언어에서 포화된 모형 대신 정의역이 가산인 모형 전체를 놓고 말한 같은 모양의 조건이다. 그 바로 앞의 Corollary corol_QE 의 증명은 논리식에 대한 귀납으로 연결사와 양화사를 하나씩 지나며, 이 항목의 (3)은 그 단계를 앞 항목 quantifier-elimination 의 (3)으로 대신한다. (2)의 유한 선언은 진릿값 열을 조건으로 모아 만들고, 콤팩트성 정리를 쓰지 않는다. 예시 '한 자리 관계 기호 하나와 두 무한집합'과 반례 '공집합 이론'은 연습문제(270–274행)가 묻는 것, 곧 한 자리 관계 기호만 있는 언어에서 유한한 모형이 없고 complete 인 이론이 양화사를 제거하는지와 complete 라는 가정을 뺐을 때의 물음과 닿아 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어, 상수 기호, 함수 기호는 [[first-order-language|1차 언어]]의 것이고, 원자 논리식과 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 유한 연언 $\bigwedge$와 유한 선언 $\bigvee$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 양화사 없는 논리식은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이다. $T$에서 동치와 양화사 제거는 [[quantifier-elimination|양화사 제거]]의 것이고, $L$-이론과 $\operatorname{Th}$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이며, $B^A$는 [[number-of-functions|함수의 개수]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론이고, 논리식은 $L$-논리식, 구조는 $L$-구조이며, $n$, $l$, $m$은 $0$ 이상인 정수이다.

**진릿값 열.** $\vec{C} = \langle C_1, \dots, C_l \rangle$이 $n$-논리식의 유한 열, $\mathfrak{M}$이 구조, $\vec{a}$가 그 정의역의 원소의 길이 $n$인 열이라 하자. $1 \le j \le l$에서 $\mathfrak{M} \models C_j[\vec{a}]$이면 $\delta(j) = 1$, 아니면 $\delta(j) = 0$인 함수 $\delta \in \{0, 1\}^{\{1, \dots, l\}}$을 $\mathfrak{M}$에서 $\vec{a}$가 주는 $\vec{C}$의 **진릿값 열**이라 하고 $\operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a})$로 쓴다. 또 $\delta \in \{0, 1\}^{\{1, \dots, l\}}$마다, $\delta(j) = 1$이면 $C_j^{\delta} = C_j$, $\delta(j) = 0$이면 $C_j^{\delta} = \neg C_j$로 두고
$$
\vec{C}^{\,\delta} = \textstyle\bigwedge_{j=1}^{l} C_j^{\delta}
$$
로 쓴다. $l = 0$이면 진릿값 열은 빈 열 하나이고 $\vec{C}^{\,\delta} = \top$이다.

**다음 수의 이론.** 산술의 언어 $L_A$([[structure-for-a-language|L-구조]]의 (4))의 한 자리 함수 기호 $\dot{s}$ 하나로 된 언어 $\{\dot{s}\}$를 생각한다. 항 $t$에 대하여 $\dot{s}^0 t = t$, $\dot{s}^{k+1} t = \dot{s}\, \dot{s}^k t$로 쓰고
$$
\begin{aligned}
T_{\mathrm{suc}} = {}&\{\forall x_1 \forall x_2 (\dot{s} x_1 \doteq \dot{s} x_2 \\
&\qquad \to x_1 \doteq x_2), \\
&\ \ \forall x_1 \exists x_2\, \dot{s} x_2 \doteq x_1\} \\
&\cup \{\forall x_1\, \neg\, \dot{s}^k x_1 \doteq x_1 : \\
&\qquad k \in \mathbb{N}\}
\end{aligned}
$$
으로 둔다. 정의역이 $D$이고 $\dot{s}$의 해석이 $u$인 구조가 $T_{\mathrm{suc}}$의 모형인 것은 정확히, $u$가 $D$에서 $D$로의 전단사이고 $d \in D$마다 $u$를 한 번 이상 몇 번 되풀이해도 $d$로 돌아오지 않을 때이다.

다음이 성립한다.

1. (진릿값 열)
   - (i) $\mathfrak{M} \models \vec{C}^{\,\delta}[\vec{a}]$인 것은 정확히 $\delta = \operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a})$일 때이다.
   - (ii) $B$가 양화사 없는 $n$-논리식이면, 원자 논리식인 $n$-논리식의 유한 열 $\vec{C}$와 집합 $\Delta \subseteq \{0, 1\}^{\{1, \dots, l\}}$($l$은 $\vec{C}$의 길이)로서, 모든 구조 $\mathfrak{M}$과 그 정의역의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $\mathfrak{M} \models B[\vec{a}]$인 것이 정확히 $\operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a}) \in \Delta$일 때인 것이 있다.
2. (논리식 하나의 판정) $E$가 $n$-논리식이고 $\vec{g} = \langle g_1, \dots, g_m \rangle$이 양화사 없는 $n$-논리식의 유한 열이라 하자. 다음은 서로 동치이다.
   - (가) 정의역이 가산인 $T$의 모형 $\mathfrak{M}$, $\mathfrak{M}'$과 각각의 정의역의 원소의 길이 $n$인 열 $\vec{a}$, $\vec{a}'$이 $\operatorname{tv}_{\mathfrak{M}}(\vec{g}; \vec{a}) = \operatorname{tv}_{\mathfrak{M}'}(\vec{g}; \vec{a}')$이고 $\mathfrak{M} \models E[\vec{a}]$이면 $\mathfrak{M}' \models E[\vec{a}']$이다.
   - (나) 어떤 $\Delta \subseteq \{0, 1\}^{\{1, \dots, m\}}$에 대하여 $E$가 $T$에서 $\bigvee_{\delta \in \Delta} \vec{g}^{\,\delta}$와 동치이다. 여기서 $\Delta$의 원소는 한 번씩 한 가지 순서로 늘어놓는다.

   따라서 (가)가 성립하는 $\vec{g}$가 있으면 $E$는 $T$에서 어떤 양화사 없는 $n$-논리식과 동치이다. $m = 0$인 $\vec{g}$에서 (가)가 성립하면 $E$는 $T$에서 $\top$이나 $\bot$과 동치이다.
3. (양화사 제거의 판정) 다음은 서로 동치이다.
   - (가) $T$는 양화사를 제거한다.
   - (나) 모든 $n \ge 0$과 양화사 없는 모든 $(n+1)$-논리식 $B$에 대하여, $E = \exists x_{n+1} B$에서 (2)의 (가)가 성립하는 양화사 없는 $n$-논리식의 유한 열 $\vec{g}$가 있다.
   - (다) 모든 $n \ge 0$과, 원자 논리식인 $(n+1)$-논리식의 모든 유한 열 $\vec{C}$와 그 길이 $l$에 대한 모든 $\delta \in \{0, 1\}^{\{1, \dots, l\}}$에 대하여, $E = \exists x_{n+1} \vec{C}^{\,\delta}$에서 (2)의 (가)가 성립하는 양화사 없는 $n$-논리식의 유한 열 $\vec{g}$가 있다.
4. (유한한 언어에서 원소 하나 더하기) $L$이 유한집합이고 자리수가 $1$ 이상인 함수 기호를 갖지 않는다고 하자. 상수 기호와 관계 기호는 있어도 된다.
   - (i) 모든 $n \ge 0$에서 원자 논리식인 $n$-논리식은 유한 개이다.
   - (ii) $T$가 양화사를 제거하는 것은 정확히 다음이 성립할 때이다: 모든 $n \ge 0$과, 정의역 $D$, $D'$이 가산인 $T$의 모든 모형 $\mathfrak{M}$, $\mathfrak{M}'$과, 원자 논리식인 $n$-논리식을 똑같이 만족하는 $D$, $D'$의 원소의 길이 $n$인 모든 열 $\vec{a}$, $\vec{a}'$과, 모든 $b \in D$에 대하여, 어떤 $b' \in D'$에서 $\vec{a} \frown \langle b \rangle$와 $\vec{a}' \frown \langle b' \rangle$이 원자 논리식인 $(n+1)$-논리식을 똑같이 만족한다.
5. (다음 수의 이론) $T_{\mathrm{suc}}$는 만족가능하고, 양화사를 제거하며, 모든 문장을 가른다. 정의역이 $\mathbb{Z}$이고 $\dot{s}$의 해석이 $a$에서 값이 $a + 1$인 함수인 구조를 $\mathfrak{Z}$라 하면, $\{\dot{s}\}$-문장 $A$가 $\mathfrak{Z}$에서 참인 것은 정확히 $T_{\mathrm{suc}} \models A$일 때이다.
:::

:::english
Let $L$ be a language and $T$ an $L$-theory; formulas are $L$-formulas, structures are $L$-structures, and $n, l, m \ge 0$ are integers.

**Truth sequences.** Let $\vec{C} = \langle C_1, \dots, C_l \rangle$ be a finite sequence of $n$-formulas, $\mathfrak{M}$ a structure and $\vec{a}$ a sequence of length $n$ in its domain. The function $\delta \in \{0, 1\}^{\{1, \dots, l\}}$ with $\delta(j) = 1$ if $\mathfrak{M} \models C_j[\vec{a}]$ and $\delta(j) = 0$ otherwise is called the **truth sequence** of $\vec{C}$ given by $\vec{a}$ in $\mathfrak{M}$ and written $\operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a})$. For $\delta \in \{0, 1\}^{\{1, \dots, l\}}$ put $C_j^{\delta} = C_j$ if $\delta(j) = 1$ and $C_j^{\delta} = \neg C_j$ if $\delta(j) = 0$, and $\vec{C}^{\,\delta} = \bigwedge_{j=1}^{l} C_j^{\delta}$. For $l = 0$ the only truth sequence is the empty one and $\vec{C}^{\,\delta} = \top$.

**The theory of successor.** Consider the language $\{\dot{s}\}$ whose only symbol is the unary function symbol $\dot{s}$ of the language $L_A$ of arithmetic. For a term $t$ write $\dot{s}^0 t = t$ and $\dot{s}^{k+1} t = \dot{s}\, \dot{s}^k t$. The theory $T_{\mathrm{suc}}$ consists of $\forall x_1 \forall x_2 (\dot{s} x_1 \doteq \dot{s} x_2 \to x_1 \doteq x_2)$, $\forall x_1 \exists x_2\, \dot{s} x_2 \doteq x_1$, and $\forall x_1\, \neg\, \dot{s}^k x_1 \doteq x_1$ for all $k \in \mathbb{N}$. A structure with domain $D$ in which $\dot{s}$ is interpreted by $u$ is a model of $T_{\mathrm{suc}}$ if and only if $u$ is a bijection of $D$ onto $D$ and no $d \in D$ returns to $d$ after applying $u$ any positive number of times.

The following hold.

1. (Truth sequences)
   - (i) $\mathfrak{M} \models \vec{C}^{\,\delta}[\vec{a}]$ if and only if $\delta = \operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a})$.
   - (ii) If $B$ is a quantifier-free $n$-formula, there are a finite sequence $\vec{C}$ of atomic formulas that are $n$-formulas and a set $\Delta \subseteq \{0, 1\}^{\{1, \dots, l\}}$ ($l$ the length of $\vec{C}$) such that for every structure $\mathfrak{M}$ and every sequence $\vec{a}$ of length $n$ in its domain, $\mathfrak{M} \models B[\vec{a}]$ if and only if $\operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a}) \in \Delta$.
2. (Test for one formula) Let $E$ be an $n$-formula and $\vec{g} = \langle g_1, \dots, g_m \rangle$ a finite sequence of quantifier-free $n$-formulas. The following are equivalent.
   - (a) Whenever $\mathfrak{M}$, $\mathfrak{M}'$ are models of $T$ with countable domains and $\vec{a}$, $\vec{a}'$ are sequences of length $n$ in their domains with $\operatorname{tv}_{\mathfrak{M}}(\vec{g}; \vec{a}) = \operatorname{tv}_{\mathfrak{M}'}(\vec{g}; \vec{a}')$ and $\mathfrak{M} \models E[\vec{a}]$, then $\mathfrak{M}' \models E[\vec{a}']$.
   - (b) For some $\Delta \subseteq \{0, 1\}^{\{1, \dots, m\}}$, $E$ is equivalent in $T$ to $\bigvee_{\delta \in \Delta} \vec{g}^{\,\delta}$, where the elements of $\Delta$ are listed once each in some order.

   Hence if (a) holds for some $\vec{g}$, then $E$ is equivalent in $T$ to a quantifier-free $n$-formula. If (a) holds for the $\vec{g}$ with $m = 0$, then $E$ is equivalent in $T$ to $\top$ or to $\bot$.
3. (Criterion for quantifier elimination) The following are equivalent.
   - (a) $T$ has quantifier elimination.
   - (b) For every $n \ge 0$ and every quantifier-free $(n+1)$-formula $B$ there is a finite sequence $\vec{g}$ of quantifier-free $n$-formulas for which (2)(a) holds with $E = \exists x_{n+1} B$.
   - (c) For every $n \ge 0$, every finite sequence $\vec{C}$ of atomic formulas that are $(n+1)$-formulas, and every $\delta \in \{0, 1\}^{\{1, \dots, l\}}$, where $l$ is its length, there is a finite sequence $\vec{g}$ of quantifier-free $n$-formulas for which (2)(a) holds with $E = \exists x_{n+1} \vec{C}^{\,\delta}$.
4. (Adding one element, finite languages) Let $L$ be finite without function symbols of arity at least $1$; constant symbols and relation symbols are allowed.
   - (i) For every $n \ge 0$ there are only finitely many atomic formulas that are $n$-formulas.
   - (ii) $T$ has quantifier elimination if and only if the following holds: for all $n \ge 0$, all models $\mathfrak{M}$, $\mathfrak{M}'$ of $T$ with countable domains $D$, $D'$, all sequences $\vec{a}$, $\vec{a}'$ of length $n$ in $D$, $D'$ satisfying the same atomic $n$-formulas, and all $b \in D$, there is $b' \in D'$ such that $\vec{a} \frown \langle b \rangle$ and $\vec{a}' \frown \langle b' \rangle$ satisfy the same atomic $(n+1)$-formulas.
5. (The theory of successor) $T_{\mathrm{suc}}$ is satisfiable, has quantifier elimination, and decides every sentence. If $\mathfrak{Z}$ is the structure with domain $\mathbb{Z}$ in which $\dot{s}$ is interpreted by the function with value $a + 1$ at $a$, then an $\{\dot{s}\}$-sentence $A$ is true in $\mathfrak{Z}$ if and only if $T_{\mathrm{suc}} \models A$.
:::

## 직관

"그런 $y$가 있다"를 양화사 없이 말하는 논리식을 직접 찾아 적는 일은 번거롭습니다. 이 판정은 그 논리식을 적지 않고도 있다는 것을 알려 줍니다. $\vec{a}$에 대해 물어볼 질문 $g_1, \dots, g_m$을 유한 개 정해 두고, 그 대답이 모두 같은 두 상황에서는 "그런 $y$가 있다"의 참도 같다는 것만 보이면 됩니다. 대답의 가짓수는 $2^m$개 이하이므로, 존재하는 쪽의 대답들을 모아 "또는"으로 이으면 바로 그 논리식입니다.

두 상황이 서로 다른 모형에 있어도 된다는 점이 중요합니다. 한 모형 안에서만 비교하면 문장의 참이 모형마다 다른 것을 놓칩니다. 가산 모형만 보면 된다는 것은 아래 방향 뢰벤하임–스콜렘 정리 덕분입니다.

무엇을 물을지는 이론마다 다릅니다. 함수 기호가 없는 유한한 언어에서는 원자 논리식이 유한 개뿐이어서 모두 물으면 됩니다. 함수 기호가 있으면 항이 끝없이 길어지므로, 주어진 $B$에 나오는 항의 길이를 보고 물을 것을 유한 개로 추립니다. (5)가 그런 예입니다.

## 증명

:::idea
(2)에서는 $E$와 함께 나타날 수 있는 진릿값 열을 모두 모은 집합을 $\Delta$로 둔다. $\Delta$ 밖의 진릿값 열을 주는 $\vec{a}$는 $E$를 만족하지 않고, $\Delta$ 안의 진릿값 열을 주는 $\vec{a}$는 가정에 의해 $E$를 만족한다. (3)은 양화사 없는 논리식의 참이 원자 논리식의 진릿값 열로 정해진다는 것에서, $\exists x_{n+1} B$를 진릿값 열마다의 존재 문제로 나누어 얻는다.
:::

:::hint
(2)에서 $T$의 어떤 모형에 $\vec{g}^{\,\delta}$와 $E$를 함께 만족하는 열이 있으면, 가산 모형에도 있는가? 문장 $\exists x_1 \cdots \exists x_n (\vec{g}^{\,\delta} \land E)$를 보라.
:::

:::hint
(4)에서는 원자 논리식인 $n$-논리식 전부를 $\vec{g}$로 잡는다.
:::

:::hint
(5)에서 $u^p(b) = u^q(a_i)$인 $p$, $q$, $i$가 있으면 $b$는 $a_i$로 정해진다. $\mathfrak{M}'$에서도 같은 식으로 $b'$을 정하라. 그런 것이 없으면 $b'$은 유한 개의 원소만 피하면 된다.
:::

:::proof
**(1)** (i) [[formula-with-parameters|원소를 넣은 논리식]]의 (8)에 의해 $\mathfrak{M} \models \vec{C}^{\,\delta}[\vec{a}]$는 모든 $j$에서 $\mathfrak{M} \models C_j^{\delta}[\vec{a}]$라는 것이고, 같은 항목의 (2)의 (i)에 의해 $\mathfrak{M} \models C_j^{\delta}[\vec{a}]$는 $\delta(j) = \operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a})(j)$라는 것과 같다.

(ii) [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (1)의 귀납을 "$n$-논리식이면 그런 $\vec{C}$와 $\Delta$가 있다"에 쓴다. $B$가 원자 논리식이면 $\vec{C} = \langle B \rangle$이고 $\Delta$는 $\delta(1) = 1$인 $\delta$ 하나로 된 집합이다. $B$가 $\vec{C}$와 $\Delta$를 가지면 $\neg B$는 $\vec{C}$와 $\{0, 1\}^{\{1, \dots, l\}} - \Delta$를 가진다. $B_1$, $B_2$가 길이 $l_1$, $l_2$인 $\vec{C}_1$, $\vec{C}_2$와 $\Delta_1$, $\Delta_2$를 가지면, $(B_1 \ast B_2)$에는 $\vec{C}_1 \frown \vec{C}_2$를 쓴다. 이 열의 진릿값 열 $\delta$는 $\delta_1 \frown \delta_2$로 쓰이고 $\delta_1$, $\delta_2$는 $\vec{C}_1$, $\vec{C}_2$의 진릿값 열이다. $\ast$가 $\land$, $\lor$, $\to$일 때 $\Delta$를 차례로, "$\delta_1 \in \Delta_1$이고 $\delta_2 \in \Delta_2$", "$\delta_1 \in \Delta_1$이거나 $\delta_2 \in \Delta_2$", "$\delta_1 \notin \Delta_1$이거나 $\delta_2 \in \Delta_2$"인 $\delta_1 \frown \delta_2$ 전체로 잡으면 된다. $\neg B$와 $(B_1 \ast B_2)$가 $n$-논리식이면 $B$, $B_1$, $B_2$도 $n$-논리식이므로 귀납 가정을 쓸 수 있다.

**(2)** (나)이면 (가)이다. $\operatorname{tv}_{\mathfrak{M}}(\vec{g}; \vec{a}) = \operatorname{tv}_{\mathfrak{M}'}(\vec{g}; \vec{a}') = \delta_0$이라 하면, (1)의 (i)과 원소를 넣은 논리식의 (8)에 의해 $\mathfrak{M} \models E[\vec{a}]$와 $\mathfrak{M}' \models E[\vec{a}']$는 모두 $\delta_0 \in \Delta$와 같은 조건이다.

(가)라 하자. $n$-논리식 $F$가 $T$의 어떤 모형에서 그 정의역의 원소의 길이 $n$인 어떤 열로 만족되면, 정의역이 가산인 $T$의 모형에서도 그런 열로 만족된다. 실제로 $T \cup \{\exists x_1 \cdots \exists x_n F\}$가 원소를 넣은 논리식의 (4)의 (ii)에 의해 만족가능하므로, [[downward-lowenheim-skolem-theorem|아래 방향 뢰벤하임–스콜렘 정리]]의 (1)에 의해 정의역이 가산인 모형을 갖는다. 다시 (4)의 (ii)를 쓰면 된다($n = 0$이면 닫기는 $F$ 자신이다). 이것을 ($\dagger$)라 하자.

$\Delta$를, $\vec{g}^{\,\delta} \land E$가 $T$의 어떤 모형에서 어떤 열로 만족되는 $\delta \in \{0, 1\}^{\{1, \dots, m\}}$ 전체의 집합이라 하자. $\{0, 1\}^{\{1, \dots, m\}}$은 유한집합이므로([[number-of-functions|함수의 개수]]) $\Delta$도 유한집합이고, 그 원소를 한 번씩 늘어놓아 $G = \bigvee_{\delta \in \Delta} \vec{g}^{\,\delta}$를 만든다. $\mathfrak{M}$이 $T$의 모형이고 $\vec{a}$가 그 정의역의 원소의 길이 $n$인 열이라 하고, $\delta_0 = \operatorname{tv}_{\mathfrak{M}}(\vec{g}; \vec{a})$라 하자. (1)의 (i)에 의해 $\mathfrak{M} \models G[\vec{a}]$인 것은 정확히 $\delta_0 \in \Delta$일 때이다.

$\mathfrak{M} \models E[\vec{a}]$이면 $\vec{a}$가 $\vec{g}^{\,\delta_0} \land E$를 만족하므로 $\delta_0 \in \Delta$이다. 거꾸로 $\delta_0 \in \Delta$인데 $\mathfrak{M} \not\models E[\vec{a}]$라 하자. $\vec{a}$가 $\vec{g}^{\,\delta_0} \land \neg E$를 만족하므로 ($\dagger$)에 의해 정의역이 가산인 $T$의 모형 $\mathfrak{M}_1$과 그 정의역의 원소의 열 $\vec{a}_1$이 이 논리식을 만족한다. $\delta_0 \in \Delta$와 ($\dagger$)에 의해 정의역이 가산인 $T$의 모형 $\mathfrak{M}_2$와 열 $\vec{a}_2$가 $\vec{g}^{\,\delta_0} \land E$를 만족한다. $\vec{a}_1$과 $\vec{a}_2$가 주는 $\vec{g}$의 진릿값 열은 모두 $\delta_0$이고 $\mathfrak{M}_2 \models E[\vec{a}_2]$이므로 (가)에 의해 $\mathfrak{M}_1 \models E[\vec{a}_1]$이다. 이것은 모순이다. 따라서 $E$는 $T$에서 $G$와 동치이다.

$\vec{g}^{\,\delta}$와 $G$는 양화사 없는 논리식과 매장의 (1)에 의해 양화사 없는 $n$-논리식이다. $m = 0$이면 $\{0, 1\}^{\emptyset}$의 원소는 하나이므로 $G$는 $\bot$이거나 $(\bot \lor \top)$이다.

**(3)** (가)이면 (나)이다. $\exists x_{n+1} B$와 $T$에서 동치이고 양화사 없는 $n$-논리식 $g_1$을 잡아 $\vec{g} = \langle g_1 \rangle$로 두면 (2)의 (가)가 성립한다. (나)이면 (다)이다. $\vec{C}^{\,\delta}$는 양화사 없는 $(n+1)$-논리식이기 때문이다.

(다)라 하자. $B$가 양화사 없는 $(n+1)$-논리식이라 하고 (1)의 (ii)의 $\vec{C}$와 $\Delta$를 잡는다. 구조 $\mathfrak{M}$과 열 $\vec{a}$에서 $\mathfrak{M} \models (\exists x_{n+1} B)[\vec{a}]$인 것은, 정의역의 어떤 원소 $b$에서 $\operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a} \frown \langle b \rangle) \in \Delta$라는 것이다. (1)의 (i)에 의해 이것은 어떤 $\delta \in \Delta$에서 $\mathfrak{M} \models (\exists x_{n+1} \vec{C}^{\,\delta})[\vec{a}]$라는 것과 같다. $\Delta = \{\delta_1, \dots, \delta_r\}$이라 하면 (다)와 (2)에 의해 각 $\exists x_{n+1} \vec{C}^{\,\delta_i}$는 $T$에서 어떤 양화사 없는 $n$-논리식 $G_i$와 동치이고, $\exists x_{n+1} B$는 $T$에서 $\bigvee_{i=1}^{r} G_i$와 동치이다($r = 0$이면 $\bot$). [[quantifier-elimination|양화사 제거]]의 (3)에 의해 $T$는 양화사를 제거한다.

**(4)** (i) $n$-논리식인 원자 논리식에 나오는 항은 $x_1, \dots, x_n$ 가운데 하나이거나 $L$의 상수 기호이다([[term-and-first-order-formula|항과 1차 논리식]]의 (3)). 그래서 그런 항은 유한 개이다. 원자 논리식은 $\bot$이거나 두 항의 $\doteq$이거나 $k$자리 관계 기호 하나와 항의 길이 $k$인 열로 정해지고, 관계 기호는 유한 개이며, 유한집합의 원소의 길이 $k$인 열은 유한 개이다.

(ii) 조건이 성립한다고 하자. $B$가 양화사 없는 $(n+1)$-논리식이고 $\vec{g}$가 원자 논리식인 $n$-논리식을 모두 늘어놓은 유한 열이라 하자. $\mathfrak{M}$, $\mathfrak{M}'$, $\vec{a}$, $\vec{a}'$이 (2)의 (가)와 같고 $E = \exists x_{n+1} B$가 $\vec{a}$에서 성립하면, $\mathfrak{M} \models B[\vec{a}, b]$인 $b \in D$가 있다. 조건이 주는 $b'$을 잡으면 양화사 없는 논리식과 매장의 (5)에 의해 $\mathfrak{M}' \models B[\vec{a}', b']$이고, $E$는 $\vec{a}'$에서 성립한다. 따라서 (3)의 (나)가 성립하고 $T$는 양화사를 제거한다.

거꾸로 $T$가 양화사를 제거한다고 하고 $\mathfrak{M}$, $\mathfrak{M}'$, $\vec{a}$, $\vec{a}'$, $b$가 조건의 것이라 하자. 원자 논리식인 $(n+1)$-논리식을 모두 늘어놓은 유한 열을 $\vec{C}$, $\delta = \operatorname{tv}_{\mathfrak{M}}(\vec{C}; \vec{a} \frown \langle b \rangle)$이라 하면 $n$-논리식 $\exists x_{n+1} \vec{C}^{\,\delta}$는 $\vec{a}$에서 성립한다. 양화사 제거의 (4)에 의해 $\vec{a}'$에서도 성립하므로, 어떤 $b' \in D'$에서 $\operatorname{tv}_{\mathfrak{M}'}(\vec{C}; \vec{a}' \frown \langle b' \rangle) = \delta$이다. 이것이 조건의 결론이다.

**(5)** $u$가 $D$에서 $D$로의 함수일 때 $u^0$은 항등함수, $u^{k+1} = u \circ u^k$라 하자. $\dot{s}$의 해석이 $u$인 구조에서 $\dot{s}^k x_i$의 값은 $x_i$의 값에서의 $u^k$의 값이다($k$에 대한 귀납). 그래서 $T_{\mathrm{suc}}$의 문장들은 차례로 $u$가 단사라는 것, 전사라는 것, $k \ge 1$이면 어느 $d$에서도 $u^k(d) \ne d$라는 것이고, 진술에 적은 모형의 뜻이 나온다. $\mathfrak{Z}$에서 $u^k(a) = a + k$이므로 $\mathfrak{Z}$는 모형이고 $T_{\mathrm{suc}}$는 만족가능하다.

$u$를 해석으로 갖는 $T_{\mathrm{suc}}$의 모형에서 다음 셋이 성립한다. 첫째, $u^{p} \circ u^{q} = u^{p+q}$이고 $u^p$는 전단사이다. 둘째, $p \ne q$이면 모든 $d \in D$에서 $u^p(d) \ne u^q(d)$이다. 실제로 $p < q$이고 두 값이 같으면 $u^p(u^{q-p}(d)) = u^p(d)$이고 $u^p$는 단사이므로 $u^{q-p}(d) = d$가 되는데, 이것은 모형이라는 것과 어긋난다. 셋째, $D$는 무한집합이다. $k$에 $u^k(d)$를 짝짓는 함수가 둘째에 의해 $\mathbb{N}$에서 $D$로의 단사이기 때문이다.

(3)의 (다)를 보인다. $\{\dot{s}\}$-항은 $\dot{s}^p x_i$ 꼴이다(항과 1차 논리식의 (2)의 귀납). 그래서 원자 논리식인 $(n+1)$-논리식은 $\bot$이거나 $\dot{s}^p x_i \doteq \dot{s}^q x_j$ ($1 \le i, j \le n + 1$, $p, q \ge 0$) 꼴이다. $\vec{C}$와 $\delta$가 주어졌다고 하고, $\vec{C}$의 논리식에 나오는 지수 $p$, $q$가 모두 $N$ 이하인 정수 $N \ge 0$을 잡는다. $\vec{g}$를
$$
\begin{gathered}
\dot{s}^p x_i \doteq \dot{s}^q x_j \\
(1 \le i, j \le n,\ 0 \le p, q \le 2N)
\end{gathered}
$$
를 모두 늘어놓은 유한 열이라 하자($n = 0$이면 빈 열이다). $\mathfrak{M}$, $\mathfrak{M}'$이 $T_{\mathrm{suc}}$의 모형이고 $\dot{s}$의 해석이 $u$, $u'$, 정의역이 $D$, $D'$이며, $\vec{a}$, $\vec{a}'$이 $\vec{g}$의 진릿값 열이 같고, $b \in D$가 $\mathfrak{M} \models \vec{C}^{\,\delta}[\vec{a}, b]$라 하자. $\vec{C}$의 논리식의 만족이 $\vec{a} \frown \langle b \rangle$와 $\vec{a}' \frown \langle b' \rangle$에서 모두 같은 $b' \in D'$을 찾으면 $\mathfrak{M}' \models \vec{C}^{\,\delta}[\vec{a}', b']$이고 (2)의 (가)가 성립한다.

$\bot$은 어디서도 성립하지 않는다. $i, j \le n$인 등식은 $\vec{g}$에 들어 있으므로 만족이 같다. $i = j = n + 1$인 등식은 둘째 성질에 의해 두 쪽 모두 $p = q$일 때만 성립한다. 남은 것은 $i$와 $j$ 가운데 하나만 $n + 1$인 등식이고, 양변을 바꾸어도 만족이 같으므로 모든 $1 \le j \le n$과 $0 \le p, q \le N$에서
$$
\begin{gathered}
u^p(b) = u^q(a_j) \text{인 것이 정확히} \\
u'^p(b') = u'^q(a'_j) \text{일 때}
\end{gathered}
$$
이면 된다. 두 경우로 나눈다.

어떤 $1 \le i \le n$과 $0 \le p_0, q_0 \le N$에서 $u^{p_0}(b) = u^{q_0}(a_i)$인 경우. $u'^{p_0}$은 전사이므로 $u'^{p_0}(b') = u'^{q_0}(a'_i)$인 $b' \in D'$이 있다. $u^{p_0}$은 단사이므로 $u^p(b) = u^q(a_j)$인 것은 정확히 $u^{p_0 + p}(b) = u^{p_0 + q}(a_j)$, 곧
$$
u^{p + q_0}(a_i) = u^{p_0 + q}(a_j)
$$
일 때이다. $\mathfrak{M}'$에서도 같은 계산으로 $u'^p(b') = u'^q(a'_j)$인 것은 정확히 $u'^{p + q_0}(a'_i) = u'^{p_0 + q}(a'_j)$일 때이다. 지수가 모두 $2N$ 이하이므로 두 등식은 $\vec{g}$의 한 논리식의 만족이고, 따라서 같은 조건이다.

그런 $i$, $p_0$, $q_0$이 없는 경우. $u'^p(b') = u'^q(a'_j)$인 $1 \le j \le n$, $0 \le p, q \le N$이 없는 $b'$을 찾으면 된다. $u'^p$는 단사이므로 $(j, p, q)$마다 이 등식을 만족하는 $D'$의 원소는 하나 이하이다. 그래서 피해야 할 원소 전체는 유한집합이고, $D'$은 무한집합이므로 그 밖의 원소 $b'$이 있다.

(3)에 의해 $T_{\mathrm{suc}}$는 양화사를 제거한다. $\{\dot{s}\}$에는 상수 기호가 없으므로 양화사 제거의 (6)의 (ii)에 의해 모든 문장을 가른다. 마지막 문장은 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2)이다.
:::

## 예시와 반례

:::example[한 자리 관계 기호 하나와 두 무한집합]
한 자리 관계 기호 $\dot{P} = R^1_1$ 하나로 된 언어에서, $\dot{P}$를 만족하는 원소와 만족하지 않는 원소가 각각 무한히 많은 구조를 생각합시다. "$\dot{P}$를 만족하는 서로 다른 원소가 $k$개 있다", "$\dot{P}$를 만족하지 않는 서로 다른 원소가 $k$개 있다"를 모든 자연수 $k$에 대해 모은 이론 $T$의 모형이 바로 그런 구조입니다. $\vec{a}$와 $\vec{a}'$이 원자 논리식인 $n$-논리식을 똑같이 만족하고 $b$가 주어졌다고 합시다. $b = a_i$이면 $b' = a'_i$로 잡습니다. $b$가 어느 $a_i$와도 다르면, $\dot{P}$에 대한 대답이 $b$와 같고 $a'_1, \dots, a'_n$과 다른 원소를 $b'$으로 잡습니다. 그런 원소는 무한히 많습니다. (4)에 의해 $T$는 양화사를 제거하고, 상수 기호가 없으므로 모든 문장을 가릅니다.
:::

:::example[다음 수의 이론에서 양화사 없애기]
$T_{\mathrm{suc}}$에서 $\exists x_3 (\dot{s}\dot{s} x_3 \doteq x_1 \land \dot{s} x_3 \doteq x_2)$는 $x_1 \doteq \dot{s} x_2$와 동치입니다. $u(u(c)) = a$이고 $u(c) = b$이면 $a = u(b)$이고, 거꾸로 $a = u(b)$이면 $u$가 전사이므로 $u(c) = b$인 $c$가 있습니다. 또 $\exists x_3 (\neg\, x_3 \doteq x_1 \land \neg\, x_3 \doteq x_2)$는 $\top$과 동치입니다. 모형의 정의역이 무한집합이기 때문입니다.
:::

:::counterexample[공집합 이론]
$L = \emptyset$이고 $T = \emptyset$이라 합시다. 공집합이 아닌 모든 집합이 모형을 하나씩 줍니다. $\mathfrak{M}$의 정의역을 $\{0, 1\}$, $\mathfrak{M}'$의 정의역을 $\{0\}$이라 하고 $\vec{a} = \vec{a}' = \langle 0 \rangle$, $b = 1$로 잡으면 (4)의 조건이 깨집니다. $x_1 \doteq x_2$를 만족하지 않게 할 $b'$이 없기 때문입니다. 그래서 $T$는 양화사를 제거하지 않습니다. $\exists x_2\, \neg\, x_1 \doteq x_2$는 $T$에서 어떤 양화사 없는 $1$-논리식과도 동치가 아닙니다.
:::

## 확인 질문

:::check[(4)의 (ii)의 조건에서 $n = 0$이면 무엇을 요구하는가?]
원자 논리식인 문장의 참이 같은 두 가산 모형 $\mathfrak{M}$, $\mathfrak{M}'$과 $b \in D$마다, $\langle b \rangle$와 원자 논리식인 $1$-논리식을 똑같이 만족하는 $\langle b' \rangle$이 있어야 한다는 것입니다. 상수 기호가 없으면 원자 논리식인 문장은 $\bot$뿐이므로 이 요구는 모든 두 가산 모형에 대한 것입니다. 예컨대 $\dot{P}$를 만족하는 원소가 있는 모형과 없는 모형을 함께 갖는 이론은 이 단계에서 걸립니다.
:::

:::check[(2)에서 두 모형 $\mathfrak{M}$, $\mathfrak{M}'$을 늘 같은 모형으로 잡으면 (가)에서 (나)가 따라 나오는가?]
그렇지 않습니다. 언어 $\emptyset$, 이론 $\emptyset$에서 $n = 0$, $m = 0$이고 $E = \exists x_1 \exists x_2\, \neg\, x_1 \doteq x_2$라 합시다. 한 모형 안에서만 비교하면 (가)는 "$E$가 $\mathfrak{M}$에서 참이면 $\mathfrak{M}$에서 참이다"가 되어 언제나 성립합니다. 그러나 $E$는 원소가 하나인 모형에서 거짓이고 원소가 둘인 모형에서 참이므로 $\top$과도 $\bot$과도 $T$에서 동치가 아닙니다.
:::

:::check[(5)의 증명에서 $\vec{g}$의 지수를 $N$까지가 아니라 $2N$까지 잡은 까닭은 무엇인가?]
$b$가 $a_i$로 정해지는 경우에 $u^p(b) = u^q(a_j)$를 $a_i$와 $a_j$만의 등식으로 바꾸면 지수가 $p + q_0$과 $p_0 + q$로 커지기 때문입니다. 예컨대 $N = 1$이고 $u(b) = a_1$, $b = u(a_2)$라는 두 등식이 함께 성립하려면 $a_1 = u(u(a_2))$이어야 합니다. 지수가 $1$ 이하인 등식만 물으면 $\mathbb{Z}$에서 $(a_1, a_2) = (2, 0)$과 $(3, 0)$을 구별하지 못합니다. 앞의 것에는 그런 $b$가 있고 뒤의 것에는 없습니다.
:::
