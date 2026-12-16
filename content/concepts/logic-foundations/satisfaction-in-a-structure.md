---
title: 항의 값과 만족
title_en: Value of Terms and Satisfaction
aliases: [할당, 변수 할당, 항의 값, 만족, 만족시키는 할당의 집합, x-변형, variable assignment, value of a term, satisfaction, x-variant]
kind: definition
field: logic-foundations
msc: ["03C07"]
level: intro
summary: 구조의 정의역 D 위의 할당 s 는 변수마다 D 의 원소를 주는 함수이다. 항의 값은 항 위의 재귀로, 논리식 A 를 만족시키는 할당 전체의 집합 Sat(A)는 논리식 위의 재귀로 정하고, s 가 Sat(A)에 들 때 M ⊨ A[s] 로 쓴다. 원자 논리식은 해석으로, 연결사는 집합 연산으로, ∀x 와 ∃x 는 x 의 값만 바꾼 할당 전체로 판정된다.
requires: [structure-for-a-language, first-order-language, term-and-first-order-formula, recursion-on-terms-and-formulas, unique-readability-of-first-order-formulas, recursion-theorem, string-of-symbols, number-of-functions, function, power-set, set-operations, truth-assignment]
sources:
  - ref: open-logic-project-text
    loc: "Satisfaction of a Formula in a Structure 절, 설명, Definition Variable Assignment, Definition Value of Terms, Definition x-Variant, s[m/x] 의 정의, Definition Satisfaction, 할당이 필요한 까닭, 예, ∃ 와 ∀ 의 다른 정의에 관한 명제와 그 연습문제(defEx, defAll 태그를 켠 판에만 찍힌다, 366–397행), 연습문제, content/first-order-logic/syntax-and-semantics/satisfaction.tex:13–419; 표기 매크로 \\Subst, open-logic-config.sty:327–333"
    checked: original
    note: "출처의 Definition Variable Assignment(satisfaction.tex:41–45)는 할당을 변수 전체에서 정의역으로의 함수 s : Var → |M| 로 정의하고, 이 항목의 할당과 같다. Definition Value of Terms(58–72행)는 상수, 변수, f(t_1, …, t_n)의 세 경우로 항의 값 Val^M(t)[s]를 정의하고, 이 항목은 같은 값을 항 위의 재귀로 정해 t^𝔐[s]로 쓴다(상수는 0자리 항 기호의 경우이다). 87–95행은 x 에서 m, 다른 변수 y 에서 s(y)를 값으로 갖는 할당 s[m/x]를 정의하고, 이 항목의 s[a/x]와 같다. 74–79행은 x 에서만 다를 수 있는 할당을 x-변형(x-variant)이라 하고, 97–99행은 s[m/x]가 x 에 m 을 주는 x-변형이라고 적는다. Definition Satisfaction(101–150행)은 ⊥, ⊤, 원자 논리식, =, ¬, ∧, ∨, →, ↔, ∀, ∃ 의 경우로 M ⊨ A[s]를 재귀로 정의한다. 이 항목은 같은 조건을 '만족시키는 할당 전체의 집합' Sat_𝔐(A)를 논리식 위의 재귀로 정해 얻고, 그 조건들이 (2)이다(⊤ 와 ↔ 는 이 사이트에서 줄임말이므로 (2)의 해당 문장은 ¬, ∧, → 의 경우에서 나온다). 152–177행은 ∀x B(x)의 만족을 'B(m)이 만족된다'로 정의할 수 없는 까닭(B(m)은 논리식이 아니고, 원소마다 이름이 있지 않을 수 있다)을 적는다. 179–364행의 예는 정의역 {1, 2, 3, 4}, 상수 둘, 두 자리 함수 하나, 두 자리 관계 하나의 구조에서 항의 값, x-변형, ∃ 와 ∀ 의 만족, 그리고 ∀x(R(a, x) → ∃y R(x, y))처럼 양화사가 겹친 논리식을 따진다. 예 '양화사가 하나인 논리식'과 반례 '양화사의 순서'는 같은 종류의 계산을 다른 구조에서 한 것이다. 400–419행의 연습문제는 정의역 {1, 2, 3}, 상수 하나, 한 자리 함수 하나, 두 자리 관계 하나의 구조에서 양화사가 둘인 논리식의 만족을 묻는데, 예 '항의 값과 원자 논리식'의 구조는 같은 모양(원소 셋인 정의역, 한 자리 함수와 두 자리 관계)이다. 출처의 표기 매크로 \\Subst 는 s[m/x]를 찍는다(open-logic-config.sty:327–333)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Open Logic 의 오식·증명 없음 대조, 설명 글의 경계 경우 한 문장 수정). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 관계 기호, 자리수, 변수 $x_n$, 매개 상수, 같음 기호 $\doteq$는 [[first-order-language|1차 언어]]의 것이고, $M$-항, $M$-논리식, $\mathrm{Trm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, 화면 표기와 줄임말 $\top$, $\leftrightarrow$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 재귀로 정의한 함수는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 것이고, 구조, 정의역, 해석과 그 표기 $f^{\mathfrak{M}}$, $R^{\mathfrak{M}}$, $c^{\mathfrak{M}}$은 [[structure-for-a-language|L-구조]]의 것이다. 기호열과 $\langle \dots \rangle$은 [[string-of-symbols|기호열]]의 것이고, $B^A$는 [[number-of-functions|함수의 개수]]의 것이며, 멱집합 $\mathscr{P}$와 차집합 $-$는 [[power-set]], [[set-operations|집합 연산]]의 것이다. 아래에서 $M$은 어휘, $\mathfrak{M} = (D, I)$는 $M$-구조이고, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다. $D$의 원소를 $a$, $b$로 쓴다.

**할당.** 변수 전체의 집합 $\{x_n : n \in \mathbb{N}\}$에서 $D$로의 함수를 $D$ 위의 **할당**(variable assignment)이라 하고, 그 전체의 집합 $D^{\{x_n : n \in \mathbb{N}\}}$을 $\operatorname{Asg}(D)$로 쓴다. 할당 $s$, 변수 $x$, $a \in D$에서, $x$에서의 값이 $a$이고 $x$가 아닌 변수 $y$에서의 값이 $s(y)$인 할당을 $s[a/x]$로 쓴다. 이 할당은 명제 변수에 진릿값을 주는 [[truth-assignment|진릿값 할당]]과 다른 것이고, 1차 논리의 항목들에서 "할당"은 이 뜻이다.

**항의 값.** 할당 $s$마다 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (2)를 $Y = D$, $v = s$, $H_f(w) = I(f)(w)$에 써서 얻는 함수 $\mathrm{Trm}_M \to D$의 $t$에서의 값을 $t^{\mathfrak{M}}[s]$로 쓰고, $s$ 아래에서 $t$의 **값**(value)이라 한다. 여기서 $H_f$의 인자 $w$는 $D$ 위의 길이 $\operatorname{ar}(f)$인 기호열이다.

**만족.** 원자 $M$-논리식에서의 값 $h$를 $h(\bot) = \emptyset$,
$$
\begin{aligned}
&h(R t_1 \dots t_k) = \{s \in \operatorname{Asg}(D) : \\
&\quad \langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle \in R^{\mathfrak{M}}\}, \\
&h({\doteq}\, t_1 t_2) = \{s \in \operatorname{Asg}(D) : \\
&\quad t_1^{\mathfrak{M}}[s] = t_2^{\mathfrak{M}}[s]\}
\end{aligned}
$$
로 정한다([[unique-readability-of-first-order-formulas|1차 논리식의 유일한 읽기]]의 (6)(ii)에 의해 원자 논리식마다 $R$과 $t_1, \dots, t_k$, 또는 $t_1$, $t_2$가 하나로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $h : \mathrm{At}_M \to \mathscr{P}(\operatorname{Asg}(D))$가 정해진다). 항과 1차 논리식 위의 재귀의 (4)를 $Y = \mathscr{P}(\operatorname{Asg}(D))$, 이 $h$와 $E, E' \in Y$에서
$$
\begin{gathered}
N(E) = \operatorname{Asg}(D) - E, \\
J_\land(E, E') = E \cap E', \\
J_\lor(E, E') = E \cup E', \\
J_\to(E, E') \\
= (\operatorname{Asg}(D) - E) \cup E'
\end{gathered}
$$
과
$$
\begin{aligned}
&U_\forall(x, E) = \{s \in \operatorname{Asg}(D) : \\
&\quad \text{모든 } a \in D \text{에서 } s[a/x] \in E\}, \\
&U_\exists(x, E) = \{s \in \operatorname{Asg}(D) : \\
&\quad \text{어떤 } a \in D \text{에서 } s[a/x] \in E\}
\end{aligned}
$$
에 써서 얻는 함수를 $\operatorname{Sat}_{\mathfrak{M}} : \mathrm{Frm}_M \to \mathscr{P}(\operatorname{Asg}(D))$로 쓴다. $s \in \operatorname{Sat}_{\mathfrak{M}}(A)$일 때 $\mathfrak{M}$에서 할당 $s$가 $A$를 **만족시킨다**(satisfies)고 하고 $\mathfrak{M} \models A[s]$로 쓴다. 그렇지 않을 때 $\mathfrak{M} \not\models A[s]$로 쓴다. 이 기호 $\models$는 [[truth-assignment|진릿값 할당]]의 $v \models A$와 같은 모양이지만, 왼쪽에 구조가, 논리식 뒤에 할당이 오는 다른 정의이다.

다음이 성립한다. 아래에서 $s$는 $D$ 위의 할당, $x$, $y$는 변수, $t, t_1, \dots, t_k$는 $M$-항, $A$, $B$는 $M$-논리식이다.

1. (항의 값) $t^{\mathfrak{M}}[s] \in D$이고, $\langle x \rangle^{\mathfrak{M}}[s] = s(x)$이다. $k \ge 1$인 $k$자리 항 기호 $f$에서
   $$
   \begin{aligned}
   &(f t_1 \dots t_k)^{\mathfrak{M}}[s] \\
   &= f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s])
   \end{aligned}
   $$
   이고, $0$자리 항 기호 $c$에서 $\langle c \rangle^{\mathfrak{M}}[s] = c^{\mathfrak{M}}$이다.
2. (만족의 조건)
   - (i) $\mathfrak{M} \not\models \bot[s]$이고 $\mathfrak{M} \models \top[s]$이다.
   - (ii) $k$자리 관계 기호 $R$에서 $\mathfrak{M} \models (R t_1 \dots t_k)[s]$인 것은 정확히 $\langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle \in R^{\mathfrak{M}}$일 때이고, $\mathfrak{M} \models (t_1 \doteq t_2)[s]$인 것은 정확히 $t_1^{\mathfrak{M}}[s] = t_2^{\mathfrak{M}}[s]$일 때이다.
   - (iii) $\mathfrak{M} \models (\neg A)[s]$인 것은 정확히 $\mathfrak{M} \not\models A[s]$일 때이다. 그래서 $\mathfrak{M} \models A[s]$와 $\mathfrak{M} \models (\neg A)[s]$ 가운데 정확히 하나가 성립한다.
   - (iv) $\mathfrak{M} \models (A \land B)[s]$인 것은 정확히 $\mathfrak{M} \models A[s]$이고 $\mathfrak{M} \models B[s]$일 때이고, $\mathfrak{M} \models (A \lor B)[s]$인 것은 정확히 둘 가운데 적어도 하나가 성립할 때이다. $\mathfrak{M} \models (A \to B)[s]$인 것은 정확히 $\mathfrak{M} \not\models A[s]$이거나 $\mathfrak{M} \models B[s]$일 때이고, $\mathfrak{M} \models (A \leftrightarrow B)[s]$인 것은 정확히 $\mathfrak{M} \models A[s]$와 $\mathfrak{M} \models B[s]$가 둘 다 성립하거나 둘 다 성립하지 않을 때이다.
   - (v) $\mathfrak{M} \models (\forall x A)[s]$인 것은 정확히 모든 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이고, $\mathfrak{M} \models (\exists x A)[s]$인 것은 정확히 어떤 $a \in D$에서 $\mathfrak{M} \models A[s[a/x]]$일 때이다.
3. (할당 바꾸기) $a, b \in D$라 하자.
   - (i) $s[a/x](x) = a$이고, $y \ne x$이면 $s[a/x](y) = s(y)$이다. $s[s(x)/x] = s$이다.
   - (ii) $s[a/x][b/x] = s[b/x]$이다.
   - (iii) $y \ne x$이면 $s[a/x][b/y] = s[b/y][a/x]$이다.
4. (할당은 있다) $\operatorname{Asg}(D)$는 공집합이 아니다. $a \in D$이면 모든 변수에서 값이 $a$인 할당이 있다.
:::

:::english
Let $\mathfrak{M} = (D, I)$ be an $M$-structure. A **variable assignment** is a function from the set of variables to $D$; the set of them is $\operatorname{Asg}(D)$. For an assignment $s$, a variable $x$ and $a \in D$, $s[a/x]$ is the assignment that sends $x$ to $a$ and agrees with $s$ elsewhere. The **value** $t^{\mathfrak{M}}[s] \in D$ of a term is defined by recursion on terms, with $\langle x \rangle^{\mathfrak{M}}[s] = s(x)$ and $(f t_1 \dots t_k)^{\mathfrak{M}}[s] = I(f)(\langle t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s] \rangle)$. The set $\operatorname{Sat}_{\mathfrak{M}}(A)$ of assignments satisfying $A$ is defined by recursion on formulas: atomic formulas by the interpretation and by equality of values, $\neg$, $\land$, $\lor$, $\to$ by complement, intersection, union and $(\operatorname{Asg}(D) - E) \cup E'$, and $\forall x$, $\exists x$ by "for all / some $a \in D$, $s[a/x]$ is in the set". We write $\mathfrak{M} \models A[s]$ for $s \in \operatorname{Sat}_{\mathfrak{M}}(A)$. Then:

1. $\langle x \rangle^{\mathfrak{M}}[s] = s(x)$, $(f t_1 \dots t_k)^{\mathfrak{M}}[s] = f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s])$ for $k \ge 1$, and $\langle c \rangle^{\mathfrak{M}}[s] = c^{\mathfrak{M}}$.
2. The usual satisfaction clauses hold: $\bot$ is never satisfied and $\top$ always is; $R t_1 \dots t_k$ and $t_1 \doteq t_2$ by the interpretation and by equality; $\neg$, $\land$, $\lor$, $\to$, $\leftrightarrow$ truth-functionally; $\forall x A$ (resp. $\exists x A$) iff $A$ is satisfied by $s[a/x]$ for all (resp. some) $a \in D$.
3. $s[a/x](x) = a$, $s[a/x](y) = s(y)$ for $y \ne x$, $s[s(x)/x] = s$, $s[a/x][b/x] = s[b/x]$, and $s[a/x][b/y] = s[b/y][a/x]$ for $y \ne x$.
4. $\operatorname{Asg}(D)$ is non-empty.
:::

## 직관

구조는 기호에 뜻을 주지만, 변수에는 뜻을 주지 않습니다. $x_1 \mathrel{\dot{<}} x_2$가 $\mathfrak{N}$에서 참인지는 $x_1$과 $x_2$가 무엇을 가리키는지에 달려 있습니다. 할당은 모든 변수에 한꺼번에 값을 주는 함수이고, 할당이 정해지면 항은 정의역의 원소 하나를 가리키며 논리식은 참이거나 거짓입니다.

$\forall x A$가 $s$ 아래에서 참이라는 것은 "$x$의 값을 정의역의 어느 원소로 바꾸어도 $A$가 참"이라는 것입니다. $x$의 값만 바꾼 할당이 $s[a/x]$입니다. "$A$의 $x$에 원소 $a$를 넣은 논리식"으로는 이것을 정할 수 없습니다. 정의역의 원소는 기호열이 아닐 수 있고, 원소마다 그것을 가리키는 닫힌 항이 있는 것도 아니기 때문입니다. 그래서 논리식을 바꾸는 대신 할당을 바꿉니다.

이 항목은 만족을 "$A$를 만족시키는 할당 전체의 집합" $\operatorname{Sat}_{\mathfrak{M}}(A)$로 정의합니다. 논리식 위의 재귀는 값이 정해진 한 집합 $Y$에 있어야 쓸 수 있고, 할당 전체의 집합의 부분집합은 모두 $\mathscr{P}(\operatorname{Asg}(D))$에 있기 때문입니다. 그렇게 정하면 (2)의 조건들이 바로 따라 나옵니다. 연결사는 집합 연산이 되고, 예를 들어 $\neg A$를 만족시키는 할당은 정확히 $A$를 만족시키지 않는 할당입니다.

## 성질의 증명

:::proof
**(1)** 항과 1차 논리식 위의 재귀의 (2)의 등식이 $F(\langle x \rangle) = v(x) = s(x)$와
$$
\begin{aligned}
&F(f t_1 \dots t_k) \\
&= I(f)(\langle F(t_1), \dots, F(t_k) \rangle)
\end{aligned}
$$
이다. $k \ge 1$이면 오른쪽은 [[structure-for-a-language|L-구조]]의 표기로 $f^{\mathfrak{M}}(t_1^{\mathfrak{M}}[s], \dots, t_k^{\mathfrak{M}}[s])$이다. $k = 0$이면 $f t_1 \dots t_k = \langle c \rangle$이고 인자는 빈 기호열 $\varepsilon$이므로 값은 $I(c)(\varepsilon) = c^{\mathfrak{M}}$이다. 값이 $D$에 있는 것은 재귀로 얻은 함수의 공역이 $Y = D$이기 때문이다.

**(2)** 항과 1차 논리식 위의 재귀의 (4)의 등식을 차례로 읽는다. (i) $\operatorname{Sat}_{\mathfrak{M}}(\bot) = h(\bot) = \emptyset$이다. $\top$은 $\neg \bot$이므로([[term-and-first-order-formula|항과 1차 논리식]]의 (7)(ii)) $\operatorname{Sat}_{\mathfrak{M}}(\top) = \operatorname{Asg}(D) - \emptyset = \operatorname{Asg}(D)$이다. (ii) 원자 논리식에서 $\operatorname{Sat}_{\mathfrak{M}} = h$이므로 $h$의 정의이다. (iii) $\operatorname{Sat}_{\mathfrak{M}}(\neg A) = \operatorname{Asg}(D) - \operatorname{Sat}_{\mathfrak{M}}(A)$이므로 [[set-operations|차집합]]의 정의에 의해 $s \in \operatorname{Sat}_{\mathfrak{M}}(\neg A)$인 것은 정확히 $s \notin \operatorname{Sat}_{\mathfrak{M}}(A)$일 때이다. (iv) $\land$, $\lor$, $\to$는 교집합, 합집합, $(\operatorname{Asg}(D) - E) \cup E'$의 정의를 읽은 것이다. $A \leftrightarrow B$는 $((A \to B) \land (B \to A))$이므로, 앞의 세 조건에 의해 $s$가 그것을 만족시키는 것은 정확히 "$A$가 만족되면 $B$도, $B$가 만족되면 $A$도 만족된다"일 때, 곧 둘 다 만족되거나 둘 다 만족되지 않을 때이다. (v) $\operatorname{Sat}_{\mathfrak{M}}(\forall x A) = U_\forall(x, \operatorname{Sat}_{\mathfrak{M}}(A))$이고 $\exists$도 같다.

**(3)** 셋 다 [[function]]의 함수의 같음, 곧 모든 변수에서 값이 같다는 것을 보이면 된다. (i)의 앞 두 문장은 정의이다. $s[s(x)/x]$의 $x$에서의 값은 $s(x)$이고 $y \ne x$에서의 값은 $s(y)$이므로 $s$와 같다. (ii) $s[a/x][b/x]$의 $x$에서의 값은 $b$이고, $y \ne x$에서의 값은 $s[a/x](y) = s(y)$이므로 $s[b/x]$와 같다. (iii) $y \ne x$라 하자. 두 할당의 $x$에서의 값은 $s[a/x][b/y](x) = s[a/x](x) = a$와 $s[b/y][a/x](x) = a$이고, $y$에서의 값은 $b$와 $s[b/y](y) = b$이며, $x$도 $y$도 아닌 변수 $z$에서는 둘 다 $s(z)$이다.

**(4)** $D$는 공집합이 아니므로 원소 $a$가 있고, 모든 변수에서 값이 $a$인 함수, 곧 $\{x_n : n \in \mathbb{N}\} \times \{a\}$는 $D$ 위의 할당이다.
:::

## 예시와 반례

아래의 예들은 같은 구조를 씁니다. 한 자리 함수 기호 $\dot{g} = f^1_1$과 두 자리 관계 기호 $\dot{\le} = R^2_1$의 언어 $L = \{\dot{g}, \dot{\le}\}$에서, 정의역 $D = \{1, 2, 3\}$, $a \in D$에서 $\dot{g}^{\mathfrak{M}}(a) = 4 - a$, $\dot{\le}^{\mathfrak{M}} = \{\langle a, b \rangle : a, b \in D,\ a \le b\}$인 $L$-구조를 $\mathfrak{M}$이라 합니다.

:::example[항의 값과 원자 논리식]
$s(x_1) = 1$이면 (1)에 의해
$$
\begin{aligned}
&\dot{g}(\dot{g}(x_1))^{\mathfrak{M}}[s] \\
&= \dot{g}^{\mathfrak{M}}(\dot{g}^{\mathfrak{M}}(1)) = \dot{g}^{\mathfrak{M}}(3) = 1
\end{aligned}
$$
입니다. 원자 논리식 $x_1 \mathrel{\dot{\le}} \dot{g}(x_1)$은 (2)(ii)에 의해 $s(x_1) \le 4 - s(x_1)$일 때 만족됩니다. $s(x_1)$이 $1$, $2$이면 $1 \le 3$, $2 \le 2$이어서 만족되고, $3$이면 $3 \le 1$이 아니어서 만족되지 않습니다.
:::

:::example[양화사가 하나인 논리식]
$\exists x_1\, x_1 \doteq \dot{g}(x_1)$은 모든 할당 $s$에서 만족됩니다. $a = 2$이면 $s[2/x_1]$ 아래에서 $x_1$의 값은 $2$이고 $\dot{g}(x_1)$의 값은 $4 - 2 = 2$이므로 (2)(ii), (v)에 의해 그렇습니다. 이런 $a$는 $2$ 하나뿐입니다($a = 4 - a$). $\forall x_1 (x_1 \mathrel{\dot{\le}} \dot{g}(x_1) \lor \dot{g}(x_1) \mathrel{\dot{\le}} x_1)$도 모든 할당에서 만족됩니다. 정수 $a$와 $4 - a$ 가운데 하나는 다른 것 이하이기 때문입니다.
:::

:::example[자유변수의 값에 따라 달라지는 예]
$\forall x_1\, x_1 \mathrel{\dot{\le}} x_2$가 $s$ 아래에서 만족되는 것은 모든 $a \in D$에서 $a \le s[a/x_1](x_2)$일 때이고, (3)(i)에 의해 $s[a/x_1](x_2) = s(x_2)$이므로 정확히 $s(x_2) = 3$일 때입니다. 묶인 $x_1$의 값 $s(x_1)$은 결과에 영향이 없고, 자유롭게 나오는 $x_2$의 값이 결과를 정합니다.
:::

:::counterexample[양화사의 순서]
$\forall x_1 \exists x_2\, x_2 \doteq \dot{g}(x_1)$은 모든 할당에서 만족되지만 $\exists x_2 \forall x_1\, x_2 \doteq \dot{g}(x_1)$은 어떤 할당에서도 만족되지 않습니다. 앞의 것은 $a \in D$마다 $b = 4 - a$를 잡으면 (3)(iii), (i)에 의해 $s[a/x_1][b/x_2]$에서 $x_2$의 값이 $4 - a$, $\dot{g}(x_1)$의 값이 $4 - a$이기 때문입니다. 뒤의 것은 $b \in D$를 어떻게 잡아도, $b = 2$이면 $a = 1$에서 $\dot{g}^{\mathfrak{M}}(1) = 3 \ne 2$이고 $b \ne 2$이면 $a = 2$에서 $\dot{g}^{\mathfrak{M}}(2) = 2 \ne b$이어서 만족되지 않습니다. $\forall$과 $\exists$의 순서를 바꾸면 뜻이 달라질 수 있습니다.
:::

## 확인 질문

:::check[$\mathfrak{M} \models \bot[s]$ 인 할당 $s$ 가 있는가?]
없습니다. $\operatorname{Sat}_{\mathfrak{M}}(\bot) = \emptyset$입니다((2)(i)).
:::

:::check[정의역이 원소 하나 $\{a\}$ 이면 $\forall x A$ 와 $\exists x A$ 의 만족은 어떻게 다른가?]
다르지 않습니다. $D$의 원소가 $a$뿐이므로 (2)(v)의 두 조건이 모두 "$\mathfrak{M} \models A[s[a/x]]$"가 됩니다. 그래서 어떤 할당 $s$에서든 둘 가운데 하나가 만족되면 다른 것도 만족됩니다.
:::

:::check[$s[a/x][b/y]$ 와 $s[b/y][a/x]$ 는 $y = x$ 이면 같은가?]
같지 않을 수 있습니다. (3)(ii)에 의해 앞의 것은 $s[b/x]$, 뒤의 것은 $s[a/x]$이므로, $a \ne b$이면 $x$에서의 값이 $b$와 $a$로 다릅니다. (3)(iii)이 $y \ne x$를 가정하는 까닭입니다.
:::
