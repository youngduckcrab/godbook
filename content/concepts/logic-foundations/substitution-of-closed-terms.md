---
title: 닫힌 항의 대입
title_en: Substitution of Closed Terms
aliases: [대입, 항의 대입, 매개 상수의 대입, A(t/x), substitution, substitution of a closed term, instance]
kind: definition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 닫힌 항 t 와 변수 x 에 대해, 항에서는 x 를 t 로 바꾸고 논리식에서는 자유롭게 나오는 x 에만 t 를 넣는 기호열 A(t/x)를 재귀로 정의한다. 결과는 같은 어휘의 논리식이고 연결사와 양화사의 개수가 같으며, 자유변수의 집합은 FV(A) − {x} 이고, x 가 자유변수가 아니면 A 가 그대로 남는다.
requires: [recursion-on-terms-and-formulas, free-variables-and-sentences, term-and-first-order-formula, unique-readability-of-first-order-formulas, first-order-language, string-of-symbols, recursion-theorem, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "Substitution 절, Definition Substitution in a term, Definition free for, 예, Definition Substitution in a formula, 설명과 표기 관례, content/first-order-logic/syntax-and-semantics/substitution.tex:13–124; 도입부의 Substitution 절, content/first-order-logic/introduction/substitution.tex:13–45; 표기 매크로 \\Subst, open-logic-config.sty:327–333; 람다 계산의 Substitution 절, Theorem notinfv 와 Theorem infv, content/lambda-calculus/syntax/substitution.tex:63–98"
    checked: original
    note: "출처의 Definition Substitution in a term(substitution.tex:13–27)은 상수, x 가 아닌 변수, x, f(t_1, …, t_n)의 네 경우로 항 s 에 t 를 대입한 s[t/x]를 정의하고, 이 항목의 항의 대입은 그것을 t 가 닫힌 항인 경우로 좁힌 것이다. 출처는 아무 항 t 나 대입하고, 그 대신 Definition free for(29–33행)로 'x 의 자유로운 나타남이 t 의 변수를 묶는 양화사의 범위에 있지 않다'는 조건을 두며, Definition Substitution in a formula(45–94행)는 t 가 x 에 대해 free for 일 때만 A[t/x]를 정의한다. 이 항목은 닫힌 항만 대입하므로 그 조건을 두지 않는다(닫힌 항에는 변수가 없다). 출처의 논리식의 경우들(⊥, ⊤, 원자 논리식, =, ¬, ∧, ∨, →, ↔, ∀y B, ∃y B)은 이 항목의 등식과 같고(⊤ 와 ↔ 는 이 사이트에서 줄임말이므로 그 두 경우는 ¬, ∧, → 의 경우에서 나온다), 양화의 경우 'y 가 x 가 아니면 ∀y B[t/x], 그렇지 않으면 A 그대로'(82–92행)도 같다. 96–98행은 x 가 A 에 전혀 나오지 않으면 A[t/x]는 A 라고 적고, 이 항목의 (4)는 x 가 A 의 자유변수가 아닌 경우로 넓힌 것이다. 100–113행의 설명은 A = ∃y x < y 에 y 를 대입하면 ∃y y < y 가 되어 y 가 '사로잡힌다'고 적는데, 반례 '닫히지 않은 항을 대입하면'은 같은 예를 이 사이트의 기호로 쓴 것이다. 116–124행은 A(x), A(t)라는 줄임 표기를 두는데, 이 항목은 그 표기를 쓰지 않는다. 도입부의 Substitution 절(introduction/substitution.tex:30–33)은 A 의 모든 x 를 t 로 바꿀 수는 없다고 적고, 반례 '양화사 뒤의 변수까지 바꾸면'은 그 한 경우이다. 람다 계산 부분의 두 정리(content/lambda-calculus/syntax/substitution.tex:63–66, 95–98)는 람다 항에 대해 'x ∉ FV(M) 이면 FV(M[N/x]) = FV(M)', 'x ∈ FV(M) 이면 FV(M[N/x]) = (FV(M) − {x}) ∪ FV(N)'을 진술하고, N 에 자유변수가 없으면 이 항목의 (3)과 같은 꼴이다. 출처의 표기 매크로 \\Subst 는 A[t/x]를 찍는다(open-logic-config.sty:327–333). 이 항목은 A(t/x)로 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 변수, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, $M$-항, 닫힌 $M$-항, $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, $\operatorname{cat}$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 재귀로 정의한 함수와 연결사와 양화사의 개수 $\operatorname{cq}$는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 것이고, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. "나온다"는 [[string-of-symbols|기호열]]의 것이다. 아래에서 $M$은 어휘, $t$는 닫힌 $M$-항, $x$는 변수이고, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다.

**항에 대입하기.** [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (2)를 $Y = \Sigma^*$, 변수 $y$에서 "$y = x$이면 $t$, 아니면 $\langle y \rangle$"인 함수 $v$, $H_f(w) = \langle f \rangle \frown \operatorname{cat}(w)$에 써서 얻는 함수 $\mathrm{Trm}_M \to \Sigma^*$의 $s$에서의 값을 $s(t/x)$로 쓴다. 곧 $y \ne x$인 변수 $y$와 $M$의 항 기호 $f$, $M$-항 $s_1, \dots, s_k$ ($k = \operatorname{ar}(f)$)에서
$$
\begin{gathered}
\langle x \rangle(t/x) = t, \qquad \langle y \rangle(t/x) = \langle y \rangle, \\
(f s_1 \dots s_k)(t/x) \\
= f\, s_1(t/x) \dots s_k(t/x)
\end{gathered}
$$
이다.

**논리식에 대입하기.** 원자 $M$-논리식에서의 값 $h$를 $h(\bot) = \bot$,
$$
\begin{gathered}
h(R s_1 \dots s_k) = R\, s_1(t/x) \dots s_k(t/x), \\
h({\doteq}\, s_1 s_2) = {\doteq}\, s_1(t/x)\, s_2(t/x)
\end{gathered}
$$
로 정한다([[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)(ii)에 의해 원자 논리식마다 $R$과 $s_1, \dots, s_k$, 또는 $s_1$, $s_2$가 하나로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $h : \mathrm{At}_M \to \Sigma^*$가 정해진다). 항과 1차 논리식 위의 재귀의 (3)을 $Y = \Sigma^*$, 이 $h$와
$$
\begin{gathered}
G_\neg(B, w) = \langle \neg \rangle \frown w, \\
G_\ast((B, w), (C, w')) \\
= \langle \ast \rangle \frown w \frown w', \\
G_Q(y, (B, w)) = \langle Q, y \rangle \frown w \\
(y \ne x), \\
G_Q(x, (B, w)) = \langle Q, x \rangle \frown B
\end{gathered}
$$
에 써서 얻는 함수 $\mathrm{Frm}_M \to \Sigma^*$의 $A$에서의 값을 $A(t/x)$로 쓰고, $A$의 $x$에 $t$를 **대입한 것**(the result of substituting $t$ for $x$)이라 한다. 곧 $M$-논리식 $A$, $B$와 $y \ne x$인 변수 $y$에서
$$
\begin{gathered}
\bot(t/x) = \bot, \\
(\neg A)(t/x) = \neg\, A(t/x), \\
(A \ast B)(t/x) = (A(t/x) \ast B(t/x)), \\
(Q y A)(t/x) = Q y\, A(t/x), \\
(Q x A)(t/x) = Q x A
\end{gathered}
$$
이고, 원자 논리식에서는 그 안의 항마다 대입한다. 매개 상수 $\mathfrak{a}$에서 $\langle \mathfrak{a} \rangle$은 닫힌 $L(\mathfrak{a})$-항이므로([[term-and-first-order-formula|항과 1차 논리식]]의 (5)), $L(\mathfrak{a})$-논리식 $A$에 대해 $A(\langle \mathfrak{a} \rangle/x)$가 정해지고 이것을 $A(\mathfrak{a}/x)$로 쓴다. $L$-논리식은 $L(\mathfrak{a})$-논리식이므로 $L$-논리식에도 쓸 수 있다.

다음이 성립한다. 아래에서 $s$는 $M$-항, $A$는 $M$-논리식이다.

1. (항) $s(t/x)$는 $M$-항이고 $\operatorname{FV}(s(t/x)) = \operatorname{FV}(s) - \{x\}$이다. $x \notin \operatorname{FV}(s)$이면 $s(t/x) = s$이고, 특히 닫힌 항 $s$에서 $s(t/x) = s$이다. $s(t/x)$가 닫힌 항인 것은 정확히 $\operatorname{FV}(s) \subseteq \{x\}$일 때이다.
2. (논리식) $A(t/x)$는 $M$-논리식이고 $\operatorname{cq}(A(t/x)) = \operatorname{cq}(A)$이다. $A$가 원자 논리식이면 $A(t/x)$도 원자 논리식이다.
3. (자유변수) $\operatorname{FV}(A(t/x)) = \operatorname{FV}(A) - \{x\}$이다. 그래서 $\operatorname{FV}(A) \subseteq \{x\}$이면 $A(t/x)$는 $M$-문장이다. 특히 $\forall x A$나 $\exists x A$가 $M$-문장이면 $A(t/x)$는 $M$-문장이다.
4. (아무것도 바꾸지 않는 대입) $x \notin \operatorname{FV}(A)$이면 $A(t/x) = A$이다. 특히 $A$가 문장이면 $A(t/x) = A$이다.
5. (나오는 기호) $s(t/x)$나 $A(t/x)$에 나오는 기호는 각각 $s$나 $A$에 나오거나 $t$에 나온다. $x \in \operatorname{FV}(s)$이면 $t$에 나오는 기호는 모두 $s(t/x)$에 나오고, $x \in \operatorname{FV}(A)$이면 $t$에 나오는 기호는 모두 $A(t/x)$에 나온다. 그래서 매개 상수 $\mathfrak{a}$가 $L(\mathfrak{a})$-논리식 $A$에 나오지 않으면, $\mathfrak{a}$가 $A(\mathfrak{a}/x)$에 나오는 것은 정확히 $x \in \operatorname{FV}(A)$일 때이다.
6. (어휘와 무관) $M \subseteq M'$이면 $t$는 닫힌 $M'$-항이고, $s$와 $A$를 $M'$-항과 $M'$-논리식으로 보아 정한 $s(t/x)$, $A(t/x)$는 위에서 정한 것과 같다.
:::

:::english
Let $t$ be a closed $M$-term and $x$ a variable. For $M$-terms, $s(t/x)$ is defined by recursion on terms: $\langle x \rangle(t/x) = t$, $\langle y \rangle(t/x) = \langle y \rangle$ for $y \ne x$, and $(f s_1 \dots s_k)(t/x) = f\, s_1(t/x) \dots s_k(t/x)$. For $M$-formulas, $A(t/x)$ is defined by recursion on formulas: substitute in each term of an atomic formula, commute with $\neg$ and $\ast$, $(QyA)(t/x) = Qy\, A(t/x)$ for $y \ne x$, and $(QxA)(t/x) = QxA$. For a parameter $\mathfrak{a}$, $A(\mathfrak{a}/x)$ means $A(\langle\mathfrak{a}\rangle/x)$. Then:

1. $s(t/x)$ is an $M$-term with $\operatorname{FV}(s(t/x)) = \operatorname{FV}(s) - \{x\}$; it equals $s$ if $x \notin \operatorname{FV}(s)$.
2. $A(t/x)$ is an $M$-formula with $\operatorname{cq}(A(t/x)) = \operatorname{cq}(A)$; atomic formulas go to atomic formulas.
3. $\operatorname{FV}(A(t/x)) = \operatorname{FV}(A) - \{x\}$; hence $A(t/x)$ is a sentence if $\operatorname{FV}(A) \subseteq \{x\}$, e.g. if $\forall x A$ or $\exists x A$ is a sentence.
4. If $x \notin \operatorname{FV}(A)$ then $A(t/x) = A$; in particular this holds for sentences.
5. Every symbol occurring in $A(t/x)$ occurs in $A$ or in $t$; if $x \in \operatorname{FV}(A)$, every symbol of $t$ occurs in $A(t/x)$. So if $\mathfrak{a}$ does not occur in $A$, it occurs in $A(\mathfrak{a}/x)$ iff $x \in \operatorname{FV}(A)$. The same holds for terms.
6. The result does not depend on the vocabulary.
:::

## 직관

$\forall x A$에서 $A$의 $x$를 이름 $t$로 바꾸면 "$t$에 대해 $A$"가 됩니다. 바꾸는 곳은 $x$가 자유롭게 나오는 곳뿐입니다. $Q x$ 아래에서 $x$는 그 양화사에 묶여 있으므로 $(Q x A)(t/x)$는 $Q x A$ 그대로 둡니다.

이 사이트는 닫힌 항만 대입합니다. 닫힌 항에는 변수가 없으므로, 대입한 항 안의 변수가 $A$의 양화사에 묶이는 일이 생기지 않습니다. 그 결과가 (3)의 $\operatorname{FV}(A(t/x)) = \operatorname{FV}(A) - \{x\}$입니다. 빠질 수 있는 자유변수는 $x$뿐이고, 새로 생기는 자유변수는 없습니다. 닫히지 않은 항을 대입하면 이 등식이 깨지는 예가 반례 '닫히지 않은 항을 대입하면'입니다.

(2)의 $\operatorname{cq}(A(t/x)) = \operatorname{cq}(A)$는 대입이 항만 바꾸고 연결사와 양화사는 그대로 둔다는 것입니다. 그래서 $\operatorname{cq}(A(t/x)) < \operatorname{cq}(\forall x A)$이고, $\forall x A$에 관한 성질을 $A(t/x)$들의 성질로 보이는 귀납법에서 $A(t/x)$를 "더 작은 논리식"으로 쓸 수 있습니다. $A(t/x)$는 $\forall x A$의 부분논리식이 아닐 수 있으므로(예: $A = x_1 \doteq x_1$이고 $t = \dot{0}$이면 $\dot{0} \doteq \dot{0}$은 $\forall x_1\, x_1 \doteq x_1$의 부분논리식이 아닙니다), 이때의 귀납은 부분논리식이 아니라 $\operatorname{cq}$에 대한 것입니다.

## 성질의 증명

:::proof
**(1)** 항에 대한 귀납법([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 보인다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)를 쓴다. $s = \langle x \rangle$이면 $s(t/x) = t$는 닫힌 $M$-항이므로 $M$-항이고, $\operatorname{FV}(t) = \emptyset = \{x\} - \{x\}$이다. $s = \langle y \rangle$($y \ne x$)이면 $s(t/x) = s$이고 $\operatorname{FV}(s) = \{y\} = \{y\} - \{x\}$이다. $s = f s_1 \dots s_k$이면 귀납 가정에 의해 $s_i(t/x)$가 $M$-항이므로 $f\, s_1(t/x) \dots s_k(t/x)$는 $M$-항이고, 그 자유변수의 집합은
$$
\begin{aligned}
&\bigl(\operatorname{FV}(s_1) - \{x\}\bigr) \cup \dots \\
&\qquad \cup \bigl(\operatorname{FV}(s_k) - \{x\}\bigr) \\
&= \bigl(\operatorname{FV}(s_1) \cup \dots \cup \operatorname{FV}(s_k)\bigr) \\
&\qquad - \{x\}
\end{aligned}
$$
이다. $x \notin \operatorname{FV}(s)$이면 $s(t/x) = s$라는 것도 같은 귀납법이다. $s = \langle x \rangle$인 경우는 $x \in \operatorname{FV}(s)$이므로 일어나지 않고, $s = f s_1 \dots s_k$이면 모든 $i$에서 $x \notin \operatorname{FV}(s_i)$이므로 귀납 가정에 의해 $s_i(t/x) = s_i$이다. 닫힌 항은 $\operatorname{FV}(s) = \emptyset$이다. 끝 문장은 $\operatorname{FV}(s) - \{x\} = \emptyset$인 것이 정확히 $\operatorname{FV}(s) \subseteq \{x\}$일 때라는 것이다.

**(2)–(4)** 논리식에 대한 귀납법(항과 1차 논리식의 (2))으로 셋을 함께 보인다. $\operatorname{cq}$의 등식은 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5), $\operatorname{FV}$의 등식은 자유롭게 나오는 변수와 문장의 정의와 (2)이다.

원자 논리식. $\bot(t/x) = \bot$이다. $A = R s_1 \dots s_k$이면 (1)에 의해 $s_i(t/x)$가 $M$-항이므로 $A(t/x) = R\, s_1(t/x) \dots s_k(t/x)$는 원자 $M$-논리식이고 $\operatorname{cq}$는 둘 다 $0$이다. 자유변수는 (1)의 계산과 같이 $\bigcup_i (\operatorname{FV}(s_i) - \{x\}) = \operatorname{FV}(A) - \{x\}$이다. $x \notin \operatorname{FV}(A)$이면 모든 $i$에서 $x \notin \operatorname{FV}(s_i)$이므로 (1)에 의해 $A(t/x) = A$이다. ${\doteq}\, s_1 s_2$도 같다.

$\neg A$와 $(A \ast B)$. 귀납 가정과 항과 1차 논리식의 (2)에 의해 $\neg\, A(t/x)$와 $(A(t/x) \ast B(t/x))$는 $M$-논리식이고, $\operatorname{cq}$는 각각 $\operatorname{cq}(A) + 1$, $\operatorname{cq}(A) + \operatorname{cq}(B) + 1$이다. 자유변수는 $\operatorname{FV}(A) - \{x\}$와
$$
\begin{aligned}
&\bigl(\operatorname{FV}(A) - \{x\}\bigr) \cup \bigl(\operatorname{FV}(B) - \{x\}\bigr) \\
&= \bigl(\operatorname{FV}(A) \cup \operatorname{FV}(B)\bigr) - \{x\}
\end{aligned}
$$
이다. $x \notin \operatorname{FV}(A) \cup \operatorname{FV}(B)$이면 $x$는 $\operatorname{FV}(A)$에도 $\operatorname{FV}(B)$에도 없으므로 귀납 가정에 의해 $A(t/x) = A$, $B(t/x) = B$이다.

$Q y A$, $y \ne x$. $(Q y A)(t/x) = Q y\, A(t/x)$는 $M$-논리식이고 $\operatorname{cq}$는 $\operatorname{cq}(A) + 1$이며, 자유변수의 집합은
$$
\begin{aligned}
&\bigl(\operatorname{FV}(A) - \{x\}\bigr) - \{y\} \\
&= \operatorname{FV}(Q y A) - \{x\}
\end{aligned}
$$
이다. $x \notin \operatorname{FV}(A) - \{y\}$이고 $x \ne y$이면 $x \notin \operatorname{FV}(A)$이므로 귀납 가정에 의해 $A(t/x) = A$이다.

$Q x A$. $(Q x A)(t/x) = Q x A$이므로 $M$-논리식이고 $\operatorname{cq}$가 같으며 (4)가 성립한다. $\operatorname{FV}(Q x A) = \operatorname{FV}(A) - \{x\}$에는 $x$가 없으므로 $\operatorname{FV}(Q x A) - \{x\} = \operatorname{FV}(Q x A)$이다.

(3)의 나머지는 $\operatorname{FV}(A) \subseteq \{x\}$이면 $\operatorname{FV}(A) - \{x\} = \emptyset$이라는 것과, 자유롭게 나오는 변수와 문장의 (4)에 의해 $Q x A$가 문장이면 $\operatorname{FV}(A) \subseteq \{x\}$라는 것이다. (4)의 끝 문장은 문장의 정의이다.

**(5)** 항에서는 항에 대한 귀납법이다. $s(t/x)$가 $t$이거나 $\langle y \rangle$이면 분명하고, $f\, s_1(t/x) \dots s_k(t/x)$에 나오는 기호는 [[string-of-symbols|기호열]]의 (6)과 항과 1차 논리식의 (1)에 의해 $f$이거나 어떤 $s_i(t/x)$에 나오는 기호이다. $x \in \operatorname{FV}(s)$이면 $s = \langle x \rangle$이거나($s(t/x) = t$), $s = f s_1 \dots s_k$이고 어떤 $i$에서 $x \in \operatorname{FV}(s_i)$이므로 귀납 가정에 의해 $t$의 기호는 $s_i(t/x)$에, 따라서 $s(t/x)$에 나온다. 논리식에서도 같은 귀납법이고, 원자 논리식은 방금 본 항의 경우에서, $\neg$와 $\ast$의 경우는 기호열의 (6)에서 나온다. $(Q y A)(t/x) = Q y\, A(t/x)$($y \ne x$)에 나오는 기호는 $Q$, $y$이거나 $A(t/x)$에 나오는 기호이고, $x \in \operatorname{FV}(Q y A)$이면 $x \in \operatorname{FV}(A)$이다. $(Q x A)(t/x) = Q x A$이고 $x \notin \operatorname{FV}(Q x A)$이므로 둘째 문장은 이 경우에 해당하지 않는다. 끝 문장에서 $x \in \operatorname{FV}(A)$이면 둘째 문장에 의해 $\mathfrak{a}$가 $A(\mathfrak{a}/x)$에 나오고, $x \notin \operatorname{FV}(A)$이면 (4)에 의해 $A(\mathfrak{a}/x) = A$이므로 $\mathfrak{a}$가 나오지 않는다.

**(6)** 항과 1차 논리식의 (4)에 의해 $\mathrm{Trm}_M \subseteq \mathrm{Trm}_{M'}$이고, 닫힌 항은 변수가 나오지 않는 항이므로 $t$는 닫힌 $M'$-항이다. $M'$에서 정한 항의 대입을 $\mathrm{Trm}_M$으로 제한한 함수는 $M$에서의 세 등식을 만족하므로($M$의 항 기호는 $M'$의 항 기호이다), 항과 1차 논리식 위의 재귀의 (2)의 "정확히 하나"에 의해 $M$에서 정한 것과 같다. 그러면 두 $h$가 $\mathrm{At}_M$ 위에서 같고, $M'$에서 정한 논리식의 대입을 $\mathrm{Frm}_M$으로 제한한 함수가 $M$에서의 등식을 만족하므로 재귀의 (3)의 "정확히 하나"에 의해 같다.
:::

## 예시와 반례

:::example[자유롭게 나오는 곳에만 대입한다]
산술의 언어 $L_A$([[first-order-language|1차 언어]])에서
$$
\begin{aligned}
A = (&x_1 \mathrel{\dot{<}} x_2 \\
&\land \forall x_1\, x_1 \mathrel{\dot{<}} \dot{s}(x_1))
\end{aligned}
$$
라 하면 $\operatorname{FV}(A) = \{x_1, x_2\}$이고,
$$
\begin{aligned}
A(\dot{0}/x_1) = (&\dot{0} \mathrel{\dot{<}} x_2 \\
&\land \forall x_1\, x_1 \mathrel{\dot{<}} \dot{s}(x_1))
\end{aligned}
$$
입니다. 왼쪽 성분의 $x_1$은 자유롭게 나오므로 $\dot{0}$으로 바뀌고, 오른쪽 성분은 $\forall x_1$로 시작하므로 그대로입니다. $\operatorname{FV}(A(\dot{0}/x_1)) = \{x_2\} = \operatorname{FV}(A) - \{x_1\}$이고, $\operatorname{cq}$는 둘 다 $2$입니다($\land$와 $\forall$).
:::

:::example[매개 상수의 대입]
$L_A$-논리식 $B = \exists x_2\, x_1 \mathrel{\dot{<}} x_2$는 $\operatorname{FV}(B) = \{x_1\}$입니다. 매개 상수 $\mathfrak{a}_1$을 대입한 $B(\mathfrak{a}_1/x_1) = \exists x_2\, \mathfrak{a}_1 \mathrel{\dot{<}} x_2$는 (3)에 의해 $L_A(\mathfrak{a})$-문장이고, $\mathfrak{a}_1$이 나오므로 $L_A$-논리식은 아닙니다. 같은 매개 상수를 $\forall x_1 B$에 대입하면 (4)에 의해 $(\forall x_1 B)(\mathfrak{a}_1/x_1) = \forall x_1 B$입니다.
:::

:::counterexample[닫히지 않은 항을 대입하면]
위의 등식들을 닫히지 않은 항 $\langle x_2 \rangle$에 그대로 쓰면, $B = \exists x_2\, x_1 \mathrel{\dot{<}} x_2$의 $x_1$에 $x_2$를 넣은 기호열은 $\exists x_2\, x_2 \mathrel{\dot{<}} x_2$입니다. 이것의 자유변수의 집합은 $\emptyset$이지만, "$x_1$이 빠지고 넣은 항의 변수 $x_2$가 들어온다"면 $\{x_2\}$여야 합니다. 넣은 $x_2$가 $\exists x_2$에 묶여 버린 것입니다. (3)의 등식이 닫힌 항에서만 성립하도록 이 항목은 닫힌 항만 대입합니다.
:::

:::counterexample[양화사 뒤의 변수까지 바꾸면]
$\forall x_1\, x_1 \doteq x_1$의 기호 $x_1$을 모두 $\dot{0}$으로 바꾼 기호열 $\langle \forall, \dot{0}, \doteq, \dot{0}, \dot{0} \rangle$은 논리식이 아닙니다([[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 $\forall$ 다음은 변수여야 합니다). 대입은 기호를 모두 바꾸는 것이 아니고, 이 경우 정의에 의해 $(\forall x_1\, x_1 \doteq x_1)(\dot{0}/x_1) = \forall x_1\, x_1 \doteq x_1$입니다.
:::

## 확인 질문

:::check[$(x_1 \doteq x_2)(\dot{0}/x_1)$ 의 자유변수의 집합은?]
$(x_1 \doteq x_2)(\dot{0}/x_1) = \dot{0} \doteq x_2$이고 자유변수의 집합은 $\{x_2\}$입니다. (3)의 $\{x_1, x_2\} - \{x_1\}$과 같습니다.
:::

:::check[$x \notin \operatorname{FV}(A)$ 이면 $x$ 는 $A$ 에 나오지 않는가?]
아닙니다. $\forall x_1\, x_1 \doteq x_1$에는 $x_1$이 나오지만 자유변수는 없습니다. 그래도 (4)에 의해 이 논리식에 무엇을 대입해도 그대로입니다.
:::

:::check[닫힌 항 $t$, $u$ 에서 $A(t/x)(u/x)$ 는 무엇인가?]
$A(t/x)$입니다. (3)에 의해 $x \notin \operatorname{FV}(A(t/x))$이므로 (4)에 의해 $u$를 대입해도 바뀌지 않습니다.
:::
