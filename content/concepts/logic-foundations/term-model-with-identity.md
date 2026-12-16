---
title: 닫힌 항의 몫 구조와 진리 보조정리
title_en: The Quotient Term Model and the Truth Lemma
aliases: [몫 구조, 닫힌 항의 몫 구조, 같음이 있을 때의 항 모형, 진리 보조정리 (1차 논리), 헨킨 집합의 모형, quotient term model, factored term model, truth lemma]
kind: theorem
field: logic-foundations
msc: ["03C07", "03B10"]
level: undergrad
summary: L(𝔞)-문장의 완전한 무모순 집합 Γ 에서 t ≐ t′ 이 Γ 의 원소인 닫힌 항 t, t′ 을 묶는 관계 ≈_Γ 는 동치관계이고 항 기호와 관계 기호에 대해 합동이다. 동치류 전체를 정의역으로 하는 몫 구조 𝔔_Γ 에서 닫힌 항 t 의 값은 [t] 이고, Γ 가 헨킨 집합이면 모든 L(𝔞)-문장 A 에 대해 𝔔_Γ ⊨ A 인 것은 정확히 A ∈ Γ 일 때이다(진리 보조정리). 몫 구조의 정의는 대표를 고르지 않고 하며, 정의역은 가산이다.
requires: [first-order-language, term-and-first-order-formula, string-of-symbols, number-of-functions, free-variables-and-sentences, substitution-of-closed-terms, recursion-on-terms-and-formulas, unique-readability-of-first-order-formulas, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, henkin-set, henkin-extension-lemma, term-model, satisfiable-implies-consistent, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, operations-on-countable-sets, countably-infinite-set, recursion-theorem, mathematical-induction, strong-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Identity 절, 설명 글, Definition (≈), Proposition prop:approx-equiv 와 그 증명, Definition (동치류), Definition defn:term-model-factor, 설명 글, Proposition (well defined) 와 그 증명, Lemma lem:val-in-termmodel-factored, Lemma lem:truth 와 그 증명, 끝 글, content/first-order-logic/completeness/identity.tex:12–203; Construction of a Model 절, Lemma lem:truth (Truth Lemma) 와 그 증명, content/first-order-logic/completeness/construction-of-model.tex:163–260"
    checked: original
    note: "identity.tex 와 construction-of-model.tex 는 FOL 태그를 켠 판을 읽었다. 출처는 완전하고 무모순인 Γ* 에서 관계 ≈ 를 't ≈ t′ iff t = t′ ∈ Γ*' 로 정의하고(26–33행), 그 성질을 Proposition prop:approx-equiv(35–55행)로, 몫 구조 M/≈ 를 Definition defn:term-model-factor(96–111행)로 정의한다. 출처의 정의는 함수와 관계의 해석을 대표 [t] 를 통해 적고, 설명 글(113–133행)이 대표에 기대지 않아야 한다는 것을 말하며, Proposition(135–153행)이 그것을 'Follows from prop:approx-equiv by induction on n'(155–157행)으로 증명한다. 이 항목은 해석을 '대표열 전체에서 얻는 값의 집합의 하나뿐인 원소'로 정의하고, 대표열이 있다는 것을 자리수에 대한 귀납으로 보인다. 이 항목의 (1)의 (ii), (iii)은 모든 자리를 한꺼번에 바꾸는 꼴이다. (4)의 값에 관한 진술은 출처의 Lemma lem:val-in-termmodel-factored(162–166행)이고, 출처는 증명을 'similar to that of lem:val-in-termmodel'(167–169행)이라 하고 문제 'Complete the proof of lem:val-in-termmodel-factored'(171–173행)로 남긴다. (6)은 출처의 Lemma lem:truth(175–179행)이고, 출처의 증명(181–191행)은 'just as in the proof of lem:truth' 라 하고 같음의 경우만 적는다. 그 앞의 같음이 없는 경우의 진리 보조정리(construction-of-model.tex:163–260)는 'by induction on A' 라 하면서 양화사의 경우에 귀납 가정을 부분논리식이 아닌 B(t) 에 쓰고, ∀ 의 경우의 끝(247행)은 B(x) 자리에 A(x) 를 적는다. 이 항목은 연결사와 양화사의 개수 cq 에 대한 강한 귀납으로 증명한다. (7)과 예 '원소가 하나뿐인 몫 구조'는 출처의 끝 글(identity.tex:193–203)이 'M/≈ may be finite' 라 하며 ∀x∀y x = y 를 드는 것과 같은 생각이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(대표열이 있다는 귀납, 축소와 가산 정의역)"
updated: 2026-12-16
---

:::statement
언어, $L(\mathfrak{a})$, 항 기호, 관계 기호, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, 닫힌 항, $\mathrm{CTrm}_M$, $\operatorname{cat}$, $\doteq$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 기호열, $\varepsilon$, $\langle \dots \rangle$, $\frown$는 [[string-of-symbols|기호열]]의 것이고, $D^{\{1, \dots, k\}}$는 [[number-of-functions|함수의 개수]]의 것이다. 문장과 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 구조와 그 표기 $f^{\mathfrak{M}}$, $c^{\mathfrak{M}}$은 [[structure-for-a-language|L-구조]]의 것이고, 닫힌 항의 값 $t^{\mathfrak{M}}$, 문장의 참 $\mathfrak{M} \models A$, $\mathfrak{M} \models \Gamma$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 덮인 구조는 [[substitution-lemma|대입 보조정리]]의 (6)의 것이다. 완전한 무모순 집합, 헨킨 집합, $\Gamma_{\mathfrak{M}}$은 [[henkin-set|헨킨 집합]]의 것이다. 동치관계, 동치류 $[a]$, 몫집합 $A/{\sim}$는 [[equivalence-relation|동치관계]], [[equivalence-class|동치류]], [[operation-on-equivalence-classes|동치류 위의 연산]]의 것이고, 가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다. 아래에서 $L$은 언어, $\Gamma$는 $L(\mathfrak{a})$-문장의 완전한 무모순 집합이고, $D = \mathrm{CTrm}_{L(\mathfrak{a})}$이다.

**같다고 말하는 관계.** $D$ 위의 관계
$$
{\approx_\Gamma} = \{(t, t') \in D \times D : t \doteq t' \in \Gamma\}
$$
를 정하고, $(t, t') \in {\approx_\Gamma}$를 $t \approx_\Gamma t'$으로 쓴다. 아래 (1)에 의해 이것은 동치관계이고, $t \in D$의 동치류를 $[t]$로, 몫집합을 $D/{\approx_\Gamma}$로 쓴다.

**대표열.** $k \ge 0$인 정수 $k$와 $w \in (D/{\approx_\Gamma})^{\{1, \dots, k\}}$에서, 함수 $u : \{1, \dots, k\} \to D$로서 모든 $i \in \{1, \dots, k\}$에서 $u(i) \in w(i)$인 것을 $w$의 **대표열**이라 한다(이 이름은 이 항목에서만 쓴다). $k = 0$이면 $w = \varepsilon$이고 $\varepsilon$이 $w$의 대표열이다.

다음이 성립한다. 아래에서 $s_1, \dots, s_k$, $t, t', t_1, \dots, t_k$는 닫힌 $L(\mathfrak{a})$-항이다.

1. (동치관계와 합동)
   - (i) $\approx_\Gamma$는 $D$ 위의 동치관계이다. 그래서 $[t] = [t']$인 것은 정확히 $t \approx_\Gamma t'$일 때이다.
   - (ii) $f$가 $L(\mathfrak{a})$의 $k$자리 항 기호($k \ge 1$)이고 모든 $i$에서 $s_i \approx_\Gamma t_i$이면 $f s_1 \dots s_k \approx_\Gamma f t_1 \dots t_k$이다.
   - (iii) $R$이 $L$의 $k$자리 관계 기호($k \ge 0$)이고 모든 $i$에서 $s_i \approx_\Gamma t_i$이면, $R s_1 \dots s_k \in \Gamma$인 것은 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다.
2. (대표열) $k \ge 0$이고 $w \in (D/{\approx_\Gamma})^{\{1, \dots, k\}}$라 하자.
   - (i) $w$의 대표열이 있다.
   - (ii) $u$, $u'$이 $w$의 대표열이면, $L(\mathfrak{a})$의 모든 $k$자리 항 기호 $f$에서 $\langle f \rangle \frown \operatorname{cat}(u)$와 $\langle f \rangle \frown \operatorname{cat}(u')$은 닫힌 $L(\mathfrak{a})$-항이고 $\langle f \rangle \frown \operatorname{cat}(u) \approx_\Gamma \langle f \rangle \frown \operatorname{cat}(u')$이며, $L$의 모든 $k$자리 관계 기호 $R$에서 $\langle R \rangle \frown \operatorname{cat}(u) \in \Gamma$인 것은 정확히 $\langle R \rangle \frown \operatorname{cat}(u') \in \Gamma$일 때이다.
   - (iii) $u$가 $w$의 대표열이면 $w = \langle [u(1)], \dots, [u(k)] \rangle$이다. 거꾸로 $\langle t_1, \dots, t_k \rangle$은 $\langle [t_1], \dots, [t_k] \rangle$의 대표열이다.

**몫 구조.** $L(\mathfrak{a})$의 $k$자리 항 기호 $f$와 $w \in (D/{\approx_\Gamma})^{\{1, \dots, k\}}$에서, (2)의 (i), (ii)와 (1)의 (i)에 의해 집합
$$
\begin{aligned}
&\{[\langle f \rangle \frown \operatorname{cat}(u)] : \\
&\qquad u \text{는 } w \text{의 대표열}\}
\end{aligned}
$$
은 원소가 정확히 하나이다. 그 원소를 $J_\Gamma(f)(w)$로 둔다. $L$의 $k$자리 관계 기호 $R$에서
$$
\begin{aligned}
&J_\Gamma(R) = \{w \in (D/{\approx_\Gamma})^{\{1, \dots, k\}} : \\
&\quad \text{어떤 대표열 } u \text{에서} \\
&\quad \langle R \rangle \frown \operatorname{cat}(u) \in \Gamma\}
\end{aligned}
$$
로 둔다. $(D/{\approx_\Gamma}, J_\Gamma)$를 $\Gamma$의 **몫 구조**(quotient term model)라 하고 $\mathfrak{Q}_\Gamma$로 쓴다.

또 다음이 성립한다.

3. (구조) $\mathfrak{Q}_\Gamma$는 $L(\mathfrak{a})$-구조이다. $k \ge 1$인 $k$자리 항 기호 $f$에서 $f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k]) = [f t_1 \dots t_k]$이고, $0$자리 항 기호 $c$에서 $c^{\mathfrak{Q}_\Gamma} = [\langle c \rangle]$이다. $L$의 $k$자리 관계 기호 $R$($k \ge 0$)에서 $\langle [t_1], \dots, [t_k] \rangle \in J_\Gamma(R)$인 것은 정확히 $R t_1 \dots t_k \in \Gamma$일 때이다.
4. (값과 덮인 구조) 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $t^{\mathfrak{Q}_\Gamma} = [t]$이다. 그래서 $\mathfrak{Q}_\Gamma$는 덮인 구조이고, 변수 $x$와 $\operatorname{FV}(E) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식 $E$에서 $\mathfrak{Q}_\Gamma \models \forall x E$인 것은 정확히 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\mathfrak{Q}_\Gamma \models E(t/x)$일 때이고, $\mathfrak{Q}_\Gamma \models \exists x E$인 것은 정확히 어떤 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\mathfrak{Q}_\Gamma \models E(t/x)$일 때이다.
5. (원자 문장) 모든 원자 $L(\mathfrak{a})$-문장 $A$에서 $\mathfrak{Q}_\Gamma \models A$인 것은 정확히 $A \in \Gamma$일 때이다. 특히 $\mathfrak{Q}_\Gamma \models t_1 \doteq t_2$인 것은 정확히 $t_1 \doteq t_2 \in \Gamma$일 때이다.
6. (진리 보조정리) $\Gamma$가 헨킨 집합이면, 모든 $L(\mathfrak{a})$-문장 $A$에서 $\mathfrak{Q}_\Gamma \models A$인 것은 정확히 $A \in \Gamma$일 때이다. 그래서 $\mathfrak{Q}_\Gamma \models \Gamma$이고 $\Gamma_{\mathfrak{Q}_\Gamma} = \Gamma$이다.
7. (정의역은 가산) $t \in D$를 $[t]$로 보내는 함수 $q : D \to D/{\approx_\Gamma}$는 전사이고, $D/{\approx_\Gamma}$는 가산이다(유한집합일 수 있다).
:::

:::english
Let $L$ be a language, $\Gamma$ a complete consistent set of $L(\mathfrak{a})$-sentences, and $D = \mathrm{CTrm}_{L(\mathfrak{a})}$. Write $t \approx_\Gamma t'$ iff $t \doteq t' \in \Gamma$, $[t]$ for the class of $t$, and call $u : \{1, \dots, k\} \to D$ a representative sequence of $w \in (D/{\approx_\Gamma})^{\{1, \dots, k\}}$ if $u(i) \in w(i)$ for all $i$.

1. $\approx_\Gamma$ is an equivalence relation on $D$; if $s_i \approx_\Gamma t_i$ for all $i$, then $f s_1 \dots s_k \approx_\Gamma f t_1 \dots t_k$ for every $k$-place term symbol $f$ ($k \ge 1$), and $R s_1 \dots s_k \in \Gamma$ iff $R t_1 \dots t_k \in \Gamma$ for every $k$-place relation symbol $R$ of $L$.
2. Every $w$ has a representative sequence; any two representative sequences $u$, $u'$ of $w$ give $\langle f \rangle \frown \operatorname{cat}(u) \approx_\Gamma \langle f \rangle \frown \operatorname{cat}(u')$ and agree on membership of $\langle R \rangle \frown \operatorname{cat}(u)$ in $\Gamma$; and $w = \langle [u(1)], \dots, [u(k)] \rangle$.

Let $J_\Gamma(f)(w)$ be the unique element of $\{[\langle f \rangle \frown \operatorname{cat}(u)] : u \text{ a representative sequence of } w\}$, and let $J_\Gamma(R)$ be the set of $w$ such that $\langle R \rangle \frown \operatorname{cat}(u) \in \Gamma$ for some representative sequence $u$. The **quotient term model** is $\mathfrak{Q}_\Gamma = (D/{\approx_\Gamma}, J_\Gamma)$.

3. $\mathfrak{Q}_\Gamma$ is an $L(\mathfrak{a})$-structure with $f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k]) = [f t_1 \dots t_k]$, $c^{\mathfrak{Q}_\Gamma} = [\langle c \rangle]$, and $\langle [t_1], \dots, [t_k] \rangle \in J_\Gamma(R)$ iff $R t_1 \dots t_k \in \Gamma$.
4. $t^{\mathfrak{Q}_\Gamma} = [t]$ for every closed term $t$; so $\mathfrak{Q}_\Gamma$ is covered, and the quantifier clauses reduce to closed terms.
5. For every atomic $L(\mathfrak{a})$-sentence $A$, $\mathfrak{Q}_\Gamma \models A$ iff $A \in \Gamma$.
6. (Truth lemma) If $\Gamma$ is a Henkin set, then $\mathfrak{Q}_\Gamma \models A$ iff $A \in \Gamma$ for every $L(\mathfrak{a})$-sentence $A$; hence $\mathfrak{Q}_\Gamma \models \Gamma$ and $\Gamma_{\mathfrak{Q}_\Gamma} = \Gamma$.
7. The map $t \mapsto [t]$ from $D$ onto $D/{\approx_\Gamma}$ is surjective, and $D/{\approx_\Gamma}$ is countable (possibly finite).
:::

## 직관

[[term-model|닫힌 항 구조]]에서는 다른 두 닫힌 항이 늘 다른 원소여서, $\Gamma$가 $\mathfrak{a}_1 \doteq \mathfrak{a}_2$라고 말해도 그 문장이 거짓이 되었습니다. 해결책은 $\Gamma$가 같다고 말하는 항들을 하나의 원소로 묶는 것입니다. 묶는 기준 $\approx_\Gamma$가 동치관계라는 것과, 항 기호를 붙이거나 관계 기호에 넣어도 묶음이 지켜진다는 것은 [[henkin-set|헨킨 집합]]의 (7)이 이미 원소의 말로 말해 줍니다.

묶음 위에 함수를 정할 때는 "묶음마다 대표를 하나씩 골라" 계산하는 것이 보통의 설명입니다. 이 항목은 고르지 않습니다. 묶음 $w(1), \dots, w(k)$에서 대표를 하나씩 뽑는 모든 방법을 한꺼번에 보고, 그 모든 방법이 같은 묶음 $[f u(1) \dots u(k)]$를 준다는 것을 확인한 뒤 그 하나뿐인 묶음을 값으로 둡니다. 다만 뽑는 방법이 적어도 하나 있다는 것은 따로 보여야 하고, 묶음이 유한 개이므로 $k$에 대한 귀납으로 됩니다.

이렇게 만든 구조에서는 닫힌 항 $t$의 값이 $t$의 묶음 $[t]$이고, $t_1 \doteq t_2$가 참인 것은 두 묶음이 같을 때, 곧 $\Gamma$가 같다고 말할 때입니다. 원자 문장에서 "참"과 "$\Gamma$의 원소"가 맞아떨어지면, 연결사는 완전한 무모순 집합의 성질로, 양화사는 헨킨 집합의 증인 조건과 덮인 구조의 판정으로 위로 올라갑니다. 이것이 진리 보조정리 (6)입니다.

양화사의 단계에서 $\forall x E$의 참을 $E(t/x)$의 참으로 바꾸는데, $E(t/x)$는 $\forall x E$의 부분논리식이 아닙니다. 그래서 귀납은 논리식의 짜임새가 아니라 연결사와 양화사의 개수 $\operatorname{cq}$에 대해 합니다. 대입은 연결사와 양화사를 늘리지 않으므로 $\operatorname{cq}(E(t/x)) < \operatorname{cq}(\forall x E)$입니다.

## 증명

:::idea
(1)은 헨킨 집합의 같음 성질 (7)이다. (2)는 대표를 하나씩 뽑는 함수가 있다는 것을 자리수에 대한 귀납으로 보이고, 두 대표열의 결과가 같다는 것을 (1)로 보인다. 그러면 몫 구조의 해석이 정해지고 (3)과 (4)는 닫힌 항 구조와 같은 계산이다. (6)은 연결사와 양화사의 개수에 대한 강한 귀납이고, 원자 문장은 (5), 연결사는 헨킨 집합의 (2)–(6), 양화사는 (4)와 헨킨 집합의 (8), (9)로 한다.
:::

:::hint
(2)의 (i)은 [[operations-on-countable-sets|가산집합의 연산]]의 (4)의 (i), (ii)를 $X = D$, $A_i = w(i)$에 써서 $j = 0, 1, \dots, k$에 대한 귀납으로 보인다. (6)에서 $\forall x E$의 단계는 (4)로 $E(t/x)$의 참으로 바꾸고, [[substitution-of-closed-terms|닫힌 항의 대입]]의 (2)로 $\operatorname{cq}(E(t/x)) = \operatorname{cq}(E)$임을 써서 귀납 가정을 적용한다.
:::

:::proof
**(1)** (i) [[henkin-set|헨킨 집합]]의 (7)의 (i), (ii), (iii)에 의해 $\approx_\Gamma$는 반사적, 대칭적, 추이적이므로 [[equivalence-relation|동치관계]]이다. 뒤 문장은 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]이다.

(ii)는 헨킨 집합의 (7)의 (iv)이다.

(iii) 헨킨 집합의 (7)의 (v)에 의해 $R s_1 \dots s_k \in \Gamma$이면 $R t_1 \dots t_k \in \Gamma$이다. (i)에 의해 모든 $i$에서 $t_i \approx_\Gamma s_i$이므로, 같은 진술을 $s_i$와 $t_i$를 바꾸어 쓰면 거꾸로도 성립한다.

**(2)** (i) [[operations-on-countable-sets|가산집합의 연산]]의 기호로 $X = D$, $A_i = w(i)$로 두면, $w$의 대표열은 정확히 $\operatorname{Seq}(A_1, \dots, A_k)$의 원소이다. 각 $w(i)$는 $D/{\approx_\Gamma}$의 원소이므로 어떤 $a \in D$의 $[a]$이고, (1)의 (i)에서 $\approx_\Gamma$가 반사적이므로 $a \in w(i)$이다. 곧 모든 $w(i)$는 공집합이 아니다. $0 \le j \le k$인 정수 $j$에 대한 명제 "$\operatorname{Seq}(A_1, \dots, A_j)$는 공집합이 아니다"를 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 0$이면 가산집합의 연산의 (4)의 (i)에 의해 원소가 하나 있다. $j < k$이고 $h \in \operatorname{Seq}(A_1, \dots, A_j)$가 있으면, $A_{j+1}$의 원소 $a$가 있으므로 같은 항목의 (4)의 (ii)에 의해 $(h, a)$에 대응하는 $\operatorname{Seq}(A_1, \dots, A_{j+1})$의 원소가 있다. 따라서 $j = k$에서 $w$의 대표열이 있다. 이 귀납은 유한 개의 집합에서 원소가 하나씩 든 함수가 있다는 명제를 증명하는 것이고, 선택 공리를 쓰지 않는다.

(ii) $u(i), u'(i) \in w(i)$이고 $w(i) = [a]$인 $a \in D$가 있으므로 $u(i) \approx_\Gamma a$, $u'(i) \approx_\Gamma a$이고, (1)의 (i)에 의해 $u(i) \approx_\Gamma u'(i)$이다. [[string-of-symbols|기호열]]의 (2)에 의해 $u = \langle u(1), \dots, u(k) \rangle$이고($k = 0$이면 $\varepsilon$), [[term-and-first-order-formula|항과 1차 논리식]]의 (1)에 의해 $\langle f \rangle \frown \operatorname{cat}(u) = f u(1) \dots u(k)$이며, 같은 항목의 (5)에 의해 이것은 닫힌 $L(\mathfrak{a})$-항이다. $u'$도 같다. $k \ge 1$이면 (1)의 (ii)에 의해 $f u(1) \dots u(k) \approx_\Gamma f u'(1) \dots u'(k)$이고, $k = 0$이면 둘 다 $\langle f \rangle$이므로 반사성에 의해 $\approx_\Gamma$의 관계에 있다. 관계 기호 $R$에서는 같은 계산으로 $\langle R \rangle \frown \operatorname{cat}(u) = R u(1) \dots u(k)$이고, (1)의 (iii)에 의해 두 문장이 함께 $\Gamma$의 원소이거나 함께 원소가 아니다.

(iii) $w(i) = [a]$이고 $u(i) \in [a]$이면 $u(i) \approx_\Gamma a$이므로 (1)의 (i)에 의해 $[u(i)] = [a] = w(i)$이다. 기호열의 (2)에 의해 $w = \langle [u(1)], \dots, [u(k)] \rangle$이다. 뒤 문장은 반사성에 의해 $t_i \in [t_i]$이기 때문이다.

**몫 구조의 정의.** (2)의 (i)에 의해 집합 $\{[\langle f \rangle \frown \operatorname{cat}(u)] : u \text{는 } w \text{의 대표열}\}$은 공집합이 아니고, (2)의 (ii)와 (1)의 (i)에 의해 그 두 원소는 같으므로 원소가 정확히 하나이다. 그 원소는 $D/{\approx_\Gamma}$의 원소이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $J_\Gamma(f)$는 $(D/{\approx_\Gamma})^{\{1, \dots, k\}}$에서 $D/{\approx_\Gamma}$로의 함수이다.

**(3)** $\langle \mathfrak{a}_1 \rangle \in D$이므로 $D/{\approx_\Gamma}$는 공집합이 아니다. $J_\Gamma(f)$는 위에서 본 함수이고 $J_\Gamma(R)$은 조건으로 정한 $(D/{\approx_\Gamma})^{\{1, \dots, k\}}$의 부분집합이므로, $\mathfrak{Q}_\Gamma$는 [[structure-for-a-language|L-구조]]의 정의를 만족하는 $L(\mathfrak{a})$-구조이다. (2)의 (iii)에 의해 $\langle t_1, \dots, t_k \rangle$은 $\langle [t_1], \dots, [t_k] \rangle$의 대표열이므로, $k \ge 1$이면 $f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k]) = J_\Gamma(f)(\langle [t_1], \dots, [t_k] \rangle) = [f t_1 \dots t_k]$이고, $0$자리 항 기호 $c$에서 $c^{\mathfrak{Q}_\Gamma} = J_\Gamma(c)(\varepsilon) = [\langle c \rangle]$이다. 관계 기호에서, $R t_1 \dots t_k \in \Gamma$이면 대표열 $\langle t_1, \dots, t_k \rangle$이 $J_\Gamma(R)$의 조건을 만족한다. 거꾸로 $\langle [t_1], \dots, [t_k] \rangle \in J_\Gamma(R)$이면 어떤 대표열 $u$에서 $\langle R \rangle \frown \operatorname{cat}(u) \in \Gamma$이고, $\langle t_1, \dots, t_k \rangle$도 대표열이므로 (2)의 (ii)에 의해 $R t_1 \dots t_k \in \Gamma$이다.

**(4)** $S = \{t \in D : t^{\mathfrak{Q}_\Gamma} = [t]\}$로 둔다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)과 이 항목의 (3)에 의해 $0$자리 항 기호 $c$에서 $\langle c \rangle^{\mathfrak{Q}_\Gamma} = c^{\mathfrak{Q}_\Gamma} = [\langle c \rangle]$이므로 $\langle c \rangle \in S$이다. $k \ge 1$인 $k$자리 항 기호 $f$와 $S$의 원소 $t_1, \dots, t_k$에서, 같은 항목의 (1)과 이 항목의 (3)에 의해
$$
\begin{aligned}
(f t_1 \dots t_k)^{\mathfrak{Q}_\Gamma} &= f^{\mathfrak{Q}_\Gamma}(t_1^{\mathfrak{Q}_\Gamma}, \dots, t_k^{\mathfrak{Q}_\Gamma}) \\
&= f^{\mathfrak{Q}_\Gamma}([t_1], \dots, [t_k]) \\
&= [f t_1 \dots t_k]
\end{aligned}
$$
이므로 $f t_1 \dots t_k \in S$이다. [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 $D$는 이 규칙에 대해 닫힌 가장 작은 집합이므로 $D \subseteq S$이다. $D/{\approx_\Gamma}$의 원소는 어떤 $t \in D$의 $[t] = t^{\mathfrak{Q}_\Gamma}$이므로 $\mathfrak{Q}_\Gamma$는 덮인 구조이고, 양화 문장의 판정은 [[substitution-lemma|대입 보조정리]]의 (6)이다.

**(5)** [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)의 (ii)에 의해 원자 $L(\mathfrak{a})$-논리식은 $\langle \bot \rangle$, $R t_1 \dots t_k$, ${\doteq}\, t_1 t_2$ 가운데 하나이고, [[first-order-language|1차 언어]]의 (4)에 의해 $R$은 $L$의 관계 기호이다. $A$가 문장이면 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $t_i$는 모두 닫힌 항이다. $s$가 $D/{\approx_\Gamma}$ 위의 할당이면 만족은 자유변수의 값으로 정해진다의 (1)과 이 항목의 (4)에 의해 $t_i^{\mathfrak{Q}_\Gamma}[s] = t_i^{\mathfrak{Q}_\Gamma} = [t_i]$이다.

- $A = \bot$: 만족은 자유변수의 값으로 정해진다의 (4)의 (i)에 의해 $\mathfrak{Q}_\Gamma \not\models \bot$이고, 헨킨 집합의 (3)에 의해 $\bot \notin \Gamma$이다.
- $A = R t_1 \dots t_k$: [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)에 의해 $\mathfrak{Q}_\Gamma \models A[s]$인 것은 정확히 $\langle [t_1], \dots, [t_k] \rangle \in J_\Gamma(R)$일 때이고, (3)에 의해 정확히 $A \in \Gamma$일 때이다. 이 조건은 $s$에 기대지 않는다.
- $A = t_1 \doteq t_2$: 같은 항목의 (2)의 (ii)에 의해 $\mathfrak{Q}_\Gamma \models A[s]$인 것은 정확히 $[t_1] = [t_2]$일 때이고, (1)의 (i)에 의해 정확히 $t_1 \approx_\Gamma t_2$, 곧 $A \in \Gamma$일 때이다.

할당 $s$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 (4)에 의해 있고, 만족은 자유변수의 값으로 정해진다의 (3)에 의해 $\mathfrak{Q}_\Gamma \models A$인 것은 $\mathfrak{Q}_\Gamma \models A[s]$인 것과 같다.

**(6)** $\Gamma$가 헨킨 집합이라 하자. $0$ 이상인 정수 $n$마다 명제 "$\operatorname{cq}(A) = n$인 모든 $L(\mathfrak{a})$-문장 $A$에서 $\mathfrak{Q}_\Gamma \models A$인 것은 정확히 $A \in \Gamma$일 때이다"를 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5)에 의해 $\operatorname{cq}(A) = 0$인 것은 정확히 $A$가 원자 논리식일 때이므로 $n = 0$은 (5)이다.

$n \ge 1$이고 $\operatorname{cq}$가 $n$보다 작은 모든 문장에서 명제가 성립한다고 하자. $\operatorname{cq}(A) = n$인 문장 $A$는 원자 논리식이 아니므로, 1차 논리식의 유일한 읽기의 (6)의 (iii)에 의해 아래 네 꼴 가운데 하나이다. 항과 1차 논리식 위의 재귀의 (5)에 의해 아래의 $B$, $C$, $E$의 $\operatorname{cq}$는 $n$보다 작다.

- $A = \neg B$: 자유롭게 나오는 변수와 문장의 (4)에 의해 $B$는 문장이다. 만족은 자유변수의 값으로 정해진다의 (4)의 (ii), 귀납 가정, 헨킨 집합의 (2)에 의해 $\mathfrak{Q}_\Gamma \models \neg B$인 것은 정확히 $\mathfrak{Q}_\Gamma \not\models B$일 때, 곧 $B \notin \Gamma$일 때, 곧 $\neg B \in \Gamma$일 때이다.
- $A = (B \ast C)$: 자유롭게 나오는 변수와 문장의 (4)에 의해 $B$, $C$는 문장이다. $\ast = \land$이면 만족은 자유변수의 값으로 정해진다의 (4)의 (iii), 귀납 가정, 헨킨 집합의 (4)에 의해 $\mathfrak{Q}_\Gamma \models A$인 것은 정확히 $B \in \Gamma$이고 $C \in \Gamma$일 때, 곧 $A \in \Gamma$일 때이다. $\ast = \lor$와 $\ast = \to$도 만족은 자유변수의 값으로 정해진다의 (4)의 (iii)과 헨킨 집합의 (5), (6)으로 같다.
- $A = \forall x E$: 자유롭게 나오는 변수와 문장의 (4)에 의해 $\operatorname{FV}(E) \subseteq \{x\}$이다. 닫힌 $L(\mathfrak{a})$-항 $t$마다 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)에 의해 $E(t/x)$는 문장이고, 같은 항목의 (2)에 의해 $\operatorname{cq}(E(t/x)) = \operatorname{cq}(E) < n$이다. 이 항목의 (4), 귀납 가정, 헨킨 집합의 (8)에 의해 $\mathfrak{Q}_\Gamma \models \forall x E$인 것은 정확히 모든 $t$에서 $\mathfrak{Q}_\Gamma \models E(t/x)$일 때, 곧 모든 $t$에서 $E(t/x) \in \Gamma$일 때, 곧 $\forall x E \in \Gamma$일 때이다.
- $A = \exists x E$: 같은 계산에 이 항목의 (4)의 존재 쪽과 헨킨 집합의 (9)를 쓴다.

따라서 모든 $n$에서 명제가 성립하고, 모든 $L(\mathfrak{a})$-문장 $A$에서 $\mathfrak{Q}_\Gamma \models A$인 것은 정확히 $A \in \Gamma$일 때이다. 특히 $\Gamma$의 모든 원소가 $\mathfrak{Q}_\Gamma$에서 참이므로 $\mathfrak{Q}_\Gamma \models \Gamma$이고, $\Gamma_{\mathfrak{Q}_\Gamma} = \{A \in \mathrm{Sent}_{L(\mathfrak{a})} : \mathfrak{Q}_\Gamma \models A\} = \Gamma$이다.

**(7)** $t \in D$마다 $[t] \in D/{\approx_\Gamma}$이므로 재귀 정리의 (1)에 의해 $q$는 함수이다. [[operation-on-equivalence-classes|동치류 위의 연산]]의 몫집합의 정의에 의해 $D/{\approx_\Gamma}$의 원소는 어떤 $t \in D$의 $[t] = q(t)$이므로 $q$는 전사이다. [[term-model|닫힌 항 구조]]의 (1)에 의해 $D$는 가산 무한이고, 따라서 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산이다. [[operations-on-countable-sets|가산집합의 연산]]의 (2)의 (i)에 의해 $D/{\approx_\Gamma} = q(D)$는 가산이다.
:::

## 예시와 반례

:::example[원소가 하나뿐인 몫 구조]
[[term-model|닫힌 항 구조]]의 반례처럼 $L = \emptyset$, $x = x_1$, $y = x_2$로 두고 $\forall x \forall y\, x \doteq y$를 원소로 갖는 헨킨 집합 $\Gamma$를 잡습니다. 그 반례의 계산을 $\mathfrak{a}_1$, $\mathfrak{a}_2$ 대신 아무 $\mathfrak{a}_m$, $\mathfrak{a}_n$에 하면 [[henkin-set|헨킨 집합]]의 (8)을 두 번 써서 $\mathfrak{a}_m \doteq \mathfrak{a}_n \in \Gamma$입니다. 닫힌 $L(\mathfrak{a})$-항은 $\langle \mathfrak{a}_n \rangle$ ($n \in \mathbb{N}$)뿐이므로 모든 닫힌 항이 서로 $\approx_\Gamma$의 관계에 있고, $D/{\approx_\Gamma} = \{D\}$는 원소가 하나입니다.

닫힌 항 구조 $\mathfrak{T}_\Gamma$에서는 $\forall x \forall y\, x \doteq y$가 거짓이었지만, 원소가 하나인 $\mathfrak{Q}_\Gamma$에서는 참이고 (6)과 맞습니다. 닫힌 항 구조의 정의역은 늘 가산 무한이지만 몫 구조의 정의역은 이처럼 유한집합일 수 있습니다((7)).
:::

:::example[함수 기호가 원소 하나를 고정하는 몫 구조]
$L = \{c, f\}$이고 $c$가 상수 기호, $f$가 한 자리 함수 기호라 합시다. $L$-문장 $f c \doteq c$는 정의역이 $\{0\}$이고 $c$와 $f$를 $0$으로 보내는 $L$-구조에서 참이므로, [[satisfiable-implies-consistent|만족가능한 집합은 무모순이다]]의 (4)와 [[henkin-extension-lemma|헨킨 확장 보조정리]]의 (3)에 의해 $f c \doteq c$를 원소로 갖는 헨킨 집합 $\Gamma$가 있습니다.

$c \approx_\Gamma f c$이므로 (3)에 의해 $f^{\mathfrak{Q}_\Gamma}([\langle c \rangle]) = [f c] = [\langle c \rangle]$입니다. 곧 $f^{\mathfrak{Q}_\Gamma}$는 원소 $[\langle c \rangle]$를 고정합니다. (1)의 (ii)에 의해 $f f c \approx_\Gamma f c$이고 추이성에 의해 $f f c \approx_\Gamma c$이므로, $[\langle c \rangle]$에는 $\langle c \rangle$, $f c$, $f f c$, … 가 모두 들어 있습니다. 닫힌 항 구조에서는 $f^{\mathfrak{T}_\Gamma}(\langle c \rangle) = f c \ne \langle c \rangle$이었습니다.
:::

:::counterexample[헨킨 집합이 아닌 완전한 무모순 집합의 몫 구조]
(6)에는 $\Gamma$가 헨킨 집합이라는 가정이 필요합니다. [[henkin-set|헨킨 집합]]의 반례 '덮이지 않은 구조에서 참인 문장 전체'의 $L(\mathfrak{a})$-구조 $\mathfrak{M}$($L = \emptyset$, $D = \{0, 1\}$, 모든 매개 상수를 $0$으로 해석)에서 $\Gamma = \Gamma_{\mathfrak{M}}$은 완전한 무모순 집합입니다.

모든 $m$, $n$에서 $\mathfrak{a}_m^{\mathfrak{M}} = \mathfrak{a}_n^{\mathfrak{M}} = 0$이므로 $\mathfrak{a}_m \doteq \mathfrak{a}_n \in \Gamma$이고, 닫힌 항은 $\langle \mathfrak{a}_n \rangle$뿐이므로 $\mathfrak{Q}_\Gamma$는 원소가 $[\langle \mathfrak{a}_1 \rangle]$ 하나입니다. 한편 $x = x_1$이라 하면 $1 \in D$가 $\neg\, x \doteq \mathfrak{a}_1$을 만족시키므로 $\exists x \neg\, x \doteq \mathfrak{a}_1 \in \Gamma$입니다. 그러나 (4)에 의해 $\mathfrak{Q}_\Gamma \models \exists x \neg\, x \doteq \mathfrak{a}_1$이려면 어떤 $n$에서 $\mathfrak{Q}_\Gamma \models \neg\, \mathfrak{a}_n \doteq \mathfrak{a}_1$이어야 하는데, (5)에 의해 $\mathfrak{Q}_\Gamma \models \mathfrak{a}_n \doteq \mathfrak{a}_1$입니다. 그래서 $\Gamma$의 원소 $\exists x \neg\, x \doteq \mathfrak{a}_1$이 $\mathfrak{Q}_\Gamma$에서 거짓입니다.
:::

## 확인 질문

:::check[$J_\Gamma(R)$을 "어떤 대표열"이 아니라 "모든 대표열에서 $\langle R \rangle \frown \operatorname{cat}(u) \in \Gamma$"로 정해도 같은 집합인가?]
같습니다. (2)의 (i)에 의해 대표열이 적어도 하나 있고, (2)의 (ii)에 의해 모든 대표열이 같은 답을 주기 때문입니다. 대표열이 하나도 없다면 "모든 대표열에서"는 저절로 참이 되어 두 정의가 갈라졌을 것입니다.
:::

:::check[$\Gamma$가 헨킨 집합이고 $D/{\approx_\Gamma}$가 원소 하나뿐이면 $\Gamma$에 대해 무엇을 알 수 있는가?]
$x = x_1$, $y = x_2$라 하면 $\forall x \forall y\, x \doteq y \in \Gamma$입니다. 정의역의 원소가 하나뿐이면 모든 할당에서 $x$와 $y$의 값이 같으므로 $\mathfrak{Q}_\Gamma \models \forall x \forall y\, x \doteq y$이고, (6)에 의해 이 문장은 $\Gamma$의 원소입니다. 앞의 반례의 $\Gamma$는 몫 구조의 원소가 하나뿐이지만 $\neg \forall x \forall y\, x \doteq y$를 원소로 가지며, 헨킨 집합이 아니어서 이 결론이 성립하지 않습니다.
:::
