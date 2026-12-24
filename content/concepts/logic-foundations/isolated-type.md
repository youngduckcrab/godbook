---
title: 고립된 타입
title_en: Isolated types
aliases: [타입을 고립시키는 논리식, isolated type, principal type, isolating formula]
kind: definition
field: logic-foundations
msc: ["03C07", "03C15"]
level: undergrad
summary: 논리식 하나가 타입의 모든 논리식을 이론에서 끌어낼 때 그 타입이 고립된다고 한다. 모든 문장을 가르는 이론의 모형은 고립된 타입을 모두 실현한다. 길이를 정해 둘 때 타입이 모두 고립되는 것, 타입이 유한 개인 것, 논리식이 이론에서의 동치를 빼면 유한 개인 것이 서로 같은 조건임을 증명한다.
requires: [type-of-a-tuple, first-order-language, term-and-first-order-formula, structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, formula-with-parameters, theory-and-elementary-equivalence, theories-that-decide-every-sentence, quantifier-elimination, sentences-about-size, finite-set, subset-of-finite-set, number-of-functions, dense-linear-order-without-endpoints, nonstandard-model-of-arithmetic]
sources:
  - ref: zambella-creche-model-theory
    loc: "Countable models 장, The omitting types theorem 절, isolates 의 정의와 뒤의 관찰, countable.tex:18–32; Prime and atomic models 절, 두 열의 고립에 관한 Proposition, countable.tex:202–223; Countable categoricity 절, Proposition prop_ERNS_equivalents, countable.tex:337–358"
    checked: original
    note: "출처는 유한한 모형이 없는 완전한 이론을 정해 두고, 매개변수의 집합 A 위에서 논리식이 타입을 고립시킨다는 말을 정의한다. 이 항목은 매개변수를 두지 않고, 이론이 모든 문장을 가를 것도 요구하지 않는다. 31–32행은 A 위에서 고립된 타입을 A 를 포함하는 모든 모형이 실현한다고 적는다((2)). Proposition prop_ERNS_equivalents 의 1, 2, 3 이 (4)의 (나), (가), (다)이다. 출처는 포화된 모형 안에서 타입이 정하는 집합들로 이것을 증명하고, 이 항목은 콤팩트성과 유한 개의 논리식으로 증명한다. (5)는 202–209행의 Proposition 에서 뒤의 원소를 버리는 방향이다. 25–28행은 고립을 타입의 공간의 고립점으로 읽는다. 이 항목은 타입의 공간에 위상을 주지 않는다."
  - ref: mathlib4-model-theory
    loc: "typesWith, mem_typesWith_iff, Types.lean:65–67, 204–207"
    checked: original
    note: "출처의 typesWith φ 는 φ 를 원소로 갖는 타입 전체의 집합이다. (1)의 (다)는 이 집합이 원소를 p 하나만 갖는다는 것이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어는 [[first-order-language|1차 언어]]의 것이고, 구조와 정의역은 [[structure-for-a-language|L-구조]]의 것이며, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. $\top$은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, 만족가능과 $T \models A$는 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. $n$-논리식과 $\forall x_1 \cdots \forall x_n A$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 이론과 $\operatorname{Th}(\mathfrak{M})$은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이다. $T$에서 동치라는 말은 [[quantifier-elimination|양화사 제거]]의 것이고, 실현, 생략, $T$에서 실현가능, $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$, $n$-타입, $\operatorname{Tp}_n(T)$는 [[type-of-a-tuple|타입]]의 것이다. 유한집합은 [[finite-set|유한집합]]의 것이고, $A_{=1}$은 [[sentences-about-size|크기를 말하는 문장]]의 것이다. 아래에서 $L$은 언어, $T$는 $L$-이론, $n$은 $0$ 이상인 정수이고, 논리식은 $L$-논리식, 구조는 $L$-구조이다.

**고립.** $\Phi$가 $n$-논리식의 집합이고 $A$가 $n$-논리식이라 하자. $\{A\}$가 $T$에서 실현가능하고 모든 $B \in \Phi$에서
$$
T \models \forall x_1 \cdots \forall x_n (A \to B)
$$
이면 $A$가 $T$에서 $\Phi$를 **고립시킨다**(isolate)고 한다. 그런 $n$-논리식 $A$가 있으면 $\Phi$가 $T$에서 **고립된다**(isolated)고 한다. $\Phi$가 $T$의 $n$-타입이면 $\Phi$를 **고립된 타입**이라 한다. $A$가 $\Phi$의 원소일 것은 요구하지 않는다.

다음이 성립한다.

1. (타입을 고립시키는 논리식) $p \in \operatorname{Tp}_n(T)$이고 $A$가 $n$-논리식이면 다음은 서로 동치이다.
   - (가) $A$는 $T$에서 $p$를 고립시킨다.
   - (나) $A \in p$이고, 모든 $n$-논리식 $B$에서 $B \in p$인 것은 정확히 $T \models \forall x_1 \cdots \forall x_n (A \to B)$일 때이다.
   - (다) $\operatorname{Tp}_n(T)$의 원소 가운데 $A$를 원소로 갖는 것은 $p$뿐이고, $p$는 $A$를 원소로 갖는다.
2. (고립된 집합의 실현)
   - (i) $\Phi$가 $T$에서 고립되면 $\Phi$는 $T$에서 실현가능하다. $T$에서 실현가능한 유한집합은 $T$에서 고립된다. 특히 $\emptyset$이 $T$에서 고립되는 것은 정확히 $T$가 만족가능할 때이다.
   - (ii) $T$가 모든 문장을 가르고 $\Phi$가 $T$에서 고립되면 $T$의 모든 모형이 $\Phi$를 실현한다.
3. (가르지 않는 이론) $L = \emptyset$이고 $T = \emptyset$이면, $T$에서 고립되지만 $T$의 어떤 모형이 생략하는 $1$-타입이 있다.
4. (유한 개) $n$을 하나 정했을 때 다음은 서로 동치이다.
   - (가) $\operatorname{Tp}_n(T)$는 유한집합이다.
   - (나) $\operatorname{Tp}_n(T)$의 모든 원소가 $T$에서 고립된다.
   - (다) $n$-논리식의 유한 열 $C_1, \dots, C_k$로서, 모든 $n$-논리식이 $C_1, \dots, C_k$ 가운데 어느 하나와 $T$에서 동치인 것이 있다.
5. (앞부분의 타입) $\mathfrak{M}$이 $T$의 모형이고 $\vec{a}$가 그 정의역의 원소의 길이 $n$인 열, $b$가 그 정의역의 원소라 하자. $(n+1)$-논리식 $E$가 $T$에서 $\operatorname{tp}_{\mathfrak{M}}(\vec{a} \frown \langle b \rangle)$를 고립시키면 $\exists x_{n+1} E$는 $T$에서 $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$를 고립시킨다.
6. (구조의 이론으로 바꾸기) $T$가 모든 문장을 가르고 $\mathfrak{M}$이 $T$의 모형이면 $\operatorname{Tp}_n(T) = \operatorname{Tp}_n(\operatorname{Th}(\mathfrak{M}))$이고, $n$-논리식 $A$가 $T$에서 $\Phi$를 고립시키는 것은 정확히 $\operatorname{Th}(\mathfrak{M})$에서 고립시킬 때이다.
:::

:::english
Let $L$ be a language, $T$ an $L$-theory and $n \ge 0$ an integer. Formulas are $L$-formulas and structures are $L$-structures.

**Isolation.** Let $\Phi$ be a set of $n$-formulas and $A$ an $n$-formula. $A$ **isolates** $\Phi$ in $T$ if $\{A\}$ is realizable in $T$ and $T \models \forall x_1 \cdots \forall x_n (A \to B)$ for all $B \in \Phi$. If there is such an $n$-formula $A$, then $\Phi$ is **isolated** in $T$. If moreover $\Phi$ is an $n$-type of $T$, it is called an **isolated type**. We do not require that $A$ be an element of $\Phi$.

The following hold.

1. (Formulas isolating a type) For $p \in \operatorname{Tp}_n(T)$ and an $n$-formula $A$ the following are equivalent.
   - (a) $A$ isolates $p$ in $T$.
   - (b) $A \in p$, and for every $n$-formula $B$, $B \in p$ if and only if $T \models \forall x_1 \cdots \forall x_n (A \to B)$.
   - (c) $p$ contains $A$ and is the only element of $\operatorname{Tp}_n(T)$ containing $A$.
2. (Isolated sets are realized)
   - (i) If $\Phi$ is isolated in $T$, then $\Phi$ is realizable in $T$. Finite sets realizable in $T$ are isolated in $T$. In particular $\emptyset$ is isolated in $T$ if and only if $T$ is satisfiable.
   - (ii) If $T$ decides every sentence and $\Phi$ is isolated in $T$, then every model of $T$ realizes $\Phi$.
3. (Theories that do not decide every sentence) For $L = \emptyset$ and $T = \emptyset$ there is a $1$-type that is isolated in $T$ but omitted by some model of $T$.
4. (Finitely many) For a fixed $n$ the following are equivalent.
   - (a) $\operatorname{Tp}_n(T)$ is finite.
   - (b) Every element of $\operatorname{Tp}_n(T)$ is isolated in $T$.
   - (c) There is a finite sequence $C_1, \dots, C_k$ of $n$-formulas such that every $n$-formula is equivalent in $T$ to one of $C_1, \dots, C_k$.
5. (Types of initial parts) Let $\mathfrak{M}$ be a model of $T$, $\vec{a}$ a sequence of length $n$ in its domain and $b$ an element of its domain. If the $(n+1)$-formula $E$ isolates $\operatorname{tp}_{\mathfrak{M}}(\vec{a} \frown \langle b \rangle)$ in $T$, then $\exists x_{n+1} E$ isolates $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$ in $T$.
6. (Passing to the theory of a structure) If $T$ decides every sentence and $\mathfrak{M}$ is a model of $T$, then $\operatorname{Tp}_n(T) = \operatorname{Tp}_n(\operatorname{Th}(\mathfrak{M}))$, and an $n$-formula $A$ isolates $\Phi$ in $T$ if and only if it does so in $\operatorname{Th}(\mathfrak{M})$.
:::

## 직관

타입은 논리식의 무한한 목록입니다. 그 목록이 사실은 한 줄로 줄어드는 때가 있습니다. 논리식 하나만 참이면 나머지가 이론에서 저절로 따라 나오는 경우입니다. 산술의 표준 모형에서 수 $3$의 타입이 그렇습니다. "$x_1$은 $3$이다"를 적은 논리식이 나머지를 모두 정합니다.

이런 타입은 피할 수 없습니다. "그 논리식을 만족시키는 원소가 있다"가 문장 하나이므로, 이론이 모든 문장을 가르면 어느 모형에나 그런 원소가 있습니다. 이것이 (2)의 (ii)입니다. (3)은 이론이 문장을 가르지 않으면 이 논법이 통하지 않는다는 예입니다. 거꾸로 고립되지 않은 타입을 피할 수 있는지는 다음 항목 "타입 생략 정리"의 주제입니다.

(4)는 타입의 개수에 대한 말입니다. 길이가 같은 열의 타입이 무한히 많으면, 그 가운데 적어도 하나는 논리식 하나로 줄일 수 없습니다.

## 성질의 증명

:::proof
[[type-of-a-tuple|타입]]의 (2)의 (i), (ii), (iii)을 자주 쓴다.

**(1)** (가)⇒(나). $T$의 어떤 모형 $\mathfrak{M}$에서 열 $\vec{a}$가 $A$를 만족시킨다. $A$가 $p$를 고립시키므로 $\vec{a}$는 $p$를 실현하고, 타입의 (2)의 (iii)에 의해 $\operatorname{tp}_{\mathfrak{M}}(\vec{a}) = p$이다. 그래서 $A \in p$이다. $B \in p$이면 고립의 정의에서 $T \models \forall x_1 \cdots \forall x_n (A \to B)$이고, 거꾸로 이것이 성립하면 타입의 (2)의 (ii)에 의해 $B \in p$이다.

(나)⇒(다). $q \in \operatorname{Tp}_n(T)$이고 $A \in q$라 하자. $B \in p$이면 (나)와 타입의 (2)의 (ii)에 의해 $B \in q$이다. 곧 $p \subseteq q$이고, 타입의 (4)에 의해 $p = q$이다.

(다)⇒(가). $A \in p$이고 $p$는 $T$에서 실현가능하므로 $\{A\}$도 그러하다. $B \in p$인데 $T \models \forall x_1 \cdots \forall x_n (A \to B)$가 아니라고 하자. 그러면 $T$의 어떤 모형에서 어떤 열이 $A$와 $\neg B$를 만족시킨다. 그 열의 타입 $q$는 $A$를 원소로 가지므로 (다)에 의해 $q = p$인데, $\neg B \in q$이고 $B \in p$이므로 모순이다.

**(2)** (i) $A$가 $\Phi$를 고립시키면 $A$를 만족시키는 $T$의 모형의 열이 $\Phi$를 실현한다. $\Phi = \{B_1, \dots, B_k\}$가 $T$에서 실현가능하면 $\bigwedge_{i=1}^{k} B_i$가 $\Phi$를 고립시킨다. $\Phi = \emptyset$은 타입의 (3)에 의해 $T$가 만족가능할 때, 그리고 그때만 실현가능하다.

(ii) $A$가 $\Phi$를 고립시킨다고 하자. $\{A\}$는 실현가능한 유한집합이므로 타입의 (8)의 (ii)에 의해 $T$의 모든 모형이 $\{A\}$를 실현하고, 그 열은 $\Phi$를 실현한다.

**(3)** $\mathfrak{M}$을 정의역이 $\{1\}$인 $\emptyset$-구조라 하고 $p = \operatorname{tp}_{\mathfrak{M}}(\langle 1 \rangle)$이라 하자. 문장 $A_{=1}$은 $1$-논리식이고, 어떤 $\emptyset$-구조 $\mathfrak{M}'$에서 어떤 원소가 이것을 만족시키면 $\mathfrak{M}'$의 정의역은 원소를 $1$개 가지므로([[sentences-about-size|크기를 말하는 문장]]의 (6)) $\mathfrak{M}'$에서 $\mathfrak{M}$으로의 동형사상이 있다. 타입의 (5)에 의해 그 원소의 타입은 $p$이다. $A_{=1} \in p$이므로 (1)에 의해 $A_{=1}$은 $T$에서 $p$를 고립시킨다. 정의역이 $\{1, 2\}$인 $\emptyset$-구조에서는 $A_{=1}$이 거짓이므로 이 구조는 $p$를 생략한다.

**(4)** (가)⇒(나). $\operatorname{Tp}_n(T)$가 유한집합이고 $p$가 그 원소라 하자. $p$가 아닌 원소를 늘어놓아 $q_1, \dots, q_k$라 하자. $k = 0$이면 $p$는 $\top$을 원소로 갖는 하나뿐인 $n$-타입이다. $k \ge 1$이면 타입의 (4)에 의해 $A \in p$이고 모든 $i$에서 $\neg A \in q_i$인 $A$가 있고, $A$를 원소로 갖는 $n$-타입은 $p$뿐이다. 두 경우 모두 (1)에 의해 $p$는 고립된다.

(나)⇒(다). $\Psi$를, $T$의 어떤 $n$-타입을 고립시키는 $n$-논리식 $A$의 부정 $\neg A$ 전체의 집합이라 하자. $T$의 모형 $\mathfrak{M}$과 그 정의역의 원소의 길이 $n$인 열 $\vec{a}$에 대하여, (나)에 의해 $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$를 고립시키는 $A$가 있고 (1)에 의해 $\mathfrak{M} \models A[\vec{a}]$이다. 그래서 $\vec{a}$는 $\Psi$를 실현하지 않는다. 곧 $\Psi$는 $T$에서 실현가능하지 않고, 타입의 (1)에 의해 실현가능하지 않은 유한 부분집합 $\{\neg A_1, \dots, \neg A_r\}$이 있다($r \ge 0$). 이것은 $T$의 모든 모형에서 모든 열이 $A_1, \dots, A_r$ 가운데 적어도 하나를 만족시킨다는 것이다. ($T$가 만족 불가능하면 $r = 0$일 수 있다.) $A_i$가 고립시키는 $n$-타입은 (1)의 (다)에 의해 하나로 정해지므로 그것을 $p_i$라 하자.

$n$-논리식 $B$에 대하여 $J_B = \{i : B \in p_i\}$로 두면, $B$는 $T$에서 $\bigvee_{i \in J_B} A_i$와 동치이다. 실제로 $T$의 모형에서 $\vec{a}$가 $B$를 만족시킨다고 하고 $\vec{a}$가 만족시키는 $A_i$를 잡으면, $\vec{a}$의 타입은 (1)의 (다)에 의해 $p_i$이므로 $B \in p_i$이고 $i \in J_B$이다. 거꾸로 $i \in J_B$이고 $\vec{a}$가 $A_i$를 만족시키면 $\vec{a}$의 타입 $p_i$가 $B$를 원소로 가지므로 $\vec{a}$는 $B$를 만족시킨다. $\{1, \dots, r\}$의 부분집합은 유한 개이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)) 부분집합 $J$마다 $\bigvee_{i \in J} A_i$를 하나씩 늘어놓은 것이 (다)의 열이다. 여기서 유한 선언은 첨자가 작은 것부터 늘어놓아 만든다.

(다)⇒(가). $p \in \operatorname{Tp}_n(T)$에 $\{j : C_j \in p\}$를 대응시키는 함수가 단사임을 보이면 된다. 그러면 $\operatorname{Tp}_n(T)$는 유한집합 $\mathscr{P}(\{1, \dots, k\})$의 부분집합과 전단사로 대응하므로 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). $p$와 $q$의 값이 같고 $B \in p$라 하자. $B$와 $T$에서 동치인 $C_j$를 잡으면 타입의 (2)의 (ii)에 의해 $C_j \in p$이고, 값이 같으므로 $C_j \in q$이며, 다시 $B \in q$이다. 그래서 $p \subseteq q$이고 타입의 (4)에 의해 $p = q$이다.

**(5)** $E$는 $\vec{a} \frown \langle b \rangle$의 타입의 원소이므로((1)) $\vec{a}$는 $\exists x_{n+1} E$를 만족시킨다. $T$의 모형 $\mathfrak{M}'$에서 $\vec{a}'$이 $\exists x_{n+1} E$를 만족시킨다고 하자. $\vec{a}' \frown \langle b' \rangle$이 $E$를 만족시키는 $b'$이 있고, (1)의 (다)에 의해 $\vec{a}' \frown \langle b' \rangle$과 $\vec{a} \frown \langle b \rangle$의 타입이 같다. 타입의 (6)에 의해 $\vec{a}'$과 $\vec{a}$의 타입도 같다. 그래서 $\exists x_{n+1} E$를 원소로 갖는 $n$-타입은 $\operatorname{tp}_{\mathfrak{M}}(\vec{a})$뿐이고, (1)을 쓴다.

**(6)** $T \subseteq \operatorname{Th}(\mathfrak{M})$이고 $\operatorname{Th}(\mathfrak{M})$은 만족가능하므로, 모든 문장을 가르는 이론의 (7)에 의해 $T$와 $\operatorname{Th}(\mathfrak{M})$은 같은 구조를 모형으로 갖는다. $\operatorname{Tp}_n$과 고립의 정의는 이론의 모형이 무엇인지에만 기댄다.
:::

## 예시와 반례

:::example[조밀 순서에서 열 하나의 타입을 고립시키는 논리식]
$T_{\mathrm{dlo}}$는 [[dense-linear-order-without-endpoints|끝점 없는 조밀 순서]]의 이론입니다. $(\mathbb{Q}, \le)$에서 열 $\langle \frac{1}{2}, -4, \frac{1}{2} \rangle$의 타입은
$$
(x_2 \mathrel{\dot{<}} x_1 \land x_1 \doteq x_3)
$$
가 고립시킵니다. 이 논리식을 만족시키는 열은 어느 모형에서나 같은 순서로 놓여 있으므로 그 항목의 (5)의 (ii)에 의해 타입이 같고, (1)의 (다)를 쓰면 됩니다. 같은 까닭으로 $T_{\mathrm{dlo}}$의 모든 $n$-타입이 고립됩니다. $n = 1$이면 $1$-타입이 하나뿐이어서 $\top$이 고립시키고, (4)의 증명을 따라가면 모든 $1$-논리식이 $T_{\mathrm{dlo}}$에서 $\top$이나 $\bot$과 동치입니다.
:::

:::example[산술의 표준 모형에서 원소의 타입]
$\mathfrak{N}$의 원소의 열 $\langle k_1, \dots, k_n \rangle$의 타입은 $\operatorname{Th}(\mathfrak{N})$에서 고립됩니다. $\underline{k}$를 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항이라 하면
$$
A = \textstyle\bigwedge_{i=1}^{n} x_i \doteq \underline{k_i}
$$
가 고립시킵니다. $B$가 $\langle k_1, \dots, k_n \rangle$이 만족시키는 $n$-논리식이면 $\mathfrak{N}$에서 $A$를 만족시키는 열은 이것 하나이므로 문장 $\forall x_1 \cdots \forall x_n (A \to B)$가 $\mathfrak{N}$에서 참이고, 따라서 $\operatorname{Th}(\mathfrak{N})$의 귀결입니다.

한편 $\operatorname{Tp}_1(\operatorname{Th}(\mathfrak{N}))$은 $k \in \mathbb{Z}_{\ge 0}$마다 다른 타입이 있으므로 무한집합이고, (4)에 의해 고립되지 않은 $1$-타입이 있습니다. (2)의 (ii)는 $\mathfrak{N}$이 실현하는 $1$-타입이 모두 고립되는지에 대해서는 말하지 않지만, 위에서 보았듯이 여기서는 모두 고립됩니다. 그래서 $\mathfrak{N}$은 고립되지 않은 $1$-타입을 생략합니다.
:::

:::counterexample[고립시키는 논리식이 집합의 원소가 아닌 경우]
$L = \{\dot{<}\}$이고 $T = T_{\mathrm{dlo}}$일 때 $\Phi = \{\neg\, x_1 \doteq x_2\}$는 $x_1 \mathrel{\dot{<}} x_2$가 고립시키지만 이 논리식은 $\Phi$의 원소가 아닙니다. $\Phi$의 원소 $\neg\, x_1 \doteq x_2$도 $\Phi$를 고립시킵니다. $\Phi$가 타입일 때는 (1)의 (나)에 의해 고립시키는 논리식이 모두 $\Phi$의 원소입니다.
:::

## 확인 질문

:::check[$A$가 $T$에서 $p \in \operatorname{Tp}_n(T)$를 고립시키면, $p$를 고립시키는 논리식은 $A$뿐인가?]
아닙니다. $T$에서 $A$와 동치인 논리식, 예컨대 $(A \land A)$도 고립시킵니다. 그 밖의 것은 없습니다. $A'$도 $p$를 고립시키면 $A, A' \in p$이므로 $T \models \forall x_1 \cdots \forall x_n (A \to A')$이고 거꾸로도 그러해서, 둘은 $T$에서 동치입니다.
:::

:::check[(4)의 (나)에서 $n$을 고정하지 않고 "모든 $n$"으로 바꾸면 (가)도 "모든 $n$에서 유한"이 되는가?]
그렇습니다. (4)는 $n$마다 성립하므로 양쪽에 "모든 $n$에서"를 붙여도 됩니다. 다만 어떤 $n$에서 (가)가 성립한다고 해서 더 큰 $n$에서도 성립한다고 할 수는 없습니다.
:::

:::check[$n = 0$이면 (4)는 무엇을 말하는가?]
[[type-of-a-tuple|타입]]의 (8)의 (i)에 의해 $\operatorname{Tp}_0(T)$는 $T$의 모형의 이론 전체의 집합입니다. (가)는 $T$의 모형이 초등 동치로 유한 가지로만 나뉜다는 것이고, (다)는 문장이 $T$에서의 동치를 빼면 유한 개라는 것입니다. $T$가 만족가능하고 모든 문장을 가르면 $0$-타입은 하나이고, 모든 문장이 $\top$이나 $\bot$과 동치입니다.
:::
