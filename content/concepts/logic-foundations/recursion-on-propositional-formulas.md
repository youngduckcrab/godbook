---
title: 명제 논리식 위의 재귀
title_en: Recursion on Propositional Formulas
aliases: [논리식에 대한 재귀적 정의, 연결사의 개수, recursive definition on formulas, structural recursion on formulas, number of connectives]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 명제 논리식의 집합은 원자 논리식과 연결사의 연산에 대해 유일하게 읽히므로, 거짓 상수와 명제 변수에서의 값, 그리고 부정과 두 자리 연결사마다 "재료와 그 값에서 결과의 값을 정하는 규칙"을 주면 모든 논리식 위의 함수가 정확히 하나 정해진다. 그 예로 논리식에 나오는 연결사의 개수를 재귀로 정한다.
requires: [recursion-on-uniquely-readable-closure, unique-readability-of-propositional-formulas, propositional-formula, string-of-symbols, closure-under-operations, cartesian-product, function, disjoint-union-count]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Main operator 절(1차 논리), Definition main operator 와 설명 문단, content/first-order-logic/syntax-and-semantics/main-operator.tex:22–69; Subformulas 절(1차 논리), 설명 문단과 Proposition count-subfrms, content/first-order-logic/syntax-and-semantics/subformulas.tex:70–87, 101–105; Valuations and Satisfaction 절(명제 논리), 값 매김의 정의, content/propositional-logic/syntax-and-semantics/valuations-sat.tex:21–57"
    checked: original
    note: "출처는 주연산자의 정의(main-operator.tex:22–50)를 '재귀적 정의'라 부르고, 모든 논리식이 정의의 한 경우에 들고 한 경우에만 들며 재료가 되는 작은 논리식이 하나로 정해지므로 함수가 정의된다고 설명한다(58–69행). 이 설명의 세 조건이 (1)과 재귀 정리의 가정에 해당한다. 명제 논리의 값 매김(valuations-sat.tex:21–57)은 논리식 위의 함수를 거짓 상수, 명제 변수, 각 연결사의 경우로 '귀납적으로(inductively)' 정의하며, 재귀가 성립한다는 증명 없이 쓴다. 이 정의는 (3)의 값만 쓰는 꼴이다. 출처의 Proposition count-subfrms(subformulas.tex:103–104)는 '연결사와 양화사가 n 개인 논리식'이라는 말로 연결사의 개수를 쓴다. (4)의 cn 은 명제 논리식에서 그 개수를 재귀로 정한 것이고, 나오는 자리를 센 수와 같다는 것을 함께 증명했다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
명제 논리의 기호, $\mathrm{PVar}$, $\mathrm{At}$, $\mathrm{Frm}$, 연산 $o_\neg$, $o_\ast$와 보통 표기는 [[propositional-formula|명제 논리식]]의 것이다. "유일하게 읽힌다"와 재귀 정리는 [[recursion-on-uniquely-readable-closure|유일하게 읽히는 닫힘 위의 재귀 정리]]의 것이다. 아래에서 $\ast$는 세 두 자리 연결사 $\land$, $\lor$, $\to$ 가운데 하나이고, "모든 $\ast$에서"는 세 연결사 모두에서라는 뜻이다.

1. (유일하게 읽힌다) $\mathrm{Frm}$은 $\mathrm{At}$와 연산 $o_\neg$, $o_\land$, $o_\lor$, $o_\to$에 대해 유일하게 읽힌다.
2. (논리식 위의 재귀) $Y$가 집합이고, $y_\bot \in Y$, $v : \mathrm{PVar} \to Y$, $H_\neg : \mathrm{Frm} \times Y \to Y$가 함수이며, 각 두 자리 연결사 $\ast$마다 함수 $H_\ast : (\mathrm{Frm} \times Y) \times (\mathrm{Frm} \times Y) \to Y$가 주어져 있으면, 함수 $F : \mathrm{Frm} \to Y$로서 모든 명제 변수 $p_n$, 모든 논리식 $A$, $B$와 모든 $\ast$에서
   $$
   \begin{gathered}
   F(\bot) = y_\bot, \quad F(p_n) = v(p_n), \\
   F(\neg A) = H_\neg\bigl(A, F(A)\bigr), \\
   F\bigl((A \ast B)\bigr) \\
   = H_\ast\bigl((A, F(A)), (B, F(B))\bigr)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. 이 $F$를 "논리식에 대한 **재귀로 정의한**(defined by recursion on formulas) 함수"라 한다.
3. (값만 쓰는 꼴) $Y$, $y_\bot$, $v$가 (2)와 같고 $N : Y \to Y$와 각 $\ast$마다 $M_\ast : Y \times Y \to Y$가 함수이면, 함수 $F : \mathrm{Frm} \to Y$로서 $F(\bot) = y_\bot$, $F(p_n) = v(p_n)$, $F(\neg A) = N(F(A))$, $F((A \ast B)) = M_\ast(F(A), F(B))$인 것이 정확히 하나 있다.
4. (연결사의 개수) (3)에 의해 $\operatorname{cn}(\bot) = \operatorname{cn}(p_n) = 0$, $\operatorname{cn}(\neg A) = \operatorname{cn}(A) + 1$, $\operatorname{cn}((A \ast B)) = \operatorname{cn}(A) + \operatorname{cn}(B) + 1$인 함수 $\operatorname{cn} : \mathrm{Frm} \to \mathbb{Z}$가 하나로 정해지고, $\operatorname{cn}(A)$를 $A$의 **연결사의 개수**라 한다. $\operatorname{cn}(A) \ge 0$이고, $\operatorname{cn}(A)$는 $A(i)$가 연결사 $\neg$, $\land$, $\lor$, $\to$ 가운데 하나인 $i \in \{1, \dots, \operatorname{len}(A)\}$의 개수이다. $\operatorname{cn}(A) = 0$인 것은 정확히 $A$가 원자 논리식일 때이다.
:::

:::english
The symbols, $\mathrm{PVar}$, $\mathrm{At}$, $\mathrm{Frm}$, the operations $o_\neg$, $o_\ast$ and the usual notation are as in "propositional formula"; "uniquely readable" and the recursion theorem are as in "recursion theorem on a uniquely readable closure". Below, $\ast$ ranges over the three two-place connectives.

1. (Unique readability) $\mathrm{Frm}$ is uniquely readable with respect to $\mathrm{At}$ and the operations $o_\neg$, $o_\land$, $o_\lor$, $o_\to$.
2. (Recursion on formulas) Given a set $Y$, $y_\bot \in Y$, $v : \mathrm{PVar} \to Y$, $H_\neg : \mathrm{Frm} \times Y \to Y$ and, for each $\ast$, $H_\ast : (\mathrm{Frm} \times Y) \times (\mathrm{Frm} \times Y) \to Y$, there is exactly one $F : \mathrm{Frm} \to Y$ with $F(\bot) = y_\bot$, $F(p_n) = v(p_n)$, $F(\neg A) = H_\neg(A, F(A))$ and $F((A \ast B)) = H_\ast((A, F(A)), (B, F(B)))$ for all variables, formulas and $\ast$.
3. (Values only) With $Y$, $y_\bot$, $v$ as in (2), $N : Y \to Y$ and $M_\ast : Y \times Y \to Y$, there is exactly one $F : \mathrm{Frm} \to Y$ with $F(\bot) = y_\bot$, $F(p_n) = v(p_n)$, $F(\neg A) = N(F(A))$ and $F((A \ast B)) = M_\ast(F(A), F(B))$.
4. (Number of connectives) By (3) there is a unique $\operatorname{cn} : \mathrm{Frm} \to \mathbb{Z}$ with $\operatorname{cn} = 0$ on atoms, $\operatorname{cn}(\neg A) = \operatorname{cn}(A) + 1$ and $\operatorname{cn}((A \ast B)) = \operatorname{cn}(A) + \operatorname{cn}(B) + 1$. Then $\operatorname{cn}(A) \ge 0$, $\operatorname{cn}(A)$ is the number of positions $i$ at which $A(i)$ is a connective, and $\operatorname{cn}(A) = 0$ exactly when $A$ is atomic.
:::

## 직관

논리식은 원자에서 출발해 연결사를 하나씩 붙여 만들고, [[unique-readability-of-propositional-formulas|유일한 읽기]]에 의해 만드는 방법이 하나뿐입니다. 그래서 "원자에서의 값"과 "재료의 값에서 결과의 값을 얻는 방법"을 정해 두면, 만드는 순서를 따라 모든 논리식의 값이 빠짐없이, 그리고 부딪침 없이 정해집니다. 다음 단원의 진릿값, 부분논리식, 나오는 변수가 모두 이렇게 정의됩니다.

(2)에서 $H_\neg$이 재료의 값 $F(A)$뿐 아니라 재료 $A$ 자신도 받는 것은, 부분논리식의 집합처럼 값을 정할 때 재료 자체가 필요한 경우가 있기 때문입니다. 진릿값처럼 재료의 값만 쓰는 경우에는 (3)이 더 간단합니다.

## 증명

:::idea
유일한 읽기의 (5)가 유일하게 읽힌다는 두 조건을 주고, 일반 재귀 정리의 $G$를 논리식이 아닌 재료에서는 아무 값이나 되도록 늘려 정의하면 된다.
:::

:::hint
(4)의 "나오는 자리의 개수"는 연결사에서 $1$, 나머지 기호에서 $0$인 무게이다. 무게는 이어 붙이기에서 더해진다.
:::

:::proof
**(1)** [[recursion-on-uniquely-readable-closure|재귀 정리 항목]]의 두 조건을 확인한다. 이름표의 집합은 $\{\neg, \land, \lor, \to\}$이다. $\mathrm{Frm}^*$의 원소 $s$로 만든 $o_\neg(s)$, $o_\ast(s)$는 첫째 기호가 연결사이고, 원자 논리식의 첫째 기호는 $\bot$이나 명제 변수이므로 (a)가 성립한다. (b) $o_\ell(s) = o_{\ell'}(s')$이고 $s$, $s'$이 논리식의 기호열이라 하자. 두 값의 첫째 기호는 각각 이름표 $\ell$, $\ell'$인 연결사이므로 $\ell = \ell'$이다. $\ell = \neg$이면 $s = \langle A \rangle$, $s' = \langle A' \rangle$이고 $\neg A = \neg A'$이므로 [[unique-readability-of-propositional-formulas|유일한 읽기]]의 (5)에 의해 $A = A'$, 곧 $s = s'$이다. $\ell = \ast$이면 $s = \langle A, B \rangle$, $s' = \langle A', B' \rangle$이고 $\ast A B = \ast A' B'$이므로 같은 (5)에 의해 $A = A'$, $B = B'$이다. [[string-of-symbols|기호열]]의 (2)에 의해 $s = s'$이다.

**(2)** 원자 논리식 $\langle \bot \rangle$, $\langle p_n \rangle$은 서로 다르므로 $h(\bot) = y_\bot$, $h(p_n) = v(p_n)$은 $\mathrm{At}$에서 $Y$로의 함수이다. 재귀 정리의 $G$를 다음으로 정한다. $x, x' \in \Sigma^*$, $y, y' \in Y$일 때
$$
\begin{gathered}
G_\neg(\langle (x, y) \rangle) = H_\neg(x, y), \\
G_\ast(\langle (x, y), (x', y') \rangle) \\
= H_\ast((x, y), (x', y'))
\end{gathered}
$$
로 두되, $x$나 $x'$이 논리식이 아니면 값을 $y_\bot$으로 둔다. 길이 $1$, $2$인 기호열은 늘어놓아 쓸 수 있으므로($\langle \cdot \rangle$, 기호열의 (2)) 이 $G$는 재귀 정리의 $D'$에서 $Y$로의 함수이다. (1)과 재귀 정리에 의해 $F(b) = h(b)$이고 $F(o_\ell(s)) = G_\ell(s^F)$인 $F : \mathrm{Frm} \to Y$가 정확히 하나 있다. $s = \langle A \rangle$이면 $s^F = \langle (A, F(A)) \rangle$이고 $A$가 논리식이므로 $G_\neg(s^F) = H_\neg(A, F(A))$이다. 두 자리도 같다. 그래서 이 $F$가 (2)의 등식을 만족하고, (2)의 등식을 만족하는 함수는 재귀 정리의 두 등식을 만족하므로 그런 $F$는 하나뿐이다.

**(3)** (2)에서 $H_\neg(A, y) = N(y)$, $H_\ast((A, y), (B, y')) = M_\ast(y, y')$로 둔다.

**(4)** $Y = \mathbb{Z}$, $y_\bot = 0$, $v(p_n) = 0$, $N(y) = y + 1$, $M_\ast(y, y') = y + y' + 1$로 (3)을 쓰면 $\operatorname{cn}$이 하나로 정해진다. $c(a)$를 $a$가 연결사이면 $1$, 아니면 $0$으로 두고 [[string-of-symbols|기호열]]의 (8)의 무게를 $W_1$이라 하고, $s \in \Sigma^*$에 대하여 $s(i)$가 연결사인 $i \in \{1, \dots, \operatorname{len}(s)\}$ 전체의 집합을 $P(s)$로 둔다. $P(s)$가 유한집합이고 원소가 $W_1(s)$개라는 것을 길이에 대한 귀납법(기호열의 (7))으로 보인다. $P(\varepsilon) = \emptyset$이고 $W_1(\varepsilon) = 0$이다. $\operatorname{len}(s) = n$이고 $s$에서 맞다고 하자. $t = s \frown \langle a \rangle$이면 $i \le n$에서 $t(i) = s(i)$이고 $t(n + 1) = a$이므로, $a$가 연결사가 아니면 $P(t) = P(s)$이고, 연결사이면 $P(t) = P(s) \cup \{n + 1\}$이며 $P(s) \subseteq \{1, \dots, n\}$이므로 $n + 1 \notin P(s)$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 어느 경우든 $P(t)$는 유한집합이고 원소가 $W_1(s) + c(a) = W_1(t)$개이다. 그래서 $W_1(A)$는 $A(i)$가 연결사인 $i$의 개수이다. [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로 $W_1(A) = \operatorname{cn}(A)$를 보인다. 원자 논리식은 연결사가 아닌 기호 하나이므로 $W_1 = 0$이다. $W_1(\neg A) = 1 + W_1(A)$이고 $W_1(\ast A B) = 1 + W_1(A) + W_1(B)$이므로(기호열의 (8)), 귀납 가정과 $\operatorname{cn}$의 등식에 의해 두 값이 같다. 개수이므로 $\operatorname{cn}(A) \ge 0$이다. 원자 논리식이면 $\operatorname{cn} = 0$이고, 원자 논리식이 아니면 명제 논리식의 (3)에 의해 첫째 기호가 연결사이므로 $\operatorname{cn}(A) \ge 1$이다.
:::

## 예시와 반례

:::example[길이를 재귀로 다시 얻기]
(3)에서 $Y = \mathbb{Z}$, $y_\bot = 1$, $v(p_n) = 1$, $N(y) = y + 1$, $M_\ast(y, y') = y + y' + 1$로 두면 하나뿐인 $F$가 정해집니다. [[propositional-formula|명제 논리식]]의 (3)에 의해 길이 $\operatorname{len}$도 같은 등식 $\operatorname{len}(\neg A) = \operatorname{len}(A) + 1$, $\operatorname{len}((A \ast B)) = 1 + \operatorname{len}(A) + \operatorname{len}(B)$를 만족하므로, 유일성에 의해 $\mathrm{Frm}$ 위에서 $F = \operatorname{len}$입니다. 예를 들어 $(p_1 \land (p_2 \lor p_3))$에서는
$$
\begin{aligned}
F &= F(p_1) + F((p_2 \lor p_3)) + 1 \\
&= 1 + (1 + 1 + 1) + 1 = 5
\end{aligned}
$$
이고, 기호열 $\land p_1 \lor p_2 p_3$의 길이도 $5$입니다.
:::

:::example[연결사의 개수 세기]
$A = (p_1 \to \neg p_2)$이면
$$
\begin{aligned}
\operatorname{cn}(A) &= \operatorname{cn}(p_1) + \operatorname{cn}(\neg p_2) + 1 \\
&= 0 + (0 + 1) + 1 = 2
\end{aligned}
$$
입니다. 기호열 $\to p_1 \neg p_2$에서 연결사가 놓인 자리는 첫째와 셋째, 두 곳입니다.
:::

:::counterexample[값만으로는 정할 수 없는 함수]
$Y = \mathrm{Frm}$으로 두고 (2)에서 $H_\neg(A, y) = A$, $H_\ast((A, y), (B, y')) = (A \ast B)$, $y_\bot = \bot$, $v(p_n) = p_n$으로 두면, 부정이면 $\neg$을 떼고 그 밖에는 그대로 두는 함수 $F$가 정해집니다. 이 $F$는 (3)의 꼴로는 얻을 수 없습니다. $F(\neg A) = N(F(A))$인 $N$이 있다면 $p_1 = F(\neg p_1) = N(F(p_1)) = N(p_1)$이고 $\neg p_1 = F(\neg \neg p_1) = N(F(\neg p_1)) = N(p_1)$이어서 $p_1 = \neg p_1$이 되는데, 두 기호열은 길이가 다릅니다.
:::

## 확인 질문

:::check[논리식 $A$에 나오는 기호의 개수 $\operatorname{len}(A)$와 연결사의 개수 사이에는 어떤 관계가 있는가?]
$A$에 나오는 부정 기호의 자리 수를 $n_\neg(A)$, 두 자리 연결사의 자리 수를 $n_2(A)$라 하면 $\operatorname{len}(A) - 1 - n_\neg(A) = 2 n_2(A)$입니다. 원자 논리식에서는 양쪽이 $0$이고, $\neg A$로 가면 왼쪽의 $\operatorname{len}$과 $n_\neg$이 함께 $1$씩 늘며, $(A \ast B)$로 가면 왼쪽이 $(\operatorname{len}(A) - 1 - n_\neg(A)) + (\operatorname{len}(B) - 1 - n_\neg(B)) + 2$가 되므로 논리식에 대한 귀납법으로 확인할 수 있습니다.
:::

:::check[(2)에서 $Y$가 공집합일 수 있는가?]
없습니다. (2)는 $y_\bot \in Y$를 요구합니다. 실제로 $F(\bot)$의 값이 있어야 하므로 $\mathrm{Frm}$에서 공집합으로의 함수는 없습니다.
:::
