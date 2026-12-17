---
title: 유계 양화사와 Δ₀·Σ₁ 논리식
title_en: Bounded Quantifiers and Δ₀, Σ₁ Formulas
aliases: [유계 양화사, 유계 양화, Δ₀ 논리식, Σ₁ 논리식, Π₁ 논리식, 거듭 양화, 차례로 대입하기, bounded quantifier, Delta-0 formula, Sigma-1 formula, Pi-1 formula]
kind: definition
field: logic-foundations
msc: ["03F30", "03B10"]
level: undergrad
summary: 유계 양화사 (∀v <̇ t)B, (∃v <̇ t)B 는 ∀v(v <̇ t → B), ∃v(v <̇ t ∧ B) 의 줄임이고 항 t 에 v 가 나오지 않아야 한다. 원자 L_A-논리식에서 연결사와 유계 양화사만으로 만든 논리식을 Δ₀ 논리식이라 하고, Δ₀ 논리식 앞에 ∃ 하나를 붙인 것을 Σ₁, ∀ 하나를 붙인 것을 Π₁ 논리식이라 한다. 여러 변수에 차례로 닫힌 항을 대입하는 표기와 양화사를 늘어놓는 표기, 그 도출 규칙도 여기서 정한다.
requires: [term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, recursion-on-terms-and-formulas, unique-readability-of-first-order-formulas, closure-under-operations, recursion-theorem, sentences-about-size, structure-for-a-language, satisfaction-depends-on-free-variables, substitution-lemma, nonstandard-model-of-arithmetic, parameters-and-quantifier-rules, derivability-first-order, soundness-of-first-order-natural-deduction, robinson-arithmetic, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Σ₁ completeness 절, Definition bd-quant, Definition delta0-sigma1-pi1-frm, content/incompleteness/representability-in-q/sigma1-completeness.tex:10–45"
    checked: original
    note: "유계 양화사는 Definition bd-quant(23–32행), Δ₀·Σ₁·Π₁ 논리식은 Definition delta0-sigma1-pi1-frm(34–45행)이다. 출처의 Σ₁, Π₁ 논리식은 이 항목과 같이 Δ₀ 논리식 앞에 양화사 하나를 붙인 것이다. 출처는 유계 양화의 항 t 를 'any term' 이라 하고 t 에 x 가 나오지 말아야 한다는 조건을 두지 않는다. 같은 절의 Lemma bounded-quant-equiv(152–163행)와 Lemma delta0-completeness(200–275행)는 문장 안의 유계 양화에서 t 를 닫힌 항으로 둔다(154, 241, 253, 259행). 조건이 없으면 예컨대 ∀x(x < x′ → ¬ x = x′) 이 Δ₀ 문장이 되고 t = x′ 은 닫힌 항이 아니다. 이 문장이 𝔑 에서 참이지만 Q 에서 도출되지 않는다는 것은 이 항목의 반례 '항 $t$에 양화 변수가 나오는 양화'에 있다. 이 항목은 조건 v ∉ FV(t) 를 정의에 둔다. 출처의 Δ₀ 정의는 'built up from atomic formulas using only propositional connectives and bounded quantification' 이라는 말로만 되어 있고, 이 항목은 그것을 규칙에 대해 닫힌 가장 작은 집합으로 정의한다. 거듭 양화와 차례로 대입하기는 이 절에 없다. 출처는 Representability in Q 장의 다른 절(composition-representable.tex:80–83)에서 늘어놓은 존재 양화사 ∃y₀ … ∃y_{k−1} 를 정의 없이 쓴다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오류 지적을 원문으로 대조, (6) 귀납 단계 통독"
updated: 2026-12-17
---

:::statement
변수 $x_n$, 매개 상수, 어휘는 [[first-order-language|1차 언어]]의 것이고, 항, 닫힌 항, 원자 논리식, $\mathrm{At}_M$, $\mathrm{Frm}_M$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이며, $\operatorname{cq}$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5)의 것이다. 연산의 족과 그 닫힘 $\operatorname{Clo}_{R_o}$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. $L_A$, $\mathbb{Z}_{\ge 0}$, $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 아래에서 $M$은 어휘, $Q$는 $\forall$이나 $\exists$이다.

**양화사를 늘어놓기.** $m \ge 1$이 정수이고 $v_1, \dots, v_m$이 서로 다른 변수, $E$가 $M$-논리식이라 하자. [[recursion-theorem|재귀 정리]]로 $P(1) = Q v_m E$, 자연수 $k$에서 $k < m$이면 $P(k + 1) = Q v_{m-k}\, P(k)$, $k \ge m$이면 $P(k + 1) = P(k)$로 정하고, $P(m)$을 $Q v_1 \cdots Q v_m E$로 쓴다. 예컨대 $m = 2$이면 $\exists v_1 \exists v_2 E$는 $\exists v_1 (\exists v_2 E)$이다. $v_i = x_i$이고 $Q = \exists$이면 이것은 [[sentences-about-size|크기를 말하는 문장]]의 $\exists x_1 \cdots \exists x_m E$와 같다.

**차례로 대입하기.** $m \ge 1$, $v_1, \dots, v_m$이 서로 다른 변수, $t_1, \dots, t_m$이 닫힌 $M$-항, $F$가 $M$-논리식이라 하자. 재귀 정리로 $S(1) = F(t_1/v_1)$, 자연수 $k$에서 $k < m$이면 $S(k + 1) = S(k)(t_{k+1}/v_{k+1})$, $k \ge m$이면 $S(k + 1) = S(k)$로 정하고, $S(m)$을 $F(t_1/v_1, \dots, t_m/v_m)$으로 쓴다. 곧 $v_1$부터 차례로 대입한 것이다. 변수가 $x_1, \dots, x_m$일 때는 $F(t_1/x_1, \dots, t_m/x_m)$을 $F(t_1, \dots, t_m)$으로 줄여 쓴다.

**유계 양화사.** $v$가 변수, $t$가 $v \notin \operatorname{FV}(t)$인 $L_A$-항, $B$가 $L_A$-논리식일 때
$$
\begin{aligned}
(\forall v \mathrel{\dot{<}} t)\, B &= \forall v\, (v \mathrel{\dot{<}} t \to B), \\
(\exists v \mathrel{\dot{<}} t)\, B &= \exists v\, (v \mathrel{\dot{<}} t \land B)
\end{aligned}
$$
로 쓰고, 이 둘을 **유계 양화**(bounded quantification)라 한다. 왼쪽의 괄호는 적는 방법일 뿐이다.

**Δ₀ 논리식.** 이름표의 집합 $\Lambda$를 $\langle \neg \rangle$, $\langle \land \rangle$, $\langle \lor \rangle$, $\langle \to \rangle$과, $v \notin \operatorname{FV}(t)$인 변수 $v$와 $L_A$-항 $t$의 쌍마다의 $(\forall, v, t)$, $(\exists, v, t)$로 두고, 앞의 넷은 [[term-and-first-order-formula|항과 1차 논리식]]의 논리식 연산, $o_{(\forall, v, t)}(\langle B \rangle) = (\forall v \mathrel{\dot{<}} t)\, B$, $o_{(\exists, v, t)}(\langle B \rangle) = (\exists v \mathrel{\dot{<}} t)\, B$($B \in \Sigma^*$)로 $\Sigma^*$ 위의 연산의 족을 정한다. 기호열로는 $(\forall v \mathrel{\dot{<}} t)\, B = \langle \forall, v, \to, \dot{<}, v \rangle \frown t \frown B$이다. 이 연산들에 대한 닫힘 $\operatorname{Clo}_{R_o}(\mathrm{At}_{L_A})$의 원소를 **Δ₀ 논리식**이라 한다. 문장인 Δ₀ 논리식을 **Δ₀ 문장**이라 한다.

**Σ₁, Π₁ 논리식.** Δ₀ 논리식 $B$와 변수 $v$로 만든 $\exists v B$를 **Σ₁ 논리식**, $\forall v B$를 **Π₁ 논리식**이라 하고, 문장이면 각각 **Σ₁ 문장**, **Π₁ 문장**이라 한다.

다음이 성립한다. 아래에서 $m$, $v_1, \dots, v_m$, $t_1, \dots, t_m$은 위와 같고, $\vec{v}$와 $\vec{t}$는 그 열을 가리킨다.

1. (늘어놓은 양화사) $E$가 $M$-논리식이라 하자.
   - (i) $Q v_1 \cdots Q v_m E$는 $M$-논리식이다. $m = 1$이면 $Q v_1 E$이고, $m \ge 2$이면 $Q v_1 \cdots Q v_m E = Q v_1\, (Q v_2 \cdots Q v_m E)$이다.
   - (ii) $\operatorname{FV}(Q v_1 \cdots Q v_m E) = \operatorname{FV}(E) - \{v_1, \dots, v_m\}$이고 $\operatorname{cq}(Q v_1 \cdots Q v_m E) = \operatorname{cq}(E) + m$이다. 특히 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$이면 $Q v_1 \cdots Q v_m E$는 $M$-문장이다.
   - (iii) $w$가 변수이고 $u$가 닫힌 $M$-항이면, $w \notin \{v_1, \dots, v_m\}$일 때 $(Q v_1 \cdots Q v_m E)(u/w) = Q v_1 \cdots Q v_m\, E(u/w)$이고, $w \in \{v_1, \dots, v_m\}$일 때 $(Q v_1 \cdots Q v_m E)(u/w) = Q v_1 \cdots Q v_m E$이다.
2. (차례로 대입하기) $F$가 $M$-논리식이라 하자.
   - (i) $F(t_1/v_1, \dots, t_m/v_m)$은 $M$-논리식이고, 그 자유변수의 집합은 $\operatorname{FV}(F) - \{v_1, \dots, v_m\}$이며 $\operatorname{cq}$는 $\operatorname{cq}(F)$와 같다. 특히 $\operatorname{FV}(F) \subseteq \{v_1, \dots, v_m\}$이면 $M$-문장이다.
   - (ii) $m = 1$이면 $F(t_1/v_1)$이고, $m \ge 2$이면 $F(t_1/v_1, \dots, t_m/v_m)$은 $F(t_1/v_1, \dots, t_{m-1}/v_{m-1})$에 $t_m/v_m$을 대입한 것이다.
   - (iii) $\neg F$, $(F \ast F')$에서는 각 부분에 차례로 대입한 것이다. $w \notin \{v_1, \dots, v_m\}$인 변수 $w$에서 $(Q w F)(t_1/v_1, \dots, t_m/v_m)$은 $Q w\, F(t_1/v_1, \dots, t_m/v_m)$과 같다.
3. (도출 규칙) $L$이 언어이고 $E$가 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$인 $L(\mathfrak{a})$-논리식이며, $\Gamma$, $\Delta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$, $C$가 $L(\mathfrak{a})$-문장, $t_1, \dots, t_m$이 닫힌 $L(\mathfrak{a})$-항, $\mathfrak{b}_1, \dots, \mathfrak{b}_m$이 서로 다른 매개 상수라 하자. $E(\vec{t}/\vec{v})$는 $E(t_1/v_1, \dots, t_m/v_m)$을, $E(\vec{\mathfrak{b}}/\vec{v})$는 $E(\mathfrak{b}_1/v_1, \dots, \mathfrak{b}_m/v_m)$을 줄인 것이다.
   - (i) ($\exists$ 넣기) $\Gamma \vdash_L E(\vec{t}/\vec{v})$이면 $\Gamma \vdash_L \exists v_1 \cdots \exists v_m E$이다.
   - (ii) ($\exists$ 빼기) $\Gamma \vdash_L \exists v_1 \cdots \exists v_m E$이고 $\Delta \cup \{E(\vec{\mathfrak{b}}/\vec{v})\} \vdash_L C$이며 $\mathfrak{b}_1, \dots, \mathfrak{b}_m$이 $\Delta$에도, $E$에도, $C$에도 나오지 않으면 $\Gamma \cup \Delta \vdash_L C$이다.
   - (iii) ($\forall$ 빼기) $\Gamma \vdash_L \forall v_1 \cdots \forall v_m E$이면 $\Gamma \vdash_L E(\vec{t}/\vec{v})$이다.
   - (iv) ($\forall$ 넣기) $\Gamma \vdash_L E(\vec{\mathfrak{b}}/\vec{v})$이고 $\mathfrak{b}_1, \dots, \mathfrak{b}_m$이 $\Gamma$에도 $E$에도 나오지 않으면 $\Gamma \vdash_L \forall v_1 \cdots \forall v_m E$이다.
4. ($\mathfrak{N}$에서의 참) $E$가 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$인 $L_A$-논리식이면, $\mathfrak{N} \models \exists v_1 \cdots \exists v_m E$인 것은 정확히 어떤 $n_1, \dots, n_m \in \mathbb{Z}_{\ge 0}$에서 $\mathfrak{N} \models E(\underline{n_1}/v_1, \dots, \underline{n_m}/v_m)$일 때이고, $\mathfrak{N} \models \forall v_1 \cdots \forall v_m E$인 것은 정확히 모든 $n_1, \dots, n_m \in \mathbb{Z}_{\ge 0}$에서 그럴 때이다.
5. (유계 양화) $v$, $t$, $B$가 유계 양화사의 정의와 같다고 하자.
   - (i) $(\forall v \mathrel{\dot{<}} t)\, B$와 $(\exists v \mathrel{\dot{<}} t)\, B$는 $L_A$-논리식이고, 그 자유변수의 집합은 $\operatorname{FV}(t) \cup (\operatorname{FV}(B) - \{v\})$이며 $\operatorname{cq}$는 $\operatorname{cq}(B) + 2$이다. 그래서 이것이 문장인 것은 정확히 $t$가 닫힌 항이고 $\operatorname{FV}(B) \subseteq \{v\}$일 때이다.
   - (ii) $w$가 변수이고 $u$가 닫힌 $L_A$-항이면, $w \ne v$일 때 $((\forall v \mathrel{\dot{<}} t)\, B)(u/w) = (\forall v \mathrel{\dot{<}} t(u/w))\, B(u/w)$이고 $w = v$일 때 바뀌지 않는다. $\exists$도 같다.
   - (iii) 문장 $(\forall v \mathrel{\dot{<}} t)\, B$에서 $n = t^{\mathfrak{N}}$이라 하면, $\mathfrak{N} \models (\forall v \mathrel{\dot{<}} t)\, B$인 것은 정확히 $0 \le k < n$인 모든 정수 $k$에서 $\mathfrak{N} \models B(\underline{k}/v)$일 때이고, $\mathfrak{N} \models (\exists v \mathrel{\dot{<}} t)\, B$인 것은 정확히 어떤 $k < n$에서 그럴 때이다.
6. (만드는 규칙과 귀납) Δ₀ 논리식은 $L_A$-논리식이다. 원자 $L_A$-논리식은 Δ₀ 논리식이고, $B$, $C$가 Δ₀ 논리식이면 $\neg B$, $(B \ast C)$와, $v \notin \operatorname{FV}(t)$인 모든 $v$, $t$에서 $(\forall v \mathrel{\dot{<}} t)\, B$, $(\exists v \mathrel{\dot{<}} t)\, B$도 Δ₀ 논리식이다. Δ₀ 논리식 전체는 이 규칙에 대해 닫힌 가장 작은 집합이다. 그래서 성질이 원자 $L_A$-논리식에서 성립하고, 성립하는 Δ₀ 논리식에 이 규칙을 써서 얻은 것에서도 성립하면 모든 Δ₀ 논리식에서 성립한다.
7. (거꾸로 읽기) 원자 논리식이 아닌 Δ₀ 논리식은 Δ₀ 논리식 $B$, $C$와 $v \notin \operatorname{FV}(t)$인 $v$, $t$로 $\neg B$, $(B \ast C)$, $(\forall v \mathrel{\dot{<}} t)\, B$, $(\exists v \mathrel{\dot{<}} t)\, B$ 가운데 하나로 쓰인다.
8. (대입) Δ₀ 논리식 $A$, 변수 $w$, 닫힌 $L_A$-항 $u$에서 $A(u/w)$는 Δ₀ 논리식이다. 그래서 $t_1, \dots, t_m$이 닫힌 $L_A$-항이면 $A(t_1/v_1, \dots, t_m/v_m)$도 Δ₀ 논리식이다. Σ₁ 논리식과 Π₁ 논리식에 닫힌 $L_A$-항을 대입한 것은 각각 Σ₁ 논리식, Π₁ 논리식이다.
9. (Σ₁, Π₁ 문장) $\exists v B$가 Σ₁ 문장이면 $\operatorname{FV}(B) \subseteq \{v\}$이고 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $B(\underline{n}/v)$는 Δ₀ 문장이며, $\mathfrak{N} \models \exists v B$인 것은 정확히 어떤 $n$에서 $\mathfrak{N} \models B(\underline{n}/v)$일 때이다. $\forall v B$가 Π₁ 문장이면 같은 것이 "모든 $n$"으로 성립한다.
:::

:::english
Let $v_1, \dots, v_m$ be distinct variables. **Repeated quantification** $Q v_1 \cdots Q v_m E$ is defined by recursion so that it equals $Q v_1 (Q v_2 \cdots Q v_m E)$, and **sequential substitution** $F(t_1/v_1, \dots, t_m/v_m)$ substitutes the closed terms $t_1, \dots, t_m$ one after another, starting with $v_1$; for the variables $x_1, \dots, x_m$ it is written $F(t_1, \dots, t_m)$. Their free variables, the introduction and elimination rules for $\exists$ and $\forall$ applied $m$ times, and their truth in $\mathfrak{N}$ through numerals are recorded.

For a variable $v$, an $L_A$-term $t$ in which $v$ does not occur and an $L_A$-formula $B$, the **bounded quantifiers** are $(\forall v \mathrel{\dot{<}} t)\,B = \forall v\,(v \mathrel{\dot{<}} t \to B)$ and $(\exists v \mathrel{\dot{<}} t)\,B = \exists v\,(v \mathrel{\dot{<}} t \land B)$. The **Δ₀ formulas** form the smallest set containing the atomic $L_A$-formulas and closed under $\neg$, $\land$, $\lor$, $\to$ and bounded quantification. A **Σ₁ formula** is $\exists v B$ and a **Π₁ formula** is $\forall v B$ with $B$ a Δ₀ formula. Δ₀ formulas are closed under substitution of closed $L_A$-terms; a bounded quantification is a sentence exactly when its bound is closed and its body has at most the bound variable free, and then its truth in $\mathfrak{N}$ is decided by the finitely many numerals below the value of the bound.
:::

## 직관

유계 양화사 $(\forall v \mathrel{\dot{<}} t)\, B$는 "$t$보다 작은 모든 $v$에서 $B$"입니다. $t$의 값이 정해지면 살펴볼 $v$는 유한 개뿐입니다. 그래서 Δ₀ 문장이 $\mathfrak{N}$에서 참인지는 유한 번의 계산으로 정해집니다((5)의 (iii)). $t$에 $v$가 나오면 $t$의 값이 $v$와 함께 바뀌므로 이 말이 성립하지 않을 수 있습니다. 예컨대 "$x_1 + 1$보다 작은 모든 $x_1$"은 "모든 $x_1$"과 같은 말입니다(아래 반례).

Σ₁ 문장 $\exists v B$는 "증인 $n$이 있어 $B(\underline{n}/v)$가 참이다"입니다. 증인은 찾아야 하지만, 찾은 증인으로 참임을 확인하는 일은 유한 번의 계산입니다. Π₁ 문장 $\forall v B$는 "반례가 없다"입니다.

양화사를 늘어놓는 것과 차례로 대입하는 것은 변수가 여러 개인 논리식을 다루기 위한 표기입니다. 대입의 순서를 $v_1$부터로 정해 두었으므로, $\forall v_1 \cdots \forall v_m E$에서 $\forall$을 하나씩 빼면 정확히 $E(t_1/v_1, \dots, t_m/v_m)$이 남습니다((3)의 (iii)).

## 성질의 증명

:::proof
**(1)** 열 $v_1, \dots, v_m$으로 정한 함수를 $P$, $m \ge 2$일 때 열 $v_2, \dots, v_m$(길이 $m - 1$)으로 정한 함수를 $P'$이라 하자. $P'$의 정의에서 $i$번째 변수는 $v_{i+1}$이므로 $P'(1) = Q v_m E = P(1)$이고, $k < m - 1$이면 $P'(k + 1) = Q v_{(m-1)-k+1}\, P'(k) = Q v_{m-k}\, P'(k)$이다. 그래서 $1 \le k \le m - 1$에서 $P'(k) = P(k)$임이 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 나오고, $P(m) = Q v_1\, P(m - 1) = Q v_1\, P'(m - 1)$이다. 이것이 (i)의 등식이다. (i)의 나머지와 (ii), (iii)은 이 등식으로 $m$에 대한 귀납을 한다. $m = 1$이면 $Q v_1 E$이고, [[term-and-first-order-formula|항과 1차 논리식]]의 (2), $\operatorname{FV}(Q x A) = \operatorname{FV}(A) - \{x\}$, $\operatorname{cq}(Q x A) = \operatorname{cq}(A) + 1$, [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의($w \ne v_1$이면 $(Q v_1 E)(u/w) = Q v_1\, E(u/w)$)에서 나온다. $m \ge 2$이면 같은 사실을 $Q v_1\, (Q v_2 \cdots Q v_m E)$에 쓰고 귀납 가정을 쓴다. (iii)의 둘째 경우는 (ii)에 의해 $w \notin \operatorname{FV}(Q v_1 \cdots Q v_m E)$이므로 닫힌 항의 대입의 (4)이다.

**(2)** (ii)는 (1)과 같이, 열 $t_1/v_1, \dots, t_m/v_m$으로 정한 함수와 앞의 $m - 1$개로 정한 함수가 $1 \le k \le m - 1$에서 같다는 것을 $k$에 대한 귀납으로 보이면 나온다. (i)과 (iii)은 (ii)로 $m$에 대한 귀납을 한다. 한 번의 대입에 대해 (i)은 닫힌 항의 대입의 (2), (3)이고, (iii)은 대입의 정의이다($w \ne v_i$).

**(3)** $1 \le j \le m$에서 $\Phi_{j}$를 $Q v_j \cdots Q v_m E$($Q$는 (i), (ii)에서 $\exists$, (iii), (iv)에서 $\forall$)로, $\Phi_{m+1} = E$로 둔다. (1)의 (i)에 의해 $\Phi_{j} = Q v_j\, \Phi_{j+1}$이다. 논리식 $F$와 $1 \le j \le m + 1$에서 $F_{<j}$를 $F(t_1/v_1, \dots, t_{j-1}/v_{j-1})$로 두고 $F_{<1} = F$로 둔다((ii), (iv)에서는 $t_i = \mathfrak{b}_i$). (2)의 (iii)에 의해 $v_j \notin \{v_1, \dots, v_{j-1}\}$이므로
$$
(\Phi_{j})_{<j} = Q v_j\, G_j, \quad G_j = (\Phi_{j+1})_{<j}
$$
이고, (2)의 (ii)에 의해 $G_j(t_j/v_j) = (\Phi_{j+1})_{<j+1}$이다. (1)의 (ii)와 (2)의 (i)에 의해 $\operatorname{FV}(G_j) \subseteq \operatorname{FV}(E) - (\{v_1, \dots, v_m\} - \{v_j\}) \subseteq \{v_j\}$이다. 또 $(\Phi_{1})_{<1} = Q v_1 \cdots Q v_m E$이고 $(\Phi_{m+1})_{<m+1} = E(\vec{t}/\vec{v})$이다. 아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)이다.

(i) $\Gamma \vdash_L (\Phi_{j+1})_{<j+1}$이면 도출 (7)의 (vii)의 첫 문장에 의해 $\Gamma \vdash_L \exists v_j\, G_j = (\Phi_{j})_{<j}$이다. $j = m$부터 $j = 1$까지 차례로 쓴다.

(iii) $\Gamma \vdash_L (\Phi_{j})_{<j} = \forall v_j\, G_j$이면 도출 (7)의 (vi)의 둘째 문장에 의해 $\Gamma \vdash_L (\Phi_{j+1})_{<j+1}$이다. $j = 1$부터 $j = m$까지 차례로 쓴다.

(ii) $t_i = \mathfrak{b}_i$로 둔다. 닫힌 항의 대입의 (5)에 의해 $G_j$에 나오는 기호는 $E$에 나오거나 $\mathfrak{b}_1, \dots, \mathfrak{b}_{j-1}$ 가운데 하나이므로, $\mathfrak{b}_j$는 $G_j$에 나오지 않는다. "$\Delta \cup \{(\Phi_{j})_{<j}\} \vdash_L C$"를 $j = m + 1$부터 $j = 1$까지 내려가며 보인다. $j = m + 1$은 가정이다. $j + 1$에서 성립하면 $\Delta \cup \{G_j(\mathfrak{b}_j/v_j)\} \vdash_L C$이고, 도출 (2)에 의해 $\{\exists v_j G_j\} \vdash_L \exists v_j G_j$이므로 도출 (7)의 (vii)의 둘째 문장에 의해 $\{\exists v_j G_j\} \cup \Delta \vdash_L C$이다. $j = 1$에서 얻은 $\Delta \cup \{\exists v_1 \cdots \exists v_m E\} \vdash_L C$와 가정 $\Gamma \vdash_L \exists v_1 \cdots \exists v_m E$에 도출 (4)를 쓴다.

(iv) $t_i = \mathfrak{b}_i$로 둔다. (ii)에서처럼 $\mathfrak{b}_j$는 $G_j$에도 $\Gamma$에도 나오지 않으므로, $\Gamma \vdash_L (\Phi_{j+1})_{<j+1} = G_j(\mathfrak{b}_j/v_j)$이면 도출 (7)의 (vi)의 첫 문장에 의해 $\Gamma \vdash_L \forall v_j\, G_j = (\Phi_{j})_{<j}$이다. $j = m$부터 $j = 1$까지 차례로 쓴다.

**(4)** $\exists$의 경우를 보인다. $\forall$은 "어떤"을 "모든"으로 바꾸면 같다. (3)의 증명의 $\Phi_{j}$, $F_{<j}$, $G_j$를 $Q = \exists$와 숫자항 $t_i = \underline{n_i}$로 쓴다. "모든 $n_1, \dots, n_{j-1}$에서, $\mathfrak{N} \models (\Phi_{j})_{<j}$인 것은 정확히 어떤 $n_j, \dots, n_m$에서 $\mathfrak{N} \models E(\underline{n_1}/v_1, \dots, \underline{n_m}/v_m)$일 때이다"를 $j = m + 1$부터 $j = 1$까지 내려가며 보인다. $j = m + 1$이면 양쪽이 같다. $G_j$는 $\operatorname{FV}(G_j) \subseteq \{v_j\}$인 $L_A$-논리식이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)의 (iii)에 의해 $\mathfrak{N} \models \exists v_j\, G_j$인 것은 정확히 어떤 $a \in \mathbb{Z}_{\ge 0}$와 할당 $s$에서 $\mathfrak{N} \models G_j[s[a/v_j]]$일 때이다. [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{a}^{\mathfrak{N}} = a$이므로 [[substitution-lemma|대입 보조정리]]의 (3)에 의해 이것은 $\mathfrak{N} \models G_j(\underline{a}/v_j)$, 곧 $n_j = a$로 둔 $\mathfrak{N} \models (\Phi_{j+1})_{<j+1}$과 같다. 귀납 가정을 쓴다. $j = 1$이 (4)이다.

**(5)** (i) [[term-and-first-order-formula|항과 1차 논리식]]의 (2)에 의해 $v \mathrel{\dot{<}} t$는 원자 $L_A$-논리식이고 두 문자열은 $L_A$-논리식이다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의와 (2)에 의해 자유변수의 집합은 $(\{v\} \cup \operatorname{FV}(t) \cup \operatorname{FV}(B)) - \{v\}$이고, $v \notin \operatorname{FV}(t)$이므로 이것은 $\operatorname{FV}(t) \cup (\operatorname{FV}(B) - \{v\})$이다. $\operatorname{cq}$는 원자 논리식에서 $0$, 두 자리 연결사와 양화사에서 $1$씩 더해진다. 문장인 것은 $\operatorname{FV}(t) = \emptyset$, 곧 $t$가 닫힌 항이고 $\operatorname{FV}(B) \subseteq \{v\}$일 때이다.

(ii) 닫힌 항의 대입의 정의에서 $w \ne v$이면 $(\forall v\, (v \mathrel{\dot{<}} t \to B))(u/w) = \forall v\, (v \mathrel{\dot{<}} t(u/w) \to B(u/w))$이고, 닫힌 항의 대입의 (1)에 의해 $t(u/w)$는 $L_A$-항이며 $\operatorname{FV}(t(u/w)) = \operatorname{FV}(t) - \{w\}$이므로 $v \notin \operatorname{FV}(t(u/w))$이다. $w = v$이면 $(\forall v C)(u/v) = \forall v C$이다.

(iii) $t$는 닫힌 항이고 $\operatorname{FV}(B) \subseteq \{v\}$이다. $a \in \mathbb{Z}_{\ge 0}$에서 (ii)의 계산과 같이 $(v \mathrel{\dot{<}} t \to B)(\underline{a}/v) = (\underline{a} \mathrel{\dot{<}} t \to B(\underline{a}/v))$이다(닫힌 항 $t$는 대입으로 바뀌지 않는다). 만족은 자유변수의 값으로 정해진다의 (5)의 (ii)와 (4)의 (iii), 대입 보조정리의 (3)에 의해 $\mathfrak{N} \models (\forall v \mathrel{\dot{<}} t)\, B$인 것은 정확히 모든 $a$에서 $\mathfrak{N} \not\models \underline{a} \mathrel{\dot{<}} t$이거나 $\mathfrak{N} \models B(\underline{a}/v)$일 때이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 $\dot{<}^{\mathfrak{N}}$의 정의에 의해 $\mathfrak{N} \models \underline{a} \mathrel{\dot{<}} t$는 $a < n$과 같다. $\exists$는 같은 계산을 $\land$로 한다.

**(6)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (1), (2), (7)에 의해 원자 $L_A$-논리식은 Δ₀ 논리식이고 Δ₀ 논리식 전체는 연산들에 대해 닫혀 있다. $\mathrm{Frm}_{L_A}$는 원자 $L_A$-논리식을 품고, 항과 1차 논리식의 (2)와 (5)의 (i)에 의해 이 연산들에 대해 닫혀 있으므로, 규칙에 대해 닫힌 가장 작은 부분집합의 (3)에 의해 Δ₀ 논리식은 $L_A$-논리식이다. 귀납은 그 (4)이다.

**(7)** 규칙에 대해 닫힌 가장 작은 부분집합의 (5)에 의해 Δ₀ 논리식은 원자 $L_A$-논리식이거나, 전제가 Δ₀ 논리식인 규칙의 결론이다.

**(8)** "모든 변수 $w$와 닫힌 $L_A$-항 $u$에서 $A(u/w)$가 Δ₀ 논리식이다"를 (6)의 귀납으로 보인다. 원자 $L_A$-논리식 $A$이면 닫힌 항의 대입의 (2)에 의해 $A(u/w)$는 원자 논리식이고 $L_A$-논리식이다. $\neg$, $\ast$에서는 대입의 정의에 의해 부분마다 대입한 것이므로 (6)의 규칙으로 Δ₀ 논리식이다. 유계 양화에서는 (5)의 (ii)에 의해 $(\forall v \mathrel{\dot{<}} t(u/w))\, B(u/w)$이거나 원래의 논리식이므로 Δ₀ 논리식이다. 차례로 대입한 것은 $m$에 대한 귀납이다. Σ₁ 논리식 $\exists v B$에서 $(\exists v B)(u/w)$는 $w \ne v$이면 $\exists v\, B(u/w)$, $w = v$이면 $\exists v B$이므로 Σ₁ 논리식이다. Π₁도 같다.

**(9)** $\operatorname{FV}(\exists v B) = \operatorname{FV}(B) - \{v\} = \emptyset$이므로 $\operatorname{FV}(B) \subseteq \{v\}$이다. 닫힌 항의 대입의 (3)과 (8)에 의해 $B(\underline{n}/v)$는 Δ₀ 문장이다. 참에 관한 문장은 (4)의 $m = 1$인 경우이다.
:::

## 예시와 반례

:::example[짝수라는 Δ₀ 논리식]
$A = (\exists x_2 \mathrel{\dot{<}} \dot{s}\, x_1)\, (x_2 \mathbin{\dot{+}} x_2) \doteq x_1$이라 하자. $x_2 \notin \operatorname{FV}(\dot{s}\, x_1) = \{x_1\}$이므로 유계 양화이고, $(x_2 \mathbin{\dot{+}} x_2) \doteq x_1$은 원자 $L_A$-논리식이므로 (6)에 의해 $A$는 Δ₀ 논리식입니다. (5)의 (i)에 의해 $\operatorname{FV}(A) = \{x_1\}$입니다.

$A(\underline{4})$는 (8)에 의해 Δ₀ 문장이고 (5)의 (ii)에 의해 $(\exists x_2 \mathrel{\dot{<}} \dot{s}\, \underline{4})\, (x_2 \mathbin{\dot{+}} x_2) \doteq \underline{4}$입니다. $\dot{s}\, \underline{4} = \underline{5}$의 값은 $5$이므로 (5)의 (iii)에 의해 이것이 $\mathfrak{N}$에서 참인 것은 $0 \le k < 5$인 어떤 $k$에서 $k + k = 4$일 때이고, $k = 2$가 그렇습니다. 같은 방법으로 $A(\underline{3})$은 거짓입니다. $k + k = 3$인 $k$가 $0, 1, 2, 3$ 가운데 없기 때문입니다.

$\exists x_1\, (A \land \neg\, x_1 \doteq \underline{0})$은 Δ₀ 논리식 $(A \land \neg\, x_1 \doteq \underline{0})$ 앞에 $\exists$ 하나를 붙인 Σ₁ 문장이고, (9)에 의해 증인 $n = 4$로 $\mathfrak{N}$에서 참입니다.
:::

:::example[양화사 둘과 차례로 대입하기]
$E = (x_1 \mathbin{\dot{+}} x_2) \doteq \underline{3}$이라 하면 $\exists x_1 \exists x_2 E = \exists x_1 (\exists x_2 E)$이고, $E(\underline{1}, \underline{2}) = E(\underline{1}/x_1)(\underline{2}/x_2) = (\underline{1} \mathbin{\dot{+}} \underline{2}) \doteq \underline{3}$입니다. 이 문장이 어떤 $\Gamma$에서 도출되면 (3)의 (i)에 의해 $\exists x_1 \exists x_2 E$도 도출됩니다. 증명을 따라가면 먼저 $\exists x_2\, E(\underline{1}/x_1)$을, 그다음 $\exists x_1 (\exists x_2 E)$를 얻습니다. 첫 단계에서 쓴 논리식 $E(\underline{1}/x_1) = (\underline{1} \mathbin{\dot{+}} x_2) \doteq \underline{3}$은 자유변수가 $x_2$ 하나라 $\exists$ 넣기 규칙의 조건에 맞습니다.
:::

:::counterexample[항 $t$에 양화 변수가 나오는 양화]
$A = \forall x_1\, (x_1 \mathrel{\dot{<}} \dot{s}\, x_1 \to \neg\, x_1 \doteq \dot{s}\, x_1)$은 $L_A$-문장이지만 유계 양화가 아닙니다. $v = x_1$이 $t = \dot{s}\, x_1$에 나오기 때문입니다. 더 나아가 $A$는 Δ₀ 논리식이 아닙니다. Δ₀ 논리식이라면 첫 기호가 $\forall$이므로 (7)에 의해 어떤 $v$, $t'$, $B$로 $A = \langle \forall, v, \to, \dot{<}, v \rangle \frown t' \frown B$이고 $v \notin \operatorname{FV}(t')$입니다. [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (5)의 (iv), (iii), (ii)를 차례로 쓰면 $v = x_1$, $t' = \dot{s}\, x_1$이 되어 $v \in \operatorname{FV}(t')$와 어긋납니다.

이 조건은 겉모양의 문제가 아닙니다. $\mathfrak{N}$에서 모든 $a$는 $a < a + 1$이고 $a \ne a + 1$이므로 $A$는 참입니다. 그런데 [[robinson-arithmetic|로빈슨 산술]]의 (6)의 구조 $\mathfrak{K}$에서 $x_1$의 값이 $-1$이면 $\dot{s}^{\mathfrak{K}}(-1) = -1$이고 $\langle -1, -1 \rangle \in \dot{<}^{\mathfrak{K}}$이므로 $\neg\, x_1 \doteq \dot{s}\, x_1$만 거짓이 되어 $\mathfrak{K} \not\models A$입니다. $\mathfrak{K} \models \mathsf{Q}$이므로 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $A$는 $\mathsf{Q}$에서 도출되지 않습니다. 겉으로 "$x_1 + 1$보다 작은 모든 $x_1$"인 이 문장은 사실 "모든 $x_1$"을 말합니다. 이런 것까지 유계 양화로 넣으면, "$\mathfrak{N}$에서 참인 유계 양화 문장은 유한 개의 경우로 확인된다"는 말이 성립하지 않습니다.
:::

## 확인 질문

:::check[$(\exists v \mathrel{\dot{<}} \underline{0})\, B$와 $(\forall v \mathrel{\dot{<}} \underline{0})\, B$는 $\mathfrak{N}$에서 참인가?]
$\operatorname{FV}(B) \subseteq \{v\}$라 하면, (5)의 (iii)에서 $n = 0$이고 $0 \le k < 0$인 정수 $k$가 없습니다. 그래서 $(\exists v \mathrel{\dot{<}} \underline{0})\, B$는 $B$가 무엇이든 거짓이고, $(\forall v \mathrel{\dot{<}} \underline{0})\, B$는 $B$가 무엇이든 참입니다. $B = \bot$이어도 그렇습니다.
:::

:::check[Δ₀ 문장 안의 유계 양화에서 항 $t$가 닫힌 항이 아닐 수 있는가?]
그렇습니다. $(\forall x_1 \mathrel{\dot{<}} \underline{3})\, (\exists x_2 \mathrel{\dot{<}} x_1)\, x_2 \doteq x_2$는 Δ₀ 문장이지만 안쪽 유계 양화의 항은 변수 $x_1$입니다($x_2 \notin \operatorname{FV}(x_1)$이므로 유계 양화입니다). (5)의 (i)이 말하는 것은 유계 양화 자체가 문장일 때 $t$가 닫힌 항이라는 것입니다. 바깥 양화를 (5)의 (iii)으로 풀어 $x_1$에 숫자항 $\underline{k}$를 대입하면, (5)의 (ii)에 의해 안쪽 항도 닫힌 항 $\underline{k}$가 됩니다.
:::
