---
title: 양화사 제거
title_en: Quantifier elimination
aliases: [양화사를 제거하는 이론, 양화사 소거, T 에서 동치인 논리식, quantifier elimination, theory with quantifier elimination]
kind: definition
field: logic-foundations
msc: ["03C10"]
level: undergrad
summary: 모든 논리식이 이론 T 의 모형들에서 양화사 없는 논리식과 참이 같을 때 T 가 양화사를 제거한다고 한다. 양화사 없는 논리식 앞에 붙은 존재 양화사 하나만 없앨 수 있으면 충분하다는 것과, 그런 이론에서는 모형 사이의 부분구조가 초등 부분구조이고 양화사 없는 문장만 가르면 모든 문장을 가른다는 것을 증명한다.
requires: [formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, substructure, quantifier-free-formulas-and-embeddings, elementary-substructure, first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, isomorphic-structures, validity-and-entailment-first-order, strong-induction, orders-and-graphs-as-structures, square-root-exists, order-properties-of-reals]
sources:
  - ref: zambella-creche-model-theory
    loc: "Rich models 장, The theory of rich models, and quantifier elimination 절, 양화사 제거의 정의와 Theorem thm_tutteleimmersionisonoelementari_QE, rich.tex:250–265; Preservation theorems 장, Quantifier elimination by back-and-forth 절, 정의와 Remark, Corollary corol_QE, 연습문제, elimination.tex:216–234, 240–254, 270–274, 296–309; Model-completeness 절, elimination.tex:325–329, 349"
    checked: original
    note: "출처의 정의(rich.tex:252–256)는 무모순인 T 에 대한 것이고, 모든 φ(x) 에 양화사 없는 ψ(x) 가 있어 T ⊢ ψ(x) ↔ φ(x) 라는 것이다. 이 항목은 T 가 만족가능하다고 가정하지 않는다. elimination.tex:227–233 의 Remark 는 양화사를 제거하는 이론이 양화사 없는 문장을 모두 가르는 것과 complete 인 것이 같다는 것이고 (6)의 (i)과 같은 내용이다. Theorem thm_tutteleimmersionisonoelementari_QE 와 Corollary corol_QE 는 양화사 제거와, 모형 사이에서 양화사 없는 논리식을 지키는 부분함수가 모든 논리식을 지킨다는 것이 동치라는 것이다. 이 항목의 (4)는 그 한 방향을 유한 열로 말한 것이다. elimination.tex:327행은 모형 사이의 모든 매장이 초등 매장인 이론을 model-complete 라 하며, (5)의 (ii)의 결론이 이 성질이다. 349행은 그러면서 양화사를 제거하지 않는 이론의 예로 이산 선형순서의 이론을 든다. 연습문제(270–274행)는 한 자리 관계 기호만 있는 언어에서 complete 인 이론을 다루고 complete 라는 가정을 빼면 어떻게 되는지 묻는다. 확인 질문 '정의에서 $n = 0$인 경우를 빼면 뜻이 달라지는가?' 의 언어도 한 자리 관계 기호 하나이다. 296–309행의 연습문제는 유한한 모형이 없는 이론의 완전한 확대가 모두 양화사 없는 문장을 더한 꼴이고 모두 양화사를 제거하면 처음 이론도 그러함을 보이라고 하고, 그 꼴이라는 가정이 없을 때의 반례로 한 자리 관계 기호 하나인 언어의 빈 이론을 든다. 확인 질문 '양화사를 제거하는 이론은 모두 모든 문장을 가르는가?'의 이론도 양화사 없는 문장 하나로 두 쪽으로 나뉜다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어와 상수 기호는 [[first-order-language|1차 언어]]의 것이고, $L$-항, 원자 논리식, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, 문장과 $\operatorname{FV}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. $n$-논리식, $\mathfrak{M} \models A[\vec{a}]$, 닫기 $\forall x_1 \cdots \forall x_n A$, 변수 바꾸기 $A_\sigma$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 양화사 없는 논리식은 [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 것이다. $L$-이론과 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. 매장과 부분구조, 옮긴 열 $h \circ \vec{a}$는 [[substructure|부분구조와 매장]]과 [[isomorphic-structures|구조의 동형]]의 것이고, 초등 매장과 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $T \models A$와 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론이고, 논리식은 $L$-논리식, 구조는 $L$-구조이며, $n$은 $0$ 이상인 정수이다.

**이론에서의 동치.** $A$, $B$가 $n$-논리식이라 하자. $T$의 모든 모형 $\mathfrak{M}$과 그 정의역의 원소의 길이 $n$인 모든 열 $\vec{a}$에서
$$
\begin{gathered}
\mathfrak{M} \models A[\vec{a}] \text{인 것이 정확히} \\
\mathfrak{M} \models B[\vec{a}] \text{일 때}
\end{gathered}
$$
이면 $A$와 $B$가 **$T$에서 동치**(equivalent in $T$)라 한다. (1)에 의해 이것은 $n$을 어떻게 잡아도 같은 뜻이다.

**양화사 제거.** 모든 정수 $n \ge 0$과 모든 $n$-논리식 $A$에 대하여, $T$에서 $A$와 동치이고 양화사 없는 $n$-논리식 $B$가 있을 때 $T$가 **양화사를 제거한다**(has quantifier elimination)고 한다. $n = 0$이면 $A$와 $B$는 문장이다. 이 성질은 이론 $T$와 언어 $L$을 함께 정했을 때의 말이다.

다음이 성립한다.

1. ($T$에서 동치)
   - (i) $n$-논리식 $A$, $B$가 $T$에서 동치인 것은 정확히 $T \models \forall x_1 \cdots \forall x_n (A \leftrightarrow B)$일 때이다. $n \le m$이면, $A$, $B$를 $m$-논리식으로 볼 때 $T$에서 동치인 것과 $n$-논리식으로 볼 때 동치인 것은 같다.
   - (ii) $T$에서 동치라는 관계는 $n$-논리식들 사이에서 반사적, 대칭적, 추이적이다. $A$와 $A'$, $B$와 $B'$이 $T$에서 동치인 $n$-논리식이면 $\neg A$와 $\neg A'$, $(A \ast B)$와 $(A' \ast B')$이 $T$에서 동치이고($\ast$는 $\land$, $\lor$, $\to$ 가운데 하나), 함수 $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$에서 $A_\sigma$와 $A'_\sigma$가 $T$에서 동치이다. $E$와 $E'$이 $T$에서 동치인 $(n+1)$-논리식이면 $\exists x_{n+1} E$와 $\exists x_{n+1} E'$, $\forall x_{n+1} E$와 $\forall x_{n+1} E'$이 $T$에서 동치이다.
   - (iii) $T$가 만족 불가능하면 모든 두 $n$-논리식이 $T$에서 동치이고, $T$는 양화사를 제거한다.
2. (자유변수를 늘리지 않는다) $T$가 양화사를 제거하면, 모든 논리식 $A$에 대하여 $\operatorname{FV}(B) \subseteq \operatorname{FV}(A)$이고 $T$에서 $A$와 동치인 양화사 없는 논리식 $B$가 있다.
3. (존재 양화사 하나만 없애면 된다) $T$가 양화사를 제거하는 것은 정확히, 모든 $n \ge 0$과 양화사 없는 모든 $(n+1)$-논리식 $B$에 대하여 $\exists x_{n+1} B$가 $T$에서 어떤 양화사 없는 $n$-논리식과 동치일 때이다.

아래 (4)–(6)에서 $T$는 양화사를 제거하는 이론이고 $\mathfrak{M}$, $\mathfrak{M}'$은 정의역이 $D$, $D'$인 $T$의 모형이다. $\mathfrak{M} = \mathfrak{M}'$이어도 된다.

4. (원자 논리식이 모든 것을 정한다) $\vec{a}$, $\vec{a}'$이 각각 $D$, $D'$의 원소의 길이 $n$인 열이고, 원자 논리식인 모든 $n$-논리식 $C$에서 $\mathfrak{M} \models C[\vec{a}]$인 것이 정확히 $\mathfrak{M}' \models C[\vec{a}']$일 때라 하자. 그러면 모든 $n$-논리식 $A$에서 $\mathfrak{M} \models A[\vec{a}]$인 것은 정확히 $\mathfrak{M}' \models A[\vec{a}']$일 때이다.
5. (공통 부분구조와 모형 사이의 부분구조)
   - (i) $\mathfrak{K}$가 구조이고 $h$, $h'$이 $\mathfrak{K}$에서 각각 $\mathfrak{M}$, $\mathfrak{M}'$으로의 매장이면, 모든 $n$-논리식 $A$와 $\mathfrak{K}$의 정의역의 원소의 길이 $n$인 모든 열 $\vec{c}$에서 $\mathfrak{M} \models A[h \circ \vec{c}]$인 것은 정확히 $\mathfrak{M}' \models A[h' \circ \vec{c}]$일 때이다. 특히 $\mathfrak{M} \equiv \mathfrak{M}'$이다. $\mathfrak{K}$가 $T$의 모형일 필요는 없다.
   - (ii) $T$의 모형에서 $T$의 모형으로의 매장은 모두 초등 매장이다. 특히 $\mathfrak{M}$이 $\mathfrak{M}'$의 부분구조이면 $\mathfrak{M}$은 $\mathfrak{M}'$의 초등 부분구조이다.
6. (문장)
   - (i) $T$가 모든 문장을 가르는 것은 정확히, 원자 논리식인 모든 문장 $C$에서 $T \models C$이거나 $T \models \neg C$일 때이다.
   - (ii) $L$에 상수 기호가 없으면 $T$는 모든 문장을 가른다.
   - (iii) $T$의 모든 모형으로 매장되는 구조가 있으면 $T$는 모든 문장을 가른다.
7. (더 큰 이론) $T$가 양화사를 제거하고 $T \subseteq T' \subseteq \mathrm{Sent}_L$이면 $T'$도 양화사를 제거한다. $T$에서 동치인 두 논리식은 $T'$에서 동치이다.
:::

:::english
Let $L$ be a language and $T$ an $L$-theory; formulas are $L$-formulas, structures are $L$-structures, and $n \ge 0$ is an integer.

**Equivalence in a theory.** Let $A$, $B$ be $n$-formulas. If for every model $\mathfrak{M}$ of $T$ and every sequence $\vec{a}$ of length $n$ in its domain, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M} \models B[\vec{a}]$, then $A$ and $B$ are called **equivalent in $T$**. By (1) this does not depend on the choice of $n$.

**Quantifier elimination.** $T$ **has quantifier elimination** if for every integer $n \ge 0$ and every $n$-formula $A$ there is a quantifier-free $n$-formula $B$ equivalent to $A$ in $T$. For $n = 0$ both $A$ and $B$ are sentences. The property refers to the theory $T$ together with the language $L$.

The following hold.

1. (Equivalence in $T$)
   - (i) $n$-formulas $A$, $B$ are equivalent in $T$ if and only if $T \models \forall x_1 \cdots \forall x_n (A \leftrightarrow B)$. If $n \le m$, being equivalent in $T$ as $m$-formulas is the same as being equivalent in $T$ as $n$-formulas.
   - (ii) Equivalence in $T$ is reflexive, symmetric and transitive on $n$-formulas. If $A$, $A'$ and $B$, $B'$ are pairs of $n$-formulas equivalent in $T$, then so are $\neg A$ and $\neg A'$, $(A \ast B)$ and $(A' \ast B')$ (for $\ast$ any of $\land$, $\lor$, $\to$), and $A_\sigma$ and $A'_\sigma$ for every function $\sigma : \{1, \dots, n\} \to \{1, \dots, m\}$. If $E$, $E'$ are $(n+1)$-formulas equivalent in $T$, then so are $\exists x_{n+1} E$ and $\exists x_{n+1} E'$, and $\forall x_{n+1} E$ and $\forall x_{n+1} E'$.
   - (iii) If $T$ is unsatisfiable, any two $n$-formulas are equivalent in $T$, and $T$ has quantifier elimination.
2. (No new free variables) If $T$ has quantifier elimination, then for every formula $A$ there is a quantifier-free formula $B$ equivalent to $A$ in $T$ with $\operatorname{FV}(B) \subseteq \operatorname{FV}(A)$.
3. (One existential quantifier suffices) $T$ has quantifier elimination if and only if for every $n \ge 0$ and every quantifier-free $(n+1)$-formula $B$, the formula $\exists x_{n+1} B$ is equivalent in $T$ to some quantifier-free $n$-formula.

In (4)–(6), $T$ is a theory with quantifier elimination and $\mathfrak{M}$, $\mathfrak{M}'$ are models of $T$ with domains $D$, $D'$; $\mathfrak{M} = \mathfrak{M}'$ is allowed.

4. (Atomic formulas decide everything) Let $\vec{a}$, $\vec{a}'$ be sequences of length $n$ in $D$, $D'$ such that for every atomic formula $C$ that is an $n$-formula, $\mathfrak{M} \models C[\vec{a}]$ if and only if $\mathfrak{M}' \models C[\vec{a}']$. Then for every $n$-formula $A$, $\mathfrak{M} \models A[\vec{a}]$ if and only if $\mathfrak{M}' \models A[\vec{a}']$.
5. (Common substructures and substructures between models)
   - (i) If $\mathfrak{K}$ is a structure and $h$, $h'$ are embeddings of $\mathfrak{K}$ into $\mathfrak{M}$, $\mathfrak{M}'$, then for every $n$-formula $A$ and every sequence $\vec{c}$ of length $n$ in the domain of $\mathfrak{K}$, $\mathfrak{M} \models A[h \circ \vec{c}]$ if and only if $\mathfrak{M}' \models A[h' \circ \vec{c}]$. In particular $\mathfrak{M} \equiv \mathfrak{M}'$. The structure $\mathfrak{K}$ need not be a model of $T$.
   - (ii) Every embedding of a model of $T$ into a model of $T$ is an elementary embedding. In particular, if $\mathfrak{M}$ is a substructure of $\mathfrak{M}'$, then $\mathfrak{M}$ is an elementary substructure of $\mathfrak{M}'$.
6. (Sentences)
   - (i) $T$ decides every sentence if and only if $T \models C$ or $T \models \neg C$ for every atomic formula $C$ that is a sentence.
   - (ii) If $L$ has no constant symbols, then $T$ decides every sentence.
   - (iii) If some structure embeds into every model of $T$, then $T$ decides every sentence.
7. (Larger theories) If $T$ has quantifier elimination and $T \subseteq T' \subseteq \mathrm{Sent}_L$, then $T'$ has quantifier elimination. Formulas equivalent in $T$ are equivalent in $T'$.
:::

## 직관

"$x_1$보다 작은 원소가 있다"는 말의 참을 알려면 정의역을 모두 뒤져야 합니다. "$x_1 \doteq x_2$"의 참은 넣은 두 원소만 보면 압니다. 양화사를 제거하는 이론에서는 뒤져야 아는 말을 언제나 넣은 원소만 보면 아는 말로 바꿀 수 있습니다. 바꾼 말은 그 이론의 모든 모형에서 함께 통합니다. 실수에서 "$x_1 \ne 0$이고 $x_1 y^2 + x_2 y + x_3 = 0$인 $y$가 있다"를 "$x_1 \ne 0$이고 $x_2^2 - 4x_1x_3 \ge 0$이다"로 바꾸는 것이 이런 일입니다.

(4)와 (5)가 이 성질의 쓸모입니다. 양화사 없는 논리식의 참은 넣은 원소들과 그것으로 계산한 값 사이의 관계만으로 정해지고, 그 관계는 큰 구조에서 보나 작은 구조에서 보나 같습니다. 그래서 모든 논리식의 참이 같아집니다. 거꾸로, 원자 논리식으로 구별되지 않는데 어떤 논리식으로는 구별되는 두 원소를 찾으면 그 이론은 양화사를 제거하지 않습니다.

이 성질은 언어에 달려 있습니다. 언어에 이름이 없는 관계는 양화사를 써야만 말할 수 있을 때가 있고, 그 관계에 이름을 주면 사정이 달라질 수 있습니다.

## 성질의 증명

:::proof
**(1)** (i) [[formula-with-parameters|원소를 넣은 논리식]]의 (4)의 (ii)에 의해 $\forall x_1 \cdots \forall x_n (A \leftrightarrow B)$가 $\mathfrak{M}$에서 참인 것은 정확히 모든 $\vec{a}$에서 $\mathfrak{M} \models (A \leftrightarrow B)[\vec{a}]$일 때이고, 같은 항목의 (2)의 (i)에 의해 이것은 두 만족이 같다는 것이다. $n \le m$이라 하자. 길이 $m$인 열은 $\vec{a} \frown \vec{b}$ ($\vec{a}$는 길이 $n$)로 쓰이고, 정의역은 공집합이 아니므로 길이 $n$인 모든 열 $\vec{a}$가 이렇게 나온다. 같은 항목의 (3)에 의해 $A$, $B$의 만족은 $\vec{b}$에 기대지 않으므로 두 말이 같다.

(ii) 첫 문장은 정의에서 바로 나온다. 연결사와 양화사는 원소를 넣은 논리식의 (2)에 의해 만족이 $A$, $B$, $E$의 만족으로 정해지고, $A_\sigma$는 같은 항목의 (6)의 (ii)에 의해 $\mathfrak{M} \models A_\sigma[\vec{b}]$가 $\mathfrak{M} \models A[b_{\sigma(1)}, \dots, b_{\sigma(n)}]$과 같은 조건이기 때문이다.

(iii) $T$의 모형이 없으므로 정의의 조건이 저절로 성립한다. $\bot$은 모든 $n$에서 양화사 없는 $n$-논리식이다.

**(2)** $\operatorname{FV}(A)$의 원소를 $x_{j_1}, \dots, x_{j_k}$ ($j_1 < \cdots < j_k$)라 하고, $A$가 $N$-논리식인 $N$을 잡자. $k = 0$이면 $A$는 문장이고 정의의 $n = 0$인 경우가 문장 $B$를 준다. $k \ge 1$이라 하자. $1 \le i \le k$에서 $\sigma(j_i) = i$이고 나머지에서 값이 $1$인 함수 $\sigma : \{1, \dots, N\} \to \{1, \dots, k\}$를 잡으면 $A_\sigma$는 $k$-논리식이다. $T$에서 $A_\sigma$와 동치이고 양화사 없는 $k$-논리식 $B_0$을 잡고, $\rho(i) = j_i$인 함수 $\rho : \{1, \dots, k\} \to \{1, \dots, N\}$으로 $B = (B_0)_\rho$라 하자. 원소를 넣은 논리식의 (6)의 (i)과 (iii)에 의해 $B$는 양화사 없는 논리식이고 $\operatorname{FV}(B) \subseteq \{x_{j_1}, \dots, x_{j_k}\} = \operatorname{FV}(A)$이다.

$\mathfrak{M}$이 $T$의 모형이고 $\vec{b}$가 그 정의역의 원소의 길이 $N$인 열이라 하자. 같은 (6)의 (ii)에 의해 $\mathfrak{M} \models B[\vec{b}]$는 $\mathfrak{M} \models B_0[b_{j_1}, \dots, b_{j_k}]$와, 이것은 $\mathfrak{M} \models A_\sigma[b_{j_1}, \dots, b_{j_k}]$와, 이것은 다시 $c_i = b_{j_{\sigma(i)}}$ ($1 \le i \le N$)인 열 $\vec{c}$에서의 $\mathfrak{M} \models A[\vec{c}]$와 같은 조건이다. $x_i \in \operatorname{FV}(A)$이면 $j_{\sigma(i)} = i$이므로 $c_i = b_i$이다. 따라서 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (2)와 원소를 넣은 논리식의 (1)에 의해 이것은 $\mathfrak{M} \models A[\vec{b}]$와 같은 조건이다.

**(3)** $T$가 양화사를 제거하면 $\exists x_{n+1} B$가 $n$-논리식이므로 조건이 성립한다. 거꾸로 조건이 성립한다고 하자. 음이 아닌 정수 $q$에 대한 명제 "모든 $n \ge 0$과, $\operatorname{cq}(A) = q$인 모든 $n$-논리식 $A$에 대하여, $T$에서 $A$와 동치이고 양화사 없는 $n$-논리식이 있다"를 [[strong-induction|강한 귀납]]으로 보인다. $\operatorname{cq}$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 연결사와 양화사의 개수이다.

$q$보다 작은 값에서 성립한다고 하고 $\operatorname{cq}(A) = q$라 하자. [[term-and-first-order-formula|항과 1차 논리식]]의 (3)의 꼴에 따라 나눈다.
- $A$가 원자 논리식이면 $A$ 자신이 양화사 없는 논리식이다.
- $A = \neg C$이거나 $A = (C \ast C')$이면 $C$, $C'$은 $n$-논리식이고 $\operatorname{cq}$가 $q$보다 작다. 귀납 가정의 논리식들을 $\neg$나 $\ast$로 합치면 (1)의 (ii)에 의해 된다.
- $A = \exists x_j C$라 하자. 원소를 넣은 논리식의 (7)에 의해 $\operatorname{cq}(C') = \operatorname{cq}(C) < q$인 $(n+1)$-논리식 $C'$으로서 $\exists x_{n+1} C'$이 모든 구조에서, 따라서 $T$에서 $A$와 동치인 것이 있다. 귀납 가정에 의해 $T$에서 $C'$과 동치이고 양화사 없는 $(n+1)$-논리식 $B$가 있고, (1)의 (ii)에 의해 $\exists x_{n+1} B$는 $T$에서 $A$와 동치이다. 가정에 의해 이것은 $T$에서 어떤 양화사 없는 $n$-논리식과 동치이다.
- $A = \forall x_j C$라 하자. 앞과 같이 $T$에서 $A$와 동치인 $\forall x_{n+1} B$를 얻는다($B$는 양화사 없는 $(n+1)$-논리식). 원소를 넣은 논리식의 (2)에 의해 이것은 모든 구조에서 $\neg \exists x_{n+1} \neg B$와 만족이 같다. $\neg B$는 양화사 없는 논리식이므로 가정에 의해 $\exists x_{n+1} \neg B$는 $T$에서 어떤 양화사 없는 $n$-논리식 $G$와 동치이고, $A$는 $\neg G$와 동치이다.

**(4)** [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (5)에 의해 양화사 없는 모든 $n$-논리식의 만족이 $\vec{a}$와 $\vec{a}'$에서 같다. $B$가 $T$에서 $A$와 동치이고 양화사 없는 $n$-논리식이면 $\mathfrak{M} \models A[\vec{a}]$, $\mathfrak{M} \models B[\vec{a}]$, $\mathfrak{M}' \models B[\vec{a}']$, $\mathfrak{M}' \models A[\vec{a}']$이 차례로 같은 조건이다.

**(5)** (i) 양화사 없는 논리식과 매장의 (2)에 의해, 원자 논리식인 $n$-논리식의 만족은 $\mathfrak{M}$에서의 $h \circ \vec{c}$와 $\mathfrak{K}$에서의 $\vec{c}$, $\mathfrak{M}'$에서의 $h' \circ \vec{c}$에서 모두 같다. (4)를 쓴다. $n = 0$이면 $\vec{c} = \varepsilon$이고, 원소를 넣은 논리식의 (4)의 (i)에 의해 문장의 참이 같다.

(ii) $h$가 $T$의 모형 $\mathfrak{M}$에서 $T$의 모형 $\mathfrak{M}'$으로의 매장이라 하자. $\mathfrak{K} = \mathfrak{M}$, 정의역의 항등함수, $h$에 (i)을 쓰면 $\mathfrak{M} \models A[\vec{c}]$와 $\mathfrak{M}' \models A[h \circ \vec{c}]$가 같은 조건이다. 부분구조에서는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 (1)을 쓴다.

**(6)** (i) 한 방향은 정의이다. 원자 논리식인 모든 문장 $C$에서 $T \models C$이거나 $T \models \neg C$라 하자. 곧 $C$는 $T$의 모든 모형에서 참이거나 모든 모형에서 거짓이다. "문장이면, $T$의 모든 모형에서 참이거나 모든 모형에서 거짓이다"라는 성질이 모든 양화사 없는 논리식에서 성립한다는 것을 양화사 없는 논리식과 매장의 (1)의 귀납으로 보인다. $\neg A$나 $(A \ast B)$가 문장이면 $A$, $B$도 문장이고, 이들의 참이 모형마다 같으면 $\neg A$와 $(A \ast B)$의 참도 모형마다 같다. $A$가 아무 문장이면 $T$에서 $A$와 동치이고 양화사 없는 문장 $B$가 있다. $A$의 참은 $T$의 모든 모형에서 $B$의 참과 같으므로 $T \models A$이거나 $T \models \neg A$이다.

(ii) $L$에 상수 기호가 없으면 항과 1차 논리식의 (5)에 의해 닫힌 $L$-항이 없다. 관계 기호의 자리수는 $1$ 이상이므로, 원자 논리식인 문장은 $\bot$뿐이다. $T \models \neg \bot$이므로 (i)을 쓴다.

(iii) $\mathfrak{K}$가 $T$의 모든 모형으로 매장된다고 하자. $C$가 원자 논리식인 문장이면 양화사 없는 논리식과 매장의 (2)에 의해 $T$의 모든 모형에서 $C$의 참은 $\mathfrak{K}$에서의 참과 같다. (i)을 쓴다.

**(7)** $T'$의 모형은 $T$의 모형이므로 $T$에서 동치인 두 논리식은 $T'$에서 동치이다.
:::

## 예시와 반례

:::example[원소가 하나라는 이론]
$L = \emptyset$이고 $T = \{\forall x_1 \forall x_2\, x_1 \doteq x_2\}$라 합시다. $T$의 모형은 정의역의 원소가 하나인 구조입니다. 해석할 기호가 없으므로 두 모형 사이의 하나뿐인 함수는 동형사상입니다. 정의역이 $\{d\}$이면 길이 $n$인 열은 $\langle d, \dots, d \rangle$ 하나이고, [[formula-with-parameters|원소를 넣은 논리식]]의 (9)의 (ii)에 의해 $n$-논리식 $A$의 만족은 $T$의 모든 모형에서 같습니다. 그래서 $A$는 $T$에서 $\top$이나 $\bot$과 동치이고, $T$는 양화사를 제거합니다.
:::

:::counterexample[음이 아닌 정수의 순서]
$(\mathbb{Z}_{\ge 0}, <)$를 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 $L_<$-구조 $\mathfrak{M}$으로 보고 $T = \operatorname{Th}(\mathfrak{M})$이라 합시다. $L_<$의 항은 변수뿐이므로 원자 논리식인 $1$-논리식은 $\bot$, $x_1 \doteq x_1$, $x_1 \mathrel{\dot{<}} x_1$ 셋입니다. 이들의 참은 $0$과 $1$에서 같습니다. 그런데 $A = \forall x_2\, \neg\, x_2 \mathrel{\dot{<}} x_1$은 $0$에서 성립하고 $1$에서 성립하지 않습니다. (4)에 의해 $T$는 양화사를 제거하지 않습니다. $A$는 "$x_1$은 최소 원소이다"라는 뜻이고, 이 언어로는 양화사 없이 말할 수 없습니다.
:::

:::counterexample[덧셈과 곱셈만 있는 실수]
산술의 언어 $L_A$([[structure-for-a-language|L-구조]]의 (4))의 두 기호로 된 언어 $\{\dot{+}, \dot{\times}\}$를 생각하고, $\mathbb{R}$에서 덧셈과 곱셈으로 해석한 구조를 $\mathfrak{M}$, $T = \operatorname{Th}(\mathfrak{M})$이라 합시다. $t$가 $1$-항이면 $\sqrt{2}$에서의 값이 $u + v\sqrt{2}$이고 $-\sqrt{2}$에서의 값이 $u - v\sqrt{2}$인 정수 $u$, $v$가 있습니다. 변수 $x_1$에서는 $u = 0$, $v = 1$이고, 이런 두 항의 합과 곱도 다시 이런 꼴이기 때문입니다. 또 정수 $u$, $v$, $u'$, $v'$에서 $u + v\sqrt{2} = u' + v'\sqrt{2}$인 것과 $u - v\sqrt{2} = u' - v'\sqrt{2}$인 것은 모두 $u = u'$이고 $v = v'$이라는 말입니다. $\sqrt{2}$가 무리수이기 때문입니다([[square-root-exists|제곱근의 존재]]의 (3)). 이 언어의 원자 논리식은 $\bot$과 두 항의 $\doteq$뿐이므로, $\sqrt{2}$와 $-\sqrt{2}$는 같은 원자 $1$-논리식을 만족시킵니다. 그런데 $\exists x_2\, x_2 \mathbin{\dot{\times}} x_2 \doteq x_1$은 $\sqrt{2}$에서 성립하고, 실수의 제곱은 $0$ 이상이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)) $-\sqrt{2}$에서 성립하지 않습니다. (4)에 의해 $T$는 양화사를 제거하지 않습니다.
:::

## 확인 질문

:::check[정의에서 $n = 0$인 경우를 빼면 뜻이 달라지는가?]
달라집니다. 한 자리 관계 기호 $\dot{P} = R^1_1$ 하나로 된 언어에서 $T = \{\forall x_1 \forall x_2\, x_1 \doteq x_2\}$를 봅시다. 모형은 하나뿐인 원소가 $\dot{P}$를 만족하는 것과 만족하지 않는 것으로 나뉘고, 같은 쪽의 두 모형은 동형입니다. $n \ge 1$이면 모든 $n$-논리식은 $\top$, $\bot$, $\dot{P} x_1$, $\neg \dot{P} x_1$ 가운데 하나와 $T$에서 동치입니다. 그러나 문장 $\exists x_1 \dot{P} x_1$은 어떤 모형에서는 참이고 어떤 모형에서는 거짓이어서 $T$는 이 문장을 가르지 않습니다. 이 언어에는 상수 기호가 없으므로, $T$가 양화사를 제거한다면 (6)의 (ii)와 어긋납니다.
:::

:::check[양화사를 제거하는 이론은 모두 모든 문장을 가르는가?]
아닙니다. 앞 질문의 언어에 상수 기호 $\dot{c} = f^0_1$을 더하고 같은 문장 하나로 된 이론을 봅시다. 원소가 하나이므로 모형은 $\dot{P}\dot{c}$가 참인 것과 거짓인 것으로 나뉘고, 같은 쪽의 두 모형은 동형입니다. 그래서 모든 $n \ge 0$에서 $n$-논리식은 $\top$, $\bot$, $\dot{P}\dot{c}$, $\neg \dot{P}\dot{c}$ 가운데 하나와 이 이론에서 동치이고, 이론은 양화사를 제거합니다. 그러나 문장 $\dot{P}\dot{c}$를 가르지 않습니다. (6)의 (i)이 말하는 대로 원자 문장이 문제입니다.
:::

:::check[(5)의 (ii)에서 $\mathfrak{M}$이 $T$의 모형이라는 가정을 빼면 어떻게 되는가?]
결론이 깨질 수 있습니다. 언어가 $\emptyset$이고 정의역이 $\{0, 1\}$인 구조 $\mathfrak{M}'$에서 $T = \operatorname{Th}(\mathfrak{M}')$이라 합시다. $n$-논리식 $A$를 하나 정합시다. $\mathfrak{M}'$의 두 열 $\vec{a}$, $\vec{b}$에서 같은 원소가 놓인 자리가 똑같으면, $\{0, 1\}$에서 자신으로의 전단사로서 $\vec{a}$를 $\vec{b}$로 옮기는 것이 있습니다. 이 전단사는 동형사상이므로 $A$의 참이 두 열에서 같습니다. 그래서 $A$는, $A$를 만족시키는 열마다 어느 자리의 원소가 같고 어느 자리의 원소가 다른지를 적은 유한 연언들의 유한 선언과 $\mathfrak{M}'$에서 참이 같습니다. $T$의 모형은 $\mathfrak{M}'$과 초등 동치이므로 이 두 논리식은 $T$에서 동치이고, $T$는 양화사를 제거합니다. 정의역이 $\{0\}$인 부분구조는 $T$의 모형이 아니고, "서로 다른 두 원소가 있다"는 문장이 거짓이므로 초등 부분구조가 아닙니다. 다만 (5)의 (i)은 모형이 아닌 공통 부분구조에도 쓸 수 있습니다.
:::
