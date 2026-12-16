---
title: 헨킨 확장 보조정리
title_en: Henkin Extension Lemma
aliases: [헨킨 확장, 헨킨 보조정리, 린덴바움 보조정리 (1차 논리), 무모순 집합의 헨킨 확장, Henkin's lemma, Lindenbaum's lemma for first-order logic]
kind: lemma
field: logic-foundations
msc: ["03B10", "03C07"]
level: undergrad
summary: 무모순인 L-문장의 집합 Γ 는 헨킨 집합 Γ* 로 넓힐 수 있다. L(𝔞)-문장을 자연수로 번호 매긴 열을 따라 문장이나 그 부정을 차례로 더하고, 더한 문장이 ∃xA 이면 지금까지 쓴 유한 개의 문장에 나오지 않는 가장 작은 번호의 매개 상수 𝔞_k 로 (∃xA → A(𝔞_k/x)) 도 더하는 집합열을 재귀 정리로 정한다. 선택 공리를 쓰지 않는다.
requires: [henkin-set, derivability-first-order, parameters-and-quantifier-rules, basic-derivations-with-quantifiers, satisfiable-implies-consistent, reduct-and-expansion-of-structures, lindenbaum-lemma-propositional, formulas-of-countable-language-are-countable, unique-readability-of-first-order-formulas, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, string-of-symbols, recursion-theorem, well-ordering-principle, sequence-of-sets, power-set, set-operations, subset, finite-set, disjoint-union-count, injective-surjective-bijective, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Henkin Expansion 절, Proposition prop:lang-exp, Definition defn:henkin-exp, Lemma lem:henkin 과 그 증명, content/first-order-logic/completeness/henkin-expansions.tex:13–147; Lindenbaum's Lemma 절, Lemma lem:lindenbaum 과 그 증명, content/first-order-logic/completeness/lindenbaums-lemma.tex:27–97; The Completeness Theorem 절, Theorem thm:completeness 의 증명, content/first-order-logic/completeness/completeness-thm.tex:25–49"
    checked: original
    note: "henkin-expansions.tex 와 lindenbaums-lemma.tex 는 FOL 태그를 켠 판을 읽었다. 출처는 이 보조정리를 두 단계로 한다. 먼저 언어에 새 상수 d_0, d_1, … 를 한꺼번에 더하고(Proposition prop:lang-exp, 32–37행. 이 명제에는 증명이 없다), 자유변수가 하나인 논리식의 나열 A_0(x_0), A_1(x_1), … 을 따라 D_n = (∃x_nA_n(x_n) → A_n(c_n)) 을 정하며(Definition defn:henkin-exp, 51–68행), 여기서 c_n 은 D_0, …, D_{n−1} 에도 A_n(x_n) 에도 나오지 않는 새 상수 가운데 'the first' 이다. Lemma lem:henkin(70–74행)은 '모든 무모순 집합은 포화된 무모순 집합으로 넓힐 수 있다'는 것이고, 그 증명(76–147행)은 Γ ∪ {D_0, D_1, …} 를 그 집합으로 잡아 '포화되었음은 clear' 라 하고(87행), 합집합의 무모순을 'Exercise: explain why'(89–90행)로 남긴다. 그다음 린덴바움 보조정리(lindenbaums-lemma.tex:27–97)로 완전하게 넓히고, 완전성 정리의 증명(completeness-thm.tex:26–37)이 넓힌 집합도 포화되어 있다고 적는다. 이 항목은 두 단계를 하나의 재귀로 하고, 증인 문장을 '더한 문장이 ∃xA 꼴일 때만' 더하며, 새 상수 대신 처음부터 언어 밖에 있는 매개 상수 𝔞_k 를 쓰고, k 는 Δ_n ∪ {B_n} 에 나오지 않는 가장 작은 번호로 정한다. 출처의 '이 단계에서 Γ_n ∪ {D_n} 이 무모순이다' 는 이 항목에서 양화사의 도출 항목의 헨킨 걸음(6)이고, 출처의 증명(106–146행)과 같은 길이다. (1)은 출처가 연습문제로 남긴 단계와, 린덴바움 보조정리의 증명이 'Let n be the largest of these'(78행)로 하는 단계를 한 진술로 떼어 낸 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(증인 번호의 고르지 않는 정의, Γ ⊆ Sent_L 의 경계)"
updated: 2026-12-16
---

:::statement
언어, $L(\mathfrak{a})$, 매개 상수 $\mathfrak{a}_n$은 [[first-order-language|1차 언어]]의 것이고, 문장과 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. "나온다"와 "나오지 않는다"는 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이고, $\vdash_L$, 무모순인 집합, 모순인 집합은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 헨킨 집합은 [[henkin-set|헨킨 집합]]의 것이다. 집합열, 증가하는 집합열과 $\bigcup_{n=1}^{\infty} A_n$은 [[sequence-of-sets|집합열]]의 것이고, 유한집합은 [[finite-set]]의 것이다. 아래에서 $L$은 언어이다.

다음이 성립한다.

1. (무모순 집합의 증가열) $(\Gamma_n)$이 $\mathrm{Sent}_{L(\mathfrak{a})}$의 증가하는 집합열이고 모든 $\Gamma_n$이 무모순이면 $\bigcup_{n=1}^{\infty} \Gamma_n$은 무모순이다.
2. (구성) $\Gamma \subseteq \mathrm{Sent}_L$이 무모순이고 $B : \mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 전단사라 하자. $B(n)$을 $B_n$으로 쓴다. $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합 $\Delta$와 자연수 $n$마다, $\mathfrak{a}_m$이 $\Delta \cup \{B_n\}$에 나오지 않는 자연수 $m$ 전체의 집합을 $P(n, \Delta)$로 쓰고, $g(n, \Delta)$를 다음과 같이 정한다.
   - (가) $\Gamma \cup \Delta \cup \{B_n\}$이 무모순이고, $B_n$이 어떤 변수 $x$와 $L(\mathfrak{a})$-논리식 $A$의 $\exists x A$이며, $P(n, \Delta)$가 공집합이 아니면, $P(n, \Delta)$의 가장 작은 원소를 $k$로 두고
     $$
     \begin{aligned}
     &g(n, \Delta) = \Delta \cup \{B_n, \\
     &\qquad (\exists x A \to A(\mathfrak{a}_k/x))\}
     \end{aligned}
     $$
     로 둔다.
   - (나) $\Gamma \cup \Delta \cup \{B_n\}$이 무모순이고 (가)의 경우가 아니면 $g(n, \Delta) = \Delta \cup \{B_n\}$이다.
   - (다) $\Gamma \cup \Delta \cup \{B_n\}$이 모순인 집합이면 $g(n, \Delta) = \Delta \cup \{\neg B_n\}$이다.

   [[recursion-theorem|재귀 정리]]로 $\Delta_1 = \emptyset$, $\Delta_{n+1} = g(n, \Delta_n)$인 $\mathrm{Sent}_{L(\mathfrak{a})}$의 집합열 $(\Delta_n)$을 정하고, $\Gamma_n = \Gamma \cup \Delta_n$, $\Gamma^* = \bigcup_{n=1}^{\infty} \Gamma_n$으로 둔다. 그러면 다음이 성립한다.
   - (i) 모든 $\Delta_n$은 유한집합이다. $(\Delta_n)$과 $(\Gamma_n)$은 증가하는 집합열이고, 모든 $\Gamma_n$은 $\Gamma$를 포함한다.
   - (ii) 모든 $\Gamma_n$은 무모순이다.
   - (iii) 모든 자연수 $n$에서 $B_n \in \Delta_{n+1}$이거나 $\neg B_n \in \Delta_{n+1}$이다.
   - (iv) $\Gamma_n \cup \{B_n\}$이 무모순이고 $B_n = \exists x A$이면, $P(n, \Delta_n)$은 공집합이 아니고, 그 가장 작은 원소 $k$에서 $B_n \in \Delta_{n+1}$이고 $(\exists x A \to A(\mathfrak{a}_k/x)) \in \Delta_{n+1}$이다. 이 $\mathfrak{a}_k$는 $\Gamma_n$에도 $A$에도 나오지 않는다.
   - (v) $\Gamma^*$는 $\Gamma \subseteq \Gamma^*$인 헨킨 집합이다.
3. (헨킨 확장 보조정리) $\Gamma \subseteq \mathrm{Sent}_L$이 무모순이면 $\Gamma \subseteq \Gamma^*$인 헨킨 집합 $\Gamma^*$가 있다.
:::

:::english
Let $L$ be a language.

1. If $(\Gamma_n)$ is an increasing sequence of subsets of $\mathrm{Sent}_{L(\mathfrak{a})}$ and every $\Gamma_n$ is consistent, then $\bigcup_{n=1}^{\infty} \Gamma_n$ is consistent.
2. Let $\Gamma \subseteq \mathrm{Sent}_L$ be consistent and let $B : \mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$ be a bijection, $B_n = B(n)$. For $\Delta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ and $n \in \mathbb{N}$, let $P(n, \Delta)$ be the set of $m$ such that $\mathfrak{a}_m$ does not occur in $\Delta \cup \{B_n\}$, and define $g(n, \Delta)$ as follows: (a) if $\Gamma \cup \Delta \cup \{B_n\}$ is consistent, $B_n = \exists x A$, and $P(n, \Delta) \ne \emptyset$ with least element $k$, then $g(n, \Delta) = \Delta \cup \{B_n, (\exists x A \to A(\mathfrak{a}_k/x))\}$; (b) if $\Gamma \cup \Delta \cup \{B_n\}$ is consistent and (a) does not apply, then $g(n, \Delta) = \Delta \cup \{B_n\}$; (c) if $\Gamma \cup \Delta \cup \{B_n\}$ is inconsistent, then $g(n, \Delta) = \Delta \cup \{\neg B_n\}$. Define $\Delta_1 = \emptyset$, $\Delta_{n+1} = g(n, \Delta_n)$ by the recursion theorem, and let $\Gamma_n = \Gamma \cup \Delta_n$ and $\Gamma^* = \bigcup_{n=1}^{\infty} \Gamma_n$. Then (i) every $\Delta_n$ is finite, $(\Delta_n)$ and $(\Gamma_n)$ are increasing, and $\Gamma \subseteq \Gamma_n$; (ii) every $\Gamma_n$ is consistent; (iii) $B_n \in \Delta_{n+1}$ or $\neg B_n \in \Delta_{n+1}$; (iv) if $\Gamma_n \cup \{B_n\}$ is consistent and $B_n = \exists x A$, then $P(n, \Delta_n) \ne \emptyset$, and for its least element $k$ both $B_n$ and $(\exists x A \to A(\mathfrak{a}_k/x))$ belong to $\Delta_{n+1}$, where $\mathfrak{a}_k$ occurs neither in $\Gamma_n$ nor in $A$; (v) $\Gamma^*$ is a Henkin set with $\Gamma \subseteq \Gamma^*$.
3. (Henkin extension lemma) Every consistent $\Gamma \subseteq \mathrm{Sent}_L$ is contained in some Henkin set $\Gamma^*$.
:::

## 직관

명제 논리의 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]는 논리식에 번호를 매기고 차례로 "$A$인가, 아닌가"에 답해 가며 답안지를 채웠습니다. 1차 논리에서는 답안지가 헨킨 집합이어야 하므로, "어떤 것이 $A$이다"라고 답할 때마다 그 "어떤 것"에 이름을 붙여 "그것이 $\mathfrak{a}_k$이다"라는 문장도 함께 적어 둡니다. 실제로 적는 문장은 $(\exists x A \to A(\mathfrak{a}_k/x))$이고, $\exists x A$를 이미 적었으므로 이 둘에서 $A(\mathfrak{a}_k/x)$가 따라 나옵니다.

이름 $\mathfrak{a}_k$는 아직 아무 데도 쓰지 않은 것이어야 합니다. 이미 쓴 이름이면 그 이름에 대해 이미 적은 답과 어긋날 수 있기 때문입니다. 그래서 지금까지 적은 유한 개의 문장에 나오지 않는 매개 상수 가운데 번호가 가장 작은 것을 씁니다. 처음의 $\Gamma$는 $L$-문장의 집합이어서 매개 상수가 하나도 나오지 않으므로, 무한집합 $\Gamma$를 살필 필요가 없습니다. [[basic-derivations-with-quantifiers|양화사의 도출]]의 헨킨 걸음 (6)이 새 이름이면 무모순이 지켜진다는 것을 보장합니다.

무한히 많은 단계를 모은 $\Gamma^*$가 무모순이라는 것은 린덴바움 보조정리와 같은 이유입니다. 도출은 유한 개의 가정만 쓰고, 유한 개의 가정은 한 단계 $\Gamma_N$에 모두 들어 있습니다.

이 증명은 단계마다 고르는 일이 없습니다. 번호 매김 $B$는 처음에 하나를 잡아 두고, 각 단계에서 더할 문장은 "무모순인가"라는 물음의 답과 [[well-ordering-principle|정렬 원리]]가 주는 가장 작은 번호로 정해집니다.

## 증명

:::idea
번호 매김을 따라 문장이나 그 부정을 더하고, 더한 문장이 존재 문장이면 새 매개 상수로 증인 문장도 더하는 집합열을 재귀 정리로 정한다. 무모순은 헨킨 걸음과 도출의 유한성으로, 완전함은 번호 매김이 전사라는 것으로, 증인 조건은 존재 문장이 더해진 단계에 증인 문장도 더해졌다는 것으로 보인다.
:::

:::hint
(1)은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (6)으로 유한 부분집합을 잡고 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)로 한 항에 넣는다. (2)의 (iv)에서 $P(n, \Delta_n)$이 공집합이 아니라는 것은 $\Delta_n \cup \{B_n\}$이 유한집합이라는 것과 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (3)이다.
:::

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k), "규칙 (k)"는 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (k), "헨킨 (k)"는 [[henkin-set|헨킨 집합]]의 (k)를 뜻한다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (1)에 의해 $\mathrm{Sent}_L \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이고 $L$-문장에는 매개 상수가 나오지 않는다. 그래서 어떤 매개 상수도 $\Gamma$에 나오지 않는다.

**(1)** $U = \bigcup_{n=1}^{\infty} \Gamma_n$이 모순인 집합이라 가정하자. 도출 (6)에 의해 $U$의 유한 부분집합 $\Theta$로서 $\Theta \vdash_L \bot$인 것이 있다. [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)을 $X = \mathrm{Sent}_{L(\mathfrak{a})}$에 쓰면 $\Theta \subseteq \Gamma_N$인 자연수 $N$이 있고, 도출 (3)에 의해 $\Gamma_N \vdash_L \bot$이다. 이것은 $\Gamma_N$이 무모순이라는 데 어긋나므로 $U$는 무모순이다.

**(2)** 먼저 정의가 올바름을 본다. [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)의 (iii)에 의해 $B_n$이 $\exists x A$ 꼴인지는 정해져 있고, 그 꼴이면 $x$와 $A$는 하나로 정해진다. 이때 $\exists x A$가 문장이므로 자유롭게 나오는 변수와 문장의 (4)에 의해 $\operatorname{FV}(A) \subseteq \{x\}$이고, 규칙 (1)에 의해 $A(\mathfrak{a}_k/x)$는 $L(\mathfrak{a})$-문장이며, 같은 (4)에 의해 $(\exists x A \to A(\mathfrak{a}_k/x))$와 $\neg B_n$도 $L(\mathfrak{a})$-문장이다. $P(n, \Delta)$는 $\mathbb{N}$의 부분집합이므로, 공집합이 아니면 [[well-ordering-principle|정렬 원리]]의 (2)와 (1)에 의해 가장 작은 원소가 하나로 정해진다. (가), (나), (다) 가운데 정확히 하나가 성립하고 어느 경우에도 값은 식으로 주어진 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이므로, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g$는 $\mathbb{N} \times \mathscr{P}(\mathrm{Sent}_{L(\mathfrak{a})})$에서 $\mathscr{P}(\mathrm{Sent}_{L(\mathfrak{a})})$([[power-set]])로의 함수이다. 재귀 정리를 $X = \mathscr{P}(\mathrm{Sent}_{L(\mathfrak{a})})$, $a = \emptyset$, 이 $g$에 쓰면 진술의 $(\Delta_n)$이 하나로 정해진다.

(i) 어느 경우에도 $g(n, \Delta)$는 $\Delta$에 원소를 둘 이하 더한 집합이므로 $\Delta_n \subseteq \Delta_{n+1}$이고, $\Gamma_n = \Gamma \cup \Delta_n \subseteq \Gamma \cup \Delta_{n+1} = \Gamma_{n+1}$이다. 원소가 하나나 둘인 집합은 유한집합이고([[finite-set]]의 정의와 [[disjoint-union-count|서로소인 합집합의 개수]]의 (3)), 유한집합 둘의 합집합은 같은 (3)에 의해 유한집합이다. 그래서 $\Delta_1 = \emptyset$에서 시작해 수학적 귀납법으로 모든 $\Delta_n$이 유한집합이다. $\Gamma \subseteq \Gamma \cup \Delta_n = \Gamma_n$이다.

(ii) 수학적 귀납법으로 보인다. $\Gamma_1 = \Gamma \cup \emptyset = \Gamma$는 가정에 의해 무모순이다. $\Gamma_n$이 무모순이라 하자. $\Gamma \cup \Delta_n \cup \{B_n\} = \Gamma_n \cup \{B_n\}$이다.
- (다)의 경우: $\Gamma_n \cup \{B_n\}$이 모순인 집합이므로 도출 (11)의 (vi)의 둘째 문장에 의해 $\Gamma_n \cup \{\neg B_n\} = \Gamma_{n+1}$은 무모순이다.
- (나)의 경우: $\Gamma_{n+1} = \Gamma_n \cup \{B_n\}$은 무모순이다.
- (가)의 경우: $\Theta = \Gamma_n \cup \{B_n\}$은 무모순이다. $k \in P(n, \Delta_n)$이므로 $\mathfrak{a}_k$는 $\Delta_n \cup \{B_n\}$에 나오지 않고, $\Gamma$에도 나오지 않으므로 $\Theta$에 나오지 않는다. 규칙 (2)에 의해 $\mathfrak{a}_k$는 $\exists x A = B_n$에 나오지 않으므로 $A$에도 나오지 않는다. [[basic-derivations-with-quantifiers|양화사의 도출]]의 (6)에 의해 $\Theta \cup \{(\exists x A \to A(\mathfrak{a}_k/x))\} = \Gamma_{n+1}$은 무모순이다.

(iii) (가)와 (나)의 경우 $B_n \in \Delta_{n+1}$이고, (다)의 경우 $\neg B_n \in \Delta_{n+1}$이다.

(iv) $\Delta_n \cup \{B_n\}$은 (i)에 의해 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이므로, 규칙 (3)에 의해 자연수 $N$으로서 $m \ge N$인 모든 $m$에서 $\mathfrak{a}_m$이 $\Delta_n \cup \{B_n\}$에 나오지 않는 것이 있다. 특히 $N \in P(n, \Delta_n)$이므로 $P(n, \Delta_n)$은 공집합이 아니다. $\Gamma \cup \Delta_n \cup \{B_n\} = \Gamma_n \cup \{B_n\}$이 무모순이고 $B_n = \exists x A$이므로 $g(n, \Delta_n)$은 (가)의 경우이고, 유일한 읽기에 의해 (가)의 $x$, $A$는 진술의 $x$, $A$와 같다. 그래서 $B_n$과 $(\exists x A \to A(\mathfrak{a}_k/x))$가 $\Delta_{n+1}$의 원소이다. $\mathfrak{a}_k$가 $\Gamma_n$에도 $A$에도 나오지 않는다는 것은 (ii)의 (가)의 경우에서 보였다.

(v) $\Gamma^* \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이고, (i), (ii)와 (1)에 의해 $\Gamma^*$는 무모순이다. [[sequence-of-sets|집합열]]의 (2)에 의해 모든 $n$에서 $\Gamma_n \subseteq \Gamma^*$이고, 특히 $\Gamma \subseteq \Gamma_1 \subseteq \Gamma^*$이다.

완전함: $L(\mathfrak{a})$-문장 $C$를 잡으면 $B$가 전사이므로 $B_n = C$인 자연수 $n$이 있다. (iii)에 의해 $C$나 $\neg C$가 $\Delta_{n+1} \subseteq \Gamma_{n+1} \subseteq \Gamma^*$의 원소이다.

증인: 변수 $x$와 $\operatorname{FV}(A) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식 $A$에서 $\exists x A \in \Gamma^*$라 하자. $\exists x A$는 문장이므로 $B_n = \exists x A$인 자연수 $n$이 있다. $\Gamma_n \cup \{B_n\} \subseteq \Gamma^*$이므로, 이 집합이 모순인 집합이면 도출 (3)에 의해 $\Gamma^*$도 모순인 집합이 되어 어긋난다. 그래서 $\Gamma_n \cup \{B_n\}$은 무모순이고, (iv)에 의해 어떤 자연수 $k$에서 $(\exists x A \to A(\mathfrak{a}_k/x)) \in \Delta_{n+1} \subseteq \Gamma^*$이다. 도출 (2)에 의해 $\Gamma^* \vdash_L (\exists x A \to A(\mathfrak{a}_k/x))$이고 $\Gamma^* \vdash_L \exists x A$이므로, 도출 (7)의 (iii)의 둘째 문장에 의해 $\Gamma^* = \Gamma^* \cup \Gamma^* \vdash_L A(\mathfrak{a}_k/x)$이다. $\Gamma^*$는 완전한 무모순 집합이므로 헨킨 (1)에 의해 $A(\mathfrak{a}_k/x) \in \Gamma^*$이다. [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $\langle \mathfrak{a}_k \rangle$은 닫힌 $L(\mathfrak{a})$-항이고, 대입의 정의에 의해 $A(\mathfrak{a}_k/x) = A(\langle \mathfrak{a}_k \rangle/x)$이므로 $\langle \mathfrak{a}_k \rangle$이 $\exists x A$의 증인이다. 따라서 $\Gamma^*$는 헨킨 집합이다.

**(3)** [[formulas-of-countable-language-are-countable|가산 언어의 논리식은 가산]]의 (5)에 의해 전단사 $\mathbb{N} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 있다. 이런 전단사 하나를 $B$로 잡아 (2)를 쓰면 (2)의 (v)의 $\Gamma^*$가 구하는 집합이다.
:::

## 예시와 반례

:::example[존재 문장 하나에서 시작할 때]
$L = \{R\}$이고 $R$이 한 자리 관계 기호라 하고 $\Gamma = \{\exists x R x\}$로 둡니다($x$는 변수). $\Gamma$는 $L$-문장의 집합이고, 정의역이 $\{0\}$이고 $R$의 해석이 $\{\langle 0 \rangle\}$인 $L$-구조가 모형이므로 [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)에 의해 무모순입니다. (2)의 구성을 아무 전단사 $B$로 하면 $B_n = \exists x R x$인 $n$이 있고, $\exists x R x \in \Gamma \subseteq \Gamma_n$이므로 $\Gamma_n \cup \{B_n\} = \Gamma_n$은 (ii)에 의해 무모순입니다. (iv)에 의해 $\Delta_n \cup \{B_n\}$에 나오지 않는 가장 작은 번호 $k$에서 $(\exists x R x \to R\mathfrak{a}_k) \in \Gamma^*$이고, (v)의 증명과 같이 $R \mathfrak{a}_k \in \Gamma^*$입니다.

$k$가 $1$이라는 보장은 없습니다. 앞 단계에서 $\mathfrak{a}_1$이 나오는 문장(예: $\neg R \mathfrak{a}_1$)이 이미 더해졌으면 $\mathfrak{a}_1$은 새 이름이 아니므로 건너뜁니다. 그래서 $\neg R \mathfrak{a}_1 \in \Delta_n$이어도 $\Gamma_{n+1}$은 어긋나지 않습니다.
:::

:::counterexample[모든 매개 상수가 이미 쓰인 집합]
(3)에는 $\Gamma$가 $L$-문장의 집합이라는 가정이 필요합니다. $L = \{R\}$이 앞의 예와 같고
$$
\Gamma = \{\exists x R x\} \cup \{\neg R \mathfrak{a}_n : n \in \mathbb{N}\}
$$
이라 합시다. 이 $\Gamma$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합이지만 $\mathrm{Sent}_L$의 부분집합은 아닙니다. 정의역이 $\{0, 1\}$이고 $R$의 해석이 $\{\langle 1 \rangle\}$이며 모든 매개 상수를 $0$으로 해석하는 $L(\mathfrak{a})$-구조가 $\Gamma$의 모형이므로, [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (1)에 의해 $\Gamma$는 무모순입니다.

그러나 $\Gamma$를 포함하는 헨킨 집합 $\Gamma^*$는 없습니다. 있다면 $\exists x R x \in \Gamma^*$이므로 증인인 닫힌 $L(\mathfrak{a})$-항 $t$로 $R t \in \Gamma^*$입니다. $L(\mathfrak{a})$의 항 기호는 매개 상수뿐이므로 [[henkin-set|헨킨 집합]]의 반례와 같은 이유로 $t = \langle \mathfrak{a}_n \rangle$인 $n$이 있고, $R \mathfrak{a}_n$과 $\neg R \mathfrak{a}_n$이 둘 다 $\Gamma^*$의 원소가 되어 헨킨 집합의 (2)에 어긋납니다. 모든 매개 상수가 이미 "$R$이 아니다"라는 답에 쓰여서, $\exists x R x$의 증인으로 붙일 새 이름이 남아 있지 않은 것입니다.
:::

:::example[헨킨 확장은 하나로 정해지지 않는다]
$L = \emptyset$, $\Gamma = \emptyset$이라 합시다. [[henkin-set|헨킨 집합]]의 예처럼, 정의역이 $\{0\}$이고 모든 매개 상수를 $0$으로 해석하는 $L(\mathfrak{a})$-구조 $\mathfrak{M}_1$은 덮인 구조이므로 $\Gamma_{\mathfrak{M}_1}$은 헨킨 집합입니다. 정의역이 $\{0, 1\}$이고 $\mathfrak{a}_1$을 $1$로, 나머지 매개 상수를 $0$으로 해석하는 $L(\mathfrak{a})$-구조 $\mathfrak{M}_2$도 덮인 구조이므로([[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (5)로 $\mathfrak{a}_1$의 해석만 바꿉니다) $\Gamma_{\mathfrak{M}_2}$도 헨킨 집합입니다. 두 집합은 모두 $\emptyset$을 포함하고, $\mathfrak{a}_1 \doteq \mathfrak{a}_2$는 $\Gamma_{\mathfrak{M}_1}$의 원소이지만 $\Gamma_{\mathfrak{M}_2}$의 원소가 아니므로 서로 다릅니다. (3)은 헨킨 집합이 있다는 것만 말하고, (2)의 $\Gamma^*$는 전단사 $B$를 정했을 때 재귀 정리에 의해 하나로 정해지는 것입니다.
:::

## 확인 질문

:::check[(2)의 (가)에서 새 매개 상수를 $\Gamma \cup \Delta \cup \{B_n\}$에 나오지 않는 가장 작은 번호로 정하지 않고 $\Delta \cup \{B_n\}$에 나오지 않는 가장 작은 번호로 정해도 되는 까닭은?]
$\Gamma$가 $L$-문장의 집합이어서 어떤 매개 상수도 $\Gamma$에 나오지 않기 때문입니다. 그래서 두 조건은 같은 번호를 줍니다. 또 $\Delta \cup \{B_n\}$은 유한집합이어서 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (3)으로 그런 번호가 있다는 것을 바로 알 수 있습니다. $\Gamma$는 무한집합일 수 있으므로 그 (3)을 $\Gamma$에 직접 쓸 수는 없습니다.
:::

:::check[$B_n$이 $\exists x A$ 꼴인데 $\Gamma_n \cup \{B_n\}$이 모순인 집합이면 (2)의 구성은 증인 문장을 더하는가?]
더하지 않습니다. 이때는 (다)의 경우여서 $\neg B_n = \neg \exists x A$만 더합니다. 이것으로 충분합니다. $\Gamma^*$는 무모순이고 $\neg \exists x A$를 원소로 가지므로 [[henkin-set|헨킨 집합]]의 (2)에 의해 $\exists x A \notin \Gamma^*$이고, 증인 조건은 $\exists x A \in \Gamma^*$일 때만 요구됩니다.
:::
