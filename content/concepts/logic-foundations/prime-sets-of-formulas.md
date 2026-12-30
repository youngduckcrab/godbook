---
title: Φ-세계와 늘리기
title_en: Prime Sets Within a Finite Set of Formulas
aliases: [Φ-세계, 파이 세계, 소집합, 소이론, 린덴바움 보조정리의 직관주의 판, prime set of formulas, prime theory, intuitionistic Lindenbaum lemma]
kind: theorem
field: logic-foundations
msc: ["03B20"]
level: undergrad
summary: "부분논리식에 대해 닫힌 유한집합 Φ 를 정하고, 그 안에서 무모순이고 도출에 대해 닫혀 있으며 논리합의 한쪽을 늘 갖는 부분집합을 Φ-세계라 한다. A 가 도출되지 않는 Φ 의 부분집합은 A 가 여전히 도출되지 않는 Φ-세계로 늘어난다. 원소의 개수가 가장 많은 것을 잡으므로 무한히 되풀이하는 구성이 필요 없다."
requires: [intuitionistic-natural-deduction, propositional-formula, subformula-and-occurring-variables, finite-set, subset-of-finite-set, disjoint-union-count, adding-or-removing-an-element, number-of-elements-is-unique, number-of-functions, power-set, well-ordering-principle, mathematical-induction, soundness-for-kripke-models, intuitionistic-laws-of-negation]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Lindenbaum's Lemma 절(intuitionistic logic), prime 의 정의와 늘리기 보조정리, content/intuitionistic-logic/soundness-completeness/lindenbaum.tex:34–134; The Truth Lemma 절의 조건문의 경우, content/intuitionistic-logic/soundness-completeness/truth-lemma.tex:48–57"
    checked: original
    note: "출처는 모든 논리식 가운데서 prime 인 집합을 정의하고, 논리합 전체를 나열해 한 걸음에 논리식 하나씩 더한 합집합으로 늘린다. 이 항목은 유한집합 Φ 안에서 정의하고, 도출되지 않는다는 조건을 지키는 부분집합 가운데 원소의 개수가 가장 많은 것을 잡는다. (5)의 조건문은 출처가 진리 보조정리의 증명 안에서 쓰는 걸음이고, 부정의 경우는 그것을 ⊥ 에 맞춘 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\operatorname{Sub}$는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이며, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. 유한집합 $X$의 원소의 개수를 $|X|$로 쓴다.

**닫힌 집합.** 논리식의 집합 $\Phi$의 모든 원소 $B$에서 $\operatorname{Sub}(B) \subseteq \Phi$일 때 $\Phi$가 **부분논리식에 대해 닫혀 있다**(closed under subformulas)고 한다. 논리식의 집합 $\Gamma$에 대해
$$\operatorname{Sub}[\Gamma] = \bigcup_{B \in \Gamma} \operatorname{Sub}(B)$$
로 쓴다. $\operatorname{Sub}[\emptyset] = \emptyset$이다.

**Φ-세계.** $\Phi$가 부분논리식에 대해 닫힌 논리식의 유한집합일 때, 다음 셋을 만족하는 $\Delta \subseteq \Phi$를 **Φ-세계**(prime subset of $\Phi$)라 한다.

- (무모순) $\Delta \nvdash_{\mathrm i} \bot$
- (닫힘) $B \in \Phi$이고 $\Delta \vdash_{\mathrm i} B$이면 $B \in \Delta$이다.
- (논리합) $(B \lor C) \in \Delta$이면 $B \in \Delta$이거나 $C \in \Delta$이다.

다음이 성립한다. (2)–(5)에서 $\Phi$는 부분논리식에 대해 닫힌 논리식의 유한집합이다.

1. (닫힌 유한집합 만들기) $\Gamma$가 논리식의 유한집합이면 $\operatorname{Sub}[\Gamma]$는 유한집합이고, 부분논리식에 대해 닫혀 있으며, $\Gamma \subseteq \operatorname{Sub}[\Gamma]$이다.
2. (Φ-세계의 원소) $\Delta$가 Φ-세계이면 다음이 성립한다.
   - (i) $B \in \Phi$이면, $B \in \Delta$인 것은 정확히 $\Delta \vdash_{\mathrm i} B$일 때이다. 또 $\bot \notin \Delta$이다.
   - (ii) $(B \land C) \in \Phi$이면, $(B \land C) \in \Delta$인 것은 정확히 $B \in \Delta$이고 $C \in \Delta$일 때이다.
   - (iii) $(B \lor C) \in \Phi$이면, $(B \lor C) \in \Delta$인 것은 정확히 $B \in \Delta$이거나 $C \in \Delta$일 때이다.
   - (iv) $(B \to C) \in \Delta$이고 $B \in \Delta$이면 $C \in \Delta$이다. $\neg B \in \Delta$이면 $B \notin \Delta$이다.
3. (늘리기) $\Delta_0 \subseteq \Phi$이고 $A$가 $\Delta_0 \nvdash_{\mathrm i} A$인 논리식이면($A \in \Phi$가 아니어도 된다), $\Delta_0 \subseteq \Delta$이고 $\Delta \nvdash_{\mathrm i} A$인 Φ-세계 $\Delta$가 있다.
4. (개수) Φ-세계 전체의 집합은 유한집합이고 원소의 개수는 $1$ 이상 $2^{|\Phi|}$ 이하이다.
5. (위의 Φ-세계) $\Delta$가 Φ-세계이면 다음이 성립한다.
   - (i) $(B \to C) \in \Phi$이고 $(B \to C) \notin \Delta$이면, $\Delta \subseteq \Delta'$, $B \in \Delta'$, $C \notin \Delta'$인 Φ-세계 $\Delta'$가 있다.
   - (ii) $\neg B \in \Phi$이고 $\neg B \notin \Delta$이면, $\Delta \subseteq \Delta'$이고 $B \in \Delta'$인 Φ-세계 $\Delta'$가 있다.
:::

:::english
For a finite set $X$ we write $|X|$ for its number of elements.

**Closed sets.** A set $\Phi$ of formulas is **closed under subformulas** if $\operatorname{Sub}(B) \subseteq \Phi$ for every $B \in \Phi$. For a set $\Gamma$ of formulas we write
$$\operatorname{Sub}[\Gamma] = \bigcup_{B \in \Gamma} \operatorname{Sub}(B).$$

**Prime subsets.** Let $\Phi$ be a finite set of formulas closed under subformulas. A set $\Delta \subseteq \Phi$ is a **prime subset of $\Phi$** (a "$\Phi$-world") if

- (consistency) $\Delta \nvdash_{\mathrm i} \bot$;
- (closure) if $B \in \Phi$ and $\Delta \vdash_{\mathrm i} B$, then $B \in \Delta$;
- (disjunction) if $(B \lor C) \in \Delta$, then $B \in \Delta$ or $C \in \Delta$.

The following hold. In (2)–(5), $\Phi$ is a finite set of formulas closed under subformulas.

1. (Finite closed sets) If $\Gamma$ is a finite set of formulas, then $\operatorname{Sub}[\Gamma]$ is finite and closed under subformulas, and $\Gamma \subseteq \operatorname{Sub}[\Gamma]$.
2. (Membership) Let $\Delta$ be a prime subset of $\Phi$.
   - (i) If $B \in \Phi$, then $B \in \Delta$ if and only if $\Delta \vdash_{\mathrm i} B$. Moreover $\bot \notin \Delta$.
   - (ii) If $(B \land C) \in \Phi$, then $(B \land C) \in \Delta$ if and only if $B \in \Delta$ and $C \in \Delta$.
   - (iii) If $(B \lor C) \in \Phi$, then $(B \lor C) \in \Delta$ if and only if $B \in \Delta$ or $C \in \Delta$.
   - (iv) If $(B \to C) \in \Delta$ and $B \in \Delta$, then $C \in \Delta$. If $\neg B \in \Delta$, then $B \notin \Delta$.
3. (Extension) If $\Delta_0 \subseteq \Phi$ and $A$ is a formula (not necessarily in $\Phi$) with $\Delta_0 \nvdash_{\mathrm i} A$, then there is a prime subset $\Delta$ of $\Phi$ with $\Delta_0 \subseteq \Delta$ and $\Delta \nvdash_{\mathrm i} A$.
4. (Number) The set of all prime subsets of $\Phi$ is finite, and its number of elements is at least $1$ and at most $2^{|\Phi|}$.
5. (Prime subsets above) Let $\Delta$ be a prime subset of $\Phi$.
   - (i) If $(B \to C) \in \Phi$ and $(B \to C) \notin \Delta$, then there is a prime subset $\Delta'$ of $\Phi$ with $\Delta \subseteq \Delta'$, $B \in \Delta'$ and $C \notin \Delta'$.
   - (ii) If $\neg B \in \Phi$ and $\neg B \notin \Delta$, then there is a prime subset $\Delta'$ of $\Phi$ with $\Delta \subseteq \Delta'$ and $B \in \Delta'$.
:::

## 직관

크립키 모형의 세계 $w$에서 참인 논리식을 모두 모으면 어떤 집합이 될까요? $\bot$은 들어 있지 않고, 들어 있는 것에서 도출되는 논리식은 건전성에 의해 모두 들어 있습니다. $(B \lor C)$가 들어 있으면 $B$나 $C$가 들어 있습니다. Φ-세계의 세 조건이 바로 이 세 성질입니다. 이 항목은 방향을 거꾸로 하여, 세 성질을 가진 집합을 세계의 후보로 삼습니다. 도출되지 않는 논리식이 참이 아닌 세계를 논리식만으로 만들어 내려는 준비입니다.

논리식 전체를 상대하면 세계의 후보가 무한집합이 되고 만드는 과정도 끝이 없습니다. 그런데 $A$가 참인지 따질 때 실제로 보는 것은 $A$의 부분논리식뿐입니다. 그래서 유한한 질문지 $\Phi$를 먼저 정하고, 질문지에 적힌 논리식에 대해서만 답합니다. Φ-세계는 질문지에서 "참"이라고 답한 문항의 모음입니다.

(3)은 빈칸이 있는 답안을 채우는 일입니다. $A$가 도출되지 않게 하면서 "참"이라는 답을 더는 늘릴 수 없을 만큼 늘리면, 남은 빈칸마다 그것을 참으로 답하는 순간 $A$가 도출됩니다. 이 꽉 찬 상태가 도출에 대해 닫혀 있고 논리합의 한쪽을 갖는다는 것이 증명의 내용입니다. 빈칸은 "거짓"이라는 답이 아닙니다. $B$도 $\neg B$도 들어 있지 않은 Φ-세계가 있을 수 있습니다.

## 증명

:::idea
(3)이 핵심이다. $\Delta_0$을 포함하고 $A$가 도출되지 않는 $\Phi$의 부분집합 가운데 원소의 개수가 가장 많은 $\Delta$를 잡는다. $\Phi$의 원소 $D$가 $\Delta$에 없으면 $\Delta \cup \{D\}$에서는 $A$가 도출된다. (5)는 (3)을 $\Delta \cup \{B\}$에 쓴 것이다.
:::

:::hint
$\Delta \vdash_{\mathrm i} B$이고 $\Delta \cup \{B\} \vdash_{\mathrm i} A$이면 $\Delta \vdash_{\mathrm i} A$이다. 이것이 (닫힘)을 준다.
:::

:::hint
(논리합)에서는 $B$와 $C$가 모두 $\Delta$에 없다고 하고 $\lor\mathrm{E}$를 쓴다.
:::

:::proof
"직관주의 (k)"는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 (k)이다.

**(1)** $|\Gamma|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\operatorname{Sub}[\Gamma]$가 유한집합임을 보인다. $|\Gamma| = 0$이면 [[finite-set]]의 (F2)에 의해 $\Gamma = \emptyset$이고 $\operatorname{Sub}[\Gamma] = \emptyset$이다. $|\Gamma| = k + 1$이면 $\Gamma \ne \emptyset$이므로 원소 $B$를 하나 잡는다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|\Gamma - \{B\}| = k$이고, $\operatorname{Sub}[\Gamma] = \operatorname{Sub}[\Gamma - \{B\}] \cup \operatorname{Sub}(B)$이다. 앞의 것은 귀납 가정에 의해, 뒤의 것은 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 (1)에 의해 유한집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $\operatorname{Sub}[\Gamma]$는 유한집합이다.

$C \in \operatorname{Sub}[\Gamma]$이면 $C \in \operatorname{Sub}(B)$인 $B \in \Gamma$가 있고, 부분논리식 항목의 (2)에 의해 $\operatorname{Sub}(C) \subseteq \operatorname{Sub}(B) \subseteq \operatorname{Sub}[\Gamma]$이다. $B \in \Gamma$이면 같은 항목의 (1)에 의해 $B \in \operatorname{Sub}(B) \subseteq \operatorname{Sub}[\Gamma]$이다.

아래에서 $\Phi$가 닫혀 있으므로 $\neg B \in \Phi$이면 $B \in \Phi$이고, $(B \land C)$, $(B \lor C)$, $(B \to C)$ 가운데 하나가 $\Phi$의 원소이면 $B, C \in \Phi$이다. $\operatorname{Sub}$의 재귀식과 부분논리식 항목의 (1)에 의해 $B$, $C$가 그 부분논리식이기 때문이다. 이것을 (가)라 하자.

**(2)** (i) $B \in \Delta$이면 직관주의 (3)(i)에 의해 $\Delta \vdash_{\mathrm i} B$이고, 거꾸로는 (닫힘)이다. $\bot \in \Delta$이면 $\Delta \vdash_{\mathrm i} \bot$이 되어 (무모순)과 어긋난다.

(ii) $(B \land C) \in \Delta$이면 직관주의 (4)(i)에 의해 $\Delta \vdash_{\mathrm i} B$, $\Delta \vdash_{\mathrm i} C$이고 (가)와 (닫힘)에 의해 $B, C \in \Delta$이다. $B, C \in \Delta$이면 $\Delta \vdash_{\mathrm i} (B \land C)$이고 $(B \land C) \in \Phi$이므로 (닫힘)에 의해 $(B \land C) \in \Delta$이다.

(iii) 한쪽은 (논리합)이다. $B \in \Delta$이거나 $C \in \Delta$이면 직관주의 (4)(ii)에 의해 $\Delta \vdash_{\mathrm i} (B \lor C)$이고 (닫힘)을 쓴다.

(iv) $(B \to C), B \in \Delta$이면 직관주의 (4)(iii)에 의해 $\Delta \vdash_{\mathrm i} C$이고, $\Delta \subseteq \Phi$이므로 (가)에 의해 $C \in \Phi$이며 (닫힘)에 의해 $C \in \Delta$이다. $\neg B, B \in \Delta$이면 직관주의 (4)(iv)에 의해 $\Delta \vdash_{\mathrm i} \bot$이 되어 (무모순)과 어긋난다.

**(3)** $\Delta_0 \subseteq \Sigma \subseteq \Phi$이고 $\Sigma \nvdash_{\mathrm i} A$인 집합 $\Sigma$의 원소의 개수 $|\Sigma|$ 전체의 집합을 $N$이라 하자. $\Sigma$는 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고 $|\Sigma| \le |\Phi|$이다. $\Delta_0$이 이런 $\Sigma$이므로 $N \ne \emptyset$이다. $N$은 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소를 갖고, 원소의 개수가 그 최대 원소인 이런 집합이 있다. 그 하나를 $\Delta$라 하자. $\Delta_0 \subseteq \Delta \subseteq \Phi$이고 $\Delta \nvdash_{\mathrm i} A$이다.

$D \in \Phi$이고 $D \notin \Delta$이면 $\Delta \cup \{D\} \vdash_{\mathrm i} A$이다. 그렇지 않으면 $\Delta \cup \{D\}$도 위와 같은 집합인데 원소 하나를 더하거나 빼기의 (a)에 의해 원소의 개수가 $|\Delta| + 1$이어서 최대라는 것과 어긋난다. 이것을 (나)라 하자. $\Delta$가 Φ-세계임을 보인다.

(무모순) $\Delta \vdash_{\mathrm i} \bot$이면 직관주의 (4)(v)에 의해 $\Delta \vdash_{\mathrm i} A$가 되어 어긋난다.

(닫힘) $B \in \Phi$, $\Delta \vdash_{\mathrm i} B$이고 $B \notin \Delta$라 하자. (나)에 의해 $\Delta \cup \{B\} \vdash_{\mathrm i} A$이고 직관주의 (3)(iii)에 의해 $\Delta \vdash_{\mathrm i} A$가 되어 어긋난다.

(논리합) $(B \lor C) \in \Delta$이고 $B \notin \Delta$, $C \notin \Delta$라 하자. (가)에 의해 $B, C \in \Phi$이므로 (나)에 의해 $\Delta \cup \{B\} \vdash_{\mathrm i} A$, $\Delta \cup \{C\} \vdash_{\mathrm i} A$이다. $\Delta \vdash_{\mathrm i} (B \lor C)$이므로 직관주의 (4)(ii)의 둘째 문장에 의해 $\Delta \vdash_{\mathrm i} A$가 되어 어긋난다.

**(4)** Φ-세계 전체의 집합은 [[power-set|멱집합]] $\mathscr{P}(\Phi)$의 부분집합이다. [[number-of-functions|함수의 개수]]의 (5)에 의해 $|\mathscr{P}(\Phi)| = 2^{|\Phi|}$이므로 유한집합의 부분집합의 1에 의해 Φ-세계는 $2^{|\Phi|}$개 이하이다. 직관주의 (6)에 의해 $\emptyset \nvdash_{\mathrm i} \bot$이므로 (3)을 $\Delta_0 = \emptyset$, $A = \bot$으로 쓰면 Φ-세계가 적어도 하나 있다.

**(5)** (i) $\Delta \cup \{B\} \vdash_{\mathrm i} C$이면 직관주의 (4)(iii)에 의해 $\Delta \vdash_{\mathrm i} (B \to C)$이고, $(B \to C) \in \Phi$이므로 (닫힘)에 의해 $(B \to C) \in \Delta$가 되어 어긋난다. 그러므로 $\Delta \cup \{B\} \nvdash_{\mathrm i} C$이다. (가)에 의해 $\Delta \cup \{B\} \subseteq \Phi$이므로 (3)에 의해 $\Delta \cup \{B\} \subseteq \Delta'$이고 $\Delta' \nvdash_{\mathrm i} C$인 Φ-세계 $\Delta'$가 있다. 직관주의 (3)(i)에 의해 $C \notin \Delta'$이다.

(ii) $\Delta \cup \{B\} \vdash_{\mathrm i} \bot$이면 직관주의 (4)(iv)에 의해 $\Delta \vdash_{\mathrm i} \neg B$이고 (닫힘)에 의해 $\neg B \in \Delta$가 되어 어긋난다. 그러므로 $\Delta \cup \{B\} \nvdash_{\mathrm i} \bot$이고, (가)에 의해 $\Delta \cup \{B\} \subseteq \Phi$이므로 (3)을 $A = \bot$으로 쓰면 된다.
:::

## 예시와 반례

:::example[배중률의 부분논리식으로 만든 Φ-세계]
$E = (p_1 \lor \neg p_1)$이고 $\Phi = \operatorname{Sub}[\{E\}] = \{p_1, \neg p_1, E\}$이면 Φ-세계는 다음 셋입니다.
$$
\begin{gathered}
\Delta_1 = \emptyset, \quad \Delta_2 = \{p_1, E\}, \\
\Delta_3 = \{\neg p_1, E\}
\end{gathered}
$$
[[soundness-for-kripke-models|크립키 모형에 대한 건전성]]의 (3)(i)에 의해 $\nvdash_{\mathrm i} E$이고, $p_1$이나 $\neg p_1$이 도출되면 $E$도 도출되므로 $\nvdash_{\mathrm i} p_1$, $\nvdash_{\mathrm i} \neg p_1$입니다. 그래서 $\emptyset$은 (닫힘)을 만족하고, (무모순)과 (논리합)도 만족합니다. $p_1$만 참인 할당은 $\Delta_2$를, 모두 거짓인 할당은 $\Delta_3$을 만족하므로 두 집합도 (무모순)을 만족하고, (닫힘)과 (논리합)은 원소를 보면 확인됩니다. $p_1$과 $\neg p_1$은 함께 들어갈 수 없고, 어느 하나가 들어가면 $E$가 들어가야 합니다. $\{E\}$는 (논리합)을 만족하지 않습니다. 그래서 $2^3 = 8$개의 부분집합 가운데 셋만 남습니다.
:::

:::example[늘리기가 한 가지로 정해지지 않는다]
같은 $\Phi$에서 $\Delta_0 = \{E\}$, $A = \bot$으로 (3)을 쓰면 $\Delta_2$와 $\Delta_3$이 모두 답입니다. $A = p_1$이면 $\Delta_2$에서는 $p_1$이 도출되므로 $\Delta_3$만 답입니다. 무엇을 도출되지 않게 지키는지에 따라 고를 수 있는 Φ-세계가 달라집니다.
:::

:::counterexample[도출에 대해 닫혀 있어도 Φ-세계가 아닐 수 있다]
위의 $\Phi$에서 $\{E\}$는 (무모순)과 (닫힘)을 만족합니다. $E$에서 $p_1$이나 $\neg p_1$이 도출된다면 고전 논리에서 $E$가 도출되므로 $p_1$이나 $\neg p_1$이 고전 논리의 정리가 되는데 그렇지 않기 때문입니다. 그러나 $E \in \{E\}$이고 $p_1$도 $\neg p_1$도 원소가 아니므로 (논리합)이 깨집니다.
:::

:::counterexample[$\Phi$ 밖의 논리식은 원소가 아니어도 된다]
$\Delta_2 \vdash_{\mathrm i} (p_1 \land p_1)$이지만 $(p_1 \land p_1) \notin \Delta_2$입니다. $(p_1 \land p_1) \notin \Phi$이므로 (닫힘)은 이것을 요구하지 않습니다. (2)(i)에서 $B \in \Phi$라는 가정을 빼면 거짓이 됩니다.
:::

## 확인 질문

:::check[$\Phi = \emptyset$이면 Φ-세계는 무엇인가?]
$\emptyset$ 하나입니다. $\emptyset$은 부분논리식에 대해 닫힌 유한집합이고 그 부분집합은 $\emptyset$뿐입니다. (무모순)은 $\emptyset \nvdash_{\mathrm i} \bot$이고, (닫힘)과 (논리합)은 확인할 논리식이 없습니다. 개수 $1$은 $2^0$과 같습니다.
:::

:::check[$\neg B \in \Phi$이면 모든 Φ-세계가 $B$나 $\neg B$를 원소로 갖는가?]
아닙니다. 위의 $\Phi$에서 $\neg p_1 \in \Phi$이지만 $\Delta_1 = \emptyset$은 $p_1$도 $\neg p_1$도 갖지 않습니다. (5)(ii)가 말하는 것은 $\neg B$가 없으면 $B$를 갖는 Φ-세계가 그 위에 있다는 것입니다.
:::
