---
title: 조건문만 쓰는 직관주의 논리
title_en: The Implicational Fragment of Intuitionistic Logic
aliases: [함의 조각, 조건문만 쓰는 논리식, 순수한 항과 직관주의 논리, implicational fragment, positive implicational logic, conservativity over the implicational fragment]
kind: theorem
field: logic-foundations
msc: ["03B20", "03B40"]
level: undergrad
summary: "명제 변수와 조건문만으로 된 논리식에서는 직관주의로 도출된다는 것, 상수 없는 람다 항이 있다는 것, 모든 크립키 모형에서 귀결이라는 것이 모두 같다. 그래서 도출을 찾는 문제가 닫힌 정규형을 찾는 문제가 되고, 퍼스의 법칙은 조건문만으로 적은 항진식이면서 그 유형의 닫힌 순수한 항이 없는 예가 된다."
requires: [curry-howard-correspondence, simply-typed-lambda-terms, generation-and-substitution-for-typing, strong-normalization-of-simple-types, closed-normal-forms-of-simple-types, beta-normal-form, lambda-term, named-abstraction, intuitionistic-natural-deduction, classical-principles-over-intuitionistic-logic, disjunction-property-of-intuitionistic-logic, derivability-and-consistency, kripke-model, soundness-for-kripke-models, finite-kripke-completeness, reduction-of-proof-terms, propositional-formula, unique-readability-of-propositional-formulas, string-of-symbols, partial-order, power-set, set-operations, finite-set, subset-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.2절 Connections to propositional logic, p.54–55; 6.5절 The Curry-Howard Isomorphism, p.60–61; 6.11절의 Exercise 32, p.70"
    checked: original
    note: "출처는 유형 몇 개에 대해 닫힌 항이 있는지를 묻고 화살표를 조건문으로 읽어 항진식인지와 견준 뒤, 맞는 논리가 직관주의 논리라고 적는다. 퍼스의 법칙이 고전 논리에서는 타당하고 직관주의 논리에서는 그렇지 않다는 것은 Exercise 32 의 글에 있다."
  - ref: open-logic-project-text
    loc: "Lindenbaum's Lemma 절, content/intuitionistic-logic/soundness-completeness/lindenbaum.tex:34–48; The Canonical Model 절, content/intuitionistic-logic/soundness-completeness/canonical-model.tex:13–57; The Truth Lemma 절의 조건문의 경우, content/intuitionistic-logic/soundness-completeness/truth-lemma.tex:48–68"
    checked: original
    note: "출처는 연결사를 모두 쓰는 논리에서 prime 인 집합을 자연수의 유한열에 붙인 모형으로 완전성을 증명한다. 이 항목은 조건문만 쓰는 논리식에서 닫힌 집합 자신을 세계로 삼는다. 논리합이 없어 논리합에 관한 조건이 필요하지 않고, 논리식을 늘어놓는 일도 필요하지 않다. 조건문의 경우를 다루는 길은 출처와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{Frm}$, 명제 변수와 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, "나온다"는 [[string-of-symbols|기호열]]의 것이다. $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것, $\vdash$는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이다. 유형 맥락과 상수에 유형을 주지 않는 $\Gamma \vdash M : A$는 [[simply-typed-lambda-terms|단순 유형]]의 것이고, 가정의 집합 $\operatorname{As}(\Gamma)$는 [[curry-howard-correspondence|커리–하워드 대응]]의 것이다. 크립키 모형, 세계, $\Vdash$는 [[kripke-model|크립키 모형]]의 것이고, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것이다. $M$, $N$은 [[lambda-term|람다 항]]이고 $\Gamma$는 유형 맥락이다. $\Gamma \vdash M : A$인 $M$은 순수한 항이다.

**조건문만 쓰는 논리식.** 기호 $\bot$, $\neg$, $\land$, $\lor$가 하나도 나오지 않는 논리식을 **조건문만 쓰는 논리식**(implicational formula)이라 하고, 그 전체의 집합을 $\mathrm{Frm}_{\to}$로 쓴다. 아래에서 $A$, $B$, $C$는 $\mathrm{Frm}_{\to}$의 원소이고 $\Delta$, $\Delta'$은 $\mathrm{Frm}_{\to}$의 부분집합(유한집합이 아니어도 된다)이다.

**순수한 항으로 도출된다.** $\operatorname{As}(\Gamma) \subseteq \Delta$이고 $\Gamma \vdash M : A$인 유형 맥락 $\Gamma$와 항 $M$이 있을 때 $\Delta \vdash_{\to} A$로 쓰고, 없을 때 $\Delta \nvdash_{\to} A$로 쓴다. $\Delta \vdash_{\to} B$인 모든 $B \in \mathrm{Frm}_{\to}$가 $\Delta$의 원소일 때 $\Delta$가 **순수한 항에 대해 닫혀 있다**고 한다.

**조건문의 모형.** 순수한 항에 대해 닫힌 $\Delta$ 전체의 집합을 $W_{\to}$라 하고, 모든 명제 변수 $p$에서 $V_{\to}(p) = \{\Delta \in W_{\to} : p \in \Delta\}$로 두어
$$\mathcal{K}_{\to} = (W_{\to}, \subseteq, V_{\to})$$
라 한다.

다음이 성립한다.

1. (꼴) 명제 변수는 $\mathrm{Frm}_{\to}$의 원소이다. $E$, $F$가 논리식일 때, $(E \to F) \in \mathrm{Frm}_{\to}$인 것은 정확히 $E$와 $F$가 모두 $\mathrm{Frm}_{\to}$의 원소일 때이다. $\mathrm{Frm}_{\to}$의 모든 원소는 명제 변수이거나 $B$, $C \in \mathrm{Frm}_{\to}$인 $(B \to C)$이다.
2. (순수한 항으로 하는 도출)
   - (i) $A \in \Delta$이면 $\Delta \vdash_{\to} A$이다. $\Delta \subseteq \Delta'$이고 $\Delta \vdash_{\to} A$이면 $\Delta' \vdash_{\to} A$이다.
   - (ii) $\Delta \vdash_{\to} (B \to C)$이고 $\Delta \vdash_{\to} B$이면 $\Delta \vdash_{\to} C$이다.
   - (iii) $\Delta \cup \{B\} \vdash_{\to} C$인 것은 정확히 $\Delta \vdash_{\to} (B \to C)$일 때이다.
   - (iv) $\Delta$에서 순수한 항으로 도출되는 $\mathrm{Frm}_{\to}$의 원소 전체의 집합을 $\Delta^+$라 하면, $\Delta^+$는 $\Delta$를 포함하고 순수한 항에 대해 닫혀 있다.
   - (v) $\operatorname{As}(\Gamma) \subseteq \mathrm{Frm}_{\to}$일 때, $\operatorname{As}(\Gamma) \vdash_{\to} A$인 것은 정확히 $\Gamma \vdash M : A$인 항 $M$이 있을 때이고, 또 정확히 $\Gamma \vdash N : A$인 베타 정규형 $N$이 있을 때이다.
3. (조건문의 모형에서의 참) $\mathcal{K}_{\to}$는 크립키 모형이고, 모든 $\Delta \in W_{\to}$와 모든 $B \in \mathrm{Frm}_{\to}$에서 $\mathcal{K}_{\to}, \Delta \Vdash B$인 것은 정확히 $B \in \Delta$일 때이다.
4. (세 가지가 같다) $\Delta \subseteq \mathrm{Frm}_{\to}$이고 $A \in \mathrm{Frm}_{\to}$이면 다음 셋은 서로 동치이다.
   - (a) $\Delta \vdash_{\mathrm i} A$
   - (b) $\Delta \vdash_{\to} A$
   - (c) $\Delta \Vdash A$
5. (닫힌 정규형으로 판정하기) $A \in \mathrm{Frm}_{\to}$일 때, $\vdash_{\mathrm i} A$인 것은 정확히 $\varepsilon \vdash N : A$인 베타 정규형 $N$이 있을 때이다.
6. (퍼스의 법칙) $p$, $q$가 서로 다른 명제 변수이고 $P = ((p \to q) \to p) \to p$이면, $P \in \mathrm{Frm}_{\to}$이고 $\vdash P$이지만 $\nvdash_{\mathrm i} P$이며, $\varepsilon \vdash M : P$인 항 $M$은 없다.
:::

:::english
Here $M$, $N$ are lambda terms and $\Gamma$ is a typing context. A term $M$ with $\Gamma \vdash M : A$ is pure.

**Implicational formulas.** A formula in which none of the symbols $\bot$, $\neg$, $\land$, $\lor$ occurs is called an **implicational formula**, and the set of all of them is written $\mathrm{Frm}_{\to}$. Below, $A$, $B$, $C$ are elements of $\mathrm{Frm}_{\to}$ and $\Delta$, $\Delta'$ are subsets of $\mathrm{Frm}_{\to}$, not necessarily finite.

**Derivability by pure terms.** We write $\Delta \vdash_{\to} A$ if there are a typing context $\Gamma$ and a term $M$ with $\operatorname{As}(\Gamma) \subseteq \Delta$ and $\Gamma \vdash M : A$, and $\Delta \nvdash_{\to} A$ if there are none. The set $\Delta$ is **closed under pure terms** if every $B \in \mathrm{Frm}_{\to}$ with $\Delta \vdash_{\to} B$ is an element of $\Delta$.

**The implicational model.** Let $W_{\to}$ be the set of all $\Delta$ closed under pure terms, put $V_{\to}(p) = \{\Delta \in W_{\to} : p \in \Delta\}$ for every propositional variable $p$, and
$$\mathcal{K}_{\to} = (W_{\to}, \subseteq, V_{\to}).$$

The following hold.

1. (Shape) Propositional variables are elements of $\mathrm{Frm}_{\to}$. For formulas $E$, $F$, we have $(E \to F) \in \mathrm{Frm}_{\to}$ if and only if both $E$ and $F$ are elements of $\mathrm{Frm}_{\to}$. Every element of $\mathrm{Frm}_{\to}$ is a propositional variable or $(B \to C)$ with $B$, $C \in \mathrm{Frm}_{\to}$.
2. (Derivations by pure terms)
   - (i) If $A \in \Delta$, then $\Delta \vdash_{\to} A$. If $\Delta \subseteq \Delta'$ and $\Delta \vdash_{\to} A$, then $\Delta' \vdash_{\to} A$.
   - (ii) If $\Delta \vdash_{\to} (B \to C)$ and $\Delta \vdash_{\to} B$, then $\Delta \vdash_{\to} C$.
   - (iii) $\Delta \cup \{B\} \vdash_{\to} C$ if and only if $\Delta \vdash_{\to} (B \to C)$.
   - (iv) Let $\Delta^+$ be the set of all elements of $\mathrm{Frm}_{\to}$ derivable from $\Delta$ by pure terms. Then $\Delta^+$ contains $\Delta$ and is closed under pure terms.
   - (v) If $\operatorname{As}(\Gamma) \subseteq \mathrm{Frm}_{\to}$, then $\operatorname{As}(\Gamma) \vdash_{\to} A$ if and only if $\Gamma \vdash M : A$ for some term $M$, and also if and only if $\Gamma \vdash N : A$ for some beta normal form $N$.
3. (Truth in the implicational model) $\mathcal{K}_{\to}$ is a Kripke model, and for all $\Delta \in W_{\to}$ and all $B \in \mathrm{Frm}_{\to}$ we have $\mathcal{K}_{\to}, \Delta \Vdash B$ if and only if $B \in \Delta$.
4. (Three equivalent notions) If $\Delta \subseteq \mathrm{Frm}_{\to}$ and $A \in \mathrm{Frm}_{\to}$, then the following three are equivalent.
   - (a) $\Delta \vdash_{\mathrm i} A$
   - (b) $\Delta \vdash_{\to} A$
   - (c) $\Delta \Vdash A$
5. (Deciding by closed normal forms) For $A \in \mathrm{Frm}_{\to}$, we have $\vdash_{\mathrm i} A$ if and only if $\varepsilon \vdash N : A$ for some beta normal form $N$.
6. (Peirce's law) If $p$, $q$ are distinct propositional variables and $P = ((p \to q) \to p) \to p$, then $P \in \mathrm{Frm}_{\to}$ and $\vdash P$, but $\nvdash_{\mathrm i} P$, and there is no term $M$ with $\varepsilon \vdash M : P$.
:::

## 직관

커리–하워드 대응은 직관주의의 도출 전체를 상수가 있는 항으로 옮겼습니다. 그러면 상수가 없는 항, 곧 네 유형 규칙만으로 유형을 갖는 원래의 람다 항은 어떤 논리일까요? 조건문을 넣고 빼는 규칙만 쓰는 논리입니다. 그런데 여기서 물음이 하나 생깁니다. 가정과 결론에 조건문만 나와도, 중간에서 논리곱이나 거짓 상수를 거치면 더 많은 것이 도출될 수도 있지 않을까요? (4)는 그렇지 않다고 답합니다. 조건문만 쓰는 논리식에 대해서는 다른 연결사를 거쳐도 새로 얻는 것이 없습니다.

여행에 비유하면, 출발지와 목적지가 모두 섬 안에 있을 때 바다를 건너 돌아가는 길이 있다면 섬 안의 길도 있다는 말입니다. 돌아가는 길을 하나하나 펴서 섬 안의 길로 바꾸는 증명도 생각할 수 있지만, 앞 단원의 축약만으로는 길이 다 펴진다는 것을 보이지 않았습니다. 여기서는 모형을 씁니다. 섬 안의 길이 없으면 반례 모형을 만들고, 반례 모형이 있으면 건전성에 의해 바다를 건너는 길도 없습니다.

모형을 만드는 일은 앞 항목의 유한 완전성보다 쉽습니다. 논리합이 없으므로 "둘 가운데 하나가 들어 있다"는 조건을 맞출 필요가 없고, 순수한 항으로 도출되는 것을 모두 더한 집합이 그대로 세계가 됩니다. 어느 하나를 고르는 일이 없어서, 가정이 무한히 많아도 같은 증명이 됩니다.

(5)는 강정규화가 논리에 주는 몫입니다. 도출이 있으면 정규형인 항이 있으므로, 정규형을 모두 살펴 없다는 것을 확인하면 도출되지 않는다는 증명이 됩니다. 이 말은 조건문만 쓰는 논리식에 대한 것입니다. 증명 항 전체에서는 상수가 머리에 오는 베타 정규형이 있어서, 베타 정규형이라는 것만으로는 이렇게 좁혀지지 않습니다.

## 증명

:::idea
(b)에서 (a)로, (a)에서 (c)로 가는 것은 커리–하워드 대응과 건전성이다. (c)에서 (b)로는 $\mathcal{K}_{\to}$의 세계 $\Delta^+$를 본다. 거기서 $\Delta$가 참이므로 $A$도 참이고, (3)에 의해 $A \in \Delta^+$이다.
:::

:::hint
(2)의 (iv)에서는 $\operatorname{As}(\Gamma) \subseteq \Delta^+$인 맥락을 한 번에 $\Delta$로 옮기려 하지 말고, 맥락의 맨 앞 유형을 추상화로 묶어 길이를 하나 줄인다.
:::

:::hint
(3)에서 $(B \to C) \notin \Delta$이면 $(\Delta \cup \{B\})^+$가 $B$를 갖고 $C$를 갖지 않는 위의 세계이다.
:::

:::proof
커리–하워드 대응의 진술을 "대응의 (1)", 단순 유형의 진술을 "유형의 (1)", 크립키 모형의 진술을 "모형의 (1)"처럼 인용한다.

**(1)** 명제 변수 $p_n$은 기호 $p_n$ 하나로 된 기호열이다. $(E \to F)$는 기호열 $\langle {\to} \rangle \frown E \frown F$이므로, 기호열의 (6)에 의해 $\bot$, $\neg$, $\land$, $\lor$가 여기에 나오는 것은 정확히 $E$나 $F$에 나올 때이다. 셋째 문장에서, 명제 논리식의 (3)에 의해 논리식의 첫째 기호는 $\bot$, 명제 변수, $\neg$, 두 자리 연결사 가운데 하나이다. $\mathrm{Frm}_{\to}$의 원소이면 첫째 기호는 명제 변수이거나 $\to$이고, 앞의 경우 논리식은 명제 변수이며 뒤의 경우 $(E \to F)$ 꼴이다. 둘째 문장을 쓴다.

**(2)** 먼저 두 가지를 적어 둔다.

> (가) $\operatorname{As}(\Gamma) \subseteq \operatorname{As}(\Gamma')$이고 $\Gamma \vdash M : A$이면 $\Gamma' \vdash M' : A$인 항 $M'$이 있다.

대응의 (1)의 (iii)을 모든 값이 공집합인 상수의 유형 배정에서 쓴 것이다.

> (나) $\Gamma$와 $\Gamma'$이 유형 맥락이면 $\operatorname{As}(\Gamma \frown \Gamma') = \operatorname{As}(\Gamma) \cup \operatorname{As}(\Gamma')$이다.

$\operatorname{As}$는 기호열에 나오는 기호 전체의 집합이므로 기호열의 (6)이다.

(i) $A \in \Delta$이면 $\Gamma = \langle A \rangle$에서 $\operatorname{As}(\Gamma) = \{A\} \subseteq \Delta$이고 $\Gamma \vdash v_0 : A$이다. 둘째 문장은 정의에서 나온다.

(ii) $\operatorname{As}(\Gamma)$, $\operatorname{As}(\Gamma') \subseteq \Delta$이고 $\Gamma \vdash M : B \to C$, $\Gamma' \vdash N : B$라 하자. $\Gamma'' = \Gamma \frown \Gamma'$으로 두면 (나)에 의해 $\operatorname{As}(\Gamma'') \subseteq \Delta$이고, (가)에 의해 $\Gamma'' \vdash M' : B \to C$, $\Gamma'' \vdash N' : B$인 $M'$, $N'$이 있다. $\Gamma'' \vdash M'N' : C$이다.

(iii) $\Delta \cup \{B\} \vdash_{\to} C$라 하자. $\operatorname{As}(\Gamma) \subseteq \Delta \cup \{B\}$이고 $\Gamma \vdash M : C$인 $\Gamma$, $M$이 있다. 대응의 (1)의 (ii)에 의해 $\operatorname{As}(\Gamma)$는 유한집합이고, 그 부분집합 $\operatorname{As}(\Gamma) - \{B\}$도 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]), 다시 그 (ii)에 의해 $\operatorname{As}(\Gamma') = \operatorname{As}(\Gamma) - \{B\}$인 $\Gamma'$이 있다. $\operatorname{As}(\Gamma') \subseteq \Delta$이고, 대응의 (1)의 (i)에 의해
$$
\operatorname{As}(\Gamma) \subseteq \operatorname{As}(\Gamma') \cup \{B\} = \operatorname{As}(B \cdot \Gamma')
$$
이다. (가)에 의해 $B \cdot \Gamma' \vdash M' : C$인 $M'$이 있고 $\Gamma' \vdash \lambda M' : B \to C$이다. $B$가 $\Gamma$에 여러 번 나오거나 한 번도 나오지 않아도 이 논증은 그대로이다. 거꾸로 $\Delta \vdash_{\to} (B \to C)$이면 (i)에 의해 $\Delta \cup \{B\}$에서 $(B \to C)$와 $B$가 도출되므로 (ii)를 쓴다.

(iv) (i)에 의해 $\Delta \subseteq \Delta^+$이다. 닫혀 있다는 것은 $k \ge 0$에 대한 다음 주장에서 나온다.

> ($Q_k$) 모든 $B \in \mathrm{Frm}_{\to}$에서, $\operatorname{len}(\Gamma) = k$, $\operatorname{As}(\Gamma) \subseteq \Delta^+$, $\Gamma \vdash M : B$이면 $\Delta \vdash_{\to} B$이다.

[[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 0$이면 $\operatorname{As}(\Gamma) = \emptyset \subseteq \Delta$이다. $Q_k$가 성립하고 $\operatorname{len}(\Gamma) = k + 1$이면 기호열의 (4)에 의해 $\Gamma = C \cdot \Gamma'$이고 $\operatorname{len}(\Gamma') = k$인 $C$, $\Gamma'$이 있다. $C \in \operatorname{As}(\Gamma) \subseteq \Delta^+$이므로 $\Delta \vdash_{\to} C$이고, $\Gamma' \vdash \lambda M : C \to B$이며 (1)에 의해 $(C \to B) \in \mathrm{Frm}_{\to}$이다. $Q_k$에 의해 $\Delta \vdash_{\to} (C \to B)$이고, (ii)에 의해 $\Delta \vdash_{\to} B$이다.

(v) $\operatorname{As}(\Gamma) \vdash_{\to} A$이면 $\operatorname{As}(\Gamma') \subseteq \operatorname{As}(\Gamma)$이고 $\Gamma' \vdash M' : A$인 $\Gamma'$, $M'$이 있으므로 (가)에 의해 $\Gamma \vdash M : A$인 $M$이 있다. 이때 [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (4)에 의해 $M$의 베타 정규형 $N$에서 $\Gamma \vdash N : A$이다. 마지막으로 $\Gamma \vdash N : A$이면 정의에 의해 $\operatorname{As}(\Gamma) \vdash_{\to} A$이다.

**(3)** $W_{\to}$는 $\mathrm{Frm}_{\to}$의 멱집합의 부분집합이고, (2)의 (iv)에 의해 $\emptyset^+ \in W_{\to}$이므로 공집합이 아니다. [[partial-order|부분순서]]의 (6)(iii)에 의해 $(W_{\to}, \subseteq)$는 부분순서집합이다. $\Delta \in V_{\to}(p)$이고 $\Delta \subseteq \Delta'$이면 $p \in \Delta'$이므로 (유지)도 성립한다.

참에 관한 문장을, 논리식 $B$의 성질 "$B \in \mathrm{Frm}_{\to}$이면 모든 $\Delta \in W_{\to}$에서 $\Delta \Vdash B$인 것은 정확히 $B \in \Delta$일 때이다"에 대한 귀납(명제 논리식의 (2))으로 보인다. $\bot$과 $\neg E$, $(E \land F)$, $(E \lor F)$ 꼴의 논리식은 $\mathrm{Frm}_{\to}$의 원소가 아니므로 보일 것이 없다. $B = p_n$이면 모형의 (1)(i)과 $V_{\to}$의 정의이다. $(B \to C) \in \mathrm{Frm}_{\to}$이고 $B$와 $C$가 이 성질을 가진다고 하자. (1)에 의해 $B$, $C \in \mathrm{Frm}_{\to}$이다.

$(B \to C) \in \Delta$라 하자. $\Delta \subseteq \Delta'$이고 $\Delta' \Vdash B$인 $\Delta' \in W_{\to}$에서 귀납 가정에 의해 $B \in \Delta'$이다. $(B \to C) \in \Delta'$이므로 (2)의 (i)과 (ii)에 의해 $\Delta' \vdash_{\to} C$이고, $\Delta'$이 닫혀 있으므로 $C \in \Delta'$이며, 귀납 가정에 의해 $\Delta' \Vdash C$이다. 모형의 (1)(iv)에 의해 $\Delta \Vdash (B \to C)$이다.

$(B \to C) \notin \Delta$라 하자. $\Delta$가 닫혀 있으므로 $\Delta \nvdash_{\to} (B \to C)$이고, (2)의 (iii)에 의해 $\Delta \cup \{B\} \nvdash_{\to} C$이다. $\Delta' = (\Delta \cup \{B\})^+$로 두면 (2)의 (iv)에 의해 $\Delta' \in W_{\to}$이고 $\Delta \subseteq \Delta'$, $B \in \Delta'$이며, $C \notin \Delta'$이다. 귀납 가정에 의해 $\Delta' \Vdash B$이고 $\Delta' \nVdash C$이므로 $\Delta \nVdash (B \to C)$이다.

**(4)** (b)를 가정하면 $\operatorname{As}(\Gamma) \subseteq \Delta$이고 $\Gamma \vdash M : A$인 $\Gamma$, $M$이 있다. 유형의 (3)에 의해 규칙의 상수에 유형을 준 배정에서도 $M$은 유형 $A$를 가지므로, 대응의 (4)의 (iii)에 의해 (a)이다. (a)이면 [[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (2)에 의해 (c)이다. (c)를 가정하자. (2)의 (iv)에 의해 $\Delta^+ \in W_{\to}$이고 $\Delta \subseteq \Delta^+$이므로 (3)에 의해 $\Delta^+ \Vdash \Delta$이다. 따라서 $\Delta^+ \Vdash A$이고, (3)에 의해 $A \in \Delta^+$, 곧 (b)이다.

**(5)** (4)를 $\Delta = \emptyset$에서, (2)의 (v)를 $\Gamma = \varepsilon$에서 쓴다.

**(6)** (1)에 의해 $P \in \mathrm{Frm}_{\to}$이다. $P$는 퍼스의 법칙의 꼴 전체의 집합 $\mathrm{PL}$의 원소이므로 $\mathrm{PL} \vdash_{\mathrm i} P$이고, [[classical-principles-over-intuitionistic-logic|배중률, 이중부정 제거, 퍼스의 법칙]]의 (2)에 의해 $\vdash P$이다. [[disjunction-property-of-intuitionistic-logic|논리합 성질]]의 (2)(iv)에 의해 $\nvdash_{\mathrm i} P$이다. $\varepsilon \vdash M : P$인 $M$이 있으면 $\emptyset \vdash_{\to} P$이고 (4)에 의해 $\vdash_{\mathrm i} P$가 되어 어긋난다.
:::

:::remark[유한한 가정과 유한한 모형]
$\Delta$가 유한집합이면 [[finite-kripke-completeness|유한 완전성]]의 (3)에 의해, (c)의 "모든 크립키 모형"을 "모든 유한한 크립키 모형"으로 바꾸어도 (a), (b)와 같습니다. $p_m$이 참이고 $p_n$이 참이 아닌 세계가 있는 모형을 보면 $m \ne n$일 때 $\{p_m\} \nvdash_{\mathrm i} p_n$이므로, 세계 $\{p_n\}^+$는 $n$마다 다릅니다. 그래서 $\mathcal{K}_{\to}$는 유한한 모형이 아니지만, 하나의 모형이 도출되지 않는 모든 경우의 반례를 함께 갖고 있습니다. $\Delta \nvdash_{\mathrm i} A$이면 세계 $\Delta^+$에서 $\Delta$가 참이고 $A$가 참이 아닙니다.
:::

## 예시와 반례

:::example[논리곱을 거친 증명과 거치지 않은 증명]
$p \to p$의 증명 항 $\lambda(\mathsf{pr}_1(\mathsf{pair}\,v_0\,v_0))$은 $(p \land p)$를 거칩니다. (4)는 이런 항이 있으면 순수한 항도 있다는 것이고, 여기서는 [[reduction-of-proof-terms|증명 항의 축약]]의 델타 축약 한 걸음으로 순수한 항 $\lambda v_0 = \mathsf{I}$를 얻습니다. (4)의 증명은 이런 축약을 쓰지 않으므로, 주어진 증명 항을 순수한 항으로 바꾸는 방법까지 알려 주지는 않습니다.
:::

:::example[닫힌 정규형이 없다는 것으로 보이기]
$p$, $q$, $r$이 서로 다른 명제 변수일 때
$$
\begin{aligned}
A = {} &((p \to q) \to r) \\
&\to (p \to r) \to r
\end{aligned}
$$
은 항진식입니다. $p$가 참이면 둘째 가정에서, 거짓이면 $p \to q$가 참이어서 첫째 가정에서 $r$이 참이 됩니다. 그러나 $\nvdash_{\mathrm i} A$입니다. (5)에 의해 닫힌 정규형이 없다는 것을 보이면 됩니다.

[[closed-normal-forms-of-simple-types|닫힌 정규형]]의 (2)를 거듭 씁니다. 추상화가 아닌 정규형의 유형은 머리에 있는 변수의 유형에서 앞의 인수를 떼어 낸 것입니다. 맥락의 유형이 $(p \to q) \to r$, $p \to r$, $p$뿐이면, 유형 $q$인 정규형과 $p \to q$인 추상화가 아닌 정규형은 없습니다. $q$나 $p \to q$로 끝나는 유형이 없기 때문입니다. 유형 $p \to q$인 추상화의 본체는 맥락에 $p$를 더한 자리에서 유형 $q$를 가져야 하므로 역시 없습니다. 맥락이 $\langle p \to r,\ (p \to q) \to r \rangle$이면 유형 $p$인 정규형도 없습니다. 그래서 유형 $r$인 정규형은 머리가 될 두 변수 가운데 어느 것도 쓸 수 없습니다.

$A$의 닫힌 정규형은 추상화이고, 그 본체도 추상화입니다. 본체가 추상화가 아니면 유형 $(p \to r) \to r$이 변수의 유형 $(p \to q) \to r$에서 앞의 인수를 떼어 낸 것이어야 하는데, $q \ne r$이므로 그렇지 않습니다. 따라서 $A$의 닫힌 정규형이 있으면 방금 없다고 한 유형 $r$인 정규형이 있어야 합니다.
:::

:::example[같은 논리식의 반례 모형]
앞 예의 $A$를 모형으로도 봅니다. $W = \{0, 1\}$, $0 \preceq 1$, $V(p) = V(r) = \{1\}$이고 나머지 명제 변수에서 $V$의 값이 $\emptyset$인 크립키 모형을 잡습니다. 세계 $1$에서 $p$는 참이고 $q$는 참이 아니므로 $p \to q$는 두 세계 모두에서 참이 아닙니다. 그래서 $(p \to q) \to r$은 세계 $0$에서 참입니다. $p \to r$도 세계 $0$에서 참입니다. 그러나 $0 \nVdash r$이므로 $0 \nVdash A$입니다. (4)에 의해 순수한 항이 없다는 것을 다시 얻습니다.
:::

:::counterexample[거짓 상수가 있으면 순수한 항이 모자란다]
$\bot \to p_1$은 직관주의로 도출되고 증명 항 $\mathsf{abort}$를 갖지만, $\varepsilon \vdash M : \bot \to p_1$인 순수한 항 $M$은 없습니다. $\bot$과 $p_1$은 서로 다르고 둘 다 화살표 유형이 아니므로, 닫힌 정규형의 (4)에 의해 이 유형의 닫힌 베타 정규형이 없고, 강정규화의 (4)에 의해 닫힌 항도 없습니다. 유형 규칙은 $\bot$을 명제 변수처럼 다룹니다. (4)의 $\mathrm{Frm}_{\to}$를 조건문과 거짓 상수로 된 논리식 전체로 넓힐 수 없습니다.
:::

:::counterexample[가정에 다른 연결사가 있으면 (4)를 쓸 수 없다]
결론이 $p_1$이어도 가정이 $(p_1 \land p_2)$이면 $(p_1 \land p_2) \vdash_{\mathrm i} p_1$이지만 $\langle (p_1 \land p_2) \rangle \vdash M : p_1$인 항 $M$은 없습니다. 있다면 $\lambda M$이 유형 $(p_1 \land p_2) \to p_1$을 갖는 닫힌 순수한 항이 되어 닫힌 정규형의 (4)와 강정규화의 (4)에 어긋납니다.
:::

## 확인 질문

:::check[$((p \to q) \to p) \to (p \to q) \to q$는 직관주의로 도출되는가?]
도출됩니다. 순수한 항 $\lambda\lambda(v_0(v_1v_0))$이 이 유형을 갖습니다. 안쪽 맥락에서 $v_0$은 $p \to q$, $v_1$은 $(p \to q) \to p$이므로 $v_1v_0$은 $p$, $v_0(v_1v_0)$은 $q$입니다. (4)의 (b)에서 (a)로 갑니다. 퍼스의 법칙과 첫째 가정이 같지만 $p \to q$를 하나 더 받으면 $p$를 실제로 얻을 수 있습니다.
:::

:::check[$\mathcal{K}_{\to}$에서 다른 모든 세계의 아래에 있는 세계는 무엇이고, 거기서 참인 명제 변수는 무엇인가?]
$\emptyset^+$입니다. $\Delta \in W_{\to}$이면 $\emptyset \subseteq \Delta$이므로 (2)의 (i)에 의해 $\emptyset^+ \subseteq \Delta^+ = \Delta$입니다. 그 원소는 $\vdash_{\mathrm i} B$인 $B \in \mathrm{Frm}_{\to}$ 전체이고, 직관주의 자연연역의 (6)에 의해 명제 변수는 하나도 없습니다. $p_1 \to p_1$은 원소입니다.
:::
