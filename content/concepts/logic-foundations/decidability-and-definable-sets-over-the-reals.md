---
title: 실수의 1차 이론
title_en: The First-Order Theory of the Real Numbers
aliases: [실수체의 결정가능성, 실폐체의 이론의 결정가능성, 실수에서 정의가능한 집합, 타르스키–자이덴베르크 정리, 준대수적 집합, decidability of real closed fields, Tarski–Seidenberg theorem, semialgebraic set]
kind: theorem
proof: full
field: logic-foundations
msc: ["03B25", "03C64", "14P10"]
level: undergrad
summary: "덧셈과 곱셈과 순서로 적은 문장 가운데 실수에서 참인 것 전체는 결정가능하다. 실폐체에서 정의가능한 집합은 다항식의 부호 조건으로 적히고, 한 변수이면 유한 개의 점과 열린 구간의 합집합이다. 그래서 정수의 집합과 사인 함수는 실수에서 정의가능하지 않다. 매개변수 없이 정의할 수 있는 실수는 정확히 대수적 수이다."
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, formula-with-parameters, substructure, elementary-substructure, definable-set, decidable-theory-in-a-sublanguage, quantifier-elimination, quantifier-elimination-criterion, quantifier-elimination-for-real-closed-fields, fields-as-structures, sign-table, ordered-field, real-closed-field, true-arithmetic-is-not-axiomatizable, axiomatizable-theory, godel-numbering-of-strings, numeral-and-substitution-are-primitive-recursive, code-of-finite-sequence, primitive-recursive-function, basic-primitive-recursive-functions, partial-recursive-function, decidable-set-and-relation, mathematical-induction, finite-set, algebraic-number, transcendence-of-pi, polynomial-ring, factor-theorem-for-polynomials, substitution-in-several-variables, upper-bound-and-supremum, rational-and-irrational-numbers, rationals-are-dense, arithmetic-of-irrational-numbers, square-root-exists, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions]
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "1절 Introduction p.2; 6.3절 Decidability of the theory of real closed fields and consequences pp.34–35"
    checked: original
    note: "출처 p.2 는 실폐체의 이론이 결정가능하다는 것을 타르스키가 처음 세웠다고 적는다. 6.3절은 양화사 제거에서 결정가능성이 나온다는 것이 잘 알려져 있다고 하고, 자기들의 형식화에서는 그것이 문장의 참을 계산하는 절차가 된다고 말한다. (1)의 증명은 길이 다르다. 이 항목은 양화사를 없애는 절차를 만들지 않고, 결정가능한 공리 집합이 모든 문장을 가르면 그 정리 전체가 결정가능하다는 것을 쓴다."
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Definition 2와 Theorem 3 (Projection Theorem), p.2"
    checked: original
    note: "출처 Definition 2 는 다항식의 0 이상 조건 유한 개로 정한 집합들의 불 결합을 semialgebraic set 이라 한다. (2)의 (i)의 집합이 이것이다. Theorem 3 은 그런 집합의 다항식 상이 다시 그런 집합이라는 것이고 예로 사영을 든다. (2)의 (ii)가 사영에 대한 이 사실이다. 출처는 직접 증명할 수도 있고 양화사 제거에서 얻을 수도 있다고 말하며 증명은 적지 않는다."
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Axiomatizable Complete Theories are Decidable 절, content/incompleteness/theories-computability/complete-decidable.tex:13–37"
    checked: original
    note: "공리화 가능하고 complete 인 이론은 결정가능하다는 보조정리이다. (1)은 이것을 실폐체의 이론에 쓴 것이고, 실제로는 항목 '부분 언어의 이론의 결정가능성'의 꼴로 인용한다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어 $L_A$와 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, $L_{\mathrm{ring}}$과 값 $q(\vec{a})$는 [[fields-as-structures|체를 구조로 보기]]의 것이다. 순서체를 $L_A$-구조로 보는 것과 실폐체의 이론 $T_{\mathrm{rcf}}$는 [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 것이다. 결정가능한 문장 집합은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, 문장 집합이 결정가능하다는 것은 그 원소의 괴델 수 전체가 [[decidable-set-and-relation|결정가능 집합]]이라는 말이다. $S$ 위에서 정의가능하다, 정의가능하다, 매개변수 없이 정의가능하다, 정의가능한 함수는 [[definable-set|정의가능한 집합]]의 것이고, 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 부호 $\operatorname{sgn}$은 [[ordered-field|순서체]]의 것이고, 상계와 최소상계는 [[upper-bound-and-supremum|상계와 상한]]의 정의를 순서체에 그대로 쓴다.

순서체 $R$에서 $R$ 전체와, $a, b \in R$에 대한 집합 $\{y : y < b\}$, $\{y : a < y\}$, 그리고 $a < b$일 때의 $\{y : a < y < b\}$를 이 항목에서 $R$의 **열린 구간**이라 한다.

다음이 성립한다. 아래에서 $R$은 실폐체이고 $n$은 $0$ 이상인 정수이다.

1. (결정가능성)
   - (i) $T_{\mathrm{rcf}}$는 결정가능하다.
   - (ii) $\mathbb{R}$에서 참인 $L_A$-문장 전체의 집합은 결정가능하다. $R$에서 참인 $L_A$-문장 전체의 집합도 이것과 같다.
   - (iii) 체 $\mathbb{R}$에서 참인 $L_{\mathrm{ring}}$-문장 전체의 집합은 결정가능하다.
2. (정의가능한 집합과 다항식의 부호) $X \subseteq R^{\{1, \dots, n\}}$이고 $S \subseteq R$이라 하자.
   - (i) $X$가 $S$ 위에서 정의가능한 것은 정확히, 정수 $k, m \ge 0$과 $q_1, \dots, q_m \in \mathbb{Z}[X_1, \dots, X_{n+k}]$, $S$의 원소의 길이 $k$인 열 $\vec{c}$, 집합 $\Delta \subseteq \{-1, 0, 1\}^m$이 있어
     $$
     \begin{aligned}
     X = \{&\vec{a} \in R^{\{1, \dots, n\}} : \\
     &(\operatorname{sgn} q_1(\vec{a}, \vec{c}), \dots, \\
     &\quad \operatorname{sgn} q_m(\vec{a}, \vec{c})) \in \Delta\}
     \end{aligned}
     $$
     일 때이다.
   - (ii) (타르스키–자이덴베르크) $X \subseteq R^{\{1, \dots, n+l\}}$이 (i)의 꼴이면, 어떤 $\vec{b} \in R^{\{1, \dots, l\}}$에서 $\vec{a} \frown \vec{b} \in X$인 $\vec{a} \in R^{\{1, \dots, n\}}$ 전체의 집합도 같은 $S$로 (i)의 꼴이다.
3. (한 변수) $Y \subseteq R$이라 하자.
   - (i) $Y$가 정의가능한 것은 정확히 $Y$가 유한 개의 점과 유한 개의 열린 구간의 합집합일 때이다. 점이나 구간이 하나도 없어도 된다.
   - (ii) $Y$가 정의가능하고 무한집합이면, $a < b$이고 $\{y : a < y < b\} \subseteq Y$인 $a, b \in R$이 있다.
   - (iii) $Y$가 정의가능하고 공집합이 아니며 위로 유계이면, $Y$는 $R$ 안에 최소상계를 갖는다.
4. (정수는 실수에서 정의가능하지 않다) 모든 원소가 유리수인 $\mathbb{R}$의 무한 부분집합은 $\mathbb{R}$에서 정의가능하지 않다. 특히 $\mathbb{Z}_{\ge 0}$, $\mathbb{Z}$, $\mathbb{Q}$는 매개변수를 써도 $\mathbb{R}$에서 정의가능하지 않다. $\mathfrak{N}$은 $\mathbb{R}$의 부분구조이고, $\mathfrak{N}$에서 참인 $L_A$-문장 전체의 집합은 결정가능하지 않지만 $\mathbb{R}$에서 참인 $L_A$-문장 전체의 집합은 결정가능하다.
5. (대수적 수)
   - (i) 실수인 [[algebraic-number|대수적 수]] 전체의 체는 $\mathbb{R}$의 초등 부분구조이다.
   - (ii) 실수 $r$에 대하여 $\{r\}$이 $\mathbb{R}$에서 매개변수 없이 정의가능한 것은 정확히 $r$이 대수적 수일 때이다.
6. (함수의 예)
   - (i) $\{a \in \mathbb{R} : a \ge 0\}$에서 정의되고 $a$에서 값이 $\sqrt{a}$인 함수는 $\mathbb{R}$에서 매개변수 없이 정의가능하다.
   - (ii) 함수 $\sin : \mathbb{R} \to \mathbb{R}$은 $\mathbb{R}$에서 정의가능하지 않다.
:::

:::english
For an ordered field $R$, the set $R$ itself, the sets $\{y : y < b\}$ and $\{y : a < y\}$, and the sets $\{y : a < y < b\}$ with $a < b$ are called **open intervals** of $R$ in this entry. Ordered fields are regarded as $L_A$-structures as in [[quantifier-elimination-for-real-closed-fields]]. Below, $R$ is a real closed field and $n \ge 0$.

1. (Decidability)
   - (i) $T_{\mathrm{rcf}}$ is decidable.
   - (ii) The set of all $L_A$-sentences true in $\mathbb{R}$ is decidable. It equals the set of all $L_A$-sentences true in $R$.
   - (iii) The set of all $L_{\mathrm{ring}}$-sentences true in the field $\mathbb{R}$ is decidable.
2. (Definable sets and signs of polynomials) Let $X \subseteq R^{\{1, \dots, n\}}$ and $S \subseteq R$.
   - (i) $X$ is definable over $S$ if and only if there are $k, m \ge 0$, $q_1, \dots, q_m \in \mathbb{Z}[X_1, \dots, X_{n+k}]$, a sequence $\vec{c}$ of length $k$ in $S$, and $\Delta \subseteq \{-1, 0, 1\}^m$ such that $X$ is the set of all $\vec{a}$ with $(\operatorname{sgn} q_1(\vec{a}, \vec{c}), \dots, \operatorname{sgn} q_m(\vec{a}, \vec{c})) \in \Delta$.
   - (ii) (Tarski–Seidenberg) If $X \subseteq R^{\{1, \dots, n+l\}}$ is of the form in (i), then so is, with the same $S$, the set of all $\vec{a} \in R^{\{1, \dots, n\}}$ with $\vec{a} \frown \vec{b} \in X$ for some $\vec{b} \in R^{\{1, \dots, l\}}$.
3. (One variable) Let $Y \subseteq R$.
   - (i) $Y$ is definable if and only if it is a union of finitely many points and finitely many open intervals. There may be no points or no intervals.
   - (ii) If $Y$ is definable and infinite, there are $a < b$ in $R$ with $\{y : a < y < b\} \subseteq Y$.
   - (iii) If $Y$ is definable, nonempty and bounded above, then it has a least upper bound in $R$.
4. (The integers are not definable in the reals) No infinite subset of $\mathbb{R}$ all of whose elements are rational is definable in $\mathbb{R}$. In particular $\mathbb{Z}_{\ge 0}$, $\mathbb{Z}$ and $\mathbb{Q}$ are not definable in $\mathbb{R}$, even with parameters. The structure $\mathfrak{N}$ is a substructure of $\mathbb{R}$; the set of all $L_A$-sentences true in $\mathfrak{N}$ is not decidable, while the set of all $L_A$-sentences true in $\mathbb{R}$ is.
5. (Algebraic numbers)
   - (i) The field of all real algebraic numbers is an elementary substructure of $\mathbb{R}$.
   - (ii) For a real number $r$, the set $\{r\}$ is definable without parameters in $\mathbb{R}$ if and only if $r$ is algebraic.
6. (Functions)
   - (i) The function on $\{a \in \mathbb{R} : a \ge 0\}$ with value $\sqrt{a}$ at $a$ is definable without parameters in $\mathbb{R}$.
   - (ii) The function $\sin : \mathbb{R} \to \mathbb{R}$ is not definable in $\mathbb{R}$.
:::

## 직관

$0$ 이상의 정수의 덧셈과 곱셈에 관한 문장은 참인지 가려 주는 절차가 없습니다. 그런데 이 수들보다 훨씬 많은 수가 들어 있는 실수에서는 그런 절차가 있습니다. 이상하게 들리지만, 실수에서는 "$x$는 정수이다"라고 말할 방법이 없기 때문에 생기는 일입니다. "모든 정수에 대하여"로 시작하는 질문을 실수에 대한 문장으로 그대로 옮겨 적을 수가 없습니다.

말할 방법이 없다는 것은 그림으로 보입니다. 다항식 하나의 부호는 유한 개의 근에서만 바뀝니다. 다항식 유한 개의 부호로 정한 실수의 집합은 그래서 수직선을 유한 개의 점에서 자르고 몇 조각을 골라 칠한 것입니다. (2)와 (3)은 "어떤"과 "모든"을 아무리 겹쳐 써도 이보다 복잡한 집합이 나오지 않는다고 말합니다. 정수의 집합은 점이 무한히 흩어져 있어 이런 모양이 아니고, 사인 함수의 근도 그렇습니다.

(3)의 (iii)은 실폐체에 최소상계 성질이 어디까지 남아 있는지를 보여 줍니다. 실폐체의 아무 부분집합에나 최소상계가 있는 것은 아니지만, 정의가능한 부분집합에는 있습니다.

(1)의 절차는 "$T_{\mathrm{rcf}}$에서 $A$의 도출과 $\neg A$의 도출을 차례로 찾는다"는 것입니다. 둘 가운데 하나는 반드시 있으므로 끝이 납니다. 결정가능하다는 것은 이런 절차가 있다는 말이고, 답이 언제 나오는지에 대해서는 아무것도 말하지 않습니다.

## 증명

:::idea
(1)은 $\mathrm{IV}_n$의 괴델 수를 $n$에서 계산하는 원시 재귀 함수를 적고, 모든 문장을 가르는 결정가능한 이론에 관한 정리를 쓴다. (2)는 양화사 제거와, 원자 논리식을 다항식의 부호로 읽는 것이다. (3)은 다항식들의 근으로 $R$을 자르면 조각마다 부호가 일정하다는 [[sign-table|부호표]]의 (1)에서 나온다. (4)–(6)은 (3)의 모양이 될 수 없는 집합을 찾는 일이다.
:::

:::hint
$\mathrm{IV}_n$에 나오는 항 $h_n^z$은 $h_{n-1}^z$에서 어떻게 만들어지는가? 괴델 수에서는 이것이 무엇이 되는가?
:::

:::hint
(3)에서 $q_j(y, \vec{c})$를 $y$의 다항식으로 보고, $0$이 아닌 것의 근을 모두 모은 유한집합으로 $R$을 잘라 보라.
:::

:::hint
(6)의 (ii)에서 $\sin$이 정의가능하면 $\sin a = 0$인 $a$ 전체의 집합도 정의가능하다. 이 집합은 (3)의 (ii)를 만족하는가?
:::

:::proof
**(1)** (i) $T_{\mathrm{rcf}}$는 유한집합 $T_{\mathrm{of}}$와 $\{\mathrm{IV}_n : n \ge 0\}$의 합집합이다. [[decidable-theory-in-a-sublanguage|부분 언어의 이론의 결정가능성]]의 (5)의 (i)에 의해 뒤의 집합이 결정가능하다는 것을 보이면 되고, (5)의 (ii)에 의해 $n$에서 값이 $\ulcorner \mathrm{IV}_n \urcorner$인 $1$자리 함수 $f$가 재귀 함수이고 모든 $n$에서 $n \le f(n)$임을 보이면 된다.

부등식부터 보인다. 기호열 $\mathrm{IV}_n$은 $\forall x_1, \dots, \forall x_{n+3}$으로 시작하므로 길이가 $n$ 이상이고, [[godel-numbering-of-strings|기호열의 괴델 수]]의 (3)에 의해 길이는 괴델 수 이하이다.

$f$가 원시 재귀임을 보인다. $\operatorname{conc}$, $\operatorname{app}$은 [[code-of-finite-sequence|유한열의 부호]]의 원시 재귀 함수이고, 괴델 수에서 $\operatorname{conc}$은 이어 붙이기이다(기호열의 괴델 수의 (2)). 기호열의 괴델 수의 (1)과 (2)에 의해 $\operatorname{sc}(x_i) = 8i + 4$, $\ulcorner x_i \urcorner = 16i + 9$이고
$$
\begin{gathered}
\ulcorner \langle \dot{<} \rangle \urcorner = 577, \quad \ulcorner \langle \dot{+} \rangle \urcorner = 289, \\
\ulcorner \langle \dot{\times} \rangle \urcorner = 801, \quad \ulcorner \dot{0} \urcorner = 97
\end{gathered}
$$
이다. $2$자리 함수 $V$를
$$
\begin{aligned}
&V(c, 0) = 57, \\
&V(c, k+1) \\
&\quad = \operatorname{conc}\bigl(\operatorname{conc}(289, \\
&\qquad \operatorname{conc}(\operatorname{conc}(801, V(c, k)), \\
&\qquad c)), 16k + 73\bigr)
\end{aligned}
$$
로 정하면 $V$는 원시 재귀 함수이다. $57 = \ulcorner x_3 \urcorner$이고 $16k + 73 = \ulcorner x_{k+4} \urcorner$이며 $h_{k+1}^z$는 기호열 $\dot{+}\, \dot{\times}\, h_k^z\, z\, x_{k+4}$이므로, $k$에 대한 귀납으로 모든 변수 $z$에서 $V(\ulcorner z \urcorner, k) = \ulcorner h_k^z \urcorner$이다. 항 $t$, $t'$의 괴델 수에서 $t \mathrel{\dot{<}} t'$의 괴델 수를 내는 함수, $\langle a, b \rangle$에서 값이 $\operatorname{conc}(\operatorname{conc}(577, a), b)$인 함수는 원시 재귀이고, 같음과 연결사와 양화로 논리식을 만드는 함수도 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 원시 재귀이다. $D_n \to E_n$은 $h_n^{x_1}$, $h_n^{x_2}$, $h_n^{x_{n+4}}$와 $x_1$, $x_2$, $x_{n+4}$, $\dot{0}$에서 이런 함수를 정해진 횟수만큼 써서 만들어지고, $\ulcorner x_{n+4} \urcorner$와 $\operatorname{sc}(x_{n+4})$는 $n$의 원시 재귀 함수이다. 따라서 $n$에서 값이 $\ulcorner D_n \to E_n \urcorner$인 함수 $u$는 원시 재귀 함수이다.

끝으로 $3$자리 함수 $W$를
$$
\begin{aligned}
&W(a, m, 0) = a, \\
&W(a, m, j+1) \\
&\quad = \operatorname{conc}(\operatorname{app}(23, 8(m \mathbin{\dot{-}} j) + 4), \\
&\qquad\quad W(a, m, j))
\end{aligned}
$$
로 정하면 $W$는 원시 재귀 함수이고, $j < m$이면 $W(a, m, j+1)$은 $W(a, m, j)$가 괴델 수인 논리식 앞에 $\forall x_{m-j}$를 붙인 것의 괴델 수이다. 닫기의 정의에 의해 $f(n) = W(u(n), n+3, n+3)$이다. 그러므로 $f$는 원시 재귀 함수, 따라서 재귀 함수이다.

(ii) [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 (2)와 (4)에 의해 $\mathbb{R}$은 $T_{\mathrm{rcf}}$의 모형이고 $T_{\mathrm{rcf}}$는 모든 $L_A$-문장을 가른다. (i)과 부분 언어의 이론의 결정가능성의 (4)를 $L = L_A$에 쓴다. $R \equiv \mathbb{R}$이므로 $R$에서 참인 $L_A$-문장은 $\mathbb{R}$에서 참인 것과 같다.

(iii) $L_{\mathrm{ring}}$-문장이 체 $\mathbb{R}$에서 참인 것은 순서체 $\mathbb{R}$에서 참인 것과 같다([[formula-with-parameters|원소를 넣은 논리식]]의 (9)의 (i)). 그래서 이 집합의 괴델 수 전체는 (ii)의 것과 $\ulcorner \mathrm{Sent}_{L_{\mathrm{ring}}} \urcorner$의 교집합이다. 뒤의 것은 부분 언어의 이론의 결정가능성의 (1)의 (i)에 의해 원시 재귀 관계이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (7)에 의해 교집합은 결정가능 집합이다.

**(2)** (i) $X$가 $S$ 위에서 정의가능하다고 하자. 타르스키의 양화사 제거의 (3)과 [[definable-set|정의가능한 집합]]의 (6)에 의해, 양화사 없는 $(n+k)$-논리식 $B$와 $S$의 원소의 길이 $k$인 열 $\vec{c}$가 $X$를 정의한다. [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (1)의 (ii)에 의해 $B$의 참은 원자 논리식인 $(n+k)$-논리식 $C_1, \dots, C_m$의 진릿값 열이 어떤 집합 $\Delta_0$에 속하는지로 정해지고, 타르스키의 양화사 제거의 (1)의 (i)에 의해 $C_j$의 참은 어떤 $q_j \in \mathbb{Z}[X_1, \dots, X_{n+k}]$의 값의 부호가 $S_j \subseteq \{-1, 0, 1\}$에 속하는지로 정해진다. $w \in \{-1, 0, 1\}^m$ 가운데, $w_j \in S_j$이면 $1$, 아니면 $0$인 열이 $\Delta_0$에 속하는 것 전체를 $\Delta$로 두면 요구한 꼴이다.

거꾸로 $X$가 이런 꼴이라 하자. $q \in \mathbb{Z}[X_1, \dots, X_{n+k}]$에 대하여 $B_{q,0} = [q = 0]$, $B_{q,1} = [q > 0]$, $B_{q,-1} = [-q > 0]$으로 두면, 타르스키의 양화사 제거의 (1)의 (ii)와 원소를 넣은 논리식의 (8)에 의해 유한 선언
$$
\textstyle\bigvee_{w \in \Delta} \bigwedge_{j=1}^{m} B_{q_j, w_j}
$$
와 $\vec{c}$가 $X$를 정의한다. $\Delta$의 원소는 한 번씩 한 가지 순서로 늘어놓는다.

(ii) (i)에 의해 $X$는 $S$ 위에서 정의가능하고, 정의가능한 집합의 (1)의 (iv)에 의해 사영한 집합도 $S$ 위에서 정의가능하다. 다시 (i)을 쓴다.

**(3)** (i) $Y$가 정의가능하다고 하고 (2)의 (i)로 $q_1, \dots, q_m \in \mathbb{Z}[X_1, \dots, X_{1+k}]$, $\vec{c}$, $\Delta$를 잡자. 정수를 $R$의 원소로 옮기고 $X_1$에 $Y_1$을, $X_{1+i}$에 $c_i$를 대입해 얻는 $R[Y_1]$의 원소를 $f_j$라 하면($Y_1$은 $R$ 위의 다항식환의 부정원이다), [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (5)에 의해 모든 $y \in R$에서 $f_j(y) = q_j(y, \vec{c})$이다. $f_{m+1} = 1$을 더하고, $E$를 $0$이 아닌 $f_j$들의 근 전체의 집합, $y_1 < \cdots < y_N$을 $E$를 크기순으로 늘어놓은 열이라 하자. $E$는 유한집합이고, 부호표의 (1)에 의해 $E$가 $R$을 나눈 $N + 1$개의 열린 자리마다 $f_1, \dots, f_{m+1}$의 부호가 일정하다. 따라서 열린 자리마다 $Y$에 포함되거나 $Y$와 만나지 않는다. 열린 자리는 열린 구간이므로 $Y$는 $E$의 점 몇 개와 열린 구간 몇 개의 합집합이다.

거꾸로 점 하나로 된 집합과 열린 구간은 정의가능하다. 예컨대 $\{y : a < y < b\}$는 $x_2 \mathrel{\dot{<}} x_1 \land x_1 \mathrel{\dot{<}} x_3$과 $\langle a, b \rangle$이 정의한다. 유한 합집합은 정의가능한 집합의 (1)의 (i)에 의해 정의가능하다.

(ii) (i)에 의해 $Y$는 유한 개의 점과 유한 개의 열린 구간의 합집합이고, 무한집합이므로 열린 구간 $J$를 적어도 하나 포함한다. $J$는 공집합이 아니며(순서체의 (4)의 (i)), $J$의 원소 $c$를 하나 잡으면 같은 (4)의 (i)에 의해 $c < d$인 $J$의 원소 $d$가 있다. $\{y : c < y < d\} \subseteq J \subseteq Y$이다.

(iii) (i)의 증명의 $E$와 열린 자리 $J_0, \dots, J_N$을 쓴다. $Y$는 $J_0, \{y_1\}, J_1, \dots, \{y_N\}, J_N$ 가운데 몇 개의 합집합이고 공집합이 아니므로, 이 차례에서 $Y$에 포함되는 마지막 것을 $Z$라 하자. $Y$의 다른 원소는 모두 $Z$의 어느 원소보다도 작다. $J_N$은 위로 유계가 아니므로 $Z \ne J_N$이다. $Z = \{y_j\}$이면 $y_j$는 $Y$의 가장 큰 원소이므로 최소상계이다. $Z = J_j$이고 $j < N$이면 $y_{j+1}$은 $Y$의 상계이다. $e < y_{j+1}$이라 하자. $j \ge 1$이면 $e$와 $y_j$ 가운데 큰 것을, $j = 0$이면 $e$를 $e'$이라 하자. 순서체의 (4)의 (i)에 의해 $e' < y < y_{j+1}$인 $y \in R$이 있고, $y \in J_j \subseteq Y$이고 $e < y$이므로 $e$는 상계가 아니다. 따라서 $y_{j+1}$이 최소상계이다.

**(4)** $a, b \in \mathbb{R}$이고 $a < b$이면 $a < y < b$인 무리수 $y$가 있다. 실제로 [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $a - \sqrt{2} < r < b - \sqrt{2}$인 유리수 $r$이 있고, $r + \sqrt{2}$는 [[square-root-exists|제곱근의 존재]]의 (3)과 [[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (1)의 (i)에 의해 무리수이다. 그러므로 모든 원소가 유리수인 집합은 $\{y : a < y < b\}$ 꼴의 집합을 포함하지 않고, 그것이 무한집합이면 (3)의 (ii)에 의해 정의가능하지 않다.

$\mathbb{Z}_{\ge 0}$은 $\mathbb{R}$의 $0$을 원소로 갖고, $1$을 더하는 것과 덧셈과 곱셈에 대해 닫혀 있으며, 연산과 순서는 어느 쪽에서 보아도 같다. 따라서 $\mathfrak{N}$은 $\mathbb{R}$의 부분구조이다. $\mathfrak{N}$에서 참인 문장 전체가 결정가능하지 않다는 것은 [[true-arithmetic-is-not-axiomatizable|𝔑 에서 참인 문장 전체는 결정가능한 공리 집합의 정리 전체가 아니다]]의 (3)이고, 나머지는 (1)이다.

**(5)** (i) [[real-closed-field|실폐체]]의 (7)의 (iii)에 의해 이 체는 물려받은 순서로 실폐체이므로 타르스키의 양화사 제거의 (5)를 쓴다.

(ii) $r$이 대수적 수라 하자. 대수적 수와 초월수의 (2)에 의해 $q(r) = 0$이고 $0$이 아닌 정수 계수 다항식 $q$가 있다. $q$의 실근은 유한 개이므로 유리수의 조밀성에 의해, $p < r < p'$이고 $p$와 $p'$ 사이에 있는 $q$의 근이 $r$뿐인 유리수 $p$, $p'$이 있다. 공통의 분모인 자연수 $w$로 $p = u/w$, $p' = u'/w$로 쓰면
$$
\begin{aligned}
\{r\} = \{&a \in \mathbb{R} : q(a) = 0, \\
&wa - u > 0,\ u' - wa > 0\}
\end{aligned}
$$
이다. (2)의 (i)에 의해 이것은 매개변수 없이 정의가능하다.

거꾸로 $\{r\}$이 매개변수 없이 정의가능하다고 하고 (2)의 (i)로 $S = \emptyset$, $k = 0$인 $q_1, \dots, q_m \in \mathbb{Z}[X_1]$과 $\Delta$를 잡자. (3)의 (i)의 증명에서처럼 $\mathbb{R}[Y_1]$의 원소 $f_1, \dots, f_{m+1}$과 $E$를 두면, $r \notin E$일 때 $r$을 원소로 갖는 열린 자리가 $\{r\}$에 포함된다. 그러나 열린 자리는 (3)의 (ii)의 증명에서 보았듯이 원소를 둘 이상 갖는다. 따라서 $r \in E$이고, $r$은 $0$이 아닌 정수 계수 다항식의 근이다. 대수적 수와 초월수의 (2)에 의해 $r$은 대수적 수이다.

**(6)** (i) $\Gamma = \{\langle a, b \rangle : a \ge 0,\ b = \sqrt{a}\}$는 제곱근의 존재의 (1)에 의해 $b \ge 0$이고 $b^2 - a = 0$인 $\langle a, b \rangle$ 전체이므로 (2)의 (i)의 꼴이다.

(ii) $\sin$이 정의가능하다고 하면 $\{\langle a, b \rangle : b = \sin a\}$가 정의가능하고, 정의가능한 집합의 (1)의 (v)로 $b$에 $0$을 넣으면 $Y = \{a \in \mathbb{R} : \sin a = 0\}$도 정의가능하다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $Y = \{\pi k : k \in \mathbb{Z}\}$이고, [[definition-of-pi|원주율]]의 (4)에 의해 $\pi > 0$이므로 $Y$는 무한집합이고 서로 다른 두 원소의 차의 절댓값은 $\pi$ 이상이다. $a < b$이면 $\{y : a < y < b\}$에는 차가 $0$보다 크고 $\pi$보다 작은 두 원소가 있으므로 이 집합은 $Y$에 포함되지 않는다. 이것은 (3)의 (ii)에 어긋난다.
:::

## 예시와 반례

:::example[양화사로 정한 집합을 구간으로 적기]
$Y = \{a \in \mathbb{R} : \text{어떤 실수 } y \text{에서 } y^3 - 3y + a = 0 \text{이고 } y > 1\}$이라 합시다. 정의에 "어떤 $y$"가 들어 있지만 (3)에 의해 $Y$는 점과 구간 유한 개의 합집합입니다. 실제로 조건은 $a = 3y - y^3$이라는 것입니다. $y > 1$에서 $3y - y^3$의 도함수 $3 - 3y^2$은 음수이므로, 값은 $y = 1$일 때의 $2$에서 줄어들기만 하고 얼마든지 작아집니다. 그래서 $2$보다 작은 값이 빠짐없이 나옵니다. 곧 $Y = \{a : a < 2\}$입니다.

$y > 1$을 $y > 0$으로 바꾸면 $\{a : a \le 2\}$가 되고, 이것은 열린 구간 $\{a : a < 2\}$와 점 $2$의 합집합입니다.
:::

:::counterexample[산술에서는 정의가능하고 실수에서는 정의가능하지 않은 집합]
짝수인 $0$ 이상의 정수 전체의 집합을 봅시다. $\mathfrak{N}$에서는 $\exists x_2\, x_1 \doteq x_2 \mathbin{\dot{+}} x_2$가 이 집합을 정의합니다. 같은 논리식이 $\mathbb{R}$에서 정의하는 것은 $\mathbb{R}$ 전체입니다. 모든 실수가 어떤 실수의 두 배이기 때문입니다. $\mathbb{R}$에서는 어떤 논리식으로도, 매개변수를 써도 이 집합을 정의할 수 없습니다. (4)가 말하는 대로 모든 원소가 유리수인 무한집합이기 때문입니다.
:::

:::counterexample[정의가능하지 않은 부분집합에 (3)의 (iii)을 쓰는 것]
실수인 대수적 수 전체의 체 $R_0$는 실폐체입니다. $Y = \{a \in R_0 : a < \pi\}$는 $R_0$에서 공집합이 아니고 $4$를 상계로 갖습니다. 그러나 $R_0$ 안에 최소상계가 없습니다. [[transcendence-of-pi|π 는 초월수이므로]] $\pi \notin R_0$이고, $R_0$의 원소 $e$가 $\pi$보다 작으면 $e$와 $\pi$ 사이에, 크면 $\pi$와 $e$ 사이에 유리수가 있기 때문입니다. 따라서 $Y$는 $R_0$에서 정의가능하지 않습니다.
:::

## 확인 질문

:::check[ℝ 의 이론은 결정가능한데 그 안에 들어 있는 𝔑 의 이론은 왜 그렇지 않을 수 있는가?]
$\mathfrak{N}$이 $\mathbb{R}$의 부분구조라는 것은 원소끼리의 덧셈, 곱셈, 비교가 같다는 뜻일 뿐, 양화사의 범위까지 같다는 뜻이 아닙니다. "모든 $0$ 이상의 정수 $x$에 대하여"를 $\mathbb{R}$의 문장으로 옮기려면 "$x$가 $0$ 이상의 정수이면"을 $L_A$-논리식으로 적어야 합니다. (4)는 그런 논리식이 없다고 말합니다. 만일 있었다면 $\mathfrak{N}$에 대한 문장을 $\mathbb{R}$에 대한 문장으로 바꾸어 (1)로 참인지 가릴 수 있었을 것입니다.
:::

:::check[π 하나를 매개변수로 써도 된다면 {π} 는 정의가능한가?]
정의가능합니다. 논리식 $x_1 \doteq x_2$와 매개변수 $\pi$가 $\{\pi\}$를 정의합니다. (5)의 (ii)가 막는 것은 매개변수 없는 정의입니다. $\pi$는 초월수이므로 $0$, $1$, 덧셈, 곱셈, 순서만으로는 논리식 하나로 $\pi$를 다른 실수와 구별할 수 없습니다.
:::
