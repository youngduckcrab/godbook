---
title: 로서의 정리
title_en: Rosser's Theorem
aliases: [로서 문장, 로서의 트릭, 제1 불완전성 정리 (로서 판), Rosser sentence, Rosser's trick, Gödel–Rosser theorem]
kind: theorem
field: logic-foundations
msc: ["03F40", "03F30"]
level: undergrad
summary: 로빈슨 산술 𝖰 를 품는 결정가능한 산술의 문장 집합 Γ 에서 "나의 도출이 있다면 그보다 짧은 나의 반박이 있다"를 말하는 로서 문장 R_Γ 를 대각화 보조정리로 만든다. Γ 가 무모순이기만 하면 Γ 는 R_Γ 도 ¬R_Γ 도 도출하지 않고, 그래서 모든 문장을 가르지 않는다. 괴델의 제1 불완전성 정리의 ω-무모순 가정을 무모순으로 줄인 것이다.
requires: [diagonal-lemma, godel-first-incompleteness-theorem, axiomatizable-theory, complete-axiomatizable-theory-is-decidable, derivations-are-primitive-recursive, recursive-functions-are-representable-in-q, representable-function-and-relation, basic-facts-provable-in-q, robinson-arithmetic, nonstandard-model-of-arithmetic, structure-for-a-language, godel-numbering-of-strings, codes-of-terms-and-formulas-are-primitive-recursive, decidable-set-and-relation, substitution-of-closed-terms, free-variables-and-sentences, term-and-first-order-formula, derivability-first-order, satisfaction-depends-on-free-variables, substitution-lemma]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Incompleteness and Provability 장, Rosser's Theorem 절, Theorem rosser 와 그 증명, 연습문제, content/incompleteness/incompleteness-provability/rosser-thm.tex:13–134"
    checked: original
    note: "출처의 정리는 'Let T be any consistent, axiomatizable theory extending Q. Then T is not complete.'(21–22행)이고, 이 항목의 (4)이다. 이 강의는 '완전하다' 대신 '모든 문장을 가른다'를 쓰고, 출처의 이론 T 대신 결정가능한 문장 집합 Γ 를 쓴다. 출처는 not(x) 를 논리식의 부호에서 그 부정의 부호를 내는 원시 재귀 함수로 두고 Refut_T(x, y) 가 Prf_T(x, not(y)) 와 같다고 하며(31–34행), RProv_T(y) 를 ∃x(Prf_T(x, y) ∧ ∀z(z < x → ¬Refut_T(z, y))) 로 정한다(37–41행). 이 항목은 not 대신 complete-axiomatizable-theory-is-decidable 의 (3)에 적힌 conc(7, a) 를 쓰고, 증명 관계와 반박 관계를 문장의 괴델 수가 앞 자리인 W_Γ 와 U_Γ 로 표현하며, ¬Refut 의 둘째 자리에 x₃ 를 넣는 일을 한 점 꼴로 적는다. 출처는 RProv_T(y) 를 'there is a proof of y in T, and there is no shorter refutation of y' 로 읽는다(42–43행). (2)는 출처 증명의 첫 부분(66–83행), (3)은 둘째 부분(85–121행)이고, 출처는 둘째 부분을 'We argue informally using logic'(105행)이라 하며 도출을 적지 않는다. 이 항목은 그 부분을 매개 상수로 하는 ∃E 와 같음 규칙으로 적었다. 출처는 첫 부분에서 lem:less-nsucc 로 ∀z(z < n̄ → ¬Refut_T(z, ⌜R_T⌝)) 를 얻고(72–74행), 둘째 부분에서 lem:less-nsucc 로 ¬(x < n̄) 을, lem:trichotomy 로 n̄ < x 를 얻는다(110–113행). lem:less-nsucc 는 n + 1 꼴의 숫자항에 대한 보조정리(minimization-representable.tex:98–104)이므로 n = 0 인 경우는 lem:less-zero(같은 파일 71–73행)를 써야 하는데, 출처는 이 경우를 따로 말하지 않는다. 이 항목은 첫 부분에 basic-facts-provable-in-q 의 (9)(i)을, 둘째 부분에 (7)의 마지막 문장을 쓰며, 두 진술은 n = 0 을 포함한다. (5)의 '무모순이면 R_Γ 는 𝔑 에서 참이다'는 출처가 'Assuming T is consistent, RProv_T(y) is true of the same numbers as Prov_T(y)'(43–45행)라고 적는 것을 R_Γ 의 참으로 진술한 것이다. 출처는 모순인 이론에서는 도출되지만 Rosser provable 이 아닌 문장이 있다고 적는다(47–54행). 출처의 연습문제(124–134행)는 무모순이고 공리화 가능한 𝖰 의 확장에서 도출되는 문장과 반박되는 문장의 괴델 수의 집합이 computably inseparable 임을 보이라는 것이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(로서 정리의 n = 0 경우를 출처와 대조, 참인 산술의 두 따름을 괴델 (4)(5)에서 따라감)"
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이며, $L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이다. 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{Prf}_\Gamma$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이며, 결정가능한 문장 집합, $2$자리 관계 $W_\Gamma$, "모든 문장을 가른다"는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다. $\operatorname{conc}(7, a)$와 등식 $\operatorname{conc}(7, \ulcorner A \urcorner) = \ulcorner \neg A \urcorner$은 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (3)의 것이다. 대각화 보조정리의 $D$, $E$, $A$는 [[diagonal-lemma|대각화 보조정리]]의 것이고, $P_\Gamma$와 $D$를 잡는 방식은 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 것이다. $\mathsf{Q}$에서의 표현과 한 점 꼴 $E\langle \vec{v} := \vec{r} \rangle$은 [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]의 것이고, $\vdash_{L_A}$와 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이며, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 아래에서 $\vdash$는 $\vdash_{L_A}$이다.

**로서 문장.** $\Gamma$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$라 하자. $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{Prf}_\Gamma(d, \operatorname{conc}(7, a))$인 $\langle a, d \rangle$ 전체인 $2$자리 관계를 $U_\Gamma$로 쓴다. $W_\Gamma$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $P_\Gamma$, $U_\Gamma$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $N_\Gamma$, $\operatorname{dg}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $D$를 하나씩 잡고
$$
\begin{aligned}
\operatorname{RProv}_\Gamma = {}&\exists x_2\, \bigl(P_\Gamma \land \forall x_3\, ( \\
&\qquad x_3 \mathrel{\dot{<}} x_2 \to {} \\
&\qquad (\neg N_\Gamma)\langle x_2 := x_3 \rangle)\bigr)
\end{aligned}
$$
로 둔다. 대각화 보조정리를 이 $D$와 $B = \neg \operatorname{RProv}_\Gamma$에 써서 얻는 문장 $A$를 $R_\Gamma$로 쓰고, $r = \ulcorner R_\Gamma \urcorner$로 둔다.

다음이 성립한다. 모두 $P_\Gamma$, $N_\Gamma$, $D$를 어떻게 잡아도 성립한다.

1. (반박 관계와 자기 지시) $U_\Gamma$는 재귀 관계이고, $L_A$-문장 $A$와 수 $d$에서 $U_\Gamma(\ulcorner A \urcorner, d)$인 것은 정확히 $\operatorname{Prf}_\Gamma(d, \ulcorner \neg A \urcorner)$일 때이다. 또 $\operatorname{FV}(\operatorname{RProv}_\Gamma) \subseteq \{x_1\}$이고, $R_\Gamma$는 $L_A$-문장이며
   $$
   \Gamma \vdash R_\Gamma \leftrightarrow \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)
   $$
   이다.
2. (도출되지 않는다) $\Gamma$가 무모순이면 $\Gamma \nvdash R_\Gamma$이다.
3. (부정도 도출되지 않는다) $\Gamma$가 무모순이면 $\Gamma \nvdash \neg R_\Gamma$이다.
4. (로서의 정리) $\Gamma$가 무모순이면 $\Gamma$는 $R_\Gamma$도 $\neg R_\Gamma$도 도출하지 않고, 따라서 모든 문장을 가르지 않는다. 같은 말로, $\mathsf{Q}$를 품는 결정가능한 $L_A$-문장의 집합이 모든 문장을 가르면 그 집합은 모순인 집합이다.
5. (참) $\Gamma$가 무모순이면 $\mathfrak{N} \models R_\Gamma$이다.
:::

:::english
Let $\Gamma \supseteq \mathsf{Q}$ be a decidable set of $L_A$-sentences, let $U_\Gamma(a, d)$ hold when $a$ is the Gödel number of an $L_A$-sentence and $d$ codes a derivation of its negation from $\Gamma$, and take formulas $P_\Gamma$, $N_\Gamma$, $D$ representing $W_\Gamma$, $U_\Gamma$, $\operatorname{dg}$. Put $\operatorname{RProv}_\Gamma = \exists x_2\, (P_\Gamma \land \forall x_3\, (x_3 < x_2 \to (\neg N_\Gamma)\langle x_2 := x_3 \rangle))$ and let $R_\Gamma$ be the sentence of the diagonal lemma for $\neg \operatorname{RProv}_\Gamma$, with $r = \ulcorner R_\Gamma \urcorner$. (1) $U_\Gamma$ is recursive and $\Gamma \vdash R_\Gamma \leftrightarrow \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$. (2), (3) If $\Gamma$ is consistent, it derives neither $R_\Gamma$ nor $\neg R_\Gamma$. (4) Hence a consistent such $\Gamma$ does not decide every sentence (Rosser's theorem). (5) If $\Gamma$ is consistent, $R_\Gamma$ is true in $\mathfrak{N}$.
:::

## 직관

$\operatorname{RProv}_\Gamma(\underline{a}/x_1)$은 "괴델 수가 $a$인 문장의 $\Gamma$에서의 도출이 있고, 그 도출의 부호보다 작은 부호를 가진 그 문장의 반박(부정의 도출)은 없다"를 말합니다. 대각화 보조정리로 만든 $R_\Gamma$는 $\Gamma$ 안에서 "그런 도출은 없다", 곧 "나의 도출이 있다면 그보다 작은 부호의 나의 반박이 있다"와 동치입니다.

괴델의 제1 불완전성 정리에서 $\neg G_\Gamma$가 도출되지 않는다는 것을 보일 때는 "도출이 있다"는 존재 문장이 $\Gamma$에서 도출되는데 수 하나하나에서는 "이 수는 도출의 부호가 아니다"가 도출되는 상황을 막아야 했고, 그래서 ω-무모순이 필요했습니다. 로서 문장에서는 $\Gamma$가 $\neg R_\Gamma$를 도출한다고 하면 그 반박의 부호 $n$이 실제로 있습니다. 그러면 $\Gamma$ 안에서 "$R_\Gamma$의 도출의 부호 $x$가 있다면, $x$는 $0, 1, \dots, n$ 가운데 어느 것도 아니므로(그 수들은 실제로 $R_\Gamma$의 도출의 부호가 아니므로) $n < x$이고, $n$이 $x$보다 작은 반박이다"라고 논증할 수 있습니다. 이 논증은 유한 개의 수 $0, \dots, n$만 다루므로 ω-무모순이 아니라 무모순으로 충분합니다.

## 증명

:::idea
$\Gamma \vdash R_\Gamma$이면 그 도출의 부호 $n$과, 무모순성 때문에 $n$보다 작은 반박이 없다는 것으로 $\operatorname{RProv}_\Gamma(\underline{r}/x_1)$이 도출된다. $\Gamma \vdash \neg R_\Gamma$이면 그 반박의 부호 $n$으로, $\operatorname{RProv}_\Gamma$의 증인 $x$는 $n$보다 커야 한다는 것을 $\mathsf{Q}$ 안에서 보여 $\neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이 도출된다. 두 경우 모두 대각화 보조정리의 동치로 모순이 된다.
:::

:::proof
아래에서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]을 "도출"로, [[representable-function-and-relation|𝖰 에서 표현가능한 함수와 관계]]를 "표현"으로, [[substitution-of-closed-terms|닫힌 항의 대입]]을 "대입"으로, [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]을 "기초"로 줄여 쓰고 그 번호를 그대로 쓴다.

**(1)** $L_A$-문장 $A$에서 $\neg A$는 $L_A$-문장이고 $\operatorname{conc}(7, \ulcorner A \urcorner) = \ulcorner \neg A \urcorner$이므로, $U_\Gamma$의 정의에서 $U_\Gamma(\ulcorner A \urcorner, d)$인 것은 정확히 $\operatorname{Prf}_\Gamma(d, \ulcorner \neg A \urcorner)$일 때이다. $U_\Gamma$가 재귀 관계라는 것은 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 (3)의 증명과 같다. $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (7), (8)에 의해 원시 재귀이고, [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)와 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 (6)(iv), (7)에 의해 $\operatorname{Prf}_\Gamma$는 재귀 관계이며, $\langle a, d \rangle$에서의 값이 $d$인 함수와 $\operatorname{conc}(7, a)$인 함수는 원시 재귀이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (3)에 의해 $U_\Gamma$는 재귀 관계이다. 그래서 $W_\Gamma$(결정가능한 공리 집합과 정리 전체의 (5))와 함께 [[recursive-functions-are-representable-in-q|재귀 함수는 𝖰 에서 표현가능하다]]의 (2)에 의해 $P_\Gamma$와 $N_\Gamma$가 있다. $D$가 있다는 것은 [[diagonal-lemma|대각화 보조정리]]의 진술 머리말에 있다.

관계의 표현의 정의에 의해 $\operatorname{FV}(P_\Gamma)$와 $\operatorname{FV}(N_\Gamma)$는 $\{x_1, x_2\}$의 부분집합이다. 표현 (5)(ii)에 의해 $\operatorname{FV}((\neg N_\Gamma)\langle x_2 := x_3 \rangle) \subseteq \{x_3\} \cup \{x_1\}$이므로 $\forall x_3$ 아래의 논리식 전체의 자유변수는 $\{x_1, x_2\}$의 부분집합이고, $\operatorname{FV}(\operatorname{RProv}_\Gamma) \subseteq \{x_1\}$이다. 대각화 보조정리의 (1)에 의해 $R_\Gamma$는 $L_A$-문장이고, 그 (3)과 대입의 정의 $(\neg C)(t/x) = \neg\, C(t/x)$에 의해 $\Gamma \vdash R_\Gamma \leftrightarrow \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이며, $\Gamma \vdash R_\Gamma$인 것은 정확히 $\Gamma \vdash \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$일 때이다.

**꼴.** $C = P_\Gamma(\underline{r}/x_1)$, $M = \neg\, N_\Gamma(\underline{r}/x_1)$로 쓴다. 표현 (1)(i)에 의해 $\operatorname{FV}(C)$와 $\operatorname{FV}(M)$은 $\{x_2\}$의 부분집합이고, 수 $d$에서 $C(\underline{d}/x_2) = P_\Gamma(\underline{r}, \underline{d})$, $M(\underline{d}/x_2) = \neg\, N_\Gamma(\underline{r}, \underline{d})$이다. 대입의 정의에 의해 $\forall x_3$, $\to$, $\land$, $\exists x_2$를 지나 대입이 들어가고, 원자 논리식 $x_3 \mathrel{\dot{<}} x_2$에는 $x_1$이 없으며, 표현 (5)(iii)($z = x_1$, $s = \underline{r}$)에 의해 $((\neg N_\Gamma)\langle x_2 := x_3 \rangle)(\underline{r}/x_1) = M\langle x_2 := x_3 \rangle$이다. 그래서
$$
\begin{aligned}
&\operatorname{RProv}_\Gamma(\underline{r}/x_1) = \exists x_2\, F, \\
&F = \bigl(C \land \forall x_3\, (x_3 \mathrel{\dot{<}} x_2 \\
&\qquad \to M\langle x_2 := x_3 \rangle)\bigr)
\end{aligned}
$$
이다. $M\langle x_2 := x_3 \rangle = \forall x_2\, (x_2 \doteq x_3 \to M)$에서 $x_2$는 묶여 있으므로, 닫힌 $L_A(\mathfrak{a})$-항 $t$에서
$$
\begin{aligned}
F(t/x_2) = \bigl(&C(t/x_2) \land \forall x_3\, (x_3 \mathrel{\dot{<}} t \\
&\to M\langle x_2 := x_3 \rangle)\bigr)
\end{aligned}
$$
이다. 표현 (5)(ii)에 의해 $\operatorname{FV}(M\langle x_2 := x_3 \rangle) \subseteq \{x_3\}$이고, 닫힌 $L_A(\mathfrak{a})$-항 $u$에서 표현 (5)(iii)($z = x_3$, $s = u$)에 의해 $(M\langle x_2 := x_3 \rangle)(u/x_3) = M\langle x_2 := u \rangle$이며, 표현 (5)(iv)에 의해 $L_A(\mathfrak{a})$-문장의 집합 $\Theta$에서 $\Theta \vdash M\langle x_2 := u \rangle$인 것은 정확히 $\Theta \vdash M(u/x_2)$일 때이다.

**도출과 표현.** 수 $d$에서 다음이 성립한다. $R_\Gamma$와 $\neg R_\Gamma$는 $L_A$-문장이므로 $r \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이다.

- $\operatorname{Prf}_\Gamma(d, r)$이면 $W_\Gamma(r, d)$이므로 $\mathsf{Q} \vdash C(\underline{d}/x_2)$이고, 아니면 $\mathsf{Q} \vdash \neg\, C(\underline{d}/x_2)$이다.
- $\operatorname{Prf}_\Gamma(d, \ulcorner \neg R_\Gamma \urcorner)$이면 (1)에 의해 $U_\Gamma(r, d)$이므로 $\mathsf{Q} \vdash N_\Gamma(\underline{r}, \underline{d})$이고, 아니면 $\mathsf{Q} \vdash M(\underline{d}/x_2)$이다.

각각 관계의 표현의 정의와 $W_\Gamma$, $U_\Gamma$의 정의에서 나온다. 또 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 (7)에 의해 $\Gamma \vdash R_\Gamma$인 것은 정확히 $\operatorname{Prf}_\Gamma(d, r)$인 $d$가 있을 때이고, $\Gamma \vdash \neg R_\Gamma$도 같다.

**(2)** $\Gamma$가 무모순이고 $\Gamma \vdash R_\Gamma$라 하자. $\operatorname{Prf}_\Gamma(n, r)$인 수 $n$을 잡으면 $\mathsf{Q} \vdash C(\underline{n}/x_2)$이다. $\Gamma$가 $\neg R_\Gamma$도 도출하면 도출 (7)(iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이므로 $\Gamma \nvdash \neg R_\Gamma$이고, 그래서 모든 수 $k$에서 $\operatorname{Prf}_\Gamma(k, \ulcorner \neg R_\Gamma \urcorner)$가 아니며 $\mathsf{Q} \vdash M(\underline{k}/x_2)$이다. 꼴 문단에 의해 $\mathsf{Q} \vdash (M\langle x_2 := x_3 \rangle)(\underline{k}/x_3)$이다. 이것이 $0 \le k < n$인 모든 $k$에서 성립하므로 기초 (9)(i)($v = x_3$, 논리식 $M\langle x_2 := x_3 \rangle$, $\Gamma = \mathsf{Q}$)에 의해
$$
\mathsf{Q} \vdash \forall x_3\, (x_3 \mathrel{\dot{<}} \underline{n} \to M\langle x_2 := x_3 \rangle)
$$
이다($n = 0$일 때도 기초 (9)(i)에 의해 그렇다). 도출 (7)(i)에 의해 $\mathsf{Q} \vdash F(\underline{n}/x_2)$이고, 도출 (7)(vii)의 첫 문장에 의해 $\mathsf{Q} \vdash \exists x_2\, F$, 곧 $\mathsf{Q} \vdash \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이며, 도출 (3)에 의해 $\Gamma$도 이것을 도출한다. 한편 (1)의 증명의 둘째 문단의 마지막 문장에 의해 $\Gamma \vdash \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이므로 도출 (7)(iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이 되어 가정과 어긋난다.

**(3)** $\Gamma$가 무모순이고 $\Gamma \vdash \neg R_\Gamma$라 하자. $\operatorname{Prf}_\Gamma(n, \ulcorner \neg R_\Gamma \urcorner)$인 수 $n$을 잡으면 $\mathsf{Q} \vdash N_\Gamma(\underline{r}, \underline{n})$이다. 또 (2)에 의해 $\Gamma \nvdash R_\Gamma$이므로 모든 수 $k$에서 $\operatorname{Prf}_\Gamma(k, r)$가 아니고 $\mathsf{Q} \vdash \neg\, C(\underline{k}/x_2)$이다.

$\mathsf{Q} \vdash \neg \exists x_2\, F$를 보인다. 매개 상수 $\mathfrak{b} = \mathfrak{a}_1$을 잡고 $\Theta = \mathsf{Q} \cup \{F(\mathfrak{b}/x_2)\}$로 둔다. 이것은 $\mathsf{Q}$를 품는 $L_A(\mathfrak{a})$-문장의 집합이다. 도출 (2)와 (7)(i)에 의해 $\Theta \vdash C(\mathfrak{b}/x_2)$이고 $\Theta \vdash \forall x_3\, (x_3 \mathrel{\dot{<}} \mathfrak{b} \to M\langle x_2 := x_3 \rangle)$이다.

- $0 \le k \le n$인 정수 $k$에서 $\Theta \vdash \neg\, \mathfrak{b} \doteq \underline{k}$이다. 실제로 $\Theta \cup \{\mathfrak{b} \doteq \underline{k}\}$는 도출 (2)와 (7)(viii)의 둘째 문장($E = C$, $t_1 = \mathfrak{b}$, $t_2 = \underline{k}$)에 의해 $C(\underline{k}/x_2)$를 도출하고, 도출 (3)에 의해 $\neg\, C(\underline{k}/x_2)$도 도출하므로 도출 (7)(iv)의 둘째 문장에 의해 $\bot$을 도출한다. 도출 (7)(iv)의 첫 문장에 의해 $\Theta \vdash \neg\, \mathfrak{b} \doteq \underline{k}$이다.
- 기초 (7)의 마지막 문장($\Gamma = \Theta$, $t = \mathfrak{b}$)에 의해 $\Theta \vdash \underline{n} \mathrel{\dot{<}} \mathfrak{b}$이다.
- 도출 (7)(vi)의 둘째 문장($E = (x_3 \mathrel{\dot{<}} \mathfrak{b} \to M\langle x_2 := x_3 \rangle)$, $t = \underline{n}$)과 꼴 문단에 의해 $\Theta \vdash (\underline{n} \mathrel{\dot{<}} \mathfrak{b} \to M\langle x_2 := \underline{n} \rangle)$이고, 도출 (7)(iii)에 의해 $\Theta \vdash M\langle x_2 := \underline{n} \rangle$이며, 꼴 문단에 의해 $\Theta \vdash M(\underline{n}/x_2)$, 곧 $\Theta \vdash \neg\, N_\Gamma(\underline{r}, \underline{n})$이다.

$\Theta$는 $N_\Gamma(\underline{r}, \underline{n})$도 도출하므로 도출 (7)(iv)의 둘째 문장에 의해 $\Theta \vdash \bot$이다. 도출 (2)에 의해 $\{\exists x_2\, F\} \vdash \exists x_2\, F$이고, $\mathfrak{b}$는 $\mathsf{Q}$에도, $L_A$-논리식 $F$에도, $\bot$에도 나오지 않으므로 도출 (7)(vii)의 둘째 문장에 의해 $\mathsf{Q} \cup \{\exists x_2\, F\} \vdash \bot$이다. 도출 (7)(iv)의 첫 문장에 의해 $\mathsf{Q} \vdash \neg \exists x_2\, F$, 곧 $\mathsf{Q} \vdash \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이다.

도출 (3)에 의해 $\Gamma \vdash \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이고, (1)의 증명의 둘째 문단의 마지막 문장에 의해 $\Gamma \vdash R_\Gamma$이다. $\Gamma \vdash \neg R_\Gamma$와 함께 도출 (7)(iv)의 둘째 문장에 의해 $\Gamma \vdash \bot$이 되어 가정과 어긋난다.

**(4)** 앞 문장은 (2)와 (3)이고, $R_\Gamma$는 $L_A$-문장이므로 $\Gamma$는 모든 문장을 가르지 않는다. 뒤 문장은 앞 문장의 대우이다.

**(5)** $\Gamma$가 무모순이라 하자. (2)에 의해 모든 수 $d$에서 $\mathsf{Q} \vdash \neg\, C(\underline{d}/x_2)$이고, [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\mathfrak{N} \not\models C(\underline{d}/x_2)$이며, $F(\underline{d}/x_2)$는 $L_A$-문장이므로 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)(iii)에 의해 $\mathfrak{N} \not\models F(\underline{d}/x_2)$이다. $\mathfrak{N} \models \exists x_2\, F$였다면 그 (5)(iii)에 의해 어떤 $m \in \mathbb{Z}_{\ge 0}$과 할당 $s$에서 $\mathfrak{N} \models F[s[m/x_2]]$이고, [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)의 $\underline{m}^{\mathfrak{N}} = m$과 [[substitution-lemma|대입 보조정리]]의 (3)에 의해 $\mathfrak{N} \models F(\underline{m}/x_2)$이어서 어긋난다. 그래서 $\mathfrak{N} \not\models \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이고, 만족은 자유변수의 값으로 정해진다의 (4)(ii)에 의해 $\mathfrak{N} \models \neg \operatorname{RProv}_\Gamma(\underline{r}/x_1)$이다. 대각화 보조정리의 (4)에 의해 $\mathfrak{N} \models R_\Gamma$이다.
:::

## 예시와 반례

:::example[무모순이지만 ω-무모순이 아닌 집합에도 쓰인다]
[[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 반례 '𝖰 ∪ {¬G_𝖰} 는 무모순이지만 ω-무모순이 아니다'의 집합 $\Delta = \mathsf{Q} \cup \{\neg G_{\mathsf{Q}}\}$를 봅시다. $\Delta$는 아홉 개의 문장의 집합이므로 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)에 의해 결정가능하고, $\mathsf{Q} \subseteq \Delta \subseteq \mathrm{Sent}_{L_A}$이며 무모순입니다. 괴델의 제1 불완전성 정리의 (3)과 (4)는 ω-무모순을 가정하므로 $\Delta$에 쓸 수 없지만, 이 항목의 (4)는 쓸 수 있습니다. 그래서 $\Delta$도 모든 문장을 가르지 않고, $R_\Delta$와 $\neg R_\Delta$가 둘 다 $\Delta$에서 도출되지 않습니다. (5)에 의해 $R_\Delta$는 $\mathfrak{N}$에서 참입니다.
:::

:::counterexample[무모순 가정을 빼면 (4)의 결론이 거짓이 되는 집합]
$\Gamma = \mathsf{Q} \cup \{\bot\}$은 유한집합이므로 결정가능하고 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$입니다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)(v)의 첫 문장에 의해 $\Gamma$는 모든 $L_A$-문장을 도출하므로 모든 문장을 가르고, 특히 $R_\Gamma$와 $\neg R_\Gamma$를 둘 다 도출합니다. 그래서 (2), (3), (4)에서 무모순 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $R_\Gamma$의 도출의 부호가 $n = 0$이면 어떻게 되는가?]
$0 \le k < 0$인 $k$가 없으므로 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (9)(i)에 의해 $\mathsf{Q} \vdash \forall x_3\, (x_3 \mathrel{\dot{<}} \underline{0} \to M\langle x_2 := x_3 \rangle)$가 아무 가정 없이 성립합니다. 그래서 증명은 그대로 이어집니다. 증명은 $0$이 실제로 도출의 부호가 될 수 있는지를 따지지 않습니다.
:::

:::check[(3)의 증명은 무모순 가정을 어디에 쓰는가?]
(2)를 거쳐 "$R_\Gamma$의 도출은 없다"를 얻고, 그래서 모든 $k$에서 $\mathsf{Q} \vdash \neg\, C(\underline{k}/x_2)$를 얻는 곳입니다. 이 사실은 $k = 0, 1, \dots, n$의 유한 개에만 쓰여 $\Theta \vdash \underline{n} \mathrel{\dot{<}} \mathfrak{b}$를 줍니다. 괴델의 제1 불완전성 정리의 (3)은 같은 사실을 모든 $k$에 한꺼번에 써야 해서 ω-무모순이 필요했습니다.
:::
