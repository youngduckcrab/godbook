---
title: 커리–하워드 대응
title_en: The Curry–Howard Correspondence
aliases: [커리-하워드 대응, 커리 하워드 동형, 명제는 유형이다, 증명 항, Curry-Howard isomorphism, propositions as types, proofs as programs, proof term]
kind: theorem
field: logic-foundations
msc: ["03B40", "03B20"]
level: undergrad
summary: "직관주의 자연연역의 규칙마다 상수 하나를 두고 유형을 주면, 논리식 A 가 가정에서 직관주의로 도출되는 것은 정확히 그 가정을 맥락으로 하여 유형 A 를 갖는 람다 항이 있을 때이다. 가정을 버리는 규칙은 추상화가 되고, 조건문을 쓰는 규칙은 적용이 된다."
requires: [simply-typed-lambda-terms, generation-and-substitution-for-typing, intuitionistic-natural-deduction, intuitionistic-laws-of-negation, disjunction-property-of-intuitionistic-logic, natural-deduction-propositional, propositional-formula, unique-readability-of-propositional-formulas, string-of-symbols, lambda-term, free-variables-of-a-lambda-term, renaming-and-simultaneous-substitution, named-abstraction, finite-set, set-operations, well-ordering-principle, strong-normalization-of-simple-types, closed-normal-forms-of-simple-types, beta-normal-form]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.2절 Connections to propositional logic, p.54–55; 6.4절 An alternative presentation of natural deduction, p.58–59; 6.5절 The Curry-Howard Isomorphism, p.60–61; 6.10절 Disjunction and sum types, p.66–68(Table 5, p.68)"
    checked: original
    note: "출처는 도출에서 항으로, 항에서 도출로 가는 두 번역을 주고 그것이 알파 동치를 빼면 서로 역이라고 적는다. 항에서 도출로 가는 쪽은 규칙을 하나씩 옮긴다고만 하고 자세한 것을 생략한다. 이 항목은 맥락이 집합인 판단을 쓰므로 도출과 항의 일대일 대응이 아니라 도출된다는 것과 항이 있다는 것의 동치를 증명한다. 출처는 짝, 성분, 두 끼워 넣기, 경우 나누기, 거짓에서 나오는 항을 새로운 꼴의 항으로 두고 ¬A 를 A → ⊥ 의 줄임말로 쓰지만, 여기서는 이것들을 상수로 두고 부정에도 상수 둘을 준다. 도출의 규칙과 항의 규칙을 짝짓는 길은 출처와 같다."
  - ref: open-logic-project-text
    loc: "Proof Terms 절, content/proof-theory/propositions-as-types/proof-terms.tex:11–120; Types 절, content/proof-theory/propositions-as-types/types.tex:19–58; Converting Derivations to Proof Terms 절, content/proof-theory/propositions-as-types/proofs-to-terms.tex:22–36; Recovering Derivations from Proof Terms 절, content/proof-theory/propositions-as-types/terms-to-proofs.tex:11–94; Introduction 절의 대응표, content/proof-theory/propositions-as-types/introduction.tex:116–136"
    checked: original
    note: "출처의 맥락은 변수와 논리식의 쌍의 집합이고, 추상화가 묶는 변수에 유형을 적어 항마다 유형이 하나뿐이게 한다. 이 항목은 항에 유형을 적지 않으므로 한 항이 여러 유형을 갖는다."
  - ref: plfa
    loc: "Negation 장, Excluded middle is irrefutable 절(em-irrefutable), src/plfa/part1/Negation.lagda.md:306–357; Connectives 장, Implication is function 절(currying), src/plfa/part1/Connectives.lagda.md:664–689"
    checked: original
    note: "'배중률의 이중부정의 증명 항'은 em-irrefutable 의 항과 같은 짜임이고, 출처는 부정이 A → ⊥ 여서 부정의 상수가 없다. '인수를 하나로 묶기와 풀기'의 두 항은 currying 의 두 함수와 같다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{Frm}$, 명제 변수와 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\vdash_{\mathrm i}$는 [[intuitionistic-natural-deduction|직관주의 자연연역]]의 것이다. 유형, 유형 맥락, $\Gamma_n$, $A \cdot \Gamma$, 상수의 유형 배정 $\mathcal{T}$, $\Gamma \vdash_{\mathcal{T}} M : A$, 여러 화살표를 오른쪽부터 묶는 약속은 [[simply-typed-lambda-terms|단순 유형]]의 것이고, 기호열의 길이와 $\varepsilon$은 [[string-of-symbols|기호열]]의 것이다. 상수 $\mathsf{c}_n$과 [[lambda-term|람다 항]]은 람다 항 항목의 것, $\operatorname{ren}_\xi$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이다. 아래에서 $A$, $B$, $C$, $D$는 논리식(곧 유형)이고, $\Gamma$, $\Gamma'$은 유형 맥락, $\Delta$는 $\mathrm{Frm}$의 부분집합, $L$, $M$, $N$은 항이다.

**가정의 집합.** 유형 맥락 $\Gamma$에 나오는 논리식 전체의 집합을
$$
\begin{aligned}
&\operatorname{As}(\Gamma) \\
&\quad = \{\Gamma_n : 0 \le n < \operatorname{len}(\Gamma)\}
\end{aligned}
$$
로 쓰고 $\Gamma$의 **가정의 집합**이라 한다. $\Gamma$는 순서가 있고 같은 논리식이 되풀이될 수 있는 기호열이고, $\operatorname{As}(\Gamma)$는 순서와 되풀이를 잊은 집합이다.

**규칙의 상수.** 상수 아홉 개에 이름을 붙인다.
$$
\begin{gathered}
\mathsf{pair} = \mathsf{c}_0, \quad \mathsf{pr}_1 = \mathsf{c}_1, \quad \mathsf{pr}_2 = \mathsf{c}_2, \\
\mathsf{in}_1 = \mathsf{c}_3, \quad \mathsf{in}_2 = \mathsf{c}_4, \quad \mathsf{case} = \mathsf{c}_5, \\
\mathsf{abort} = \mathsf{c}_6, \quad \mathsf{neg} = \mathsf{c}_7, \\
\mathsf{unneg} = \mathsf{c}_8
\end{gathered}
$$
상수의 유형 배정 $\mathcal{T}_{\mathrm i}$를 다음과 같이 정한다. 각 상수에 허락하는 유형은 $A$, $B$, $C$가 모든 논리식일 때의 다음 유형 전체이고, $n \ge 9$이면 $\mathcal{T}_{\mathrm i}(n) = \emptyset$이다.
$$
\begin{aligned}
\mathsf{pair} &: A \to B \to (A \land B), \\
\mathsf{pr}_1 &: (A \land B) \to A, \\
\mathsf{pr}_2 &: (A \land B) \to B, \\
\mathsf{in}_1 &: A \to (A \lor B), \\
\mathsf{in}_2 &: B \to (A \lor B), \\
\mathsf{case} &: (A \lor B) \to (A \to C) \\
&\quad \to (B \to C) \to C, \\
\mathsf{abort} &: \bot \to A, \\
\mathsf{neg} &: (A \to \bot) \to \neg A, \\
\mathsf{unneg} &: \neg A \to A \to \bot
\end{aligned}
$$

**증명 항.** $\Gamma \vdash_{\mathcal{T}_{\mathrm i}} M : A$를 $\Gamma \vdash_{\mathrm i} M : A$로 줄여 쓰고, 이때 $M$을 맥락 $\Gamma$에서 $A$의 **증명 항**(proof term)이라 한다. $\vdash_{\mathrm i}$의 오른쪽에 쌍점이 있으면 유형 판단이고, 없으면 논리식의 도출이다.

다음이 성립한다.

1. (맥락과 가정의 집합)
   - (i) $\operatorname{As}(\varepsilon) = \emptyset$이고 $\operatorname{As}(A \cdot \Gamma) = \operatorname{As}(\Gamma) \cup \{A\}$이다. $\operatorname{As}(\Gamma) = \emptyset$이면 $\Gamma = \varepsilon$이다.
   - (ii) $\operatorname{As}(\Gamma)$는 유한집합이고, $\Delta$가 유한집합이면 $\operatorname{As}(\Gamma) = \Delta$인 맥락 $\Gamma$가 있다.
   - (iii) $\mathcal{T}$가 상수의 유형 배정이고 $\Gamma \vdash_{\mathcal{T}} M : A$이며, 모든 $n \in \operatorname{FV}(M)$에서 $\Gamma_n \in \operatorname{As}(\Gamma')$이라 하자. 그러면 $\Gamma' \vdash_{\mathcal{T}} \operatorname{ren}_\xi(M) : A$인 이름 바꾸기 $\xi$가 있다. 특히 $\operatorname{As}(\Gamma) \subseteq \operatorname{As}(\Gamma')$이면 그렇다.
2. (증명 항의 되읽기)
   - (i) $\Gamma \vdash_{\mathrm i} \mathsf{pair}\,M\,N : D$인 것은 정확히 $D = (A \land B)$, $\Gamma \vdash_{\mathrm i} M : A$, $\Gamma \vdash_{\mathrm i} N : B$인 $A$, $B$가 있을 때이다.
   - (ii) $\Gamma \vdash_{\mathrm i} \mathsf{pr}_1 M : D$인 것은 정확히 $\Gamma \vdash_{\mathrm i} M : (D \land B)$인 $B$가 있을 때이고, $\Gamma \vdash_{\mathrm i} \mathsf{pr}_2 M : D$인 것은 정확히 $\Gamma \vdash_{\mathrm i} M : (A \land D)$인 $A$가 있을 때이다.
   - (iii) $\Gamma \vdash_{\mathrm i} \mathsf{in}_1 M : D$인 것은 정확히 $D = (A \lor B)$이고 $\Gamma \vdash_{\mathrm i} M : A$인 $A$, $B$가 있을 때이다. $\Gamma \vdash_{\mathrm i} \mathsf{in}_2 M : D$인 것은 정확히 $D = (A \lor B)$이고 $\Gamma \vdash_{\mathrm i} M : B$인 $A$, $B$가 있을 때이다.
   - (iv) $\Gamma \vdash_{\mathrm i} \mathsf{case}\,L\,M\,N : D$인 것은 정확히 $\Gamma \vdash_{\mathrm i} L : (A \lor B)$, $\Gamma \vdash_{\mathrm i} M : A \to D$, $\Gamma \vdash_{\mathrm i} N : B \to D$인 $A$, $B$가 있을 때이다.
   - (v) $\Gamma \vdash_{\mathrm i} \mathsf{abort}\,M : D$인 것은 정확히 $\Gamma \vdash_{\mathrm i} M : \bot$일 때이다.
   - (vi) $\Gamma \vdash_{\mathrm i} \mathsf{neg}\,M : D$인 것은 정확히 $D = \neg A$이고 $\Gamma \vdash_{\mathrm i} M : A \to \bot$인 $A$가 있을 때이다. $\Gamma \vdash_{\mathrm i} \mathsf{unneg}\,M : D$인 것은 정확히 $D = (A \to \bot)$이고 $\Gamma \vdash_{\mathrm i} M : \neg A$인 $A$가 있을 때이다.
3. (상수의 유형은 도출된다) 모든 수 $n$과 모든 $E \in \mathcal{T}_{\mathrm i}(n)$에서 $\vdash_{\mathrm i} E$이다.
4. (커리–하워드 대응)
   - (i) (항에서 도출로) $\Gamma \vdash_{\mathrm i} M : A$이면 $\{\Gamma_n : n \in \operatorname{FV}(M)\} \vdash_{\mathrm i} A$이다. 따라서 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$이다.
   - (ii) (도출에서 항으로) $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$이면 $\Gamma \vdash_{\mathrm i} M : A$인 항 $M$이 있다.
   - (iii) (대응) $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$인 것은 정확히 $\Gamma \vdash_{\mathrm i} M : A$인 항 $M$이 있을 때이다. $\Delta$가 유한집합이 아니어도, $\Delta \vdash_{\mathrm i} A$인 것은 정확히 $\operatorname{As}(\Gamma) \subseteq \Delta$이고 $\Gamma \vdash_{\mathrm i} M : A$인 $\Gamma$와 $M$이 있을 때이다. 특히 $\vdash_{\mathrm i} A$인 것은 정확히 $\varepsilon \vdash_{\mathrm i} M : A$인 항 $M$이 있을 때이다.
5. (논리의 정리가 항에 대해 말하는 것) $p$, $q$는 서로 다른 명제 변수이다.
   - (i) $\varepsilon \vdash_{\mathrm i} M : \bot$인 항 $M$은 없고, $\varepsilon \vdash_{\mathrm i} M : p$인 항 $M$도 없다.
   - (ii) $\varepsilon \vdash_{\mathrm i} M : (A \lor B)$인 항 $M$이 있으면, $\varepsilon \vdash_{\mathrm i} N : A$이거나 $\varepsilon \vdash_{\mathrm i} N : B$인 항 $N$이 있다.
   - (iii) $(p \lor \neg p)$, $\neg\neg p \to p$, $((p \to q) \to p) \to p$ 가운데 어느 것도 $\varepsilon$에서 증명 항을 갖지 않는다.
:::

:::english
Here $A$, $B$, $C$, $D$ are formulas (that is, types), $\Gamma$, $\Gamma'$ are typing contexts, $\Delta$ is a subset of $\mathrm{Frm}$, and $L$, $M$, $N$ are terms.

**Set of assumptions.** The set of all formulas occurring in a typing context $\Gamma$ is written
$$
\begin{aligned}
&\operatorname{As}(\Gamma) \\
&\quad = \{\Gamma_n : 0 \le n < \operatorname{len}(\Gamma)\}
\end{aligned}
$$
and called the **set of assumptions** of $\Gamma$. The context $\Gamma$ is a string, with an order and possible repetitions; $\operatorname{As}(\Gamma)$ is the set that forgets both.

**Constants for the rules.** Nine constants are given names.
$$
\begin{gathered}
\mathsf{pair} = \mathsf{c}_0, \quad \mathsf{pr}_1 = \mathsf{c}_1, \quad \mathsf{pr}_2 = \mathsf{c}_2, \\
\mathsf{in}_1 = \mathsf{c}_3, \quad \mathsf{in}_2 = \mathsf{c}_4, \quad \mathsf{case} = \mathsf{c}_5, \\
\mathsf{abort} = \mathsf{c}_6, \quad \mathsf{neg} = \mathsf{c}_7, \\
\mathsf{unneg} = \mathsf{c}_8
\end{gathered}
$$
The type assignment $\mathcal{T}_{\mathrm i}$ for constants is defined as follows. The types allowed for each constant are all the following ones, with $A$, $B$, $C$ ranging over all formulas, and $\mathcal{T}_{\mathrm i}(n) = \emptyset$ for $n \ge 9$.
$$
\begin{aligned}
\mathsf{pair} &: A \to B \to (A \land B), \\
\mathsf{pr}_1 &: (A \land B) \to A, \\
\mathsf{pr}_2 &: (A \land B) \to B, \\
\mathsf{in}_1 &: A \to (A \lor B), \\
\mathsf{in}_2 &: B \to (A \lor B), \\
\mathsf{case} &: (A \lor B) \to (A \to C) \\
&\quad \to (B \to C) \to C, \\
\mathsf{abort} &: \bot \to A, \\
\mathsf{neg} &: (A \to \bot) \to \neg A, \\
\mathsf{unneg} &: \neg A \to A \to \bot
\end{aligned}
$$

**Proof terms.** We abbreviate $\Gamma \vdash_{\mathcal{T}_{\mathrm i}} M : A$ to $\Gamma \vdash_{\mathrm i} M : A$, and then call $M$ a **proof term** of $A$ in the context $\Gamma$. With a colon on the right, $\vdash_{\mathrm i}$ denotes a typing judgment; without one it denotes derivability of a formula.

The following hold.

1. (Contexts and sets of assumptions)
   - (i) $\operatorname{As}(\varepsilon) = \emptyset$ and $\operatorname{As}(A \cdot \Gamma) = \operatorname{As}(\Gamma) \cup \{A\}$. If $\operatorname{As}(\Gamma) = \emptyset$, then $\Gamma = \varepsilon$.
   - (ii) $\operatorname{As}(\Gamma)$ is finite, and if $\Delta$ is finite, then $\operatorname{As}(\Gamma) = \Delta$ for some context $\Gamma$.
   - (iii) Let $\mathcal{T}$ be a type assignment for constants, let $\Gamma \vdash_{\mathcal{T}} M : A$, and suppose $\Gamma_n \in \operatorname{As}(\Gamma')$ for all $n \in \operatorname{FV}(M)$. Then $\Gamma' \vdash_{\mathcal{T}} \operatorname{ren}_\xi(M) : A$ for some renaming $\xi$. In particular this holds if $\operatorname{As}(\Gamma) \subseteq \operatorname{As}(\Gamma')$.
2. (Generation for proof terms)
   - (i) $\Gamma \vdash_{\mathrm i} \mathsf{pair}\,M\,N : D$ if and only if $D = (A \land B)$, $\Gamma \vdash_{\mathrm i} M : A$ and $\Gamma \vdash_{\mathrm i} N : B$ for some $A$, $B$.
   - (ii) $\Gamma \vdash_{\mathrm i} \mathsf{pr}_1 M : D$ if and only if $\Gamma \vdash_{\mathrm i} M : (D \land B)$ for some $B$; and $\Gamma \vdash_{\mathrm i} \mathsf{pr}_2 M : D$ if and only if $\Gamma \vdash_{\mathrm i} M : (A \land D)$ for some $A$.
   - (iii) $\Gamma \vdash_{\mathrm i} \mathsf{in}_1 M : D$ if and only if $D = (A \lor B)$ and $\Gamma \vdash_{\mathrm i} M : A$ for some $A$, $B$. $\Gamma \vdash_{\mathrm i} \mathsf{in}_2 M : D$ if and only if $D = (A \lor B)$ and $\Gamma \vdash_{\mathrm i} M : B$ for some $A$, $B$.
   - (iv) $\Gamma \vdash_{\mathrm i} \mathsf{case}\,L\,M\,N : D$ if and only if $\Gamma \vdash_{\mathrm i} L : (A \lor B)$, $\Gamma \vdash_{\mathrm i} M : A \to D$ and $\Gamma \vdash_{\mathrm i} N : B \to D$ for some $A$, $B$.
   - (v) $\Gamma \vdash_{\mathrm i} \mathsf{abort}\,M : D$ if and only if $\Gamma \vdash_{\mathrm i} M : \bot$.
   - (vi) $\Gamma \vdash_{\mathrm i} \mathsf{neg}\,M : D$ if and only if $D = \neg A$ and $\Gamma \vdash_{\mathrm i} M : A \to \bot$ for some $A$. $\Gamma \vdash_{\mathrm i} \mathsf{unneg}\,M : D$ if and only if $D = (A \to \bot)$ and $\Gamma \vdash_{\mathrm i} M : \neg A$ for some $A$.
3. (The types of the constants are derivable) $\vdash_{\mathrm i} E$ for all numbers $n$ and all $E \in \mathcal{T}_{\mathrm i}(n)$.
4. (The Curry–Howard correspondence)
   - (i) (From terms to derivations) If $\Gamma \vdash_{\mathrm i} M : A$, then $\{\Gamma_n : n \in \operatorname{FV}(M)\} \vdash_{\mathrm i} A$. Hence $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$.
   - (ii) (From derivations to terms) If $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$, then $\Gamma \vdash_{\mathrm i} M : A$ for some term $M$.
   - (iii) (Correspondence) $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$ if and only if $\Gamma \vdash_{\mathrm i} M : A$ for some term $M$. Even if $\Delta$ is not finite, $\Delta \vdash_{\mathrm i} A$ if and only if $\operatorname{As}(\Gamma) \subseteq \Delta$ and $\Gamma \vdash_{\mathrm i} M : A$ for some $\Gamma$ and $M$. In particular, $\vdash_{\mathrm i} A$ if and only if $\varepsilon \vdash_{\mathrm i} M : A$ for some term $M$.
5. (What theorems of logic say about terms) Let $p$, $q$ be distinct propositional variables.
   - (i) There is no term $M$ with $\varepsilon \vdash_{\mathrm i} M : \bot$, and no term $M$ with $\varepsilon \vdash_{\mathrm i} M : p$.
   - (ii) If $\varepsilon \vdash_{\mathrm i} M : (A \lor B)$ for some term $M$, then $\varepsilon \vdash_{\mathrm i} N : A$ or $\varepsilon \vdash_{\mathrm i} N : B$ for some term $N$.
   - (iii) None of $(p \lor \neg p)$, $\neg\neg p \to p$ and $((p \to q) \to p) \to p$ has a proof term in $\varepsilon$.
:::

## 직관

유형을 붙이는 규칙에서 항을 지우고 유형만 읽어 봅니다. 추상화의 규칙은 "$A$를 가정에 더해 $B$를 얻었으면 $A \to B$를 얻는다"가 되고, 적용의 규칙은 "$A \to B$와 $A$에서 $B$를 얻는다"가 됩니다. 자연연역에서 조건문을 넣고 빼는 규칙과 같은 말입니다. 그래서 항은 어느 규칙을 어떤 차례로 썼는지 적어 둔 기록으로 읽을 수 있습니다.

요리에 비유하면 논리식은 요리의 이름이고 증명 항은 조리법입니다. 맥락은 부엌에 있는 재료의 목록이고, $A \to B$의 증명 항은 $A$를 받으면 $B$를 만드는 조리법입니다. 어떤 요리를 만들 수 있다는 것과 그 조리법이 있다는 것은 같은 말입니다. (4)가 이것입니다.

조건문 말고 다른 연결사에는 적용이나 추상화가 바로 대응하지 않습니다. 그래서 규칙마다 상수를 하나씩 두고(꼴이 둘인 규칙에는 둘) 전제에서 결론으로 가는 함수의 유형을 줍니다. 전제가 $A$와 $B$이고 결론이 $(A \land B)$인 규칙은 유형이 $A \to B \to (A \land B)$인 상수가 됩니다. 가정을 버리는 규칙에서는 버리는 가정을 먼저 추상화로 묶고 그 결과를 상수에 줍니다. 경우를 나누는 $\mathsf{case}$가 함수 둘을 인수로 받는 까닭입니다.

두 쪽의 맥락은 모양이 다릅니다. 논리의 가정은 집합이라 같은 것을 두 번 셀 수 없고 순서도 없습니다. 유형 맥락은 기호열이라 번호가 있고 되풀이됩니다. 가정 $A$가 있는 자리에서 다시 $A$를 가정했다 버리면 논리에서는 어느 $A$를 썼는지 남지 않지만, 항에서는 변수의 번호가 다릅니다. (1)의 (iii)이 두 모양을 이어 줍니다. 가정의 집합만 맞으면 변수의 번호를 바꾸어 다른 맥락으로 옮길 수 있습니다.

## 증명

:::idea
항에서 도출로 가는 쪽은 유형에 대한 귀납이고, 상수가 나오는 자리에서 (3)을 쓴다. 도출에서 항으로 가는 쪽은 $\mathrm{Der}_{\mathrm i}$에 대한 귀납이다. 귀납으로 보일 성질을 "맥락의 논리식을 모두 갖춘 **모든** 유형 맥락에서 증명 항이 있다"로 두면, 규칙마다 다른 맥락과 버리는 가정이 저절로 맞추어진다.
:::

:::hint
$\Delta - \{A\} \subseteq \operatorname{As}(\Gamma)$이면 $\Delta \subseteq \operatorname{As}(A \cdot \Gamma)$이다. $A$가 $\Delta$에 있든 없든, $\Gamma$에 이미 $A$가 있든 없든 성립한다.
:::

:::hint
(2)는 되읽기의 (1)의 (v)로 인수의 유형을 얻고, 상수에 허락한 유형과 견주어 논리식의 유일한 읽기를 쓴다.
:::

:::proof
[[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 진술을 "되읽기의 (1)", 단순 유형의 진술을 "유형의 (1)", 직관주의 자연연역의 진술을 "직관주의 (3)"처럼 인용한다.

**(1)** (i) $\operatorname{len}(\varepsilon) = 0$이므로 $\operatorname{As}(\varepsilon) = \emptyset$이다. $(A \cdot \Gamma)_0 = A$이고 $(A \cdot \Gamma)_{n+1} = \Gamma_n$이므로 둘째 등식이 성립한다. $\operatorname{len}(\Gamma) \ge 1$이면 $\Gamma_0 \in \operatorname{As}(\Gamma)$이므로, $\operatorname{As}(\Gamma) = \emptyset$이면 $\operatorname{len}(\Gamma) = 0$이고 $\Gamma = \varepsilon$이다(기호열의 (1)).

(ii) $\Gamma_n = \Gamma(n + 1)$이므로 $\operatorname{As}(\Gamma)$는 $\Gamma$에 나오는 기호 전체의 집합이고, 기호열의 (6)에 의해 유한집합이다. $\Delta$가 유한집합이면 [[finite-set|유한집합]]의 정의에 의해 어떤 정수 $k \ge 0$에서 $\{1, \dots, k\}$에서 $\Delta$로의 전단사가 있다. 이것을 $\mathrm{Frm}$으로의 함수로 본 것이 길이 $k$인 기호열 $\Gamma$이고 $\operatorname{As}(\Gamma) = \Delta$이다.

(iii) 수 $n$에 대하여, $n < \operatorname{len}(\Gamma)$이고 $\Gamma_n \in \operatorname{As}(\Gamma')$이면 $m < \operatorname{len}(\Gamma')$이고 $\Gamma'_m = \Gamma_n$인 가장 작은 수 $m$을 $\xi(n)$이라 하고([[well-ordering-principle|정렬 원리]]), 그 밖에는 $\xi(n) = 0$으로 둔다. $n \in \operatorname{FV}(M)$이면 유형의 (4)에 의해 $n < \operatorname{len}(\Gamma)$이고, 가정에 의해 $\xi(n) < \operatorname{len}(\Gamma')$이며 $\Gamma_n = \Gamma'_{\xi(n)}$이다. 되읽기의 (2)에 의해 $\Gamma' \vdash_{\mathcal{T}} \operatorname{ren}_\xi(M) : A$이다. $\operatorname{As}(\Gamma) \subseteq \operatorname{As}(\Gamma')$이면 유형의 (4)에 의해 가정이 성립한다.

**(2)** $c$가 아홉 상수 가운데 하나이고 $k \ge 1$일 때, 되읽기의 (1)의 (v)와 (ii)에 의해 $\Gamma \vdash_{\mathrm i} cN_1 \cdots N_k : D$인 것은 정확히 다음과 같은 유형 $B_1, \dots, B_k$가 있을 때이다. $B_1 \to \cdots \to B_k \to D$가 $c$에 허락한 유형이고, 모든 $i$에서 $\Gamma \vdash_{\mathrm i} N_i : B_i$이다. 허락한 유형과 견줄 때는 논리식의 [[unique-readability-of-propositional-formulas|유일한 읽기]]의 (5)에 의해 바깥 화살표부터 차례로 양쪽이 같다.

- (i) $B_1 \to B_2 \to D$가 $A \to B \to (A \land B)$ 꼴인 것은 정확히 $D = (B_1 \land B_2)$일 때이다. $A = B_1$, $B = B_2$이다.
- (ii) $B_1 \to D$가 $\mathsf{pr}_1$에 허락한 유형인 것은 정확히 $B_1 = (D \land B)$인 $B$가 있을 때이고, $\mathsf{pr}_2$에 허락한 유형인 것은 정확히 $B_1 = (A \land D)$인 $A$가 있을 때이다.
- (iii) $B_1 \to D$가 $\mathsf{in}_1$에 허락한 유형인 것은 정확히 $D = (B_1 \lor B)$인 $B$가 있을 때이고, $\mathsf{in}_2$에 허락한 유형인 것은 정확히 $D = (A \lor B_1)$인 $A$가 있을 때이다.
- (iv) $B_1 \to B_2 \to B_3 \to D$가 $\mathsf{case}$에 허락한 유형인 것은 정확히 $B_1 = (A \lor B)$, $B_2 = (A \to D)$, $B_3 = (B \to D)$인 $A$, $B$가 있을 때이다.
- (v) $B_1 \to D$가 $\mathsf{abort}$에 허락한 유형인 것은 정확히 $B_1 = \bot$일 때이다.
- (vi) $B_1 \to D$가 $\mathsf{neg}$에 허락한 유형인 것은 정확히 $B_1 = (A \to \bot)$이고 $D = \neg A$인 $A$가 있을 때이고, $\mathsf{unneg}$에 허락한 유형인 것은 정확히 $B_1 = \neg A$이고 $D = (A \to \bot)$인 $A$가 있을 때이다.

**(3)** 모두 직관주의 (5)의 연역 정리로 가정을 옮겨 보인다. 가정에 든 논리식은 직관주의 (3)(i)에 의해 도출된다.

- $\mathsf{pair}$: 직관주의 (4)(i)에 의해 $\{A\} \cup \{B\} \vdash_{\mathrm i} (A \land B)$이다. 연역 정리를 두 번 쓴다.
- $\mathsf{pr}_1$, $\mathsf{pr}_2$: 직관주의 (4)(i)에 의해 $(A \land B) \vdash_{\mathrm i} A$이고 $(A \land B) \vdash_{\mathrm i} B$이다.
- $\mathsf{in}_1$, $\mathsf{in}_2$: 직관주의 (4)(ii)에 의해 $A \vdash_{\mathrm i} (A \lor B)$이고 $B \vdash_{\mathrm i} (A \lor B)$이다.
- $\mathsf{case}$: 직관주의 (4)(iii)에 의해 $\{A \to C\} \cup \{A\} \vdash_{\mathrm i} C$이고 $\{B \to C\} \cup \{B\} \vdash_{\mathrm i} C$이다. 직관주의 (4)(ii)에 의해 세 가정 $(A \lor B)$, $A \to C$, $B \to C$에서 $C$가 도출된다. 연역 정리를 세 번 쓴다.
- $\mathsf{abort}$: 직관주의 (4)(v)에 의해 $\bot \vdash_{\mathrm i} A$이다.
- $\mathsf{neg}$: [[intuitionistic-laws-of-negation|부정의 법칙]]의 (1)에 의해 $(A \to \bot) \vdash_{\mathrm i} \neg A$이다.
- $\mathsf{unneg}$: 같은 (1)에 의해 $\neg A \vdash_{\mathrm i} (A \to \bot)$이다.

$n \ge 9$이면 $\mathcal{T}_{\mathrm i}(n)$에 원소가 없다.

**(4)** (i) 먼저 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$를 보인다. 이것이 성립하는 유형 판단 $(\Gamma, M, A)$ 전체의 집합을 $Q$라 하고 유형의 (2)를 쓴다. $n < \operatorname{len}(\Gamma)$이면 $\Gamma_n \in \operatorname{As}(\Gamma)$이므로 $(\Gamma, v_n, \Gamma_n) \in Q$이다. $E \in \mathcal{T}_{\mathrm i}(n)$이면 (3)과 직관주의 (3)(ii)에 의해 $(\Gamma, \mathsf{c}_n, E) \in Q$이다. $(A \cdot \Gamma, M, B) \in Q$이면 (1)의 (i)에 의해 $\operatorname{As}(\Gamma) \cup \{A\} \vdash_{\mathrm i} B$이고, 직관주의 (4)(iii)에 의해 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} (A \to B)$이므로 $(\Gamma, \lambda M, A \to B) \in Q$이다. $(\Gamma, M, A \to B)$와 $(\Gamma, N, A)$가 $Q$의 원소이면 직관주의 (4)(iii)에 의해 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} B$이므로 $(\Gamma, MN, B) \in Q$이다. 따라서 $\Gamma \vdash_{\mathrm i} M : A$이면 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$이다.

이제 $\Gamma \vdash_{\mathrm i} M : A$이고 $\Delta = \{\Gamma_n : n \in \operatorname{FV}(M)\}$이라 하자. 유형의 (4)에 의해 $\operatorname{FV}(M)$의 원소는 모두 $\operatorname{len}(\Gamma)$보다 작으므로 $\Delta \subseteq \operatorname{As}(\Gamma)$이다. $\operatorname{As}(\Gamma') = \Delta$인 맥락 $\Gamma'$을 만든다. $\Delta = \emptyset$이면 $\Gamma' = \varepsilon$으로 둔다. $\Delta \ne \emptyset$이면 $\Delta$의 원소 $D$를 하나 잡고, $\Gamma$와 길이가 같고 $n \in \operatorname{FV}(M)$이면 $\Gamma'_n = \Gamma_n$, 그렇지 않으면 $\Gamma'_n = D$인 맥락을 $\Gamma'$이라 한다. 어느 쪽이든 $\operatorname{As}(\Gamma') = \Delta$이다. (1)의 (iii)에 의해 $\Gamma' \vdash_{\mathrm i} \operatorname{ren}_\xi(M) : A$인 $\xi$가 있고, 방금 보인 것에 의해 $\Delta \vdash_{\mathrm i} A$이다.

(ii) 판단 $(\Delta, A)$의 성질 "$\Delta \subseteq \operatorname{As}(\Gamma)$인 모든 유형 맥락 $\Gamma$에서 $\Gamma \vdash_{\mathrm i} M : A$인 항 $M$이 있다"를 $P$라 하고, $\mathrm{Der}_{\mathrm i}$의 모든 원소가 $P$를 가진다는 것을 직관주의 (2)(ii)의 귀납으로 보인다. 규칙의 이름과 꼴은 [[natural-deduction-propositional|명제 논리의 자연연역]]의 것이다.

공리 $(\{A\}, A)$에서 $\{A\} \subseteq \operatorname{As}(\Gamma)$이면 $\Gamma_n = A$인 $n < \operatorname{len}(\Gamma)$이 있고, $\Gamma \vdash_{\mathrm i} v_n : A$이다.

규칙의 전제가 $P$를 가진다고 하자. 결론의 맥락이 $\operatorname{As}(\Gamma)$의 부분집합인 $\Gamma$를 잡는다. 아래에서 $\Delta$, $\Theta$, $\Xi$는 전제의 맥락이다. 버리는 가정이 $A$인 전제의 맥락 $\Delta$에 대해서는 $\Delta - \{A\} \subseteq \operatorname{As}(\Gamma)$이고
$$
\Delta \subseteq \operatorname{As}(\Gamma) \cup \{A\} = \operatorname{As}(A \cdot \Gamma)
$$
이다. 이것을 (가)라 하자.

- $\land\mathrm{I}$: $\Delta$와 $\Theta$가 $\operatorname{As}(\Gamma)$의 부분집합이므로 $\Gamma \vdash_{\mathrm i} M : A$, $\Gamma \vdash_{\mathrm i} N : B$인 $M$, $N$이 있고, (2)의 (i)에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{pair}\,M\,N : (A \land B)$이다.
- $\land\mathrm{E}$: $\Gamma \vdash_{\mathrm i} M : (A \land B)$인 $M$이 있고, (2)의 (ii)에 의해 $\mathsf{pr}_1 M$과 $\mathsf{pr}_2 M$이 각각 유형 $A$, $B$를 갖는다.
- $\lor\mathrm{I}$: 전제의 논리식이 $A$이면 $\mathsf{in}_1 M$을, $B$이면 $\mathsf{in}_2 M$을 잡는다((2)의 (iii)).
- $\lor\mathrm{E}$: 전제가 $(\Delta, (A \lor B))$, $(\Theta, C)$, $(\Xi, C)$이고 뒤의 둘에서 $A$와 $B$를 버린다. $\Gamma \vdash_{\mathrm i} L : (A \lor B)$인 $L$이 있다. (가)에 의해 $A \cdot \Gamma \vdash_{\mathrm i} M : C$, $B \cdot \Gamma \vdash_{\mathrm i} N : C$인 $M$, $N$이 있고, 유형의 (1)의 (iii)에 의해 $\lambda M$, $\lambda N$은 $\Gamma$에서 유형 $A \to C$, $B \to C$를 갖는다. (2)의 (iv)에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{case}\,L\,(\lambda M)\,(\lambda N) : C$이다.
- ${\to}\mathrm{I}$: 전제가 $(\Delta, B)$이고 $A$를 버린다. (가)에 의해 $A \cdot \Gamma \vdash_{\mathrm i} M : B$인 $M$이 있고 $\Gamma \vdash_{\mathrm i} \lambda M : A \to B$이다.
- ${\to}\mathrm{E}$: $\Gamma \vdash_{\mathrm i} M : A \to B$, $\Gamma \vdash_{\mathrm i} N : A$인 $M$, $N$이 있고 $\Gamma \vdash_{\mathrm i} MN : B$이다.
- $\neg\mathrm{I}$: 전제가 $(\Delta, \bot)$이고 $A$를 버린다. (가)에 의해 $A \cdot \Gamma \vdash_{\mathrm i} M : \bot$인 $M$이 있고, $\Gamma \vdash_{\mathrm i} \lambda M : A \to \bot$이므로 (2)의 (vi)에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{neg}\,(\lambda M) : \neg A$이다.
- $\neg\mathrm{E}$: $\Gamma \vdash_{\mathrm i} M : \neg A$, $\Gamma \vdash_{\mathrm i} N : A$인 $M$, $N$이 있고, (2)의 (vi)과 적용의 규칙에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{unneg}\,M\,N : \bot$이다.
- $\bot\mathrm{I}$: $\Gamma \vdash_{\mathrm i} M : \bot$인 $M$이 있고, (2)의 (v)에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{abort}\,M : A$이다.

이제 $\operatorname{As}(\Gamma) \vdash_{\mathrm i} A$이면 $(\Delta, A) \in \mathrm{Der}_{\mathrm i}$인 유한집합 $\Delta \subseteq \operatorname{As}(\Gamma)$가 있고, 이 판단이 $P$를 가지므로 $\Gamma \vdash_{\mathrm i} M : A$인 $M$이 있다.

(iii) 첫 문장은 (i)과 (ii)이다. $\Delta \vdash_{\mathrm i} A$이면 직관주의 (3)(v)에 의해 $\Delta_0 \vdash_{\mathrm i} A$인 유한집합 $\Delta_0 \subseteq \Delta$가 있고, (1)의 (ii)에 의해 $\operatorname{As}(\Gamma) = \Delta_0$인 $\Gamma$가 있으므로 (ii)를 쓴다. 거꾸로는 (i)과 직관주의 (3)(ii)이다. $\Delta = \emptyset$이면 (1)의 (i)에 의해 $\Gamma = \varepsilon$이다.

**(5)** (4)의 (iii)으로 모두 도출에 관한 말로 바꾼다. (i)은 직관주의 (6)이다. (ii)와 (iii)은 [[disjunction-property-of-intuitionistic-logic|논리합 성질]]의 (1)과 (2)의 (i), (iii), (iv)이다.
:::

## 예시와 반례

:::example[인수를 하나로 묶기와 풀기]
모든 유형 $A$, $B$, $C$에서 $((A \land B) \to C) \to A \to B \to C$의 증명 항은 $\lambda\lambda\lambda(v_2(\mathsf{pair}\,v_1\,v_0))$입니다. 맨 안쪽 맥락에서 $v_0$, $v_1$, $v_2$의 유형은 차례로 $B$, $A$, $(A \land B) \to C$입니다. 거꾸로 $(A \to B \to C) \to (A \land B) \to C$의 증명 항은 $\lambda\lambda(v_1(\mathsf{pr}_1v_0)(\mathsf{pr}_2v_0))$입니다. 프로그램으로 읽으면 앞의 것은 짝을 받는 함수를 인수를 하나씩 받는 함수로 바꾸고, 뒤의 것은 그 반대로 바꿉니다.
:::

:::example[배중률의 이중부정의 증명 항]
$D = \neg(A \lor \neg A)$로 두면 $\varepsilon$에서 $\neg D$의 증명 항은 다음과 같이 만듭니다. 맥락 $\langle A, D \rangle$에서 $v_0$은 $A$, $v_1$은 $D$이므로
$$P = \mathsf{unneg}\,v_1\,(\mathsf{in}_1v_0)$$
의 유형은 $\bot$입니다. 그래서 맥락 $\langle D \rangle$에서 $\mathsf{neg}\,(\lambda P)$의 유형은 $\neg A$이고
$$
Q = \mathsf{unneg}\,v_0\,\bigl(\mathsf{in}_2(\mathsf{neg}\,(\lambda P))\bigr)
$$
의 유형은 $\bot$입니다. 마지막으로 $\varepsilon \vdash_{\mathrm i} \mathsf{neg}\,(\lambda Q) : \neg\neg(A \lor \neg A)$입니다. 같은 가정 $D$가 안쪽에서는 $v_1$, 바깥쪽에서는 $v_0$으로 두 번 쓰입니다.
:::

:::counterexample[도출되는 판단 하나에 항 하나가 대응하는 것은 아니다]
맥락 $\langle A \rangle$에서 $\lambda v_0$과 $\lambda v_1$은 둘 다 유형 $A \to A$를 갖는 서로 다른 항입니다. 앞의 것은 방금 묶은 $A$를 돌려주고 뒤의 것은 바깥의 $A$를 돌려줍니다. 논리 쪽에서는 둘 다 $\{A\} \vdash_{\mathrm i} (A \to A)$라는 한 문장입니다. 맥락 $\langle A, A \rangle$에서 $v_0$과 $v_1$이 모두 유형 $A$를 갖는 것도 마찬가지입니다. 거꾸로 한 항 $\lambda v_0$은 모든 $A$에서 $A \to A$의 증명 항입니다. 그래서 (4)는 항이 **있다**는 것만 말합니다.
:::

:::counterexample[상수를 빼면 연결사를 다룰 수 없다]
$\varepsilon \vdash_{\mathrm i} \mathsf{pr}_1 : (p_1 \land p_2) \to p_1$이지만, 상수에 유형을 주지 않으면 이 유형의 닫힌 항이 없습니다. 있다면 되읽기에 따라 상수가 아닌 항으로 짝의 첫째 성분을 꺼내야 하는데, 유형 규칙만으로는 $(p_1 \land p_2)$를 두 부분으로 나눌 방법이 없기 때문입니다. 정확한 증명은 [[closed-normal-forms-of-simple-types|닫힌 정규형]]의 (4)와 [[strong-normalization-of-simple-types|강정규화]]의 (4)에서 나옵니다. $(p_1 \land p_2)$와 $p_1$은 화살표 유형이 아니고 서로 다르므로 닫힌 베타 정규형이 없고, 닫힌 항이 있다면 같은 유형의 베타 정규형도 있어야 합니다.
:::

## 확인 질문

:::check[$(\neg A \lor B) \to A \to B$의 증명 항을 하나 적어라.]
맥락 $\langle A, (\neg A \lor B) \rangle$에서 $v_1$로 경우를 나눕니다. $\neg A$를 하나 더 가정한 자리에서는 $v_0$이 $\neg A$, $v_1$이 $A$이므로 $\mathsf{abort}(\mathsf{unneg}\,v_0\,v_1)$의 유형이 $B$입니다. $B$인 경우는 $\mathsf{I} = \lambda v_0$이면 됩니다([[named-abstraction|이름 있는 추상화]]). 그래서
$$
\lambda\lambda\bigl(\mathsf{case}\,v_1\,(\lambda(\mathsf{abort}(\mathsf{unneg}\,v_0\,v_1)))\,\mathsf{I}\bigr)
$$
가 하나의 답입니다.
:::

:::check[맥락 $\langle A, A, B \rangle$의 증명 항 $\mathsf{pair}\,v_0\,v_2$를 맥락 $\langle B, A \rangle$으로 옮기면 어떤 항이 되는가?]
두 맥락의 가정의 집합은 모두 $\{A, B\}$입니다. $A \ne B$이면 (1)의 (iii)의 증명에서 정한 $\xi$는 $\xi(0) = \xi(1) = 1$, $\xi(2) = 0$이므로 $\mathsf{pair}\,v_1\,v_0$이 됩니다. 유형은 그대로 $(A \land B)$입니다. $A = B$이면 $\xi$의 값이 모두 $0$이어서 $\mathsf{pair}\,v_0\,v_0$이 되고, 이것도 유형 $(A \land A)$를 갖습니다.
:::
