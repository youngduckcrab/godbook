---
title: 합성과 정칙 최소화는 𝖰 에서의 표현가능성을 지킨다
title_en: Composition and Regular Minimization Preserve Representability in Q
aliases: [합성의 표현, 최소화의 표현, 기본 함수의 표현, C 의 함수는 표현가능하다, representability of composition, representability of minimization]
kind: theorem
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
summary: 영함수, 다음 수 함수, 사영, 덧셈, 곱셈, 같음의 특성함수를 로빈슨 산술 𝖰 에서 표현하는 논리식을 적고, 표현가능한 함수의 합성과 표현가능한 정칙 함수의 최소화를 표현하는 논리식을 만들어 그것이 표현한다는 것을 증명한다. 그래서 함수의 집합 C 의 원소와 원시 재귀 함수는 모두 𝖰 에서 표현가능하다. 변수를 항으로 옮기는 한 점 꼴과, 값이 같다고 도출되는 항을 서로 바꾸는 도출 규칙도 함께 증명한다.
requires: [representable-function-and-relation, class-c-functions, robinson-arithmetic, basic-facts-provable-in-q, bounded-quantifier-and-sigma1-formulas, substitution-of-closed-terms, derivability-first-order, nonstandard-model-of-arithmetic, term-and-first-order-formula, free-variables-and-sentences, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, unbounded-minimization, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Basic Functions are Representable in Q 절, Proposition rep-zero·rep-succ·rep-proj·rep-id·rep-add·rep-mult 와 그 증명, 문제, content/incompleteness/representability-in-q/basic-representable.tex:31–214; Composition is Representable in Q 절, content/incompleteness/representability-in-q/composition-representable.tex:12–99; Regular Minimization is Representable in Q 절, 첫 문단과 Proposition rep-minimization 과 그 증명, content/incompleteness/representability-in-q/minimization-representable.tex:12–24, 196–242; Computable Functions are Representable in Q 절, 정리와 그 증명, content/incompleteness/representability-in-q/comp-representable.tex:12–38; Functions in C are Representable in Q 절, content/incompleteness/representability-in-q/c-representable.tex:12–104"
    checked: original
    note: "(2)의 논리식은 출처의 Proposition rep-zero(basic-representable.tex:31–35), rep-succ(37–41행), rep-proj(43–47행), rep-add(141–148행), rep-mult(189–196행)의 'y = 0', 'y = x′', 'y = x_i', 'y = (x_0 + x_1)', 'y = (x_0 × x_1)' 과 같은 꼴이고, 값의 변수 y 가 이 항목의 x_{k+1} 이다. 출처의 Zero 는 1자리 함수 Zero(x) = 0(33행)이고 이 항목의 Zero 는 0자리 함수이다. 출처는 앞의 셋의 증명을 문제(49–52행)로 두고, 곱셈의 증명과 그것에 쓰는 보조정리의 증명을 'Exercise.'(198행, 205행)로 두며 문제(207–214행)로 낸다. 이 항목은 다섯을 한 논법으로 증명하고, 곱셈의 숫자항 사실은 basic-facts-provable-in-q 의 (2)를 쓴다. 출처의 χ= 의 논리식(54–69행)은 이 항목의 (2)에서 representable-function-and-relation 의 (4)(ii)가 주는 논리식과 같은 꼴이다. (3)의 논리식은 출처의 Proposition rep-composition(composition-representable.tex:74–89)의 ∃y_0…∃y_{k−1}(A_{g_0}(x_0, …, x_{l−1}, y_0) ∧ … ∧ A_f(y_0, …, y_{k−1}, z)) 와 같은 발상이고, 출처는 그 증명을 'Exercise.'(91–93행)로 두며 'Using the proofs of rep1 and rep2 as a guide, carry out the proof of rep-composition in detail'(96–98행)을 문제로 낸다. 출처는 한 자리의 경우 h(x) = f(g(x)) 만 증명한다(Proposition rep1, rep2, 32–69행). 출처는 A_{g_i}(x_0, …, x_{l−1}, y_i) 처럼 논리식의 변수 자리에 다른 변수를 넣은 꼴로 적고 값의 변수 z 를 그대로 둔다. 이 사이트의 대입은 닫힌 항만 넣으므로(substitution-of-closed-terms), 이 항목은 한 점 꼴로 변수를 옮기고 값의 변수 x_{n+1} 은 ∃z 와 z ≐ x_{n+1} 로 잇는다. (4)의 논리식은 출처의 Proposition rep-minimization(minimization-representable.tex:196–204)의 A_g(y, z, 0) ∧ ∀w(w < y → ¬A_g(w, z, 0)) 와 같은 꼴이다. 출처는 최소화하는 변수를 g 의 첫 자리에 두고(14행, 203행) 다른 인자를 하나만 두며 'In the general case, of course, we would have to replace z with z_0, …, z_k'(23–24행)라고 적는다. 이 항목은 최소화 변수를 마지막 자리에 두고 다른 인자를 k 개로 진술한다. (4)의 (a)는 출처의 첫 부분(207–221행)과 같은 길이다. 출처는 (b)를 'We again sketch the argument informally, leaving the formalization to the reader'(224–226행)라 하고 삼분법으로 두 경우가 어긋남을 보인다(228–241행). 이 항목의 (b)의 증명은 같은 삼분법을 매개 상수와 ∨ 빼기로 적은 것이다. (5)는 출처의 comp-representable.tex:12–37 의 정리 'Every computable function is representable in Q' 의 증명이 쓰는 두 단계, 곧 기본 함수가 표현가능하다는 것과 합성·정칙 최소화가 표현가능성을 지킨다는 것을 C 에 대해 모은 것이다. 출처의 c-representable.tex(12–104행)는 같은 내용을 짧게 적은 절이고, 장 파일 representability-in-q.tex 의 olimport 목록(10–30행)에는 들어 있지 않다. 예시 '두 배 하는 함수를 표현하는 두 논리식' 과 반례 '최소성의 연언을 뺀 논리식은 최소화를 표현하지 않을 수 있다' 는 출처의 논리식 꼴을 이 항목의 (3), (4)에 쓴 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 같은 값의 항 바꾸기의 귀납과 최소화의 삼분법 논법을 통독"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. 변수 $x_i$, 매개 상수 $\mathfrak{a}_n$, 항, 닫힌 항, 논리식, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$와 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 양화사를 늘어놓기 $\exists v_1 \cdots \exists v_m E$, 차례로 대입하기 $F(t_1/v_1, \dots, t_m/v_m)$과 그 줄임은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이고, 유한 논리곱 $(B_0 \land \cdots \land B_n)$은 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 것이며, $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다. 숫자항을 넣기 $A(\underline{\vec{n}})$, $A(\underline{\vec{n}}, t)$, 함수와 관계의 표현, 한 점 꼴 $E\langle \vec{v} := \vec{r} \rangle$은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이다. $k$자리 함수, $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, $\operatorname{Comp}_n$은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $\operatorname{add}$, $\operatorname{mult}$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 것이며, $\chi_=$, $\operatorname{C}$, "$\operatorname{C}$에 든다"는 [[class-c-functions|함수의 집합 C]]의 것이고, $\operatorname{Mn}$과 정칙은 [[unbounded-minimization|최소화]]의 것이다.

다음이 성립한다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

1. (도구) $L$이 언어이고, $m \ge 1$, $v_1, \dots, v_m$이 서로 다른 변수, $E$가 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$인 $L(\mathfrak{a})$-논리식, $t_1, \dots, t_m$이 닫힌 $L(\mathfrak{a})$-항, $\Gamma \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$라 하자. $E(\vec{t}/\vec{v})$는 $E(t_1/v_1, \dots, t_m/v_m)$을 줄인 것이다.
   - (i) (한 점 꼴과 대입) $\Gamma \cup \{E\langle \vec{v} := \vec{t} \rangle\} \vdash_L E(\vec{t}/\vec{v})$이고 $\Gamma \cup \{E(\vec{t}/\vec{v})\} \vdash_L E\langle \vec{v} := \vec{t} \rangle$이다. 그래서 $\Gamma \vdash_L \neg E\langle \vec{v} := \vec{t} \rangle$인 것은 정확히 $\Gamma \vdash_L \neg E(\vec{t}/\vec{v})$일 때이다.
   - (ii) (같은 값의 항 바꾸기) $t_1', \dots, t_m'$도 닫힌 $L(\mathfrak{a})$-항이고 모든 $i$에서 $\Gamma \vdash_L t_i \doteq t_i'$라 하자. $\Gamma \vdash_L E\langle \vec{v} := \vec{t} \rangle$이면 $\Gamma \vdash_L E\langle \vec{v} := \vec{t}' \rangle$이고, $\Gamma \vdash_L E(\vec{t}/\vec{v})$이면 $\Gamma \vdash_L E(\vec{t}'/\vec{v})$이다.
   - (iii) (둘째 조건의 판정) $k \ge 0$, $A$가 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$인 $L_A$-논리식, $\vec{n} \in (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$, $u \in \mathbb{Z}_{\ge 0}$이라 하자. $\mathsf{Q} \vdash \forall x_{k+1}\, (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$인 것은 정확히 어떤 매개 상수 $\mathfrak{b}$에서 $\mathsf{Q} \cup \{A(\underline{\vec{n}}, \mathfrak{b})\} \vdash \mathfrak{b} \doteq \underline{u}$일 때이다.
2. (기본 함수) 다음 $L_A$-논리식은 왼쪽의 함수를 $\mathsf{Q}$에서 표현한다. $1 \le i \le k$이다.
   $$
   \begin{aligned}
   \operatorname{Zero}&: \ x_1 \doteq \dot{0}, \\
   \operatorname{Succ}&: \ x_2 \doteq \dot{s}\, x_1, \\
   \operatorname{Proj}^k_i&: \ x_{k+1} \doteq x_i, \\
   \operatorname{add}&: \ x_3 \doteq (x_1 \mathbin{\dot{+}} x_2), \\
   \operatorname{mult}&: \ x_3 \doteq (x_1 \mathbin{\dot{\times}} x_2)
   \end{aligned}
   $$
   또 $x_1 \doteq x_2$는 같음의 $2$자리 관계를 $\mathsf{Q}$에서 표현하고, 따라서
   $$
   \begin{aligned}
   &((x_1 \doteq x_2 \land x_3 \doteq \underline{1}) \\
   &\quad \lor (\neg\, x_1 \doteq x_2 \land x_3 \doteq \underline{0}))
   \end{aligned}
   $$
   는 $\chi_=$를 $\mathsf{Q}$에서 표현한다.
3. (합성) $k, n \ge 0$이고 $f$가 $k$자리 함수, $g_1, \dots, g_k$가 $n$자리 함수이며 $L_A$-논리식 $A_f$, $A_{g_1}, \dots, A_{g_k}$가 각각 $f$, $g_1, \dots, g_k$를 $\mathsf{Q}$에서 표현한다고 하자. $p = \max(n, k) + 1$, $1 \le i \le k$에서 $y_i = x_{p+i}$, 그리고 $z = x_{p+k+1}$로 두고
   $$
   \begin{aligned}
   G_i &= A_{g_i}\langle x_{n+1} := y_i \rangle, \\
   F &= A_f\langle x_1, \dots, x_{k+1} \\
   &\qquad := y_1, \dots, y_k, z \rangle
   \end{aligned}
   $$
   로 둔다($k = 0$이면 $F = A_f\langle x_1 := z \rangle$이다). 그러면
   $$
   \begin{aligned}
   A_h &= \exists y_1 \cdots \exists y_k \exists z\, D, \\
   D &= \bigl((F \land G_1 \land \cdots \land G_k) \\
   &\qquad \land z \doteq x_{n+1}\bigr)
   \end{aligned}
   $$
   는 $h = \operatorname{Comp}_n(f, g_1, \dots, g_k)$를 $\mathsf{Q}$에서 표현한다. 여기서 $(F \land G_1 \land \cdots \land G_k)$는 $F, G_1, \dots, G_k$의 유한 논리곱이고, $\exists y_1 \cdots \exists y_k \exists z$는 $k + 1$개의 변수 $y_1, \dots, y_k, z$에 늘어놓은 것이다($k = 0$이면 $\exists z$).
4. (정칙 최소화) $k \ge 0$이고 $g$가 정칙인 $(k+1)$자리 함수이며 $L_A$-논리식 $A_g$가 $g$를 $\mathsf{Q}$에서 표현한다고 하자. $w = x_{k+3}$으로 두고
   $$
   \begin{aligned}
   P &= A_g\langle x_{k+2} := \dot{0} \rangle, \\
   P' &= A_g\langle x_{k+1}, x_{k+2} := w, \dot{0} \rangle
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   A_f = \bigl(&P \land {} \\
   &\forall w\, (w \mathrel{\dot{<}} x_{k+1} \to \neg P')\bigr)
   \end{aligned}
   $$
   는 $k$자리 함수 $f = \operatorname{Mn}(g)$를 $\mathsf{Q}$에서 표현한다.
5. ($\operatorname{C}$) $\operatorname{C}$의 원소는 모두 $\mathsf{Q}$에서 표현가능하고, $\operatorname{C}$에 드는 관계는 모두 $\mathsf{Q}$에서 표현가능하다. 특히 원시 재귀 함수와 원시 재귀 관계는 모두 $\mathsf{Q}$에서 표현가능하다.
:::

:::english
**Tools.** For a formula $E$ with free variables among $v_1, \dots, v_m$ and closed terms $t_i$, the one-point form $E\langle \vec{v} := \vec{t} \rangle$ and the substitution $E(\vec{t}/\vec{v})$ are interderivable, and both may have each $t_i$ replaced by a $t_i'$ with $\Gamma \vdash t_i \doteq t_i'$. The second condition of representation holds iff $\mathsf{Q} \cup \{A(\underline{\vec{n}}, \mathfrak{b})\} \vdash \mathfrak{b} \doteq \underline{u}$ for some parameter $\mathfrak{b}$.

**Basic functions.** $x_1 \doteq \dot{0}$, $x_2 \doteq \dot{s}\, x_1$, $x_{k+1} \doteq x_i$, $x_3 \doteq (x_1 \mathbin{\dot{+}} x_2)$, $x_3 \doteq (x_1 \mathbin{\dot{\times}} x_2)$ represent $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$, addition and multiplication in $\mathsf{Q}$, and $\chi_=$ is representable.

**Composition.** If $A_f$, $A_{g_i}$ represent $f$, $g_i$, then $\exists y_1 \cdots \exists y_k \exists z\, ((F \land G_1 \land \cdots \land G_k) \land z \doteq x_{n+1})$ represents $\operatorname{Comp}_n(f, g_1, \dots, g_k)$, where $G_i$ and $F$ move the value variable of $A_{g_i}$ to $y_i$ and the variables of $A_f$ to $y_1, \dots, y_k, z$ by one-point forms.

**Regular minimization.** If $g$ is regular and $A_g$ represents $g$, then $(P \land \forall w\, (w \mathrel{\dot{<}} x_{k+1} \to \neg P'))$ represents $\operatorname{Mn}(g)$, where $P$ puts $\dot{0}$ for the value variable and $P'$ also moves the minimized variable to $w$.

Consequently every function and every relation in $\operatorname{C}$, in particular every primitive recursive function and relation, is representable in $\mathsf{Q}$.
:::

## 직관

함수를 표현하는 논리식은 "$x_{k+1}$이 $f(x_1, \dots, x_k)$의 값이다"를 산술의 언어로 적은 것입니다. 합성 $h(\vec{x}) = f(g_1(\vec{x}), \dots, g_k(\vec{x}))$의 값이 $x_{n+1}$이라는 것은 "어떤 $y_1, \dots, y_k, z$가 있어서 $y_i$는 $g_i(\vec{x})$의 값이고, $z$는 $f(y_1, \dots, y_k)$의 값이며, $z = x_{n+1}$"이라는 것입니다. $\mathsf{Q}$는 숫자항을 넣은 경우마다 $y_i$가 $\underline{g_i(\vec{n})}$이어야 한다는 것을 $g_i$의 표현에서 얻고, 그것을 $A_f$에 옮겨 $z$가 $\underline{f(\dots)}$여야 한다는 것을 얻습니다.

최소화 $f(\vec{x}) = \mu y\, [g(\vec{x}, y) = 0]$의 값이 $x_{k+1}$이라는 것은 "$g(\vec{x}, x_{k+1}) = 0$이고, $x_{k+1}$보다 작은 $w$에서는 $g(\vec{x}, w) = 0$이 아니다"라는 것입니다. 둘째 연언이 없으면 영점이 둘 이상일 때 값이 하나로 정해지지 않습니다(아래 반례). $\mathsf{Q}$는 귀납법이 없지만 숫자항 $\underline{m}$과의 삼분법을 도출하므로, "$x_{k+1}$은 $\underline{m}$보다 작지도 크지도 않다"를 이 두 연언에서 얻습니다.

이 사이트의 대입은 닫힌 항만 넣습니다. 그래서 $A_f$의 변수 $x_1$을 다른 변수 $y_1$로 바꿔 적는 대신 $\forall x_1\, (x_1 \doteq y_1 \to A_f)$처럼 한 점 꼴로 옮기고, (1)이 그것을 다루는 도출 규칙입니다.

## 증명

:::idea
(1)의 (i)은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (5)(iv)에서, (ii)는 변수의 개수에 대한 귀납과 같음 규칙에서, (iii)은 $\to$와 $\forall$의 규칙에서 나온다. (2)는 숫자항을 넣은 등식이 숫자항의 덧셈·곱셈 사실과 같음의 대칭·추이로 도출된다는 것이다. (3), (4)는 숫자항을 넣은 논리식을 계산해 (a)를 직접 도출하고, (b)는 (1)(iii)으로 매개 상수 $\mathfrak{b}$에서 $\mathfrak{b} \doteq \underline{u}$를 도출한다. 합성은 $\exists$ 빼기로 증인 매개 상수를 두고 $g_i$, $f$의 값의 유일성을 차례로 쓰며, 최소화는 삼분법으로 세 경우를 나눈다. (5)는 $\operatorname{C}$의 귀납 원리이다.
:::

:::proof
아래에서 "한 점 꼴 (k)"는 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 (k)를, "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "기초 (k)"는 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (k)를, "유계 (k)"는 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (k)를, "대입 (k)"는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (k)를 가리킨다. 한 점 꼴의 조건 "$v_j \notin \operatorname{FV}(r_i)$"는 $r_i$가 닫힌 항이면 늘 성립한다. $\mathsf{Q}$에는 매개 상수가 나오지 않는다([[robinson-arithmetic|로빈슨 산술]]의 (1)).

**(1)(i)** 한 점 꼴 (5)(ii)와 유계 (2)(i)에 의해 $E\langle \vec{v} := \vec{t} \rangle$과 $E(\vec{t}/\vec{v})$는 $L(\mathfrak{a})$-문장이다. 도출 (2)에 의해 $\Gamma \cup \{E\langle \vec{v} := \vec{t} \rangle\} \vdash_L E\langle \vec{v} := \vec{t} \rangle$이므로, 한 점 꼴 (5)(iv)를 이 가정의 집합에 쓰면 $\Gamma \cup \{E\langle \vec{v} := \vec{t} \rangle\} \vdash_L E(\vec{t}/\vec{v})$이다. 거꾸로도 같다. $\Gamma \vdash_L \neg E(\vec{t}/\vec{v})$이면 앞의 것과 도출 (3), (7)(iv)에 의해 $\Gamma \cup \{E\langle \vec{v} := \vec{t} \rangle\} \vdash_L \bot$이고, 다시 도출 (7)(iv)에 의해 $\Gamma \vdash_L \neg E\langle \vec{v} := \vec{t} \rangle$이다. 거꾸로도 같다.

**(1)(ii)** 둘째 문장은 첫째 문장과 한 점 꼴 (5)(iv)에서 나온다. 첫째 문장을 $m$에 대한 귀납으로, 모든 $E$와 항의 열에 대해 보인다.

$m = 1$: $\Gamma \vdash_L E\langle v_1 := t_1 \rangle$이면 한 점 꼴 (5)(iv)에 의해 $\Gamma \vdash_L E(t_1/v_1)$이고, $\operatorname{FV}(E) \subseteq \{v_1\}$이므로 도출 (7)(viii)에 의해 $\Gamma \vdash_L E(t_1'/v_1)$이며, 다시 한 점 꼴 (5)(iv)에 의해 $\Gamma \vdash_L E\langle v_1 := t_1' \rangle$이다.

$m \ge 2$이고 $m - 1$에서 성립한다고 하자. $N = E\langle v_2, \dots, v_m := t_2, \dots, t_m \rangle$으로 두면 한 점 꼴 (5)(i)에 의해 $E\langle \vec{v} := \vec{t} \rangle = \forall v_1\, (v_1 \doteq t_1 \to N) = N\langle v_1 := t_1 \rangle$이고, 한 점 꼴 (5)(ii)에 의해 $\operatorname{FV}(N) \subseteq \{v_1\}$이다. 그래서 가정과 한 점 꼴 (5)(iv), 도출 (7)(viii)에 의해 $\Gamma \vdash_L N(t_1'/v_1)$이다. $v_1$은 $v_2, \dots, v_m$ 가운데 어느 것도 아니고 $t_j(t_1'/v_1) = t_j$이므로(대입 (1)), 한 점 꼴 (5)(iii)에 의해
$$
\begin{aligned}
&N(t_1'/v_1) \\
&= E(t_1'/v_1)\langle v_2, \dots, v_m \\
&\qquad := t_2, \dots, t_m \rangle
\end{aligned}
$$
이다. $\operatorname{FV}(E(t_1'/v_1)) \subseteq \{v_2, \dots, v_m\}$(대입 (3))이므로 귀납 가정을 $E(t_1'/v_1)$에 쓰면 $\Gamma \vdash_L E(t_1'/v_1)\langle v_2, \dots, v_m := t_2', \dots, t_m' \rangle$이다. $N' = E\langle v_2, \dots, v_m := t_2', \dots, t_m' \rangle$으로 두면 같은 까닭으로 이것은 $N'(t_1'/v_1)$이고, $\operatorname{FV}(N') \subseteq \{v_1\}$이므로 한 점 꼴 (5)(iv)에 의해 $\Gamma \vdash_L N'\langle v_1 := t_1' \rangle$이다. 한 점 꼴 (5)(i)에 의해 이것이 $E\langle \vec{v} := \vec{t}' \rangle$이다.

**(1)(iii)** $Y = (A(\underline{\vec{n}}) \to x_{k+1} \doteq \underline{u})$로 두면 한 점 꼴 (1)(i)에 의해 $\operatorname{FV}(Y) \subseteq \{x_{k+1}\}$이고 닫힌 항 $t$에서 $Y(t/x_{k+1}) = (A(\underline{\vec{n}}, t) \to t \doteq \underline{u})$이다. $\mathsf{Q} \vdash \forall x_{k+1} Y$이면 도출 (7)(vi)에 의해 $\mathsf{Q} \vdash (A(\underline{\vec{n}}, \mathfrak{b}) \to \mathfrak{b} \doteq \underline{u})$이고, 도출 (7)(iii)과 (2)에 의해 $\mathsf{Q} \cup \{A(\underline{\vec{n}}, \mathfrak{b})\} \vdash \mathfrak{b} \doteq \underline{u}$이다. 거꾸로 어떤 $\mathfrak{b}$에서 이것이 성립하면 도출 (7)(iii)에 의해 $\mathsf{Q} \vdash Y(\mathfrak{b}/x_{k+1})$이다. $Y$는 $L_A$-논리식이므로 $\mathfrak{b}$는 $Y$에 나오지 않고 $\mathsf{Q}$에도 나오지 않으므로, 도출 (7)(vi)에 의해 $\mathsf{Q} \vdash \forall x_{k+1} Y$이다.

**(2)** 다섯 논리식은 모두 $A = (x_{k+1} \doteq s)$ 꼴이고 $s$는 $\operatorname{FV}(s) \subseteq \{x_1, \dots, x_k\}$인 $L_A$-항이다($\operatorname{Zero}$는 $k = 0$, $\operatorname{Succ}$는 $k = 1$, 덧셈과 곱셈은 $k = 2$). 그래서 $\operatorname{FV}(A) \subseteq \{x_1, \dots, x_{k+1}\}$이다. 원자 논리식에의 대입은 항마다 대입하는 것이므로, 닫힌 $L_A(\mathfrak{a})$-항 $t$에서 $A(\underline{\vec{n}}, t) = (t \doteq s_{\vec{n}})$이다. 여기서 $s_{\vec{n}}$은 차례로
$$
\begin{gathered}
\dot{0}, \quad \dot{s}\, \underline{n_1} = \underline{n_1 + 1}, \quad \underline{n_i}, \\
(\underline{n_1} \mathbin{\dot{+}} \underline{n_2}), \quad (\underline{n_1} \mathbin{\dot{\times}} \underline{n_2})
\end{gathered}
$$
이다. $u$를 그 함수의 $\vec{n}$에서의 값이라 하면, 앞의 셋은 $s_{\vec{n}} = \underline{u}$이므로 도출 (7)(viii)에 의해, 뒤의 둘은 기초 (2)에 의해 $\mathsf{Q} \vdash s_{\vec{n}} \doteq \underline{u}$이다.

(a): 도출 (12)(i)에 의해 $\mathsf{Q} \vdash \underline{u} \doteq s_{\vec{n}}$이고, 이것이 $A(\underline{\vec{n}}, \underline{u})$이다. (b): 매개 상수 $\mathfrak{b}$에서 $\Theta = \mathsf{Q} \cup \{\mathfrak{b} \doteq s_{\vec{n}}\}$으로 두면 $\Theta \vdash \mathfrak{b} \doteq s_{\vec{n}}$이고 $\Theta \vdash s_{\vec{n}} \doteq \underline{u}$이므로 도출 (12)(ii)에 의해 $\Theta \vdash \mathfrak{b} \doteq \underline{u}$이다. $A(\underline{\vec{n}}, \mathfrak{b}) = (\mathfrak{b} \doteq s_{\vec{n}})$이므로 (1)(iii)에 의해 (b)가 성립한다.

같음: $B = (x_1 \doteq x_2)$이면 $B(\underline{n_1}, \underline{n_2}) = (\underline{n_1} \doteq \underline{n_2})$이다. $n_1 = n_2$이면 도출 (7)(viii)에 의해 이것이 도출되고, $n_1 \ne n_2$이면 기초 (4)에 의해 그 부정이 도출된다. 그래서 $B$는 같음의 관계를 표현하고, 한 점 꼴 (4)(ii)를 $k = 2$에 쓰면 진술의 논리식이 $\chi_=$를 표현한다.

**(3)** $p + 1 \ge n + 2$이고 $p + 1 \ge k + 2$이므로 $y_1, \dots, y_k, z$는 서로 다르고 $x_1, \dots, x_{\max(n, k)+1}$ 가운데 어느 것도 아니다. 그래서 $G_i$와 $F$는 한 점 꼴의 조건을 만족하고, 한 점 꼴 (5)(ii)에 의해 $\operatorname{FV}(G_i) \subseteq \{x_1, \dots, x_n, y_i\}$, $\operatorname{FV}(F) \subseteq \{y_1, \dots, y_k, z\}$이다. 유계 (1)(ii)와 기초 (1)(ii)에 의해 $\operatorname{FV}(A_h) \subseteq \{x_1, \dots, x_{n+1}\}$이다.

$\vec{n} \in (\mathbb{Z}_{\ge 0})^{\{1, \dots, n\}}$을 고정하고 $c_i = g_i(\vec{n})$, $\vec{c} = \langle c_1, \dots, c_k \rangle$, $u = f(\vec{c}) = h(\vec{n})$으로 둔다.

*숫자항을 넣은 꼴.* $j \le n$이고 $s$가 닫힌 항이면 $x_j$는 $y_1, \dots, y_k, z$가 아니므로, 유계 (1)(iii), 기초 (1)(ii)와 $\land$에의 대입에 의해 $x_j$에의 대입은 양화사와 연언을 지나 각 부분으로 들어간다. $x_j \notin \operatorname{FV}(F)$이므로 $F$는 바뀌지 않고(대입 (4)), $x_j \ne x_{n+1}$이므로 한 점 꼴 (5)(iii)에 의해 $G_i$는 $A_{g_i}(s/x_j)\langle x_{n+1} := y_i \rangle$이 된다. 이것을 $j = 1, \dots, n$에 차례로 쓰고 이어서 $x_{n+1}$에 닫힌 $L_A(\mathfrak{a})$-항 $t$를 넣으면($x_{n+1} \notin \operatorname{FV}(F)$이고, 아래 $G_i'$에도 자유롭게 나오지 않는다)
$$
\begin{aligned}
&A_h(\underline{\vec{n}}, t) \\
&= \exists y_1 \cdots \exists y_k \exists z\, D_t, \\
&D_t = \bigl((F \land G_1' \land \cdots \land G_k') \\
&\qquad\quad \land z \doteq t\bigr)
\end{aligned}
$$
이다. 여기서 $G_i' = A_{g_i}(\underline{\vec{n}})\langle x_{n+1} := y_i \rangle$이고, 한 점 꼴 (1)(i), (5)(ii)에 의해 $\operatorname{FV}(G_i') \subseteq \{y_i\}$, $\operatorname{FV}(D_t) \subseteq \{y_1, \dots, y_k, z\}$이다.

*$y_i$, $z$에 닫힌 항을 넣은 꼴.* 닫힌 $L_A(\mathfrak{a})$-항 $e_1, \dots, e_k$, $e$를 $y_1, \dots, y_k, z$에 차례로 넣으면, 각 부분에 차례로 대입되고(유계 (2)(iii), 기초 (1)(ii)), 자유롭게 나오지 않는 변수에 넣는 대입은 아무것도 바꾸지 않으며([[substitution-of-closed-terms|닫힌 항의 대입]]의 (4)), $y_i$와 $z$는 $x_1, \dots, x_{k+1}$이나 $x_{n+1}$이 아니므로 한 점 꼴 (5)(iii)을 거듭 쓰면
$$
\begin{aligned}
F &\text{는 } A_f\langle x_1, \dots, x_{k+1} \\
&\qquad\ := e_1, \dots, e_k, e \rangle, \\
G_i' &\text{는 } A_{g_i}(\underline{\vec{n}})\langle x_{n+1} := e_i \rangle
\end{aligned}
$$
이 되고, $z \doteq t$는 $e \doteq t$가 된다. 이 문장을 $D_t[\vec{e}, e]$로 쓴다.

*(a)* $e_i = \underline{c_i}$, $e = \underline{u}$로 둔다. $f$의 (a)에 의해 $\mathsf{Q} \vdash A_f(\underline{\vec{c}}, \underline{u})$이므로 한 점 꼴 (5)(iv)에 의해 $\mathsf{Q} \vdash A_f\langle x_1, \dots, x_{k+1} := \underline{c_1}, \dots, \underline{c_k}, \underline{u} \rangle$이다. $g_i$의 (a)에 의해 $\mathsf{Q} \vdash A_{g_i}(\underline{\vec{n}}, \underline{c_i})$이고, 한 점 꼴 (1)(i)에 의해 이것은 $A_{g_i}(\underline{\vec{n}})(\underline{c_i}/x_{n+1})$이므로 한 점 꼴 (5)(iv)에 의해 $\mathsf{Q} \vdash A_{g_i}(\underline{\vec{n}})\langle x_{n+1} := \underline{c_i} \rangle$이다. $\mathsf{Q} \vdash \underline{u} \doteq \underline{u}$이므로 기초 (1)(iv)(c)와 도출 (7)(i)에 의해 $\mathsf{Q} \vdash D_{\underline{u}}[\underline{\vec{c}}, \underline{u}]$이고, 유계 (3)(i)에 의해 $\mathsf{Q} \vdash A_h(\underline{\vec{n}}, \underline{u})$이다.

*(b)* (1)(iii)에 의해 $\mathfrak{b} = \mathfrak{a}_1$에서 $\Theta = \mathsf{Q} \cup \{A_h(\underline{\vec{n}}, \mathfrak{b})\} \vdash \mathfrak{b} \doteq \underline{u}$를 보이면 된다. $\mathfrak{d}_i = \mathfrak{a}_{i+1}$($1 \le i \le k$), $\mathfrak{c} = \mathfrak{a}_{k+2}$로 두고 $\Theta' = \Theta \cup \{D_{\mathfrak{b}}[\vec{\mathfrak{d}}, \mathfrak{c}]\}$로 둔다. 기초 (1)(iv)(c)와 도출 (7)(i)에 의해 $\Theta'$에서 $D_{\mathfrak{b}}[\vec{\mathfrak{d}}, \mathfrak{c}]$의 각 연언이 도출된다.
- $\Theta' \vdash A_{g_i}(\underline{\vec{n}})\langle x_{n+1} := \mathfrak{d}_i \rangle$이므로 한 점 꼴 (5)(iv)와 (1)(i)에 의해 $\Theta' \vdash A_{g_i}(\underline{\vec{n}}, \mathfrak{d}_i)$이고, $\Theta' \supseteq \mathsf{Q}$이므로 한 점 꼴 (2)에 의해 $\Theta' \vdash \mathfrak{d}_i \doteq \underline{c_i}$이다.
- $\Theta' \vdash A_f\langle x_1, \dots, x_{k+1} := \mathfrak{d}_1, \dots, \mathfrak{d}_k, \mathfrak{c} \rangle$이고 도출 (7)(viii)에 의해 $\Theta' \vdash \mathfrak{c} \doteq \mathfrak{c}$이므로, (1)(ii)에 의해 $\Theta' \vdash A_f\langle x_1, \dots, x_{k+1} := \underline{c_1}, \dots, \underline{c_k}, \mathfrak{c} \rangle$이다. 한 점 꼴 (5)(iv)에 의해 $\Theta' \vdash A_f(\underline{\vec{c}}, \mathfrak{c})$이고, 한 점 꼴 (2)에 의해 $\Theta' \vdash \mathfrak{c} \doteq \underline{u}$이다.
- $\Theta' \vdash \mathfrak{c} \doteq \mathfrak{b}$이므로 도출 (12)(i), (ii)에 의해 $\Theta' \vdash \mathfrak{b} \doteq \underline{u}$이다.

$\Theta \vdash \exists y_1 \cdots \exists y_k \exists z\, D_{\mathfrak{b}}$이고, 매개 상수 $\mathfrak{d}_1, \dots, \mathfrak{d}_k, \mathfrak{c}$는 서로 다르며 $\Theta$, $D_{\mathfrak{b}}$, $\mathfrak{b} \doteq \underline{u}$에 나오지 않는다(이것들에 나오는 매개 상수는 $\mathfrak{b}$뿐이다). 유계 (3)(ii)에 의해 $\Theta \vdash \mathfrak{b} \doteq \underline{u}$이다.

**(4)** [[unbounded-minimization|최소화]]의 (4)에 의해 $f$는 $k$자리 함수이다. $x_{k+1}$, $x_{k+2}$, $w$는 서로 다르므로 $P$, $P'$은 한 점 꼴의 조건을 만족하고, 한 점 꼴 (5)(ii)에 의해 $\operatorname{FV}(P) \subseteq \{x_1, \dots, x_{k+1}\}$, $\operatorname{FV}(P') \subseteq \{x_1, \dots, x_k, w\}$이다. 그래서 $\operatorname{FV}(A_f) \subseteq \{x_1, \dots, x_{k+1}\}$이다.

$\vec{n} \in (\mathbb{Z}_{\ge 0})^{\{1, \dots, k\}}$을 고정하고 $m = f(\vec{n})$으로 둔다. 최소화의 (2)에 의해 $m$은 $g(\vec{n}, y) = 0$인 가장 작은 $y$이다.

*숫자항을 넣은 꼴.* $j \le k$이면 $x_j$는 $w$, $x_{k+1}$, $x_{k+2}$가 아니므로, (3)에서처럼 한 점 꼴 (5)(iii)과 $\forall$, $\to$, $\land$에의 대입에 의해 $x_1, \dots, x_k$에 $\underline{\vec{n}}$을 넣고 이어서 $x_{k+1}$에 닫힌 $L_A(\mathfrak{a})$-항 $t$를 넣으면
$$
\begin{aligned}
&A_f(\underline{\vec{n}}, t) \\
&= \bigl(U_t \land \forall w\, (w \mathrel{\dot{<}} t \to \neg P_{\vec{n}}')\bigr)
\end{aligned}
$$
이다. 여기서 $U_t = A_g(\underline{\vec{n}}, t)\langle x_{k+2} := \dot{0} \rangle$이고 $P_{\vec{n}}' = A_g(\underline{\vec{n}})\langle x_{k+1}, x_{k+2} := w, \dot{0} \rangle$이며, 유계 (2)(i)에 의해 $\operatorname{FV}(A_g(\underline{\vec{n}})) \subseteq \{x_{k+1}, x_{k+2}\}$이므로 한 점 꼴 (5)(ii)에 의해 $\operatorname{FV}(P_{\vec{n}}') \subseteq \{w\}$이고, 그래서 $x_{k+1}$에의 대입은 이것을 바꾸지 않는다. 또 한 점 꼴 (5)(iii)에 의해 $P_{\vec{n}}'(t/w) = A_g(\underline{\vec{n}})\langle x_{k+1}, x_{k+2} := t, \dot{0} \rangle$이고, 이것을 $U_t'$으로 쓴다.

$H_t = A_g(\underline{\vec{n}}, t, \dot{0})$으로 두면 $\underline{0} = \dot{0}$이고, (1)(i)과 한 점 꼴 (5)(iv)에 의해 $L_A(\mathfrak{a})$-문장의 집합 $\Gamma$마다 다음이 성립한다. $\Gamma \vdash U_t$인 것과 $\Gamma \vdash U_t'$인 것은 각각 정확히 $\Gamma \vdash H_t$일 때이고, $\Gamma \vdash \neg U_t'$인 것은 정확히 $\Gamma \vdash \neg H_t$일 때이다.

*(a)* $g(\vec{n}, m) = 0$이므로 $g$의 (a)에 의해 $\mathsf{Q} \vdash H_{\underline{m}}$이고, 따라서 $\mathsf{Q} \vdash U_{\underline{m}}$이다. $0 \le j < m$이면 $c = g(\vec{n}, j) \ne 0$이다. $g$의 (b)에 의해 $\mathsf{Q} \vdash \forall x_{k+2}\, (A_g(\underline{\vec{n}}, \underline{j}) \to x_{k+2} \doteq \underline{c})$이고, 도출 (7)(vi)로 $\dot{0}$을 넣으면 한 점 꼴 (1)(i)에 의해 $\mathsf{Q} \vdash (H_{\underline{j}} \to \dot{0} \doteq \underline{c})$이다. 기초 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{0} \doteq \underline{c}$이므로 도출 (7)(iii), (iv)에 의해 $\mathsf{Q} \cup \{H_{\underline{j}}\} \vdash \bot$이고 $\mathsf{Q} \vdash \neg H_{\underline{j}}$이다. 그래서 $\mathsf{Q} \vdash \neg U_{\underline{j}}'$, 곧 $\mathsf{Q} \vdash (\neg P_{\vec{n}}')(\underline{j}/w)$이다. 이것이 모든 $j < m$에서 성립하므로 기초 (9)(i)에 의해
$$
\mathsf{Q} \vdash \forall w\, (w \mathrel{\dot{<}} \underline{m} \to \neg P_{\vec{n}}')
$$
이다. 도출 (7)(i)에 의해 $\mathsf{Q} \vdash A_f(\underline{\vec{n}}, \underline{m})$이다.

*(b)* (1)(iii)에 의해 $\mathfrak{b} = \mathfrak{a}_1$에서 $\Theta = \mathsf{Q} \cup \{A_f(\underline{\vec{n}}, \mathfrak{b})\} \vdash \mathfrak{b} \doteq \underline{m}$을 보이면 된다. 도출 (7)(i)에 의해 $\Theta \vdash U_{\mathfrak{b}}$, 따라서 $\Theta \vdash H_{\mathfrak{b}}$이고, $\Theta \vdash \forall w\, (w \mathrel{\dot{<}} \mathfrak{b} \to \neg P_{\vec{n}}')$이다. 기초 (7)에 의해 $\Theta \vdash ((\mathfrak{b} \mathrel{\dot{<}} \underline{m} \lor \underline{m} \mathrel{\dot{<}} \mathfrak{b}) \lor \mathfrak{b} \doteq \underline{m})$이므로, 도출 (7)(ii)에 의해 세 경우에서 각각 $\mathfrak{b} \doteq \underline{m}$을 도출하면 된다.
- $\Theta \cup \{\mathfrak{b} \mathrel{\dot{<}} \underline{m}\}$: (a)에서 보인 $\mathsf{Q} \vdash \forall w\, (w \mathrel{\dot{<}} \underline{m} \to \neg P_{\vec{n}}')$에 도출 (7)(vi)로 $\mathfrak{b}$를 넣으면 $(\mathfrak{b} \mathrel{\dot{<}} \underline{m} \to \neg U_{\mathfrak{b}}')$이므로 $\neg U_{\mathfrak{b}}'$, 따라서 $\neg H_{\mathfrak{b}}$가 도출된다. $H_{\mathfrak{b}}$도 도출되므로 $\bot$이 도출되고, 도출 (7)(v)에 의해 $\mathfrak{b} \doteq \underline{m}$이 도출된다.
- $\Theta \cup \{\underline{m} \mathrel{\dot{<}} \mathfrak{b}\}$: $\forall w\, (w \mathrel{\dot{<}} \mathfrak{b} \to \neg P_{\vec{n}}')$에 $\underline{m}$을 넣으면 $(\underline{m} \mathrel{\dot{<}} \mathfrak{b} \to \neg U_{\underline{m}}')$이므로 $\neg U_{\underline{m}}'$, 따라서 $\neg H_{\underline{m}}$이 도출된다. (a)에서 $\mathsf{Q} \vdash H_{\underline{m}}$이므로 $\bot$이 도출되고 $\mathfrak{b} \doteq \underline{m}$이 도출된다.
- $\Theta \cup \{\mathfrak{b} \doteq \underline{m}\}$: 도출 (2)에 의해 $\mathfrak{b} \doteq \underline{m}$이 도출된다.

**(5)** [[class-c-functions|함수의 집합 C]]의 (1)(ii)를 $T = \{f \in \operatorname{Fun} : f$는 $\mathsf{Q}$에서 표현가능하다$\}$에 쓴다. (a)는 (2)이고, (b)는 (3)이며, (c)는 (4)이다. 그래서 $\operatorname{C} \subseteq T$이다. 관계 $R$이 $\operatorname{C}$에 들면 $\chi_R$이 표현가능하므로 한 점 꼴 (4)에 의해 $R$이 표현가능하다. 함수의 집합 C 의 (2)(vii)에 의해 원시 재귀 함수와 원시 재귀 관계는 $\operatorname{C}$에 든다.
:::

## 예시와 반례

:::example[두 배 하는 함수를 표현하는 두 논리식]
$h(x) = x + x$는 $h = \operatorname{Comp}_1(\operatorname{add}, \operatorname{Proj}^1_1, \operatorname{Proj}^1_1)$이고, $n = 1$, $k = 2$입니다. (3)에서 $p = 3$이므로 $y_1 = x_4$, $y_2 = x_5$, $z = x_6$입니다. (2)의 논리식 $x_2 \doteq x_1$과 $x_3 \doteq (x_1 \mathbin{\dot{+}} x_2)$로
$$
\begin{aligned}
G_i &= \forall x_2\, (x_2 \doteq x_{3+i} \to x_2 \doteq x_1), \\
F &= \forall x_1\, (x_1 \doteq x_4 \to {} \\
&\quad \forall x_2\, (x_2 \doteq x_5 \to {} \\
&\quad \forall x_3\, (x_3 \doteq x_6 \to {} \\
&\qquad x_3 \doteq (x_1 \mathbin{\dot{+}} x_2))))
\end{aligned}
$$
이고, $A_h = \exists x_4 \exists x_5 \exists x_6\, (((F \land G_1) \land G_2) \land x_6 \doteq x_2)$가 $h$를 표현합니다.

표현하는 논리식은 하나가 아닙니다. 더 짧은 $x_2 \doteq (x_1 \mathbin{\dot{+}} x_1)$도 $h$를 표현합니다. 이 논리식에 $\underline{n}$과 닫힌 항 $t$를 넣으면 $t \doteq (\underline{n} \mathbin{\dot{+}} \underline{n})$이고, 기초 (2)의 $\mathsf{Q} \vdash (\underline{n} \mathbin{\dot{+}} \underline{n}) \doteq \underline{n + n}$으로 (2)의 증명이 그대로 됩니다.
:::

:::example[같음의 특성함수의 최소화]
$g = \chi_=$는 정칙입니다. 모든 $x$에서 $y = x + 1$이 $\chi_=(x, y) = 0$을 만족하기 때문입니다. $f = \operatorname{Mn}(\chi_=)$는 $x \ne y$인 가장 작은 $y$이므로 $f(0) = 1$이고 $x \ge 1$이면 $f(x) = 0$입니다.

$k = 1$, $w = x_4$이고, (2)의 논리식 $A_g = ((x_1 \doteq x_2 \land x_3 \doteq \underline{1}) \lor (\neg\, x_1 \doteq x_2 \land x_3 \doteq \underline{0}))$로 $P = A_g\langle x_3 := \dot{0} \rangle$, $P' = A_g\langle x_2, x_3 := x_4, \dot{0} \rangle$입니다. $n = 0$에서 (4)의 증명이 쓰는 문장은
$$
\begin{aligned}
H_{\underline{1}} &= ((\underline{0} \doteq \underline{1} \land \underline{0} \doteq \underline{1}) \\
&\qquad \lor (\neg\, \underline{0} \doteq \underline{1} \land \underline{0} \doteq \underline{0})), \\
H_{\underline{0}} &= ((\underline{0} \doteq \underline{0} \land \underline{0} \doteq \underline{1}) \\
&\qquad \lor (\neg\, \underline{0} \doteq \underline{0} \land \underline{0} \doteq \underline{0}))
\end{aligned}
$$
입니다. $H_{\underline{1}}$은 둘째 선언으로 도출되고, $H_{\underline{0}}$은 두 선언이 모두 $\underline{0} \doteq \underline{1}$이나 $\neg\, \underline{0} \doteq \underline{0}$을 품어 부정이 도출됩니다. 그래서 $\mathsf{Q} \vdash A_f(\underline{0}, \underline{1})$입니다.
:::

:::counterexample[최소성의 연언을 뺀 논리식은 최소화를 표현하지 않을 수 있다]
앞의 예의 $g = \chi_=$에서 둘째 연언을 뺀 $P = A_g\langle x_3 := \dot{0} \rangle$은 $f = \operatorname{Mn}(\chi_=)$를 표현하지 않습니다. $f(5) = 0$인데, $P(\underline{5}, \underline{1}) = A_g(\underline{5}, \underline{1})\langle x_3 := \dot{0} \rangle$이고 (1)(i)에 의해 이것은
$$
\begin{aligned}
&((\underline{5} \doteq \underline{1} \land \underline{0} \doteq \underline{1}) \\
&\quad \lor (\neg\, \underline{5} \doteq \underline{1} \land \underline{0} \doteq \underline{0}))
\end{aligned}
$$
와 함께 도출됩니다. 이 문장은 기초 (4)로 둘째 선언이 도출되므로 $\mathsf{Q} \vdash P(\underline{5}, \underline{1})$입니다. $1 \ne f(5)$이므로 한 점 꼴 (2)의 둘째 문장에 의해 $P$는 $f$를 표현하지 않습니다. $g(5, y) = 0$인 $y$는 $5$가 아닌 모든 수이고, $P$는 그 가운데 가장 작은 것을 고르지 못합니다.
:::

## 확인 질문

:::check[(3)에서 $y_i$와 $z$를 번호가 $\max(n, k) + 1$보다 큰 변수로 잡는 까닭은?]
$G_i$와 $F$를 한 점 꼴로 적으려면 옮겨 가는 변수 $x_{n+1}$이나 $x_1, \dots, x_{k+1}$이 $y_i$, $z$와 달라야 합니다. 또 $y_i$나 $z$가 $x_1, \dots, x_n$ 가운데 하나이면 $\exists y_i$가 $G_i$의 입력 변수를 묶어 버립니다. 값을 $x_{n+1}$에 바로 두지 않고 $z$를 거치는 것도 같은 까닭입니다. $n + 1 \le k + 1$이면 $x_{n+1}$은 $A_f$에서 옮겨 가는 변수 $x_1, \dots, x_{k+1}$ 가운데 하나여서 $A_f\langle \dots := \dots, x_{n+1} \rangle$은 한 점 꼴의 조건을 어깁니다.
:::

:::check[(4)의 증명에서 $g$가 정칙이라는 가정은 어디에 쓰이는가?]
$f = \operatorname{Mn}(g)$가 $k$자리 함수라는 것(그래야 $f$를 표현한다는 말이 뜻을 가집니다)과, 모든 $\vec{n}$에서 값 $m = f(\vec{n})$이 있고 $j < m$에서 $g(\vec{n}, j) \ne 0$이라는 것에 쓰입니다. 또 표현가능성은 함수에 대해서만 정의되므로 $A_g$가 $g$를 표현한다는 가정에 $g$가 전역이라는 것이 이미 들어 있습니다.
:::
