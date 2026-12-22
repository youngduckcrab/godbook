---
title: Σₙ 논리식과 Πₙ 논리식
title_en: Sigma-n and Pi-n Formulas
aliases: [Σₙ 논리식, Πₙ 논리식, 변수의 열로 읽는 참, Sigma_n formula, Pi_n formula, quantifier complexity]
kind: definition
field: logic-foundations
msc: ["03F30"]
level: undergrad
summary: 산술의 언어의 Δ₀ 논리식 앞에 ∃ 와 ∀ 를 번갈아 n 개 붙인 것을 Σₙ 논리식(∃ 로 시작)과 Πₙ 논리식(∀ 로 시작)이라 한다. Σₙ 논리식의 부정은 표준 모형에서 어떤 Πₙ 논리식과 참이 같다. 논리식의 참을 서로 다른 변수의 열에 수를 넣어 읽는 표기도 정하고, 그것이 논리식이 관계를 정의한다는 말과 어떻게 이어지는지 적는다.
requires: [term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, bounded-quantifier-and-sigma1-formulas, satisfaction-in-a-structure, definable-relation-in-standard-model, partial-functions-of-several-variables, arithmetical-hierarchy, primitive-recursive-function, unique-readability-of-first-order-formulas, satisfaction-depends-on-free-variables, nonstandard-model-of-arithmetic, substitution-lemma, closure-of-the-arithmetical-hierarchy]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.14, Definition 3.15 와 그 사이의 설명, Definition 3.14 앞의 예, Theorem 3.10 앞의 설명"
    checked: original
    note: "출처는 Σ⁰ₙ, Π⁰ₙ 이라는 이름을 논리식과 관계에 함께 쓴다. 이 사이트는 관계에는 위 첨자 0 을 붙이고 논리식에는 붙이지 않는다. 출처는 양화사를 한 번에 여러 개 붙이는 것을 허락하고(∃y⃗) 묶음이 비어 있는 것도 허락한다('it is conventional to allow that blocks of quantifiers may be empty'). 이 항목은 앞 강의의 Σ₁ 논리식처럼 하나씩만 붙이므로, 이 항목의 Σₙ 논리식은 출처의 Σ⁰ₙ 논리식이지만 거꾸로는 아니다. 확인 질문 '짝수 전체를 정의하는 논리식은 어느 단에 있는가?' 의 두 논리식은 출처가 Definition 3.14 뒤에 드는 짝수의 예와 같은 발상이다. 출처의 유계 논리식은 ∃y<x(x = 0 ∨ y + y = x) 인데, x = 0 이면 y < x 인 y 가 없어 적힌 그대로는 0 을 짝수로 넣지 않는다. 예시 '소수가 끝없이 있다는 문장' 에서 소수를 곱셈으로 적는 것은 출처가 Definition 3.14 앞에서 소수를 정의하는 논리식 ∀y∀z(y × z = x → y = s(0) ∨ y = x) 와 같은 발상이다. 출처의 논리식은 x = 1 에서도 참이고(y × z = 1 이면 y = 1), 예시는 x > 1 이라는 조건을 따로 두며 유계 양화사를 쓴다."
  - ref: open-logic-project-text
    loc: "Σ₁ completeness, content/incompleteness/representability-in-q/sigma1-completeness.tex:23–45"
    checked: original
    note: "출처는 Δ₀, Σ₁, Π₁ 논리식을 정의하는 데까지이고, 앞 강의의 정의가 이것을 따른다. 이 항목은 그 정의에서 한 단씩 올린 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
항, 닫힌 항, 논리식과 그 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(u/w)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 유계 양화 $(\forall v \mathrel{\dot{<}} t)\, B$, $(\exists v \mathrel{\dot{<}} t)\, B$와 Δ₀ 논리식, Σ₁ 논리식, Π₁ 논리식은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. 할당, $s[a/x]$, 항의 값 $t^{\mathfrak{N}}[s]$, 만족 $\mathfrak{N} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이고, $A$가 관계를 $\mathfrak{N}$에서 정의한다는 것은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이며, $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 아래에서 $n, k \ge 0$은 정수이고 $v$, $w$는 변수이다.

**Σₙ, Πₙ 논리식.** Δ₀ 논리식을 **Σ₀ 논리식**이라고도, **Π₀ 논리식**이라고도 한다. $n \ge 0$일 때, Πₙ 논리식 $B$와 변수 $v$로 만든 $\exists v B$를 **Σₙ₊₁ 논리식**, Σₙ 논리식 $B$와 변수 $v$로 만든 $\forall v B$를 **Πₙ₊₁ 논리식**이라 한다. 이 이름에는 위 첨자 $0$이 없다. 위 첨자가 있는 [[arithmetical-hierarchy|산술 위계]]의 $\Sigma^0_n$-관계는 논리식이 아니라 관계이다.

**변수의 열로 읽는 참.** $\vec{w} = \langle w_1, \dots, w_k \rangle$가 서로 다른 변수의 열이고 $\vec{n} = \langle n_1, \dots, n_k \rangle \in W_k$이며 $A$가 $\operatorname{FV}(A) \subseteq \{w_1, \dots, w_k\}$인 $L_A$-논리식이라 하자. $1 \le i \le k$인 모든 $i$에서 $s(w_i) = n_i$인 $\mathbb{Z}_{\ge 0}$ 위의 할당 $s$가 $A$를 만족시킬 때
$$
\mathfrak{N} \models A[\vec{n}/\vec{w}]
$$
로 쓴다. $\operatorname{FV}(t) \subseteq \{w_1, \dots, w_k\}$인 $L_A$-항 $t$에서 그런 $s$에 대한 값 $t^{\mathfrak{N}}[s]$를 $t[\vec{n}/\vec{w}]$로 쓴다. 아래 (4)에 의해 이것은 $s$를 고르는 데 기대지 않는다. $\mathfrak{N} \models A[\vec{n}/\vec{w}]$인 $\vec{n} \in W_k$ 전체의 $k$자리 관계를 $A^{\vec{w}}$로 쓰고, $A$가 **열 $\vec{w}$에서 정하는 관계**라 한다.

다음이 성립한다.

1. (논리식의 모양) Σₙ 논리식과 Πₙ 논리식은 $L_A$-논리식이다. $n = 1$이면 Σ₁, Π₁ 논리식은 유계 양화사와 Δ₀·Σ₁ 논리식의 것과 같다. $n \ge 1$이면 Σₙ 논리식의 첫째 기호는 $\exists$이고 Πₙ 논리식의 첫째 기호는 $\forall$이며, Σₙ 논리식은 하나뿐인 변수 $v$와 하나뿐인 Πₙ₋₁ 논리식 $B$로 $\exists v B$이고 Πₙ 논리식은 하나뿐인 $v$와 하나뿐인 Σₙ₋₁ 논리식 $B$로 $\forall v B$이다.
2. (대입) Σₙ 논리식에 닫힌 $L_A$-항을 대입한 것은 Σₙ 논리식이고, Πₙ 논리식에 대입한 것은 Πₙ 논리식이다.
3. (부정) Σₙ 논리식 $A$마다, $\operatorname{FV}(A^*) = \operatorname{FV}(A)$이고 $\mathbb{Z}_{\ge 0}$ 위의 모든 할당 $s$에서 "$\mathfrak{N} \models A^*[s]$인 것은 정확히 $\mathfrak{N} \not\models A[s]$일 때"인 Πₙ 논리식 $A^*$가 있다. Πₙ 논리식 $A$에는 같은 성질의 Σₙ 논리식 $A^*$가 있다.
4. (열로 읽는 참의 규칙) $\vec{w}$, $\vec{n}$이 위와 같고, 아래의 논리식과 항의 자유변수는 모두 $w_1, \dots, w_k$ 가운데 있다고 하자.
   - (i) 위와 같은 할당 $s$가 있고, 그런 $s$는 $A$를 모두 만족시키거나 모두 만족시키지 않으며, $t^{\mathfrak{N}}[s]$는 그런 $s$에서 모두 같다. $\vec{w}'$이 서로 다른 변수의 다른 열이고 $A$의 자유변수가 모두 $\vec{w}'$에도 나오며, $A$의 자유변수마다 $\vec{n}$과 $\vec{n}'$이 같은 수를 준다면, $\mathfrak{N} \models A[\vec{n}/\vec{w}]$인 것은 정확히 $\mathfrak{N} \models A[\vec{n}'/\vec{w}']$일 때이다. 항도 같다.
   - (ii) $\mathfrak{N} \models (\neg A)[\vec{n}/\vec{w}]$인 것은 정확히 $\mathfrak{N} \models A[\vec{n}/\vec{w}]$가 아닐 때이다. $(A \land B)$, $(A \lor B)$는 각각 "둘 다", "적어도 하나"로 읽는다. $\mathfrak{N} \models (t_1 \doteq t_2)[\vec{n}/\vec{w}]$인 것은 정확히 $t_1[\vec{n}/\vec{w}] = t_2[\vec{n}/\vec{w}]$일 때이고, $t_1 \mathrel{\dot{<}} t_2$도 $<$로 같다.
   - (iii) $v \notin \{w_1, \dots, w_k\}$라 하자. $\mathfrak{N} \models (\exists v B)[\vec{n}/\vec{w}]$인 것은 정확히 어떤 수 $m$에서 $\mathfrak{N} \models B[\vec{n}, m/\vec{w}, v]$일 때이다. $v \notin \operatorname{FV}(t)$이면 $\mathfrak{N} \models ((\exists v \mathrel{\dot{<}} t)\, B)[\vec{n}/\vec{w}]$인 것은 정확히 $m < t[\vec{n}/\vec{w}]$인 어떤 수 $m$에서 $\mathfrak{N} \models B[\vec{n}, m/\vec{w}, v]$일 때이다. $\forall$은 "모든 수 $m$"으로 같다. 여기서 $\vec{n}, m/\vec{w}, v$는 두 열의 끝에 $m$과 $v$를 하나씩 더한 것이다.
5. (정의한다는 것과의 관계) $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-논리식 $A$가 $k$자리 관계 $R$을 $\mathfrak{N}$에서 정의하는 것은 정확히 $A$가 열 $\langle x_1, \dots, x_k \rangle$에서 정하는 관계가 $R$일 때이다.
:::

:::english
**$\Sigma_n$- and $\Pi_n$-formulas.** $\Sigma_0$-formulas and $\Pi_0$-formulas are the $\Delta_0$-formulas of $L_A$. For $n \ge 0$, a $\Sigma_{n+1}$-formula is $\exists v B$ with $B$ a $\Pi_n$-formula, and a $\Pi_{n+1}$-formula is $\forall v B$ with $B$ a $\Sigma_n$-formula.

**Truth read along a list of variables.** Let $\vec{w} = \langle w_1, \dots, w_k \rangle$ be a list of distinct variables, $\vec{n} \in W_k$, and $A$ an $L_A$-formula with $\operatorname{FV}(A) \subseteq \{w_1, \dots, w_k\}$. Write $\mathfrak{N} \models A[\vec{n}/\vec{w}]$ if an assignment $s$ with $s(w_i) = n_i$ for all $i$ satisfies $A$ in $\mathfrak{N}$, and let $t[\vec{n}/\vec{w}]$ be the value of a term $t$ under such an $s$. The relation $A^{\vec{w}}$ that $A$ determines along $\vec{w}$ is the set of all $\vec{n}$ with $\mathfrak{N} \models A[\vec{n}/\vec{w}]$.

1. All these are $L_A$-formulas; for $n = 1$ they are the $\Sigma_1$- and $\Pi_1$-formulas defined earlier. For $n \ge 1$ a $\Sigma_n$-formula begins with $\exists$, a $\Pi_n$-formula with $\forall$, and the variable and the formula after it are uniquely determined.
2. Substituting closed terms keeps a formula $\Sigma_n$ (respectively $\Pi_n$).
3. (Negation) For every $\Sigma_n$-formula $A$ there is a $\Pi_n$-formula $A^*$ with the same free variables such that an assignment satisfies $A^*$ in $\mathfrak{N}$ iff it does not satisfy $A$; and vice versa.
4. (Rules) (i) Such $s$ exists, the choice of $s$ does not matter, and only the numbers given to the free variables matter, not the list. (ii) Connectives and atomic formulas are read as expected. (iii) If $v$ is not in $\vec{w}$, then $\exists v B$ holds at $\vec{n}$ iff $B$ holds at $\vec{n}, m$ along $\vec{w}, v$ for some $m$; for $(\exists v \mathrel{\dot{<}} t)\, B$ with $v \notin \operatorname{FV}(t)$ restrict to $m < t[\vec{n}/\vec{w}]$; similarly for $\forall$.
5. A formula $A$ with $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_k\}$ defines $R$ in $\mathfrak{N}$ iff the relation it determines along $\langle x_1, \dots, x_k \rangle$ is $R$.
:::

## 직관

Δ₀ 논리식에는 범위가 정해진 양화사만 나오므로, 수를 넣으면 유한한 확인으로 참인지 알 수 있습니다. Σₙ 논리식과 Πₙ 논리식은 그 앞에 범위가 없는 양화사를 $n$개, $\exists$와 $\forall$이 번갈아 나오게 붙인 것입니다. $n$은 번갈아 붙은 양화사의 개수입니다.

이 분류는 논리식의 **모양**에 관한 것입니다. 같은 관계를 정하는 논리식이 여럿이고 그 모양이 다를 수 있으므로, 논리식이 Σ₂라고 해서 그것이 정하는 관계를 더 간단한 논리식으로 정할 수 없다는 뜻은 아닙니다. $\neg$를 앞에 붙인 $\neg \exists v B$는 모양으로는 Πₙ이 아니지만, $\neg$를 양화사 안으로 밀어 넣으면 참이 같은 Πₙ 논리식이 됩니다((3)).

열로 읽는 참은 표기를 편하게 하려는 것입니다. 논리식 $A$에 수를 넣을 때 늘 $x_1, \dots, x_k$의 자리에 숫자항을 대입하기로 하면, 변수를 다른 이름으로 쓴 논리식을 다루기 번거롭습니다. 그래서 "변수 $w_1$은 $n_1$, $w_2$는 $n_2$로 읽는다"를 그대로 적습니다. 대입한 문장의 참과 같은 말이라는 것이 (5)입니다.

## 성질의 증명

:::proof
[[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]을 "BQ", [[satisfaction-in-a-structure|항의 값과 만족]]을 "SAT"로 줄여 번호를 인용한다. 정의는 $L_A$-논리식의 집합 둘의 순서쌍을 [[primitive-recursive-function|원시 재귀 함수]]의 (2)($0$에서 시작하는 재귀)로 정한 것이다. 시작은 (Δ₀ 논리식 전체, Δ₀ 논리식 전체)이고, 순서쌍 $(X, Y)$ 다음은 $(\{\exists v B : B \in Y\}, \{\forall v B : B \in X\})$이다.

**(1)** BQ의 (6)에 의해 Δ₀ 논리식은 $L_A$-논리식이고, 논리식 앞에 $\exists v$나 $\forall v$를 붙인 것은 [[term-and-first-order-formula|항과 1차 논리식]]의 (2)에 의해 논리식이므로 $n$에 대한 귀납으로 첫 문장을 얻는다. $n = 1$이면 BQ의 정의와 글자 그대로 같다. 첫째 기호에 관한 것은 정의에서 나오고, 하나뿐이라는 것은 [[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (5)(iv)이다.

**(2)** $n$에 대한 귀납이다. $n = 0$이면 BQ의 (8)이다. $\exists v B$가 Σₙ₊₁ 논리식이고 $u$가 닫힌 $L_A$-항이면, 대입의 정의에 의해 $w = v$일 때 $(\exists v B)(u/w) = \exists v B$이고 $w \ne v$일 때 $(\exists v B)(u/w) = \exists v\, B(u/w)$이다. 귀납 가정에 의해 $B(u/w)$는 Πₙ 논리식이므로 어느 쪽이든 Σₙ₊₁ 논리식이다. Πₙ₊₁도 같다.

**(3)** $n$에 대한 귀납이다. $n = 0$이면 BQ의 (6)에 의해 $\neg A$가 Δ₀ 논리식이고 $\operatorname{FV}(\neg A) = \operatorname{FV}(A)$이므로 SAT의 (2)(iii)에 의해 $A^* = \neg A$로 두면 된다. $A = \exists v B$가 Σₙ₊₁ 논리식이면 귀납 가정으로 Πₙ 논리식 $B$에서 Σₙ 논리식 $B^*$를 얻고 $A^* = \forall v B^*$로 둔다. 이것은 Πₙ₊₁ 논리식이고, $\operatorname{FV}(A^*) = \operatorname{FV}(B) - \{v\} = \operatorname{FV}(A)$이다. SAT의 (2)(v)에 의해 $\mathfrak{N} \models A^*[s]$인 것은 정확히 모든 수 $a$에서 $\mathfrak{N} \not\models B[s[a/v]]$일 때이고, 이것은 정확히 $\mathfrak{N} \not\models (\exists v B)[s]$일 때이다. Πₙ₊₁ 논리식은 $\forall$과 $\exists$를 바꾸어 같다.

**(4)** (i) $s$는 $w_i$에서 값이 $n_i$이고 다른 변수에서 값이 $0$인 할당으로 두면 된다($w_i$가 서로 다르므로 값이 하나로 정해진다). 그런 두 할당은 $\operatorname{FV}(A)$에서 같으므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (2)에 의해 $A$를 함께 만족시키거나 함께 만족시키지 않고, 항은 같은 항목의 (1)이다. 열 $\vec{w}$, $\vec{n}$에 맞는 할당과 $\vec{w}'$, $\vec{n}'$에 맞는 할당도 $\operatorname{FV}(A)$에서 같으므로 둘째 문장이 나온다.

(ii) $\vec{w}$, $\vec{n}$에 맞는 할당 $s$ 하나를 잡고 SAT의 (2)(ii)–(iv)를 쓴다. $\mathfrak{N}$에서 $\dot{<}$의 해석은 수의 $<$이다(L-구조의 (4)).

(iii) $\vec{w}$, $\vec{n}$에 맞는 할당 $s$를 잡는다. SAT의 (2)(v)에 의해 $\mathfrak{N} \models (\exists v B)[s]$인 것은 정확히 어떤 수 $m$에서 $\mathfrak{N} \models B[s[m/v]]$일 때이다. $v$가 $w_i$들과 다르므로 $s[m/v]$는 열 $\vec{w}, v$와 $\vec{n}, m$에 맞는 할당이고, $\operatorname{FV}(B) \subseteq \operatorname{FV}(\exists v B) \cup \{v\}$이므로 결론이 나온다. $(\exists v \mathrel{\dot{<}} t)\, B$는 $\exists v\, (v \mathrel{\dot{<}} t \land B)$이다. $v \notin \operatorname{FV}(t)$이므로 $t^{\mathfrak{N}}[s[m/v]] = t^{\mathfrak{N}}[s]$이고, (ii)에 의해 안쪽이 참인 것은 정확히 $m < t[\vec{n}/\vec{w}]$이고 $\mathfrak{N} \models B[\vec{n}, m/\vec{w}, v]$일 때이다. $(\forall v \mathrel{\dot{<}} t)\, B$는 $\forall v\, (v \mathrel{\dot{<}} t \to B)$이므로, 모든 $m$에서 "$m < t[\vec{n}/\vec{w}]$이면 $\mathfrak{N} \models B[\vec{n}, m/\vec{w}, v]$"라는 것이다.

**(5)** $\vec{n} \in W_k$와 할당 $s$를 잡자. $A$가 $R$을 $\mathfrak{N}$에서 정의한다는 것은 모든 $\vec{n}$에서 $R(\vec{n})$인 것이 정확히 문장 $A(\underline{\vec{n}})$이 $\mathfrak{N}$에서 참일 때라는 것이다. $A(\underline{\vec{n}})$은 $x_1, \dots, x_k$에 숫자항 $\underline{n_1}, \dots, \underline{n_k}$를 차례로 대입한 것이고, [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{n_i}$의 $\mathfrak{N}$에서의 값은 $n_i$이다. [[substitution-lemma|대입 보조정리]]의 (2)를 마지막에 대입한 것부터 차례로 쓰면 $\mathfrak{N} \models A(\underline{\vec{n}})$인 것은 정확히 $s[n_k/x_k] \cdots [n_1/x_1]$이 $A$를 만족시킬 때이다. 변수가 서로 다르므로 이 할당은 $x_i$에서 값이 $n_i$이고, 이것은 $\mathfrak{N} \models A[\vec{n}/\langle x_1, \dots, x_k \rangle]$이다. $k = 0$이면 $A(\underline{\vec{n}}) = A$이고 두 쪽이 같은 말이다.
:::

## 예시와 반례

:::example[소수가 끝없이 있다는 문장]
$P$가 "$x_2$는 소수이다"를 말하는 Δ₀ 논리식이라 하면 $\forall x_1 \exists x_2\, (x_1 \mathrel{\dot{<}} x_2 \land P)$는 Π₂ 논리식입니다. 안쪽의 $\exists x_2\, (\dots)$가 Σ₁ 논리식이고 그 앞에 $\forall x_1$이 하나 붙었기 때문입니다. $P$로는 이를테면 $\underline{1} \mathrel{\dot{<}} x_2$와
$$
\begin{aligned}
&(\forall x_3 \mathrel{\dot{<}} x_2) (\forall x_4 \mathrel{\dot{<}} x_2) \\
&\quad \neg\, x_3 \mathbin{\dot{\times}} x_4 \doteq x_2
\end{aligned}
$$
를 $\land$로 이은 것을 쓸 수 있습니다.
:::

:::example[열의 순서]
$A$가 $x_1 \mathrel{\dot{<}} x_2$이면, 열 $\langle x_1, x_2 \rangle$에서 정하는 관계는 $m < n$인 $\langle m, n \rangle$ 전체이고 열 $\langle x_2, x_1 \rangle$에서 정하는 관계는 $n < m$인 $\langle m, n \rangle$ 전체입니다. 열 $\langle x_1, x_2, x_5 \rangle$에서는 셋째 자리와 관계없이 $m < n$인 $\langle m, n, p \rangle$ 전체입니다. 같은 논리식이라도 어느 열로 읽는지에 따라 관계의 자리 수와 자리의 순서가 달라집니다.
:::

:::counterexample[단이 겹치는 것과 겹치지 않는 것]
유계 양화 $(\exists x_2 \mathrel{\dot{<}} x_1)\, B$는 기호열로 $\exists x_2\, (x_2 \mathrel{\dot{<}} x_1 \land B)$이므로, $B$가 Δ₀ 논리식이면 Δ₀ 논리식이면서 Σ₁ 논리식입니다. 그러나 $x_1 \doteq x_1$은 Σ₀ 논리식이지만 첫째 기호가 $\exists$가 아니므로 Σ₁ 논리식이 아닙니다. 논리식에서는 낮은 단에 든다고 해서 높은 단에도 드는 것은 아닙니다. 관계에서는 [[closure-of-the-arithmetical-hierarchy|산술 위계가 닫혀 있는 연산]]의 (2)에 의해 $\Sigma^0_n(k) \subseteq \Sigma^0_{n+1}(k)$이므로, 이것이 논리식과 관계의 다른 점입니다.
:::

## 확인 질문

:::check[짝수 전체를 정의하는 논리식은 어느 단에 있는가?]
$\exists x_2\, (x_2 \mathbin{\dot{+}} x_2 \doteq x_1)$은 짝수 전체를 정의하는 Σ₁ 논리식입니다. 짝수를 정의하는 Δ₀ 논리식도 있습니까? 있습니다. $x_2 + x_2 = x_1$이면 $x_2 < x_1 + 1$이므로 $(\exists x_2 \mathrel{\dot{<}} \dot{s}\, x_1)\, (x_2 \mathbin{\dot{+}} x_2 \doteq x_1)$도 짝수 전체를 정의합니다. $\dot{s}\, x_1$을 $x_1$로 바꾸면 $x_1$이 $0$일 때 $x_2 < 0$인 수가 없어 $0$이 빠집니다.
:::

:::check[$\neg \exists v B$가 Σ₁ 논리식의 부정일 때, 이것은 Π₁ 논리식인가?]
기호열로는 아닙니다. 첫째 기호가 $\neg$이기 때문입니다. (3)이 주는 Π₁ 논리식은 $\forall v \neg B$이고, $\neg \exists v B$와 모든 할당에서 참이 같지만 다른 기호열입니다.
:::
