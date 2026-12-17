---
title: 𝖰 에서 표현가능한 함수와 관계
title_en: Functions and Relations Representable in Q
aliases: [표현가능한 함수, 표현가능한 관계, 표현 논리식, 한 점 꼴, representable function, representable relation, representable in Q]
kind: definition
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
summary: 0 이상인 정수 위의 k자리 함수 f 를 L_A-논리식 A 가 로빈슨 산술 𝖰 에서 표현한다는 것은, 숫자항을 넣은 A 가 값 f(n) 의 숫자항에서 도출되고 다른 값이 될 수 없다는 것도 도출된다는 것이다. 관계는 참이면 도출되고 거짓이면 부정이 도출되는 논리식으로 표현한다. 표현하는 논리식이 정하는 값은 하나뿐이고, 관계가 표현가능한 것은 특성함수가 표현가능한 것과 같다. 변수를 항으로 옮기는 한 점 꼴과 그 도출 규칙도 정한다.
requires: [robinson-arithmetic, basic-facts-provable-in-q, bounded-quantifier-and-sigma1-formulas, primitive-recursive-function, primitive-recursive-relation, nonstandard-model-of-arithmetic, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, derivability-first-order, parameters-and-quantifier-rules, recursion-theorem, structure-for-a-language, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Introduction 절, 정의 defn:representable-fn 과 그 뒤 문단, content/incompleteness/representability-in-q/introduction.tex:74–89; Representing Relations 절, 정의 defn:representing-relations, Theorem representing-rels 와 그 증명, 문제, content/incompleteness/representability-in-q/representing-relations.tex:15–60; Functions Representable in Q are Computable 절, Lemma rep-q 와 그 증명, content/incompleteness/representability-in-q/representable-comp.tex:16–48"
    checked: original
    note: "함수의 표현은 출처의 정의 defn:representable-fn(74–85행)과 같다. 출처는 인자를 x_0, …, x_k 로 0 부터 번호 매기고 값의 변수를 y 로 쓰며, 둘째 조건을 ∀y(A_f(n̄_0, …, n̄_k, y) → m̄ = y) 로 적는다. 이 항목은 인자를 x_1 부터 매기고 값을 x_{k+1} 에 두며, 둘째 조건의 등식을 x_{k+1} ≐ ū 순서로 쓴다. 출처는 87–89행에서 'we could equivalently require that Q proves ∀y(A_f(n̄_0, …, n̄_k, y) ↔ y = m̄)' 라고 적는다. (3)은 이것을 진술하고 증명한다. (2)의 둘째 문장은 출처의 Lemma rep-q(16–24행)이고, 증명(26–48행)은 이 항목과 같이 다른 값의 숫자항이 다르다는 것과 Q 의 무모순으로 한다. Lemma 의 진술은 'there is a formula A(x_0, …, x_k, y)' 라고 쓰고 식에는 A_f 를 쓴다. (2)의 첫 문장은 매개 상수가 든 닫힌 항 t 와 Q 보다 큰 Γ 로 넓힌 것이다. 관계의 표현은 출처의 정의 defn:representing-relations(15–22행)와 같다. 출처의 Theorem representing-rels(24–27행)는 관계가 표현가능한 것과 계산가능한 것이 같다는 것이고, 그 증명의 둘째 방향(38–55행)은 χ_R 을 표현하는 논리식의 y 에 1̄ 을 대입한 A_χ(x_0, …, x_k, 1̄) 로 R 을 표현한다. (4)의 (i)은 같은 일을 ∃x_{k+1}(A ∧ x_{k+1} ≐ 1̄) 로 한다. 그 거짓인 경우의 증명에서 Q ⊢ ¬ 0̄ = 1̄ 을 쓰는 것(53–55행)은 출처와 같다. (4)의 (ii)는 출처의 문제(58–60행) 'Show that if R is representable in Q, so is χ_R' 이다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Basic Functions are Representable in Q 절, Proposition rep-zero, rep-succ, rep-proj 와 문제, Proposition rep-id 와 그 증명, content/incompleteness/representability-in-q/basic-representable.tex:31–69, 110–139"
    checked: original
    note: "예시 '다음 수 함수를 표현하는 논리식' 의 x_2 ≐ ṡ x_1 은 출처의 Proposition rep-succ(37–41행)의 A_Succ(x, y) ≡ y = x′ 과 같은 논리식이고, 출처는 그 증명을 문제(49–52행)로 둔다. 확인 질문 '$k = 0$이면 함수를 표현한다는 것은 무엇인가?' 의 x_1 ≐ 0̇ 은 출처의 Proposition rep-zero(31–35행)의 A_Zero(x, y) ≡ y = 0 과 같은 꼴이고, 출처의 Zero 는 1자리 함수이다. 예시 '같음과 그 특성함수' 의 논리식은 출처의 Proposition rep-id(54–69행)의 A_χ= 와 같고, 출처의 증명(110–139행)은 (4)의 (ii)의 증명을 R 이 같음일 때 한 것과 같은 길이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. j! 법의 서로소 논법과 예 d = cpair(65, 6) = 2621, j 를 쓴 반례를 다시 계산"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, $L_A$, $\mathbb{Z}_{\ge 0}$, $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이다. 변수 $x_i$, 항, 닫힌 항, 논리식, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$와 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 차례로 대입하기 $F(t_1/v_1, \dots, t_m/v_m)$과 그 줄임 $F(t_1, \dots, t_m)$은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이고, $\vdash_L$과 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. $k$자리 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $k$자리 관계와 특성함수 $\chi_R$은 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 아래에서 $k \ge 0$은 정수이고, $\vec{n} = \langle n_1, \dots, n_k \rangle$은 $(\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$의 원소이다.

**숫자항을 넣기.** $M$이 어휘이고 $A$가 $M$-논리식일 때, $k \ge 1$이면 $A(\underline{n_1}, \dots, \underline{n_k})$, 곧 $x_1, \dots, x_k$에 숫자항을 차례로 대입한 것을 $A(\underline{\vec{n}})$으로 쓰고, $k = 0$이면 $A(\underline{\vec{n}}) = A$로 둔다. 닫힌 $M$-항 $t$에서 $A(\underline{n_1}, \dots, \underline{n_k}, t)$, 곧 $x_1, \dots, x_{k+1}$에 $\underline{n_1}, \dots, \underline{n_k}, t$를 차례로 대입한 것을 $A(\underline{\vec{n}}, t)$로 쓴다. $k = 0$이면 $A(\underline{\vec{n}}, t) = A(t/x_1)$이다.

**함수의 표현.** $f$가 $k$자리 함수이고 $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $L_A$-논리식이라 하자. 모든 $\vec{n}$에서, $u = f(\vec{n})$으로 두면 다음 두 조건이 성립할 때 $A$가 $f$를 **$\mathsf{Q}$에서 표현한다**(represents $f$ in $\mathsf{Q}$)고 한다.

- (a) $\mathsf{Q} \vdash_{L_A} A(\underline{\vec{n}}, \underline{u})$
- (b) $\mathsf{Q} \vdash_{L_A} \forall x_{k+1}\, (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$

$f$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식이 있을 때 $f$가 **$\mathsf{Q}$에서 표현가능하다**(representable in $\mathsf{Q}$)고 한다.

**관계의 표현.** $R$이 $k$자리 관계이고 $B$가 $\operatorname{FV}(B) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-논리식이라 하자. 모든 $\vec{n}$에서, $R(\vec{n})$이면 $\mathsf{Q} \vdash_{L_A} B(\underline{\vec{n}})$이고 $R(\vec{n})$이 아니면 $\mathsf{Q} \vdash_{L_A} \neg B(\underline{\vec{n}})$일 때 $B$가 $R$을 **$\mathsf{Q}$에서 표현한다**고 하고, 그런 $L_A$-논리식이 있을 때 $R$이 **$\mathsf{Q}$에서 표현가능하다**고 한다.

**한 점 꼴.** $m \ge 1$이 정수, $v_1, \dots, v_m$이 서로 다른 변수, $r_1, \dots, r_m$이 $M$-항이고 모든 $i$, $j$에서 $v_j \notin \operatorname{FV}(r_i)$이며, $E$가 $M$-논리식이라 하자. [[recursion-theorem|재귀 정리]]로 $N(1) = \forall v_m\, (v_m \doteq r_m \to E)$, 자연수 $j$에서 $j < m$이면 $N(j + 1) = \forall v_{m-j}\, (v_{m-j} \doteq r_{m-j} \to N(j))$, $j \ge m$이면 $N(j + 1) = N(j)$로 정하고, $N(m)$을 $E\langle v_1, \dots, v_m := r_1, \dots, r_m \rangle$으로 쓴다. 이것을 $E$의 **한 점 꼴**이라 한다. 예컨대 $m = 2$이면
$$
\begin{aligned}
&E\langle v_1, v_2 := r_1, r_2 \rangle \\
&= \forall v_1\, (v_1 \doteq r_1 \\
&\qquad \to \forall v_2\, (v_2 \doteq r_2 \to E))
\end{aligned}
$$
이다. 아래에서 $\vec{v}$, $\vec{r}$은 열 $v_1, \dots, v_m$과 $r_1, \dots, r_m$을 가리키고, $E\langle \vec{v} := \vec{r} \rangle$은 $E\langle v_1, \dots, v_m := r_1, \dots, r_m \rangle$을 줄인 것이다.

다음이 성립한다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

1. (숫자항을 넣은 것) $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $M$-논리식이고 $t$가 닫힌 $M$-항이라 하자.
   - (i) $A(\underline{\vec{n}})$은 $\operatorname{FV}(A(\underline{\vec{n}})) \subseteq \{x_{k+1}\}$인 $M$-논리식이고, $A(\underline{\vec{n}}, t) = A(\underline{\vec{n}})(t/x_{k+1})$이며 이것은 $M$-문장이다. 닫힌 $M$-항 $s$에서 $(A(\underline{\vec{n}}) \to x_{k+1} \doteq s)(t/x_{k+1}) = (A(\underline{\vec{n}}, t) \to t \doteq s)$이다.
   - (ii) $M$-논리식 $C$, $D$에서 $(\neg C)(\underline{\vec{n}}) = \neg\, C(\underline{\vec{n}})$, $(C \ast D)(\underline{\vec{n}}) = (C(\underline{\vec{n}}) \ast D(\underline{\vec{n}}))$($\ast$는 두 자리 연결사), $(Q x_{k+1} C)(\underline{\vec{n}}) = Q x_{k+1}\, C(\underline{\vec{n}})$($Q$는 $\forall$이나 $\exists$)이다. $x_1, \dots, x_k$가 모두 $\operatorname{FV}(C)$에 들지 않으면 $C(\underline{\vec{n}}) = C$이다.
2. (값은 하나로 정해진다) $A$가 $k$자리 함수 $f$를 $\mathsf{Q}$에서 표현하고, $\Gamma$가 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$, $t$가 닫힌 $L_A(\mathfrak{a})$-항이라 하자. $\Gamma \vdash A(\underline{\vec{n}}, t)$이면 $\Gamma \vdash t \doteq \underline{f(\vec{n})}$이다. 특히 $m \in \mathbb{Z}_{\ge 0}$에서 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$인 것은 정확히 $m = f(\vec{n})$일 때이다.
3. (↔ 꼴) $f$가 $k$자리 함수이고 $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $L_A$-논리식이면, $A$가 $f$를 $\mathsf{Q}$에서 표현하는 것은 정확히 모든 $\vec{n}$에서 $\mathsf{Q} \vdash \forall x_{k+1}\, (A(\underline{\vec{n}}) \leftrightarrow x_{k+1} \doteq \underline{f(\vec{n})})$일 때이다.
4. (관계와 특성함수) $R$이 $k$자리 관계라 하자.
   - (i) $A$가 $\chi_R$을 $\mathsf{Q}$에서 표현하면 $\exists x_{k+1}\, (A \land x_{k+1} \doteq \underline{1})$이 $R$을 $\mathsf{Q}$에서 표현한다.
   - (ii) $B$가 $R$을 $\mathsf{Q}$에서 표현하면 $((B \land x_{k+1} \doteq \underline{1}) \lor (\neg B \land x_{k+1} \doteq \underline{0}))$이 $\chi_R$을 $\mathsf{Q}$에서 표현한다.

   그래서 $R$이 $\mathsf{Q}$에서 표현가능한 것은 정확히 $\chi_R$이 $\mathsf{Q}$에서 표현가능할 때이다.
5. (한 점 꼴) $m$, $\vec{v}$, $\vec{r}$, $E$가 한 점 꼴의 정의와 같다고 하자.
   - (i) $E\langle \vec{v} := \vec{r} \rangle$은 $M$-논리식이다. $m = 1$이면 $\forall v_1\, (v_1 \doteq r_1 \to E)$이고, $m \ge 2$이면 $E\langle \vec{v} := \vec{r} \rangle = \forall v_1\, (v_1 \doteq r_1 \to E\langle v_2, \dots, v_m := r_2, \dots, r_m \rangle)$이다.
   - (ii) $\operatorname{FV}(E\langle \vec{v} := \vec{r} \rangle) = \operatorname{FV}(r_1) \cup \cdots \cup \operatorname{FV}(r_m) \cup (\operatorname{FV}(E) - \{v_1, \dots, v_m\})$이다. 특히 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$이고 $r_i$가 모두 닫힌 항이면 $E\langle \vec{v} := \vec{r} \rangle$은 $M$-문장이다.
   - (iii) $z$가 $v_1, \dots, v_m$ 가운데 어느 것도 아닌 변수이고 $s$가 닫힌 $M$-항이라 하자. $r_i' = r_i(s/z)$로 두면
     $$
     \begin{aligned}
     &(E\langle \vec{v} := \vec{r} \rangle)(s/z) \\
     &= E(s/z)\langle v_1, \dots, v_m \\
     &\qquad := r_1', \dots, r_m' \rangle
     \end{aligned}
     $$
     이다. 특히 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$이면 왼쪽은 $E\langle v_1, \dots, v_m := r_1', \dots, r_m' \rangle$이다.
   - (iv) $L$이 언어, $M = L(\mathfrak{a})$이고 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$이며 $t_1, \dots, t_m$이 닫힌 $L(\mathfrak{a})$-항, $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$라 하자. $\Gamma \vdash_L E\langle v_1, \dots, v_m := t_1, \dots, t_m \rangle$인 것은 정확히 $\Gamma \vdash_L E(t_1/v_1, \dots, t_m/v_m)$일 때이다.
:::

:::english
Let $k \ge 0$. For a formula $A$ write $A(\underline{\vec{n}})$ for the result of substituting the numerals $\underline{n_1}, \dots, \underline{n_k}$ for $x_1, \dots, x_k$ in turn, and $A(\underline{\vec{n}}, t)$ when $t$ is also substituted for $x_{k+1}$. An $L_A$-formula $A$ with free variables among $x_1, \dots, x_{k+1}$ **represents** a $k$-place function $f$ in $\mathsf{Q}$ if for all $\vec{n}$, with $u = f(\vec{n})$, (a) $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{u})$ and (b) $\mathsf{Q} \vdash \forall x_{k+1}(A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$. A formula $B$ with free variables among $x_1, \dots, x_k$ represents a $k$-place relation $R$ if $\mathsf{Q} \vdash B(\underline{\vec{n}})$ whenever $R(\vec{n})$ and $\mathsf{Q} \vdash \neg B(\underline{\vec{n}})$ otherwise. The **one-point form** $E\langle v_1, \dots, v_m := r_1, \dots, r_m \rangle$ is $\forall v_1 (v_1 \doteq r_1 \to \cdots \forall v_m (v_m \doteq r_m \to E) \cdots)$, where no $v_j$ occurs in any $r_i$.

1. $A(\underline{\vec{n}})$ has free variables among $x_{k+1}$, $A(\underline{\vec{n}}, t) = A(\underline{\vec{n}})(t/x_{k+1})$, and inserting numerals commutes with connectives and with quantifiers on $x_{k+1}$.
2. If $A$ represents $f$ and $\Gamma \supseteq \mathsf{Q}$ derives $A(\underline{\vec{n}}, t)$, then $\Gamma$ derives $t \doteq \underline{f(\vec{n})}$; in particular $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$ iff $m = f(\vec{n})$.
3. $A$ represents $f$ iff $\mathsf{Q} \vdash \forall x_{k+1}(A(\underline{\vec{n}}) \leftrightarrow x_{k+1} \doteq \underline{f(\vec{n})})$ for all $\vec{n}$.
4. A relation is representable in $\mathsf{Q}$ iff its characteristic function is, via explicit formulas.
5. The one-point form is a formula with the expected free variables, commutes with substituting closed terms for other variables, and $\Gamma \vdash E\langle \vec{v} := \vec{t} \rangle$ iff $\Gamma \vdash E(t_1/v_1, \dots, t_m/v_m)$ for closed terms $t_i$.
:::

## 직관

함수 $f$를 표현하는 논리식 $A$는 "$x_{k+1}$이 $f(x_1, \dots, x_k)$의 값이다"라는 말을 산술의 언어로 적은 것입니다. 다만 $\mathfrak{N}$에서 그 뜻이 맞는 것만으로는 모자라고, 숫자항을 넣을 때마다 $\mathsf{Q}$가 그것을 **도출**해야 합니다. (a)는 "값 $f(\vec{n})$은 이 조건을 만족한다"를, (b)는 "이 조건을 만족하는 것은 $f(\vec{n})$뿐이다"를 $\mathsf{Q}$가 도출한다는 것입니다. (b)가 있어야 $\mathsf{Q}$ 안에서 $A$를 함수처럼 쓸 수 있습니다. $A(\underline{\vec{n}}, t)$가 도출되기만 하면 $t$가 $\underline{f(\vec{n})}$과 같다는 것이 따라 나오기 때문입니다((2)). 아래 반례 $x_2 \doteq x_2$는 모든 $1$자리 함수에 대해 (a)를 만족하지만 어느 함수도 표현하지 않습니다.

관계 $R$을 표현하는 논리식은 숫자항을 넣을 때마다 $\mathsf{Q}$가 참·거짓을 가르게 합니다. 관계와 특성함수는 같은 정보를 담고 있으므로 한쪽을 표현하는 논리식에서 다른 쪽을 표현하는 논리식을 만들 수 있습니다((4)).

한 점 꼴 $\forall v\, (v \doteq r \to E)$는 "$E$의 $v$ 자리에 $r$을 둔 것"과 같은 일을 합니다. 이 사이트의 대입은 닫힌 항만 넣으므로, 표현 논리식의 값의 자리를 다른 변수로 옮기거나 두 논리식을 같은 변수로 이을 때 이 꼴을 씁니다. (5)의 (iv)가 닫힌 항을 넣었을 때 두 꼴이 같은 것을 도출한다는 것을 말해 줍니다.

## 증명

:::idea
(1)은 차례로 대입하기의 성질을 모은 것이다. (2)는 (b)에서 $\forall$을 빼고 $\to$를 빼면 나온다. 그 특수한 경우에 다른 숫자항이 다르다는 것과 $\mathsf{Q}$의 무모순을 쓴다. (3)과 (4)는 같음 규칙과 새 매개 상수로 하는 짧은 도출이다. (5)의 (iv)는 $m$에 대한 귀납이고, $m = 1$에서는 $\forall$ 빼기와 같음 규칙을 쓴다.
:::

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "기초 (k)"는 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (k)를, "유계 (k)"는 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (k)를, "대입 (k)"는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (k)를 뜻한다. 대입이 연결사와, 대입하는 변수가 아닌 변수의 양화사를 지나간다는 것은 대입의 정의이다. $L_A$-논리식과 $\mathsf{Q}$의 문장에는 매개 상수가 나오지 않으므로, $L_A$-논리식과 $\mathsf{Q}$만 쓰는 도출에서는 어느 매개 상수 $\mathfrak{b}$든 새것이다.

**(1)** (i) $k = 0$이면 $A(\underline{\vec{n}}) = A$이고 $A(\underline{\vec{n}}, t) = A(t/x_1)$이므로 첫 두 문장은 정의 그대로이다. $k \ge 1$이면 유계 (2)의 (i)에 의해 $A(\underline{\vec{n}})$은 자유변수의 집합이 $\operatorname{FV}(A) - \{x_1, \dots, x_k\} \subseteq \{x_{k+1}\}$인 $M$-논리식이고, 유계 (2)의 (ii)($m = k + 1 \ge 2$)에 의해 $A(\underline{\vec{n}}, t)$는 $A(\underline{\vec{n}})$에 $t/x_{k+1}$을 대입한 것이다. 대입 (3)에 의해 이것은 $M$-문장이다. 마지막 등식은 대입의 정의와, 닫힌 항 $s$에서 $s(t/x_{k+1}) = s$라는 대입 (1)에서 나온다.

(ii) $k = 0$이면 모두 정의 그대로이다. $k \ge 1$이면 앞의 세 등식은 유계 (2)의 (iii)이다($x_{k+1}$은 $x_1, \dots, x_k$ 가운데 어느 것도 아니다). $x_1, \dots, x_k$가 $\operatorname{FV}(C)$에 들지 않으면, 차례로 대입하기의 정의 $S(1) = C(\underline{n_1}/x_1)$, $S(j + 1) = S(j)(\underline{n_{j+1}}/x_{j+1})$에서 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $1 \le j \le k$인 모든 $j$에서 $S(j) = C$이다. $S(1) = C$는 대입 (4)이고, $S(j) = C$이면 $x_{j+1} \notin \operatorname{FV}(C)$이므로 다시 대입 (4)에 의해 $S(j + 1) = C$이다.

**(2)** $u = f(\vec{n})$으로 두고 $D = (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$라 하자. (1)의 (i)에 의해 $\operatorname{FV}(D) \subseteq \{x_{k+1}\}$이다. (b)와 도출 (7)의 (vi)의 둘째 문장에 의해 $\mathsf{Q} \vdash D(t/x_{k+1})$이고, (1)의 (i)에 의해 $D(t/x_{k+1}) = (A(\underline{\vec{n}}, t) \to t \doteq \underline{u})$이다. 도출 (3)으로 이것이 $\Gamma$에서도 도출되고, 가정 $\Gamma \vdash A(\underline{\vec{n}}, t)$와 도출 (7)의 (iii)의 둘째 문장에 의해 $\Gamma \vdash t \doteq \underline{u}$이다.

둘째 문장: $m = u$이면 (a)가 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$이다. 거꾸로 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{m})$이라 하자. 첫 문장($\Gamma = \mathsf{Q}$, $t = \underline{m}$)에 의해 $\mathsf{Q} \vdash \underline{m} \doteq \underline{u}$이다. $m \ne u$였다면 기초 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{m} \doteq \underline{u}$이기도 해서, [[robinson-arithmetic|로빈슨 산술]]의 (4)와 어긋난다. 따라서 $m = u$이다.

**(3)** $u = f(\vec{n})$, $D_1 = (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$, $D_2 = (x_{k+1} \doteq \underline{u} \to A(\underline{\vec{n}}))$으로 두면, $\leftrightarrow$는 줄임말이므로 $\forall x_{k+1}\, (A(\underline{\vec{n}}) \leftrightarrow x_{k+1} \doteq \underline{u})$는 $\forall x_{k+1}\, (D_1 \land D_2)$이다. $D_1$, $D_2$의 자유변수는 $x_{k+1}$뿐이거나 없다.

$A$가 $f$를 표현한다고 하자. 매개 상수 $\mathfrak{b}$를 하나 잡는다. 도출 (7)의 (viii)의 둘째 문장을 $E = A(\underline{\vec{n}})$, $t_1 = \mathfrak{b}$, $t_2 = \underline{u}$에 쓰면, $\{\mathfrak{b} \doteq \underline{u}\} \vdash \mathfrak{b} \doteq \underline{u}$(도출 (2))와 (a)에서 $\mathsf{Q} \cup \{\mathfrak{b} \doteq \underline{u}\} \vdash A(\underline{\vec{n}}, \mathfrak{b})$이다(여기서 $E(\mathfrak{b}/x_{k+1}) = A(\underline{\vec{n}}, \mathfrak{b})$는 (1)의 (i)). 도출 (7)의 (iii)으로 $\mathsf{Q} \vdash D_2(\mathfrak{b}/x_{k+1})$이다. (b)와 도출 (7)의 (vi)으로 $\mathsf{Q} \vdash D_1(\mathfrak{b}/x_{k+1})$이다. 도출 (7)의 (i)으로 $\mathsf{Q} \vdash (D_1 \land D_2)(\mathfrak{b}/x_{k+1})$이고, $\mathfrak{b}$는 $\mathsf{Q}$에도 $(D_1 \land D_2)$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장에 의해 $\mathsf{Q} \vdash \forall x_{k+1}\, (D_1 \land D_2)$이다.

거꾸로 모든 $\vec{n}$에서 $\mathsf{Q} \vdash \forall x_{k+1}\, (D_1 \land D_2)$라 하자. 닫힌 항 $\underline{u}$를 넣으면 도출 (7)의 (vi)과 (i)에 의해 $\mathsf{Q} \vdash D_2(\underline{u}/x_{k+1}) = (\underline{u} \doteq \underline{u} \to A(\underline{\vec{n}}, \underline{u}))$이고, 도출 (7)의 (viii)의 $\vdash \underline{u} \doteq \underline{u}$와 도출 (7)의 (iii)으로 (a)가 나온다. 매개 상수 $\mathfrak{b}$를 넣으면 마찬가지로 $\mathsf{Q} \vdash D_1(\mathfrak{b}/x_{k+1})$이고, $\mathfrak{b}$가 $\mathsf{Q}$에도 $D_1$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장에 의해 (b)가 나온다.

**(4)** (i) $B = \exists x_{k+1}\, (A \land x_{k+1} \doteq \underline{1})$로 두면 $\operatorname{FV}(B) \subseteq \{x_1, \dots, x_k\}$이고, (1)의 (ii)에 의해 $B(\underline{\vec{n}}) = \exists x_{k+1}\, (A(\underline{\vec{n}}) \land x_{k+1} \doteq \underline{1})$이다. $E = (A(\underline{\vec{n}}) \land x_{k+1} \doteq \underline{1})$로 두면 $\operatorname{FV}(E) \subseteq \{x_{k+1}\}$이고, (1)의 (i)과 대입의 정의에 의해 닫힌 항 $t$에서 $E(t/x_{k+1}) = (A(\underline{\vec{n}}, t) \land t \doteq \underline{1})$이다.

$R(\vec{n})$이면 $\chi_R(\vec{n}) = 1$이므로 (a)에 의해 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{1})$이다. 도출 (7)의 (viii)의 $\vdash \underline{1} \doteq \underline{1}$과 (i)에 의해 $\mathsf{Q} \vdash E(\underline{1}/x_{k+1})$이고, 도출 (7)의 (vii)의 첫 문장에 의해 $\mathsf{Q} \vdash B(\underline{\vec{n}})$이다.

$R(\vec{n})$이 아니면 $\chi_R(\vec{n}) = 0$이다. 매개 상수 $\mathfrak{b}$를 잡고 $\Delta = \mathsf{Q} \cup \{E(\mathfrak{b}/x_{k+1})\}$로 두자. 도출 (2)와 (7)의 (i)에 의해 $\Delta \vdash A(\underline{\vec{n}}, \mathfrak{b})$이고 $\Delta \vdash \mathfrak{b} \doteq \underline{1}$이다. 앞의 것과 이 항목의 (2)($\Gamma = \Delta$, $t = \mathfrak{b}$)에 의해 $\Delta \vdash \mathfrak{b} \doteq \underline{0}$이고, 도출 (12)의 (i), (ii)에 의해 $\Delta \vdash \underline{0} \doteq \underline{1}$이다. 기초 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{0} \doteq \underline{1}$이므로 도출 (7)의 (iv)의 둘째 문장에 의해 $\Delta \vdash \bot$이다. $\{B(\underline{\vec{n}})\} \vdash B(\underline{\vec{n}})$이고 $\mathfrak{b}$는 $\mathsf{Q}$에도 $E$에도 $\bot$에도 나오지 않으므로, 도출 (7)의 (vii)의 둘째 문장에 의해 $\mathsf{Q} \cup \{B(\underline{\vec{n}})\} \vdash \bot$이고, 도출 (7)의 (iv)의 첫 문장에 의해 $\mathsf{Q} \vdash \neg B(\underline{\vec{n}})$이다.

(ii) $A = ((B \land x_{k+1} \doteq \underline{1}) \lor (\neg B \land x_{k+1} \doteq \underline{0}))$로 두면 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$이다. (1)의 (ii)와, $x_1, \dots, x_k$가 자유롭게 나오지 않는 $x_{k+1} \doteq \underline{c}$는 바뀌지 않는다는 것에 의해
$$
\begin{aligned}
A(\underline{\vec{n}}) = {}&((B(\underline{\vec{n}}) \land x_{k+1} \doteq \underline{1}) \\
&\lor (\neg B(\underline{\vec{n}}) \land x_{k+1} \doteq \underline{0}))
\end{aligned}
$$
이다. $B(\underline{\vec{n}})$은 문장이므로 대입 (4)에 의해 닫힌 항 $t$에서 $A(\underline{\vec{n}}, t)$는 위 식의 $x_{k+1}$을 $t$로 바꾼 것이다.

$R(\vec{n})$이라 하자. 그러면 $\chi_R(\vec{n}) = 1$이고 $\mathsf{Q} \vdash B(\underline{\vec{n}})$이다. (a): $\vdash \underline{1} \doteq \underline{1}$과 도출 (7)의 (i), (ii)로 $\mathsf{Q} \vdash A(\underline{\vec{n}}, \underline{1})$이다. (b): 매개 상수 $\mathfrak{b}$를 잡고 $\Delta = \mathsf{Q} \cup \{A(\underline{\vec{n}}, \mathfrak{b})\}$로 두자. 왼쪽 경우의 가정 $(B(\underline{\vec{n}}) \land \mathfrak{b} \doteq \underline{1})$에서는 도출 (7)의 (i)로 $\mathfrak{b} \doteq \underline{1}$이 나온다. 오른쪽 경우의 가정 $(\neg B(\underline{\vec{n}}) \land \mathfrak{b} \doteq \underline{0})$과 $\mathsf{Q}$에서는 $\neg B(\underline{\vec{n}})$과 $B(\underline{\vec{n}})$이 함께 나오므로 도출 (7)의 (iv), (v)에 의해 $\mathfrak{b} \doteq \underline{1}$이 나온다. 도출 (7)의 (ii)의 둘째 문장으로 $\Delta \vdash \mathfrak{b} \doteq \underline{1}$이고, 도출 (7)의 (iii)으로 $\mathsf{Q} \vdash (A(\underline{\vec{n}}, \mathfrak{b}) \to \mathfrak{b} \doteq \underline{1})$이다. 이것은 (1)의 (i)에 의해 $(A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{1})(\mathfrak{b}/x_{k+1})$이고, $\mathfrak{b}$가 $\mathsf{Q}$에도 이 $L_A$-논리식에도 나오지 않으므로 도출 (7)의 (vi)에 의해 (b)가 나온다. $R(\vec{n})$이 아닐 때는 $\chi_R(\vec{n}) = 0$이고 $\mathsf{Q} \vdash \neg B(\underline{\vec{n}})$이므로, 두 경우의 구실을 바꾸어 같게 한다(오른쪽 경우가 $\mathfrak{b} \doteq \underline{0}$을 주고, 왼쪽 경우는 $B(\underline{\vec{n}})$과 $\neg B(\underline{\vec{n}})$이 함께 나온다).

마지막 문장은 (i)과 (ii)에서 나온다.

**(5)** (i) 유계 양화사와 Δ₀·Σ₁ 논리식에서 양화사를 늘어놓을 때와 같다. 각 $N(j)$가 $M$-논리식인 것은 $j$에 대한 귀납이다. $m \ge 2$일 때 열 $v_2, \dots, v_m$과 $r_2, \dots, r_m$으로 정한 함수를 $N'$이라 하면 $N'(1) = \forall v_m\, (v_m \doteq r_m \to E) = N(1)$이고, $j < m - 1$에서 $N'(j) = N(j)$이면 $N'(j + 1) = \forall v_{m-j}\, (v_{m-j} \doteq r_{m-j} \to N'(j)) = N(j + 1)$이다. 그래서 $N'(m - 1) = N(m - 1)$이고 $N(m) = \forall v_1\, (v_1 \doteq r_1 \to N'(m - 1))$이다.

(ii) $m$에 대한 귀납이다. $X$가 $M$-논리식이면 $\operatorname{FV}(\forall v\, (v \doteq r \to X)) = (\{v\} \cup \operatorname{FV}(r) \cup \operatorname{FV}(X)) - \{v\} = \operatorname{FV}(r) \cup (\operatorname{FV}(X) - \{v\})$이다($v \notin \operatorname{FV}(r)$). $m = 1$이면 이것이 주장이다. $m \ge 2$이면 (i)과 귀납 가정에 의해 $X = E\langle v_2, \dots, v_m := r_2, \dots, r_m \rangle$의 자유변수는 $\operatorname{FV}(r_2) \cup \cdots \cup \operatorname{FV}(r_m) \cup (\operatorname{FV}(E) - \{v_2, \dots, v_m\})$이고, 여기서 $v_1$을 빼면 $r_i$에 $v_1$이 자유롭게 나오지 않으므로 주장의 집합이 된다. 마지막 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 문장의 정의이다.

(iii) $m$에 대한 귀납이다. $z \ne v$이면 대입의 정의와 $\langle v \rangle(s/z) = \langle v \rangle$에 의해 $(\forall v\, (v \doteq r \to X))(s/z) = \forall v\, (v \doteq r(s/z) \to X(s/z))$이고, 대입 (1)에 의해 $\operatorname{FV}(r(s/z)) = \operatorname{FV}(r) - \{z\}$이므로 $r_i'$로도 한 점 꼴이 정해진다. $m = 1$이면 이것이 주장이고, $m \ge 2$이면 (i)과 귀납 가정을 $X = E\langle v_2, \dots, v_m := r_2, \dots, r_m \rangle$에 쓴다. 특히 쪽은 대입 (4)에 의해 $E(s/z) = E$이기 때문이다.

(iv) 모든 $E$, 모든 닫힌 항의 열, 모든 $\Gamma$에 대해 한꺼번에 $m$에 대한 귀납으로 증명한다.

$m = 1$: $E\langle v_1 := t_1 \rangle = \forall v_1\, (v_1 \doteq t_1 \to E)$이고 $D = (v_1 \doteq t_1 \to E)$의 자유변수는 $v_1$뿐이거나 없다. 대입 (1)에 의해 $t_1(t/v_1) = t_1$이므로 닫힌 항 $t$에서 $D(t/v_1) = (t \doteq t_1 \to E(t/v_1))$이다. $\Gamma \vdash_L \forall v_1 D$라 하면 도출 (7)의 (vi)으로 $\Gamma \vdash_L (t_1 \doteq t_1 \to E(t_1/v_1))$이고, 도출 (7)의 (viii)의 $\vdash_L t_1 \doteq t_1$과 (iii)에 의해 $\Gamma \vdash_L E(t_1/v_1)$이다. 거꾸로 $\Gamma \vdash_L E(t_1/v_1)$이라 하자. 도출 (6)에 의해 $\Gamma$의 유한 부분집합 $\Gamma_0$으로서 $\Gamma_0 \vdash_L E(t_1/v_1)$인 것이 있다. [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (3)에 의해 $\Gamma_0 \cup \{\forall v_1 D\}$에 나오지 않는 매개 상수 $\mathfrak{b}$가 있고, $D$, $E$, $t_1$은 $\forall v_1 D$의 부분이므로 $\mathfrak{b}$는 이들에도 나오지 않는다. 도출 (2)의 $\{\mathfrak{b} \doteq t_1\} \vdash_L \mathfrak{b} \doteq t_1$과 도출 (7)의 (viii)의 둘째 문장($\operatorname{FV}(E) \subseteq \{v_1\}$)에 의해 $\Gamma_0 \cup \{\mathfrak{b} \doteq t_1\} \vdash_L E(\mathfrak{b}/v_1)$이고, 도출 (7)의 (iii)에 의해 $\Gamma_0 \vdash_L D(\mathfrak{b}/v_1)$이다. 도출 (7)의 (vi)의 첫 문장으로 $\Gamma_0 \vdash_L \forall v_1 D$이고, 도출 (3)으로 $\Gamma \vdash_L \forall v_1 D$이다.

$m \ge 2$이고 $m - 1$에서 성립한다고 하자. $E' = E\langle v_2, \dots, v_m := t_2, \dots, t_m \rangle$으로 두면 (ii)에 의해 $\operatorname{FV}(E') \subseteq \{v_1\}$이고, (i)에 의해 $E\langle \vec{v} := \vec{t} \rangle = E'\langle v_1 := t_1 \rangle$이다. $m = 1$의 경우에 의해 $\Gamma \vdash_L E\langle \vec{v} := \vec{t} \rangle$인 것은 정확히 $\Gamma \vdash_L E'(t_1/v_1)$일 때이다. $v_1$은 $v_2, \dots, v_m$ 가운데 어느 것도 아니고 $t_i(t_1/v_1) = t_i$이므로 (iii)에 의해 $E'(t_1/v_1) = E(t_1/v_1)\langle v_2, \dots, v_m := t_2, \dots, t_m \rangle$이다. 대입 (3)에 의해 $\operatorname{FV}(E(t_1/v_1)) \subseteq \{v_2, \dots, v_m\}$이므로, 귀납 가정에 의해 $\Gamma \vdash_L E'(t_1/v_1)$인 것은 정확히 $\Gamma \vdash_L E(t_1/v_1)(t_2/v_2, \dots, t_m/v_m)$일 때이다. 남은 것은 $E(t_1/v_1)(t_2/v_2, \dots, t_m/v_m) = E(t_1/v_1, \dots, t_m/v_m)$이다. 앞의 것을 정하는 함수를 $S'$, 뒤의 것을 정하는 함수를 $S$라 하면 $S'(1) = E(t_1/v_1)(t_2/v_2) = S(2)$이고, $j < m - 1$에서 $S'(j) = S(j + 1)$이면 $S'(j + 1) = S'(j)(t_{j+2}/v_{j+2}) = S(j + 2)$이다. 그래서 $S'(m - 1) = S(m)$이다.
:::

## 예시와 반례

:::example[다음 수 함수를 표현하는 논리식]
$1$자리 함수 $\operatorname{Succ}$([[primitive-recursive-function|원시 재귀 함수]]의 기본 함수)를 $A = (x_2 \doteq \dot{s}\, x_1)$이 $\mathsf{Q}$에서 표현합니다. 숫자항의 정의에서 $\dot{s}\, \underline{n} = \underline{n + 1}$이므로 $A(\underline{n}) = (x_2 \doteq \underline{n + 1})$이고 $A(\underline{n}, \underline{n + 1}) = (\underline{n + 1} \doteq \underline{n + 1})$입니다. (a)는 같음 규칙 $\vdash t \doteq t$ 그대로이고, (b)의 $\forall x_2\, (x_2 \doteq \underline{n + 1} \to x_2 \doteq \underline{n + 1})$은 매개 상수 $\mathfrak{b}$로 $\{\mathfrak{b} \doteq \underline{n + 1}\} \vdash \mathfrak{b} \doteq \underline{n + 1}$에서 $\to$를 넣고 $\forall$을 넣으면 됩니다. 공리를 하나도 쓰지 않는 도출입니다.
:::

:::example[같음과 그 특성함수]
$2$자리 관계 $x = y$, 곧 $\{\langle n_1, n_2 \rangle : n_1 = n_2\}$를 $B = (x_1 \doteq x_2)$가 표현합니다. $B(\underline{n_1}, \underline{n_2}) = (\underline{n_1} \doteq \underline{n_2})$이고, $n_1 = n_2$이면 같음 규칙으로 도출되며, $n_1 \ne n_2$이면 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)가 $\neg\, \underline{n_1} \doteq \underline{n_2}$를 줍니다. 그래서 (4)의 (ii)에 의해
$$
\begin{aligned}
&((x_1 \doteq x_2 \land x_3 \doteq \underline{1}) \\
&\lor (\neg\, x_1 \doteq x_2 \land x_3 \doteq \underline{0}))
\end{aligned}
$$
가 같음의 특성함수 $\chi_=$를 표현합니다.
:::

:::example[작다는 관계]
$2$자리 관계 $n_1 < n_2$를 $B = (x_1 \mathrel{\dot{<}} x_2)$가 표현합니다. $B(\underline{n_1}, \underline{n_2}) = (\underline{n_1} \mathrel{\dot{<}} \underline{n_2})$는 닫힌 항으로 만든 원자 문장이고 $\mathfrak{N}$에서 참인 것은 정확히 $n_1 < n_2$일 때이므로, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)이 참이면 그 문장을, 거짓이면 그 부정을 줍니다.
:::

:::counterexample[(a)를 만족해도 어떤 함수도 표현하지 않는 논리식]
$A = (x_2 \doteq x_2)$는 모든 $1$자리 함수 $f$에 대해 (a)를 만족합니다. $A(\underline{n}, \underline{f(n)}) = (\underline{f(n)} \doteq \underline{f(n)})$이기 때문입니다. 그러나 (b)의 $\forall x_2\, (x_2 \doteq x_2 \to x_2 \doteq \underline{f(n)})$은 $x_2$에 $f(n) + 1$을 주면 $\mathfrak{N}$에서 거짓이므로 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathsf{Q}$에서 도출되지 않습니다. $A$는 어떤 함수도 표현하지 않습니다.
:::

:::counterexample[𝔑 에서 그래프를 정의해도 표현하지 않을 수 있다]
$A = (x_2 \doteq x_1 \land \forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1)$로 두면 $\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$은 $\mathfrak{N}$에서 참인 문장이므로, $\mathfrak{N}$에서 $A(\underline{n}, \underline{m})$이 참인 것은 정확히 $m = n$일 때입니다. 그런데 $A$는 $1$자리 함수 $\operatorname{Proj}^1_1$, 곧 $n$에서 값이 $n$인 함수를 표현하지 않습니다. 대입은 $\forall x_1$ 아래로 들어가지 않으므로 $A(\underline{n}, \underline{n}) = (\underline{n} \doteq \underline{n} \land \forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1)$이고, 이것이 $\mathsf{Q}$에서 도출된다면 $\land$를 빼서 $\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$이 도출되어 [[robinson-arithmetic|로빈슨 산술]]의 (6)과 어긋나기 때문입니다. 표현은 $\mathfrak{N}$에서의 뜻이 아니라 $\mathsf{Q}$에서의 도출로 정해집니다.
:::

## 확인 질문

:::check[$k = 0$이면 함수를 표현한다는 것은 무엇인가?]
$0$자리 함수 $f$는 값 하나 $c$를 갖고, 표현 논리식 $A$는 $\operatorname{FV}(A) \subseteq \{x_1\}$입니다. $A(\underline{\vec{n}}) = A$이므로 두 조건은 $\mathsf{Q} \vdash A(\underline{c}/x_1)$과 $\mathsf{Q} \vdash \forall x_1\, (A \to x_1 \doteq \underline{c})$입니다. 예컨대 $x_1 \doteq \dot{0}$이 값이 $0$인 $0$자리 함수 $\operatorname{Zero}$를 표현합니다.
:::

:::check[(2)를 $\mathsf{Q}$보다 큰 $\Gamma$와 매개 상수가 든 항 $t$로 진술하는 까닭은?]
(3)과 (4)의 증명에서처럼, 표현 논리식을 쓰는 도출은 "$A(\underline{\vec{n}}, \mathfrak{b})$를 가정하면" 꼴로 진행합니다. 이때 가정을 더한 $\mathsf{Q} \cup \{\dots\}$에서 매개 상수 $\mathfrak{b}$가 값의 숫자항과 같다는 것을 얻어야 하므로, $\Gamma = \mathsf{Q}$와 숫자항 $t$만으로는 모자랍니다.
:::
