---
title: 유한 개의 문장으로 말할 수 있는 성질
title_en: Properties expressible by finitely many sentences
aliases: [유한 공리화 가능, 같은 모형을 갖는 이론, finitely axiomatizable theory, elementary class]
kind: theorem
field: logic-foundations
msc: ["03C07"]
level: undergrad
summary: 어떤 이론과 같은 모형을 갖는 유한한 이론이 있으면 그것을 처음 이론의 유한 부분집합으로 잡을 수 있음을 콤팩트성으로 증명한다. 그래서 정의역이 무한하다는 성질은 문장의 집합으로는 말할 수 있어도 유한 개의 문장으로는 말할 수 없다. 두 이론이 구조 전체를 둘로 나누면 문장 하나로 나눌 수 있고, 정렬 순서라는 성질은 어떤 이론으로도 말할 수 없다.
requires: [compactness-with-parameters, theory-and-elementary-equivalence, formula-with-parameters, first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, free-variables-and-sentences, structure-for-a-language, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, validity-and-entailment-first-order, sentences-about-size, finiteness-is-not-first-order, axiomatizable-theory, partial-order, well-ordered-set, finite-set, string-of-symbols]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Theories and elementarity 장, Logical consequences 절, 논리적으로 동치인 이론과 axiomatizable, elementarity.tex:38–44, 59–62, ccl 의 성질에 관한 Remark, elementarity.tex:97–106, 무한집합의 이론의 예, elementarity.tex:169–171; Compactness theorem(s) 장, Compactness via ultraproducts 절, Corollary compattezza2 와 연습문제, compactness.tex:55–65"
    checked: original
    note: "출처는 구조의 모임 K 가 어떤 이론 T 의 모형 전체일 때 K 를 axiomatizable, T 가 유한이면 finitely axiomatizable 이라 한다(59–61행). 이 항목은 구조 전체의 모임을 만들지 않고 두 이론이 같은 구조를 모형으로 갖는다는 말로 정한다. 출처는 T ⊢ S 이고 S ⊢ T 인 두 이론을 logically equivalent 라 한다(39행). 확인 질문 '$T$의 모든 원소가 $T'$의 귀결이고 $T'$의 모든 원소가 $T$의 귀결이면 두 이론은 같은 모형을 갖는가?'가 그것이다. compactness.tex:55–57 의 따름정리(T ⊢ φ 이면 유한한 S ⊆ T 로 S ⊢ φ)가 (1)의 바탕이다. 63–65행의 연습문제는 문장 ψ 가 문장의 집합 Φ 의 (무한할 수 있는) 선언과 동치이면 유한한 Φ_0 ⊆ Φ 의 선언과 동치임을 보이라고 하며, (3)과 같은 콤팩트성 논법을 쓴다. elementarity.tex:103 은 T 의 귀결 전체가 유한 부분집합의 귀결 전체의 합집합이라는 것으로, (1)의 바탕과 같은 내용이다. 169–171행은 기호가 없는 언어에서 무한집합의 이론을 '원소가 n 개 이상 있다'는 문장들로 적는다. (4)에 나오는 이론이다."
  - ref: open-logic-project-text
    loc: "Introduction 절, content/first-order-logic/models-theories/introduction.tex:28–60; Expressing the Size of Structures 절, 끝 문단, content/first-order-logic/models-theories/size-of-structures.tex:63–70; Second-Order logic 절, 정렬 순서를 정의하는 2차 문장, content/first-order-logic/beyond/second-order-logic.tex:183–190; Overspill 절, Theorem overspill 과 Proposition inf-not-fo, content/model-theory/basics/overspill.tex:12–40; The Compactness Theorem 절, 유한을 말할 수 없다는 예, content/first-order-logic/completeness/compactness.tex:169–196; Non-standard Models of Arithmetic 절, 연습문제, content/model-theory/basics/nonstandard-arithmetic.tex:66–73"
    checked: original
    note: "출처 introduction.tex:28–35 는 문장의 집합 Γ 가 Δ 로 axiomatized by 라는 말을 Γ 가 Δ 의 귀결 전체일 때로 정하고, 53–57행은 공리계가 뜻한 구조의 모임을 잡는다는 것을 그 구조들이 정확히 Γ 의 모형일 때로 설명한다. size-of-structures.tex:63–70 은 정의역이 무한이라는 것이 참인 순수 논리 문장 하나는 없다고 적는다((4)). second-order-logic.tex:183–190 은 전순서의 정의에 공집합이 아닌 집합마다 가장 작은 원소가 있다는 2차 문장을 더해 정렬 순서의 모임을 정의할 수 있다고 적는다. (5)는 1차 문장의 집합으로는 그 성질을 말할 수 없다는 것이다. overspill.tex 의 Proposition inf-not-fo(28–40행)는 정의역이 무한한 구조에서만 참인 문장이 없다는 것으로 (4)와 같은 내용이고, 부정을 잡는 증명이다. 그 앞의 정리의 증명(17–26행)은 새 상수 c_i 를 더해 {c_i ≠ c_j : i ≠ j} 를 쓴다. 예시 '무한히 많은 이름이 서로 다른 원소를 가리킨다는 이론'과 같은 대상이다. compactness.tex:169–196 은 정의역이 무한하다는 것은 문장의 집합으로 말할 수 있고 유한하다는 것은 말할 수 없음을 보인다. 반례 '한쪽만 문장의 집합으로 말할 수 있어서 (3)을 쓸 수 없는 경우'와 같은 대상이다. nonstandard-arithmetic.tex:66–73 의 연습문제는 ZF 에 끝없이 내려가는 열이 있는 모형이 있음을 보이라고 한다. (5)와 같은 발상이다."
  - ref: mathlib4-model-theory
    loc: "models_iff_finset_models, Satisfiability.lean:365–381; distinctConstantsTheory, Syntax.lean:881–884"
    checked: original
    note: "출처의 정리는 T 가 문장 φ 를 귀결로 갖는 것이 T 의 어떤 유한 부분집합이 φ 를 귀결로 갖는 것과 같다는 것이다. (1)은 φ 대신 유한한 이론 S 를 둔 것이다. distinctConstantsTheory 는 정해진 상수들이 서로 다른 원소를 가리킨다는 이론이다. 예시 '무한히 많은 이름이 서로 다른 원소를 가리킨다는 이론'과 같은 대상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 문장과 $\mathrm{Sent}_L$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조와 해석은 [[structure-for-a-language|L-구조]]의 것이고, 문장의 참과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 논리적 귀결은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $L$-이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, 유한 연언 $\bigwedge$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, $\Gamma_\infty$는 [[sentences-about-size|크기를 말하는 문장]]의 것이다. 관계의 엄격한 부분은 [[partial-order|부분순서와 전순서]]의 것이고 정렬 순서는 [[well-ordered-set|정렬집합]]의 것이며, 유한집합은 [[finite-set|유한집합]]의 것이다. 아래에서 $L$은 언어이고 $T$, $T'$은 $L$-이론이며, 구조는 $L$-구조이다.

**같은 모형을 갖는다.** 모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models T$인 것이 정확히 $\mathfrak{M} \models T'$일 때 $T$와 $T'$이 **같은 모형을 갖는다**고 한다.

**유한 개의 문장으로 말할 수 있다.** $T$와 같은 모형을 갖는 유한한 $L$-이론이 있을 때 $T$를 **유한 개의 문장으로 말할 수 있다**(finitely axiomatizable)고 한다. 이것은 $L$-구조와 문장의 개수에 관한 말이고, [[axiomatizable-theory|공리화 가능한 문장 집합]]의 "공리화 가능하다"(결정가능한 문장 집합의 정리 전체이다)와 다른 말이다.

다음이 성립한다.

1. (귀결인 유한 이론) $S$가 유한한 $L$-이론이고 $S$의 모든 원소가 $T$의 귀결이면, $S$의 모든 원소를 귀결로 갖는 $T$의 유한 부분집합 $T_0$이 있다.
2. (유한 부분집합으로 충분하다) 다음은 서로 동치이다.
   - (가) $T$를 유한 개의 문장으로 말할 수 있다.
   - (나) $T$와 같은 모형을 갖는 $T$의 유한 부분집합이 있다.
   - (다) $T$와 $\{C\}$가 같은 모형을 갖는 $L$-문장 $C$가 있다.

   따라서 $T$의 유한 부분집합 $T_0$마다 $T_0$의 모형이면서 $T$의 모형이 아닌 $L$-구조가 있으면, $T$를 유한 개의 문장으로 말할 수 없다.
3. (구조를 둘로 나누는 두 이론) 모든 $L$-구조가 $T$와 $T'$ 가운데 정확히 하나의 모형이면, $T$의 유한 개의 원소의 유한 연언 $C$로서 모든 $L$-구조 $\mathfrak{M}$에서 "$\mathfrak{M} \models T$인 것은 정확히 $\mathfrak{M} \models C$일 때"이고 "$\mathfrak{M} \models T'$인 것은 정확히 $\mathfrak{M} \models \neg C$일 때"인 것이 있다. 특히 $T$와 $T'$은 모두 유한 개의 문장으로 말할 수 있다.
4. (무한) 정의역이 무한집합인 $L$-구조는 정확히 $\Gamma_\infty$의 모형이고, $\Gamma_\infty$를 유한 개의 문장으로 말할 수 없다.
5. (정렬 순서는 말할 수 없다) $L$이 [[structure-for-a-language|L-구조]]의 (4)의 관계 기호 $\dot{<}$를 원소로 갖는다고 하자. $L$-구조 $\mathfrak{M} = (D, I)$에서 $D$ 위의 관계 $\{(a, b) \in D \times D : \langle a, b \rangle \in \dot{<}^{\mathfrak{M}}\}$을 $R_{\mathfrak{M}}$으로 쓴다. 그러면 "모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models T$인 것은 정확히 $R_{\mathfrak{M}}$이 $D$ 위의 어떤 정렬 순서의 엄격한 부분일 때"인 $L$-이론 $T$는 없다.
:::

:::english
Let $L$ be a language and $T$, $T'$ be $L$-theories; structures are $L$-structures.

**Having the same models.** $T$ and $T'$ **have the same models** if for every $L$-structure $\mathfrak{M}$, $\mathfrak{M} \models T$ if and only if $\mathfrak{M} \models T'$.

**Finitely axiomatizable.** $T$ is **finitely axiomatizable** if there is a finite $L$-theory with the same models as $T$. This is a statement about structures and the number of sentences; it differs from "axiomatizable" in the sense of being the set of theorems of a decidable set of sentences.

The following hold.

1. (Finite sets of consequences) If $S$ is a finite $L$-theory all of whose elements are consequences of $T$, then there is a finite $T_0 \subseteq T$ having every element of $S$ as a consequence.
2. (A finite subset suffices) The following are equivalent.
   - (a) $T$ is finitely axiomatizable.
   - (b) Some finite subset of $T$ has the same models as $T$.
   - (c) There is an $L$-sentence $C$ such that $T$ and $\{C\}$ have the same models.

   Hence, if for every finite $T_0 \subseteq T$ there is an $L$-structure that is a model of $T_0$ but not of $T$, then $T$ is not finitely axiomatizable.
3. (Two theories splitting all structures) If every $L$-structure is a model of exactly one of $T$ and $T'$, then there is a finite conjunction $C$ of elements of $T$ such that for every $L$-structure $\mathfrak{M}$, $\mathfrak{M} \models T$ if and only if $\mathfrak{M} \models C$, and $\mathfrak{M} \models T'$ if and only if $\mathfrak{M} \models \neg C$. In particular $T$ and $T'$ are both finitely axiomatizable.
4. (Infinity) The $L$-structures with infinite domain are exactly the models of $\Gamma_\infty$, and $\Gamma_\infty$ is not finitely axiomatizable.
5. (Well-orders cannot be expressed) Let the relation symbol $\dot{<}$ belong to $L$. For an $L$-structure $\mathfrak{M} = (D, I)$ let $R_{\mathfrak{M}} = \{(a, b) \in D \times D : \langle a, b \rangle \in \dot{<}^{\mathfrak{M}}\}$. There is no $L$-theory $T$ such that for every $L$-structure $\mathfrak{M}$, $\mathfrak{M} \models T$ if and only if $R_{\mathfrak{M}}$ is the strict part of some well-order on $D$.
:::

## 직관

이론은 모형이 되는 구조를 골라냅니다. 문장을 많이 쓸수록 모형은 줄어듭니다. 문장을 무한히 많이 써야만 골라낼 수 있는 성질이 있는지를 묻는 것이 이 항목입니다.

콤팩트성이 답을 정리해 줍니다. 유한 개로 충분하다면, 남이 준 전혀 다른 유한 개의 문장을 찾을 필요 없이 지금 가진 문장 가운데 유한 개만 남겨도 됩니다. 그래서 유한 개로는 안 된다는 것을 보이려면 유한 부분집합만 살펴보면 됩니다. $\Gamma_\infty$의 유한 부분집합은 "원소가 적어도 몇 개"까지만 말하므로 충분히 큰 유한 구조도 모형으로 갖습니다.

(3)은 어떤 성질과 그 반대를 둘 다 문장의 집합으로 말할 수 있으면 사실은 문장 하나로 말할 수 있다는 것입니다.

(5)에서는 한없이 작아지는 원소의 열이 없다는 것을 1차 논리의 문장으로는 막을 수 없다는 점을 씁니다. 유한한 길이의 내려가는 열은 $\mathbb{N}$에도 얼마든지 긴 것이 있기 때문입니다.

## 증명

:::idea
(1)은 유한 개의 문장을 연언 하나로 묶어 콤팩트성의 귀결의 꼴을 한 번 쓴다. (2)는 (1)에서 나온다. (3)은 $T \cup T'$에 모형이 없다는 것에 콤팩트성을 쓴다. (5)는 매개 상수 $\mathfrak{a}_1, \mathfrak{a}_2, \dots$로 끝없이 내려가는 열을 만드는 문장들을 더한다.
:::

:::hint
$S = \{B_1, \dots, B_k\}$와 문장 $\bigwedge_{i=1}^{k} B_i$는 같은 모형을 갖는다.
:::

:::hint
(3)에서 $T \cup T'$의 유한 부분집합 가운데 모형이 없는 것을 잡고, 그 가운데 $T$에서 온 문장만 모아 보라.
:::

:::hint
(5)에서 문장 $\mathfrak{a}_{n+1} \mathrel{\dot{<}} \mathfrak{a}_n$을 유한 개만 쓸 때 $\mathbb{N}$의 어떤 원소들을 $\mathfrak{a}_n$의 값으로 줄 수 있는가?
:::

:::proof
유한 연언의 만족([[formula-with-parameters|원소를 넣은 논리식]]의 (8))을 $n = 0$에 쓰면, 문장 $B_1, \dots, B_k$에서 $\bigwedge_{i=1}^{k} B_i$는 문장이고 $\{B_1, \dots, B_k\}$와 같은 모형을 갖는다($k = 0$이면 $\top$과 $\emptyset$이고 모든 구조가 모형이다).

**(1)** $S = \{B_1, \dots, B_k\}$로 늘어놓고 $C = \bigwedge_{i=1}^{k} B_i$로 두자. $T$의 모든 모형은 $S$의 모형이므로 $C$가 참이고, 따라서 $T \models C$이다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 $T_0 \models C$인 유한 부분집합 $T_0 \subseteq T$가 있다. $T_0$의 모형은 모두 $C$의 모형이고 따라서 $S$의 모형이다.

**(2)** (가)에서 (나). $S$가 $T$와 같은 모형을 갖는 유한한 $L$-이론이라 하자. $T$의 모형은 모두 $S$의 모형이므로 $S$의 모든 원소는 $T$의 귀결이고, (1)의 $T_0$을 잡을 수 있다. $T$의 모형은 $T_0 \subseteq T$이므로 $T_0$의 모형이다. $T_0$의 모형은 $S$의 모형이고, 따라서 $T$의 모형이다.

(나)에서 (다). $T$와 같은 모형을 갖는 유한 부분집합의 원소를 늘어놓아 그 유한 연언을 $C$로 두면 된다. (다)에서 (가)는 $\{C\}$가 유한한 $L$-이론이라는 것이다. 끝 문장은 (나)가 성립하지 않는다는 것이다.

**(3)** $T \cup T'$의 모형인 $L$-구조는 없으므로 $T \cup T'$은 만족 불가능하다. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (1)에 의해 만족가능은 어휘에 기대지 않으므로, 매개 상수와 원소가 있는 콤팩트성의 (2)에 의해 $T \cup T'$의 유한 부분집합 $\Delta$로서 만족 불가능한 것이 있다. $\Delta \cap T$의 원소를 늘어놓아 그 유한 연언을 $C$라 하자.

$\mathfrak{M} \models T$이면 $\mathfrak{M} \models C$이다. 거꾸로 $\mathfrak{M} \models C$라 하자. $\mathfrak{M}$이 $T$의 모형이 아니면 가정에 의해 $\mathfrak{M} \models T'$이고, $\Delta \subseteq (\Delta \cap T) \cup T'$이므로 $\mathfrak{M} \models \Delta$가 되어 모순이다. 따라서 $\mathfrak{M} \models T$이다. $\mathfrak{M} \models T'$인 것은 가정에 의해 정확히 $\mathfrak{M} \models T$가 아닐 때이고, 앞의 것에 의해 정확히 $\mathfrak{M} \not\models C$일 때, 곧 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models \neg C$일 때이다.

**(4)** 앞부분은 [[sentences-about-size|크기를 말하는 문장]]의 (8)이다. $\Gamma_\infty$를 유한 개의 문장으로 말할 수 있으면 (2)의 (다)에 의해 $\Gamma_\infty$와 $\{C\}$가 같은 모형을 갖는 $L$-문장 $C$가 있고, 그러면 모든 $L$-구조 $\mathfrak{M}$에서 $\mathfrak{M} \models C$인 것은 정확히 $\mathfrak{M}$의 정의역이 무한집합일 때이다. 이것은 [[finiteness-is-not-first-order|유한은 1차 논리로 말할 수 없다]]의 (4)와 모순이다.

**(5)** 그런 $T$가 있다고 하자. $L(\mathfrak{a})$-문장의 집합
$$
\Gamma = T \cup \{\mathfrak{a}_{n+1} \mathrel{\dot{<}} \mathfrak{a}_n : n \in \mathbb{N}\}
$$
의 유한 부분집합 $\Delta$를 잡자. [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (7)에 의해, $m \ge N$인 모든 $m$에서 $\mathfrak{a}_m$이 $\Delta$의 어느 원소에도 나오지 않는 자연수 $N$이 있다. 정의역이 $\mathbb{N}$인 $\{\dot{<}\}$-구조로서 $\dot{<}$의 해석이 $\{\langle a, b \rangle : a, b \in \mathbb{N},\ a < b\}$인 것을 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)에 의해 $L$-구조 $\mathfrak{M}$으로 확장하고, $\mathfrak{M}$을 $n \le N$이면 $\mathfrak{a}_n$의 해석이 $N + 1 - n$, $n > N$이면 $1$인 $L(\mathfrak{a})$-구조 $\mathfrak{M}^+$로 확장하자. $R_{\mathfrak{M}}$은 $\mathbb{N}$의 보통의 순서 $\le$의 엄격한 부분이고, $\le$는 [[well-ordered-set|정렬집합]]의 (7)의 (i)에 의해 정렬 순서이므로 $\mathfrak{M} \models T$이다. 그래서 구조의 축소와 확장의 (2)의 (iii)에 의해 $\mathfrak{M}^+ \models T$이다. $\Delta$의 원소 가운데 $\mathfrak{a}_{n+1} \mathrel{\dot{<}} \mathfrak{a}_n$은 $n + 1 < N$인 것뿐이고, 이때 두 해석은 $N - n$과 $N + 1 - n$이므로 이 문장은 $\mathfrak{M}^+$에서 참이다. 따라서 $\mathfrak{M}^+ \models \Delta$이다.

매개 상수와 원소가 있는 콤팩트성의 (2)에 의해 $\Gamma$의 모형인 $L(\mathfrak{a})$-구조 $\mathfrak{M}'$이 있다. 그 정의역을 $D$, $\mathfrak{M}'|_L$을 $\mathfrak{M}''$이라 하자. $\mathfrak{M}'' \models T$이므로 $R_{\mathfrak{M}''}$은 $D$ 위의 어떤 정렬 순서의 엄격한 부분이다. $E = \{\mathfrak{a}_n^{\mathfrak{M}'} : n \in \mathbb{N}\}$은 $D$의 공집합이 아닌 부분집합이므로, 정렬집합의 (2)의 (나)에 의해 $m \in E$로서 $(x, m) \in R_{\mathfrak{M}''}$인 $x \in E$가 없는 것이 있다. $m = \mathfrak{a}_n^{\mathfrak{M}'}$인 $n$을 잡으면, $\mathfrak{M}' \models \mathfrak{a}_{n+1} \mathrel{\dot{<}} \mathfrak{a}_n$이므로 $x = \mathfrak{a}_{n+1}^{\mathfrak{M}'}$이 $(x, m) \in R_{\mathfrak{M}''}$인 $E$의 원소이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[무한히 많은 이름이 서로 다른 원소를 가리킨다는 이론]
상수 기호 $c_1, c_2, \dots$가 무한히 많은 언어 $L = \{c_n : n \in \mathbb{N}\}$에서, 이름이 서로 다른 원소를 가리킨다는 이론
$$
T = \{\neg\, c_i \doteq c_j : i, j \in \mathbb{N},\ i < j\}
$$
을 봅시다. $T$의 유한 부분집합 $T_0$에 나오는 상수 기호의 번호가 모두 $N$ 이하라 하면, 정의역이 $\{1, \dots, N + 1\}$이고 $n \le N$이면 $c_n$을 $n$으로, $n > N$이면 $N + 1$로 해석한 구조는 $T_0$의 모형입니다. 그런데 $c_{N+1}$과 $c_{N+2}$의 해석이 같으므로 $T$의 모형은 아닙니다. (2)의 끝 문장에 의해 $T$를 유한 개의 문장으로 말할 수 없습니다.
:::

:::counterexample[원소가 무한히 많지만 유한 개의 문장으로 말할 수 있는 이론]
이론이 무한집합이라고 해서 유한 개의 문장으로 말할 수 없는 것은 아닙니다. 크기를 말하는 문장으로 만든
$$
T = \{\neg A_{\ge n} : n \in \mathbb{N},\ n \ge 2\}
$$
는 무한집합입니다. $\neg A_{\ge 2}$가 참인 구조의 정의역은 원소가 하나뿐이므로 나머지 문장도 모두 참입니다. 그래서 $T$는 $\{\neg A_{\ge 2}\}$와 같은 모형을 갖습니다.
:::

:::counterexample[한쪽만 문장의 집합으로 말할 수 있어서 (3)을 쓸 수 없는 경우]
정의역이 무한한 구조는 $\Gamma_\infty$의 모형으로 골라낼 수 있습니다. 정의역이 유한한 구조를 골라내는 이론 $T'$도 있다면 (3)에 의해 $\Gamma_\infty$를 문장 하나로 말할 수 있게 되어 (4)와 모순입니다. 그래서 그런 $T'$은 없습니다. [[finiteness-is-not-first-order|유한은 1차 논리로 말할 수 없다]]의 (3)이 말하는 것과 같습니다.
:::

## 확인 질문

:::check[$T$의 모든 원소가 $T'$의 귀결이고 $T'$의 모든 원소가 $T$의 귀결이면 두 이론은 같은 모형을 갖는가?]
그렇습니다. $T'$의 모형에서는 $T$의 모든 원소가 참이고, $T$의 모형에서는 $T'$의 모든 원소가 참입니다. 거꾸로 같은 모형을 가지면 서로의 원소가 서로의 귀결입니다.
:::

:::check[(5)는 정렬 순서를 준 구조가 $\dot{<}$에 관한 어떤 이론의 모형도 되지 않는다는 뜻인가?]
아닙니다. 정렬 순서의 엄격한 부분은 비반사적이고 추이적이므로, 그것을 말하는 문장들을 비롯해 많은 문장이 그런 구조에서 참입니다. (5)는 그런 문장을 아무리 많이 모아도 정렬 순서가 아닌 구조가 모형에 섞여 들어오거나, 정렬 순서인 어떤 구조가 빠진다는 뜻입니다.
:::

:::check[만족 불가능한 이론은 유한 개의 문장으로 말할 수 있는가?]
그렇습니다. $T$가 만족 불가능하면 모형이 없고, $\{\bot\}$도 모형이 없으므로 둘은 같은 모형을 갖습니다. (2)에 의해 $T$의 유한 부분집합 가운데에도 모형이 없는 것이 있습니다.
:::
