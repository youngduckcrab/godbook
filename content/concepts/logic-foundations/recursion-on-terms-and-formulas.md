---
title: 항과 1차 논리식 위의 재귀
title_en: Recursion on Terms and First-Order Formulas
aliases: [항에 대한 재귀, 논리식에 대한 재귀, 연결사와 양화사의 개수, 1차 논리식의 부분논리식, recursion on terms, recursion on formulas, subformula]
kind: theorem
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 항, 닫힌 항, 1차 논리식의 집합은 유일하게 읽히므로, 변수와 원자 논리식에서의 값과 성분의 값에서 결과의 값을 정하는 규칙으로 그 위의 함수가 정확히 하나 정해진다. 그 예로 연결사와 양화사의 개수와 부분논리식을 정의하고, 부분논리식의 집합이 유한하다는 것과 한 기호열이나 유한 개의 기호열에 나오지 않는 변수와 매개 상수가 번호가 충분히 크면 늘 있다는 것을 증명한다.
requires: [recursion-on-uniquely-readable-closure, recursion-on-propositional-formulas, unique-readability-of-first-order-formulas, term-and-first-order-formula, first-order-language, string-of-symbols, closure-under-operations, power-set, set-operations, finite-set, adding-or-removing-an-element, subset-of-finite-set, disjoint-union-count, number-of-elements-is-unique, absolute-value]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Main operator of a Formula 절, Definition Main operator 과 그 뒤의 설명, content/first-order-logic/syntax-and-semantics/main-operator.tex:22–69; Subformulas 절, Definition Immediate subformula, Proper subformula, Subformula, 설명, Proposition subfrm-trans, Proposition count-subfrms, content/first-order-logic/syntax-and-semantics/subformulas.tex:20–109"
    checked: original
    note: "출처의 Main operator 절은 원자가 아닌 논리식의 주 연산자를 논리식의 꼴에 따라 정의하고(main-operator.tex:22–50), 58–69행의 설명에서 모든 논리식이 정의의 한 경우에 들고 각 경우에 더 작은 논리식이 하나로 정해지므로 함수가 정의된다고 적는다. 이 항목은 그 설명을 recursion-on-uniquely-readable-closure 의 재귀 정리로 정확하게 한 것이다((1)–(4)). Subformulas 절은 직접 부분논리식, 진부분논리식, 부분논리식을 논리식의 꼴에 따라 정의하고(subformulas.tex:20–68), 70–88행의 설명에서 진부분논리식의 정의가 앞서 만들어진 더 작은 논리식의 값만 쓰는 재귀적 정의라고 적는다. 이 항목의 Sub_M 은 출처의 부분논리식과 같은 집합을 정한다. 부분논리식 관계가 추이적이라는 Proposition subfrm-trans(90–99행)와, 연결사와 양화사가 n 개인 논리식의 부분논리식이 많아야 2n + 1 개라는 Proposition count-subfrms(101–109행)는 이 항목의 (6)에 있고, 출처는 둘 다 연습문제로 둔다. count-subfrms 의 '연결사와 양화사의 개수'는 이 항목의 (5)의 cq 이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 항 기호, 자리수 $\operatorname{ar}$, 변수, 매개 상수는 [[first-order-language|1차 언어]]의 것이고, $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, 항 연산과 논리식의 연산, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. "유일하게 읽힌다"와 재귀 정리는 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 것이다. 기호열, 길이, "나온다", 무게는 [[string-of-symbols|기호열]]의 것이고, 멱집합 $\mathscr{P}$는 [[power-set]], 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $M$은 어휘이고, 변수 전체의 집합을 $V = \{x_n : n \in \mathbb{N}\}$으로 쓴다(이 이름은 이 항목에서만 쓴다). $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이고, "모든 $\ast$에서"와 "모든 $Q$에서"는 세 연결사 모두와 두 양화사 모두에서라는 뜻이다.

1. (유일하게 읽힌다) $\mathrm{Trm}_M$은 $\{\langle x \rangle : x \in V\}$와 $M$의 항 연산에 대해, $\mathrm{CTrm}_M$은 공집합과 $M$의 항 연산에 대해, $\mathrm{Frm}_M$은 $\mathrm{At}_M$과 논리식의 연산에 대해 유일하게 읽힌다.
2. (항 위의 재귀) $Y$가 집합이고 $v : V \to Y$가 함수이며, $f$가 $M$의 항 기호이고 $w \in Y^*$, $\operatorname{len}(w) = \operatorname{ar}(f)$인 쌍 $(f, w)$ 전체의 집합에서 $Y$로의 함수 $H$가 주어져 있다고 하자. $H(f, w)$를 $H_f(w)$로 쓴다. 그러면 함수 $F : \mathrm{Trm}_M \to Y$로서 모든 변수 $x$, 모든 항 기호 $f$와 $M$-항 $t_1, \dots, t_k$ ($k = \operatorname{ar}(f)$)에서
   $$
   \begin{gathered}
   F(\langle x \rangle) = v(x), \\
   F(f t_1 \dots t_k) \\
   = H_f(\langle F(t_1), \dots, F(t_k) \rangle)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 이 $F$를 "항에 대한 **재귀로 정의한** 함수"라 한다. 또 $v$ 없이, 함수 $F : \mathrm{CTrm}_M \to Y$로서 모든 항 기호 $f$와 닫힌 $M$-항 $t_1, \dots, t_k$에서 둘째 등식을 만족하는 것이 정확히 하나 있다.
3. (논리식 위의 재귀) $Y$가 집합이고, $h : \mathrm{At}_M \to Y$, $G_\neg : \mathrm{Frm}_M \times Y \to Y$가 함수이며, 각 $\ast$마다 함수
   $$
   \begin{aligned}
   G_\ast : {}&(\mathrm{Frm}_M \times Y) \\
   &\times (\mathrm{Frm}_M \times Y) \to Y
   \end{aligned}
   $$
   가, 각 $Q$마다 함수 $G_Q : V \times (\mathrm{Frm}_M \times Y) \to Y$가 주어져 있으면, 함수 $F : \mathrm{Frm}_M \to Y$로서 모든 원자 $M$-논리식 $A_0$, 모든 $M$-논리식 $A$, $B$, 모든 변수 $x$, 모든 $\ast$와 $Q$에서
   $$
   \begin{gathered}
   F(A_0) = h(A_0), \\
   F(\neg A) = G_\neg\bigl(A, F(A)\bigr), \\
   F\bigl((A \ast B)\bigr) \\
   = G_\ast\bigl((A, F(A)), (B, F(B))\bigr), \\
   F(Q x A) = G_Q\bigl(x, (A, F(A))\bigr)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 이 $F$를 "논리식에 대한 **재귀로 정의한** 함수"라 한다.
4. (값만 쓰는 꼴) $Y$, $h$가 (3)과 같고 $N : Y \to Y$, 각 $\ast$마다 $J_\ast : Y \times Y \to Y$, 각 $Q$마다 $U_Q : V \times Y \to Y$가 함수이면, 함수 $F : \mathrm{Frm}_M \to Y$로서 $F(A_0) = h(A_0)$, $F(\neg A) = N(F(A))$, $F((A \ast B)) = J_\ast(F(A), F(B))$, $F(Q x A) = U_Q(x, F(A))$인 것이 정확히 하나 있다.
5. (연결사와 양화사의 개수) (4)에 의해
   $$
   \begin{gathered}
   \operatorname{cq}(A_0) = 0, \\
   \operatorname{cq}(\neg A) = \operatorname{cq}(A) + 1, \\
   \operatorname{cq}((A \ast B)) \\
   = \operatorname{cq}(A) + \operatorname{cq}(B) + 1, \\
   \operatorname{cq}(Q x A) = \operatorname{cq}(A) + 1
   \end{gathered}
   $$
   ($A_0$는 원자 논리식)인 함수 $\operatorname{cq} : \mathrm{Frm}_M \to \mathbb{Z}$가 하나로 정해지고, $\operatorname{cq}(A)$를 $A$의 **연결사와 양화사의 개수**라 한다. $\operatorname{cq}(A)$는 $A(i)$가 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$ 가운데 하나인 $i \in \{1, \dots, \operatorname{len}(A)\}$ 전체의 집합의 원소의 개수이다. 그래서 $\operatorname{cq}(A) \ge 0$이고, $\operatorname{cq}(A) = 0$인 것은 정확히 $A$가 원자 논리식일 때이며, $\operatorname{cq}(A)$는 $A$를 $M$-논리식으로 보든 $M'$-논리식으로 보든($M \subseteq M'$) 같다. 또 $\operatorname{cq}(A) < \operatorname{cq}(\neg A)$, $\operatorname{cq}(A), \operatorname{cq}(B) < \operatorname{cq}((A \ast B))$, $\operatorname{cq}(A) < \operatorname{cq}(Q x A)$이다.
6. (부분논리식) (3)에 의해
   $$
   \begin{aligned}
   &\operatorname{Sub}_M(A_0) = \{A_0\}, \\
   &\operatorname{Sub}_M(\neg A) \\
   &\qquad = \operatorname{Sub}_M(A) \cup \{\neg A\}, \\
   &\operatorname{Sub}_M((A \ast B)) = \operatorname{Sub}_M(A) \\
   &\qquad \cup \operatorname{Sub}_M(B) \cup \{(A \ast B)\}, \\
   &\operatorname{Sub}_M(Q x A) = \operatorname{Sub}_M(A) \\
   &\qquad \cup \{Q x A\}
   \end{aligned}
   $$
   인 함수 $\operatorname{Sub}_M : \mathrm{Frm}_M \to \mathscr{P}(\mathrm{Frm}_M)$이 하나로 정해지고, $\operatorname{Sub}_M(A)$의 원소를 $A$의 **부분논리식**(subformula)이라 한다. $A \in \operatorname{Sub}_M(A)$이고, $\operatorname{Sub}_M(A)$는 유한집합이며 $|\operatorname{Sub}_M(A)| \le 2 \operatorname{cq}(A) + 1$이다. $B \in \operatorname{Sub}_M(A)$이면 $\operatorname{Sub}_M(B) \subseteq \operatorname{Sub}_M(A)$이고 $\operatorname{cq}(B) \le \operatorname{cq}(A)$이다.
7. (나오는 기호는 유한 개) $s \in \Sigma^*$이면 $s$에 나오는 변수, 매개 상수, 함수 기호, 관계 기호 전체의 집합은 유한집합이고, 자연수 $N$으로서 $m \ge N$인 모든 자연수 $m$에서 $x_m$과 $\mathfrak{a}_m$이 $s$에 나오지 않는 것이 있다. 더 나아가 $\Gamma_0$이 $\Sigma^*$의 유한 부분집합이면, 자연수 $N$으로서 $m \ge N$인 모든 $m$에서 $x_m$과 $\mathfrak{a}_m$이 $\Gamma_0$의 어느 원소에도 나오지 않는 것이 있다.
:::

:::english
For a vocabulary $M$, with $V$ the set of variables:

1. $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$ and $\mathrm{Frm}_M$ are uniquely readable (over the variables, over $\emptyset$, and over $\mathrm{At}_M$ respectively).
2. (Recursion on terms) Given $v : V \to Y$ and functions $H_f : \{w \in Y^* : \operatorname{len}(w) = \operatorname{ar}(f)\} \to Y$ for the term symbols $f$ of $M$ (given as one function of $(f, w)$), there is exactly one $F : \mathrm{Trm}_M \to Y$ with $F(\langle x \rangle) = v(x)$ and $F(f t_1 \dots t_k) = H_f(\langle F(t_1), \dots, F(t_k) \rangle)$; likewise on $\mathrm{CTrm}_M$ without $v$.
3. (Recursion on formulas) Given $h : \mathrm{At}_M \to Y$, $G_\neg$, $G_\ast$ and $G_Q : V \times (\mathrm{Frm}_M \times Y) \to Y$, there is exactly one $F$ on $\mathrm{Frm}_M$ with $F = h$ on atomic formulas, $F(\neg A) = G_\neg(A, F(A))$, $F((A \ast B)) = G_\ast((A, F(A)), (B, F(B)))$ and $F(QxA) = G_Q(x, (A, F(A)))$.
4. The same with values only: $F(\neg A) = N(F(A))$, $F((A \ast B)) = J_\ast(F(A), F(B))$, $F(QxA) = U_Q(x, F(A))$.
5. The number $\operatorname{cq}(A)$ of connectives and quantifiers, defined recursively, equals the number of positions of $A$ carrying $\neg, \land, \lor, \to, \forall, \exists$; it is $0$ exactly for atomic formulas, does not depend on $M$, and the components of a formula have smaller $\operatorname{cq}$.
6. The set $\operatorname{Sub}_M(A)$ of subformulas is finite with at most $2\operatorname{cq}(A) + 1$ elements, contains $A$, and is transitive: $B \in \operatorname{Sub}_M(A)$ implies $\operatorname{Sub}_M(B) \subseteq \operatorname{Sub}_M(A)$ and $\operatorname{cq}(B) \le \operatorname{cq}(A)$.
7. Only finitely many variables, parameters, function and relation symbols occur in a string; for each string, and for each finite set of strings, there is $N$ such that $x_m$ and $\mathfrak{a}_m$ occur in none of them for all $m \ge N$.
:::

## 직관

[[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]와 같습니다. 항과 1차 논리식은 [[unique-readability-of-first-order-formulas|유일한 읽기]]에 의해 한 가지로만 쪼개지므로, 가장 작은 조각(변수, 원자 논리식)에서 값을 정하고 "성분의 값에서 전체의 값을 얻는 규칙"을 주면 함수가 정확히 하나 정해집니다.

새로 생긴 것은 양화사의 규칙이 묶는 변수 $x$를 받는다는 것입니다. $\forall x A$의 값은 $A$의 값만이 아니라 어느 변수를 묶었는지에도 기댈 수 있으므로, $G_Q$와 $U_Q$는 변수를 첫째 인자로 받습니다. 예컨대 "$A$의 값에서 $x$를 뺀 집합"을 $\forall x A$의 값으로 주는 규칙이 그렇습니다.

항 기호는 무한히 많을 수 있으므로, 항 기호마다의 규칙 $H_f$는 따로따로 주지 않고 $(f, w)$를 받는 함수 $H$ 하나로 한꺼번에 줍니다. 그래야 "규칙이 무한히 많다"는 것이 집합 하나로 주어진 자료가 됩니다.

(7)은 기호열 몇 개에 "아직 쓰이지 않은 매개 상수"가 있다는 것을, 하나를 고르는 일 없이 번호로 말해 줍니다. 기호열은 유한하므로 거기 나오는 매개 상수는 유한 개이고, 번호가 그보다 큰 매개 상수는 하나도 나오지 않습니다.

## 증명

:::idea
유일한 읽기의 (5)가 유일하게 읽힌다는 두 조건을 준다. 나머지는 재귀 정리의 규칙 $G$를 항과 논리식이 아닌 재료에서는 아무 값이나 갖도록 늘려 정의하고, 개수와 부분논리식은 귀납법으로 셈한다.
:::

:::hint
(7)은 기호열의 길이에 대한 귀납법이다. 기호 하나를 덧붙이면 그 기호가 $x_m$이나 $\mathfrak{a}_m$일 때 $N$을 $m + 1$과 비교해 큰 쪽으로 바꾼다.
:::

:::proof
항과 논리식에 대한 귀납법은 [[term-and-first-order-formula|항과 1차 논리식]]의 (2)이고, 유한 개의 항을 이어 붙인 것에 나오는 기호는 그 (1)이다.

**(1)** [[recursion-on-uniquely-readable-closure|재귀 정리 항목]]의 두 조건을 확인한다. 항: $o_f(s)$의 첫째 기호는 항 기호 $f$이고 $\langle x \rangle$의 첫째 기호는 변수이므로, [[first-order-language|1차 언어]]의 (1)에 의해 (a)가 성립한다. $s, s' \in \mathrm{Trm}_M^*$이고 $o_f(s) = o_g(s')$이면, [[string-of-symbols|기호열]]의 (2)에 의해 $s = \langle t_1, \dots, t_k \rangle$, $s' = \langle t'_1, \dots, t'_m \rangle$이고 [[unique-readability-of-first-order-formulas|유일한 읽기]]의 (5)(i)에 의해 $f = g$, $k = m$, $t_i = t'_i$이므로 (b)가 성립한다. $\mathrm{CTrm}_M$은 항 연산에 대한 공집합의 닫힘이고(항과 1차 논리식의 (5)), (a)는 공집합에서 자명하며, $\mathrm{CTrm}_M \subseteq \mathrm{Trm}_M$이므로 (b)는 방금 본 것이다.

논리식: 연산의 값 $\ell \frown \operatorname{cat}(s)$의 첫째 기호는 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$ 가운데 하나이고 원자 논리식의 첫째 기호는 $\bot$, 관계 기호, $\doteq$이므로 (a)가 성립한다. $o_\ell(s) = o_{\ell'}(s')$이고 $s$, $s'$이 논리식의 기호열이면, 첫째 기호를 비교해 $\ell$과 $\ell'$의 첫째 기호가 같다. 그 기호가 $\neg$이거나 두 자리 연결사이면 $\ell = \ell'$이고 유일한 읽기의 (5)(iii)에 의해 성분이 같다. $\forall$이나 $\exists$이면 $\ell = \langle Q, x \rangle$, $\ell' = \langle Q, x' \rangle$이고 유일한 읽기의 (5)(iv)에 의해 $x = x'$와 성분이 같다. 기호열의 (2)에 의해 $s = s'$이다.

**(2)** 재귀 정리의 값만 쓰는 꼴((2))에서 $B = \{\langle x \rangle : x \in V\}$ 위의 $h$를 $h(\langle x \rangle) = v(x)$로 둔다. 1차 언어의 (1)에 의해 $\langle x \rangle$에서 $x$가 하나로 정해지므로 $h$는 함수이다. 이름표 $f$의 규칙은 $H_f$이다. 재귀 정리의 값만 쓰는 꼴이 주는 $F$는 $F(o_f(s)) = H_f(F \circ s)$를 만족하고, $s = \langle t_1, \dots, t_k \rangle$이면 $F \circ s = \langle F(t_1), \dots, F(t_k) \rangle$이므로 이것이 (2)의 둘째 등식이다. 닫힌 항은 $B = \emptyset$, $h$는 빈 함수로 같게 한다.

**(3)** $\mathrm{At}_M$은 공집합이 아니므로($\langle \bot \rangle$, 항과 1차 논리식의 (6)) $y_0 = h(\langle \bot \rangle) \in Y$가 있다. 재귀 정리의 $G$를 다음으로 정한다. $z, z' \in \Sigma^*$, $y, y' \in Y$일 때
$$
\begin{aligned}
&G_{\langle \neg \rangle}(\langle (z, y) \rangle) = G_\neg(z, y), \\
&G_{\langle \ast \rangle}(\langle (z, y), (z', y') \rangle) \\
&\quad = G_\ast((z, y), (z', y')), \\
&G_{\langle Q, x \rangle}(\langle (z, y) \rangle) = G_Q(x, (z, y))
\end{aligned}
$$
로 두되, $z$나 $z'$이 $M$-논리식이 아니면 값을 $y_0$으로 둔다. 길이 $1$, $2$인 기호열은 늘어놓아 쓸 수 있으므로(기호열의 (2)) 이 $G$는 함수이다. (1)과 재귀 정리에 의해 $\mathrm{At}_M$ 위에서 $F = h$이고 $F(o_\ell(s)) = G_\ell(s^F)$인 $F : \mathrm{Frm}_M \to Y$가 정확히 하나 있다. $s = \langle A \rangle$이면 $s^F = \langle (A, F(A)) \rangle$이고 $A$가 논리식이므로 $G_{\langle Q, x \rangle}(s^F) = G_Q(x, (A, F(A)))$이며, 다른 이름표도 같다. 그래서 이 $F$가 (3)의 등식을 만족하고, (3)의 등식을 만족하는 함수는 재귀 정리의 두 등식을 만족하므로 그런 $F$는 하나뿐이다.

**(4)** (3)에서 $G_\neg(A, y) = N(y)$, $G_\ast((A, y), (B, y')) = J_\ast(y, y')$, $G_Q(x, (A, y)) = U_Q(x, y)$로 둔다.

**(5)** $Y = \mathbb{Z}$, $h = 0$, $N(y) = y + 1$, $J_\ast(y, y') = y + y' + 1$, $U_Q(x, y) = y + 1$로 (4)를 쓰면 $\operatorname{cq}$가 하나로 정해진다.

개수를 세려고, $a \in \Sigma$가 여섯 기호 $\neg$, $\land$, $\lor$, $\to$, $\forall$, $\exists$ 가운데 하나이면 $1$, 아니면 $0$인 함수에 대한 무게를 $W_1$이라 하고, $s \in \Sigma^*$에 대하여 $P(s) = \{i \in \{1, \dots, \operatorname{len}(s)\} : s(i)$가 여섯 기호 가운데 하나$\}$로 둔다. $P(s)$가 원소를 $W_1(s)$개 갖는다는 것을 길이에 대한 귀납법(기호열의 (7))으로 보인다. $P(\varepsilon) = \emptyset$이고 $W_1(\varepsilon) = 0$이다([[finite-set]]의 (F2)). $s$의 길이가 $n$이고 $a \in \Sigma$이면 $P(s \frown \langle a \rangle)$는 $a$가 여섯 기호 가운데 하나일 때 $P(s) \cup \{n + 1\}$이고 아니면 $P(s)$이며, $n + 1 \notin P(s) \subseteq \{1, \dots, n\}$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $P(s \frown \langle a \rangle)$는 원소를 $W_1(s) + W_1(\langle a \rangle) = W_1(s \frown \langle a \rangle)$개 갖는다.

이제 논리식에 대한 귀납법으로 $W_1(A) = \operatorname{cq}(A)$를 보인다. 원자 논리식에는 여섯 기호가 나오지 않으므로(항과 1차 논리식의 (3)) $W_1(A_0) = 0$이다. 기호열의 (8)에 의해 $W_1(\neg A) = 1 + W_1(A)$, $W_1(\ast A B) = 1 + W_1(A) + W_1(B)$, $W_1(\langle Q, x \rangle \frown A) = 1 + 0 + W_1(A)$이므로, 귀납 가정과 $\operatorname{cq}$의 등식에 의해 두 값이 같다. $W_1$은 $M$과 무관하게 정해진 기호열의 함수이므로 $\operatorname{cq}(A)$는 $M$에 기대지 않는다. 개수이므로 $\operatorname{cq}(A) \ge 0$이다. 원자 논리식이 아니면 항과 1차 논리식의 (3)에 의해 첫째 기호가 여섯 기호 가운데 하나이므로 $\operatorname{cq}(A) \ge 1$이다. 마지막 문장의 부등식은 등식과 $\operatorname{cq} \ge 0$에서 나온다.

**(6)** $\operatorname{Sub}_M$은 (3)에서 $Y = \mathscr{P}(\mathrm{Frm}_M)$, $h(A_0) = \{A_0\}$, $G_\neg(A, y) = y \cup \{\neg A\}$, $G_\ast((A, y), (B, y')) = y \cup y' \cup \{(A \ast B)\}$, $G_Q(x, (A, y)) = y \cup \{Q x A\}$로 둔 것이다. 나머지는 논리식에 대한 귀납법으로 보인다.

$A \in \operatorname{Sub}_M(A)$는 정의의 네 식에서 바로 보인다. 원자 논리식이면 $|\operatorname{Sub}_M(A_0)| = 1 = 2 \cdot 0 + 1$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 유한집합 $E$, $E'$의 합집합은 유한집합이고 $|E \cup E'| \le |E| + |E'|$이므로, $\neg A$와 $Q x A$에서는
$$
\begin{aligned}
|\operatorname{Sub}_M(\neg A)| &\le |\operatorname{Sub}_M(A)| + 1 \\
&\le 2\operatorname{cq}(A) + 2 \\
&< 2\operatorname{cq}(\neg A) + 1
\end{aligned}
$$
이고($Q x A$도 같다), 두 자리에서는
$$
\begin{aligned}
&|\operatorname{Sub}_M((A \ast B))| \\
&\quad \le (2\operatorname{cq}(A) + 1) \\
&\qquad + (2\operatorname{cq}(B) + 1) + 1 \\
&\quad = 2\operatorname{cq}((A \ast B)) + 1
\end{aligned}
$$
이다.

"모든 $B \in \operatorname{Sub}_M(A)$에서 $\operatorname{Sub}_M(B) \subseteq \operatorname{Sub}_M(A)$이고 $\operatorname{cq}(B) \le \operatorname{cq}(A)$"를 귀납법으로 보인다. 원자 논리식이면 $B = A$이다. $B \in \operatorname{Sub}_M(\neg A)$이면 $B = \neg A$이거나 $B \in \operatorname{Sub}_M(A)$이고, 뒤의 경우 귀납 가정에 의해 $\operatorname{Sub}_M(B) \subseteq \operatorname{Sub}_M(A) \subseteq \operatorname{Sub}_M(\neg A)$이고 $\operatorname{cq}(B) \le \operatorname{cq}(A) < \operatorname{cq}(\neg A)$이다. $(A \ast C)$와 $Q x A$의 경우도 같다.

**(7)** 기호열의 (6)에 의해 $s$에 나오는 기호 전체는 유한집합이고, 그 부분집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

$N$의 존재는 길이에 대한 귀납법으로 보인다. $s = \varepsilon$이면 아무 기호도 나오지 않으므로 $N = 1$이면 된다. $s$에 대해 $N_s$가 그런 자연수라 하고 $a \in \Sigma$라 하자. 1차 언어의 (1)에 의해 $a$는 변수이거나 매개 상수이거나 둘 다 아니고, 앞의 두 경우 $a = x_m$이나 $a = \mathfrak{a}_m$인 $m$이 하나 있다. 그 경우 $N = \max\{N_s, m + 1\}$, 아닌 경우 $N = N_s$로 두자([[absolute-value]]의 두 수의 최대). $m' \ge N$이면 기호열의 (6)에 의해 $x_{m'}$이 $s \frown \langle a \rangle$에 나오는 것은 $s$에 나오거나 $a = x_{m'}$일 때인데, $m' \ge N_s$이므로 앞의 것이 아니고 $m' > m$이거나 $a$가 $x_{m'}$ 꼴이 아니므로 뒤의 것도 아니다. 매개 상수도 같다.

$\Gamma_0$이 원소를 $n$개 갖는 유한집합이면 전단사 $g : \{1, \dots, n\} \to \Gamma_0$이 있다([[finite-set]]의 정의). $g$를 $\Sigma^*$ 위의 길이 $n$인 기호열로 보면 항과 1차 논리식의 (1)에 의해 기호가 $\operatorname{cat}(g)$에 나오는 것은 정확히 어떤 $g(i)$, 곧 $\Gamma_0$의 어떤 원소에 나올 때이다. $\operatorname{cat}(g)$에 대한 $N$이 $\Gamma_0$에 대한 $N$이다.
:::

## 예시와 반례

:::example[항의 길이와 나오는 변수의 집합]
(2)에서 $Y = \mathbb{Z}$, $v(x) = 1$, $H_f(w) = 1 + w(1) + \cdots + w(k)$로 두면 정해지는 함수는 항의 길이입니다. $Y = \mathscr{P}(V)$, $v(x) = \{x\}$, $H_f(w) = w(1) \cup \cdots \cup w(k)$($k = 0$이면 $\emptyset$)로 두면 항에 나오는 변수 전체의 집합이 정해집니다(항에 대한 귀납법과 항과 1차 논리식의 (1)로 확인할 수 있습니다). 예컨대 $t = f\, x_1\, g\, x_2\, x_1$($f$는 두 자리, $g$는 두 자리 함수 기호)에서 그 값은 $\{x_1\} \cup (\{x_2\} \cup \{x_1\}) = \{x_1, x_2\}$입니다. 이 값은 $\emptyset$이 아니므로 $t$는 닫힌 항이 아닙니다.
:::

:::example[부분논리식의 개수와 상한]
$R$을 한 자리 관계 기호라 하고 $A = \forall x_1\, (R x_1 \land R x_2)$로 두면 $\operatorname{cq}(A) = 2$이고
$$
\begin{aligned}
\operatorname{Sub}_M(A) = \{&A,\ (R x_1 \land R x_2), \\
&R x_1,\ R x_2\}
\end{aligned}
$$
이므로 부분논리식은 $4$개이고 상한 $2 \cdot 2 + 1 = 5$보다 작습니다. $A' = (R x_1 \land \forall x_1\, R x_1)$이면 $\operatorname{cq}(A') = 2$이고 부분논리식은 $A'$, $R x_1$, $\forall x_1 R x_1$의 $3$개입니다. 같은 원자 논리식 $R x_1$이 두 번 나와도 집합의 원소로는 하나입니다. 부정이나 양화사가 하나라도 있으면 (6)의 증명의 첫 부등식에서 $<$이 생기고 그것이 두 자리의 부등식을 거쳐 그대로 남으므로, 부분논리식의 개수는 상한보다 작습니다. 두 자리 연결사만 쓰고 원자 논리식이 모두 다른 $(R x_1 \land R x_2)$는 $\operatorname{cq} = 1$이고 부분논리식이 $3$개여서 상한에 닿습니다.
:::

:::counterexample[양화사의 규칙이 변수를 받지 않으면]
(4)에서 $U_Q$를 변수를 받지 않는 함수 $Y \to Y$로 바꾸면, $\forall x_1 A$와 $\forall x_2 A$에 늘 같은 값이 주어집니다. 그래서 "$\forall x A$에서 $A$에 나오는 변수에서 $x$를 뺀 집합" 같은 함수는 그런 규칙으로 정의할 수 없습니다. $A = R x_1$에서 $\forall x_1 A$의 값은 $\emptyset$, $\forall x_2 A$의 값은 $\{x_1\}$이어야 하는데, 두 값을 모두 $U(\{x_1\})$ 하나로 줄 수는 없기 때문입니다.
:::

## 확인 질문

:::check[$\forall x_1 \exists x_2\, \neg\, x_1 \doteq x_2$ 의 연결사와 양화사의 개수는?]
기호열은 $\forall\, x_1\, \exists\, x_2\, \neg \doteq x_1\, x_2$이고, $\forall$, $\exists$, $\neg$가 한 번씩 나오므로 $\operatorname{cq} = 3$입니다. 재귀식으로도 $\operatorname{cq}(x_1 \doteq x_2) = 0$에서 $1$, $2$, $3$으로 늘어납니다.
:::

:::check[기호열 $\langle x_3, \mathfrak{a}_5 \rangle$ 에 대해 (7)의 $N$ 으로 무엇을 잡을 수 있는가?]
$N = 6$이면 됩니다. $m \ge 6$이면 $x_m$과 $\mathfrak{a}_m$은 나오지 않습니다. $N = 5$는 안 됩니다. $\mathfrak{a}_5$가 나오기 때문입니다. 증명의 귀납법을 따르면 $N = \max\{\max\{1, 4\}, 6\} = 6$입니다.
:::
