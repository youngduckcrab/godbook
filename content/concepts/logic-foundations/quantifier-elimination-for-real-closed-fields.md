---
title: 타르스키의 양화사 제거
title_en: Quantifier Elimination for Real Closed Fields
aliases: [실폐체의 양화사 제거, 실폐체의 이론, 순서체의 이론, 옮김 원리, 타르스키의 옮김 원리, Tarski transfer principle, theory of real closed fields, quantifier elimination for real closed fields]
kind: theorem
proof: full
field: logic-foundations
msc: ["03C10", "03C64", "12J15"]
level: undergrad
summary: "순서체를 산술의 언어의 구조로 보고, 실폐체의 이론이 양화사를 제거한다는 것을 증명한다. 그래서 실폐체는 모두 실수체와 같은 문장을 참으로 하고, 실폐체 사이의 포함은 초등 부분구조이다. 다항식의 등식과 부등식의 연립은 계수의 순서체를 품는 실폐체 하나에서 풀리면 그런 모든 실폐체에서 풀린다. 순서 기호를 빼면 양화사를 제거하지 못한다."
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, reduct-and-expansion-of-structures, isomorphic-structures, theory-and-elementary-equivalence, theories-that-decide-every-sentence, formula-with-parameters, compactness-with-parameters, substructure, quantifier-free-formulas-and-embeddings, elementary-substructure, quantifier-elimination, quantifier-elimination-criterion, fields-as-structures, field, subfield, ring, ring-homomorphism, ordered-field, real-closed-field, sign-table, sign-table-with-parameters, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomial-ring-in-several-variables, substitution-in-several-variables, factor-theorem-for-polynomials, finite-set, mathematical-induction, algebraic-number]
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "1절 Introduction p.2; 6.1절 p.29; 6.2.1절 From one existential to the general case p.31; 6.3절 Decidability of the theory of real closed fields and consequences pp.34–35"
    checked: original
    note: "출처 6.2.1절은 존재 양화사 하나가 다항식의 등식 하나와 부등식 몇 개 앞에 붙은 경우를 없애는 방법을 적고, 연언의 선언 꼴로 바꾸어 일반의 논리식으로 넘어간다고 설명한다. 이 항목의 (3)은 결론이 같고 길이 다르다. 이 항목은 논리식의 꼴을 바꾸지 않고, 부호표를 정하는 다항식의 부호로 존재 양화사가 붙은 논리식의 참이 정해진다는 것을 양화사 제거의 판정에 넣는다. 출처의 언어에는 덧셈의 역원과 곱셈의 역원의 기호가 있고 이 항목의 언어에는 없다. p.2 는 이 결과를 처음 얻은 사람으로 타르스키를 든다."
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Theorem 3 앞의 문단과 Theorem 3 p.2, Theorem 7 (Tarski's Transfer Principle) p.4"
    checked: original
    note: "출처 Theorem 7 은 실폐체의 확대 S/R 에서, R 위의 다항식으로 정한 Sⁿ 의 공집합이 아닌 준대수적 집합이 Rⁿ 의 점을 품는다는 것이다. (6)의 (ii)에서 K = R 로 둔 것과 같은 내용이다. 출처는 증명을 적지 않고 더 강한 양화사 제거에서 나온다고 말한다. 출처의 실폐체는 −1 의 제곱근을 갖지 않고 그것을 붙인 체가 대수적으로 닫힌 체라는 다른 정의이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
산술의 언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$와 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 환의 언어 $L_{\mathrm{ring}} = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}\}$, 체의 이론 $T_{\mathrm{field}}$, 체 $R$을 $L_{\mathrm{ring}}$-구조로 본 것, $f \in \mathbb{Z}[X_1, \dots, X_n]$의 값 $f(\vec{a})$는 [[fields-as-structures|체를 구조로 보기]]의 것이다. $n$-논리식, $R \models A[\vec{a}]$, 닫기 $\forall x_1 \cdots \forall x_n A$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이고, 양화사 제거는 [[quantifier-elimination|양화사 제거]]의 것이다. "모든 문장을 가른다"는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 것이고, $\operatorname{Th}$와 $\equiv$는 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이며, 초등 매장과 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이다. 순서체와 부호 $\operatorname{sgn}$은 [[ordered-field|순서체]]의 것이고, 실폐체는 [[real-closed-field|실폐체]]의 것이다. 계수를 옮긴 다항식 $f^{\varphi}$은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다.

**순서체를 구조로 보기.** $(R, <)$가 순서체일 때, $L_{\mathrm{ring}}$으로의 축소가 체 $R$을 $L_{\mathrm{ring}}$-구조로 본 것이고 $\dot{<}$의 해석이 $\{\langle a, b \rangle : a, b \in R,\ a < b\}$인 $L_A$-구조를 **순서체 $R$을 $L_A$-구조로 본 것**이라 한다. 구조가 올 자리에 순서체 $R$을 쓰면 이 구조를 뜻한다. $\mathbb{R}$에는 보통의 순서를 준다.

**순서체의 이론.** $T_{\mathrm{field}}$에 다음 다섯 $L_A$-문장을 더한 집합을 $T_{\mathrm{of}}$로 쓰고 **순서체의 이론**이라 한다.
$$
\begin{aligned}
&\forall x_1\, \neg\, x_1 \mathrel{\dot{<}} x_1, \\
&\forall x_1 \forall x_2 \forall x_3 \bigl((x_1 \mathrel{\dot{<}} x_2 \land x_2 \mathrel{\dot{<}} x_3) \\
&\qquad \to x_1 \mathrel{\dot{<}} x_3\bigr), \\
&\forall x_1 \forall x_2 \bigl((x_1 \mathrel{\dot{<}} x_2 \lor x_1 \doteq x_2) \\
&\qquad \lor x_2 \mathrel{\dot{<}} x_1\bigr), \\
&\forall x_1 \forall x_2 \forall x_3 (x_1 \mathrel{\dot{<}} x_2 \\
&\qquad \to x_1 \mathbin{\dot{+}} x_3 \mathrel{\dot{<}} x_2 \mathbin{\dot{+}} x_3), \\
&\forall x_1 \forall x_2 \bigl((\dot{0} \mathrel{\dot{<}} x_1 \land \dot{0} \mathrel{\dot{<}} x_2) \\
&\qquad \to \dot{0} \mathrel{\dot{<}} x_1 \mathbin{\dot{\times}} x_2\bigr)
\end{aligned}
$$

**실폐체의 이론.** 변수 $z$와 정수 $k \ge 0$마다 $L_{\mathrm{ring}}$-항 $h_k^z$를
$$
\begin{gathered}
h_0^z = x_3, \\
h_{k+1}^z = (h_k^z \mathbin{\dot{\times}} z) \mathbin{\dot{+}} x_{k+4}
\end{gathered}
$$
로 정한다. 정수 $n \ge 0$마다 $z = x_{n+4}$로 두고
$$
\begin{aligned}
D_n = {}&\bigl((x_1 \mathrel{\dot{<}} x_2 \land h_n^{x_1} \mathrel{\dot{<}} \dot{0}) \\
&\quad \land \dot{0} \mathrel{\dot{<}} h_n^{x_2}\bigr), \\
E_n = {}&\exists z \bigl((x_1 \mathrel{\dot{<}} z \land z \mathrel{\dot{<}} x_2) \\
&\quad \land h_n^{z} \doteq \dot{0}\bigr), \\
\mathrm{IV}_n = {}&\forall x_1 \cdots \forall x_{n+3} (D_n \to E_n)
\end{aligned}
$$
으로 $L_A$-문장 $\mathrm{IV}_n$을 정한다. $\mathrm{IV}_n$은 "계수가 $x_3, x_4, \dots, x_{n+3}$이고 차수가 $n$ 이하인 다항식의 값이 $x_1$에서 음수, $x_2$에서 양수이면 그 사이에 근이 있다"를 적은 문장이다. 이론
$$
T_{\mathrm{rcf}} = T_{\mathrm{of}} \cup \{\mathrm{IV}_n : n \ge 0\}
$$
을 **실폐체의 이론**이라 한다.

다음이 성립한다.

1. (원자 논리식과 부호) $n \ge 0$이라 하자.
   - (i) 원자 $L_A$-논리식인 $n$-논리식 $C$마다 $f \in \mathbb{Z}[X_1, \dots, X_n]$과 $S \subseteq \{-1, 0, 1\}$이 있어, 모든 순서체 $R$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $R \models C[\vec{a}]$인 것은 정확히 $\operatorname{sgn} f(\vec{a}) \in S$일 때이다.
   - (ii) $f \in \mathbb{Z}[X_1, \dots, X_n]$마다 원자 $L_A$-논리식인 $n$-논리식 $[f = 0]$과 $[f > 0]$이 있어, 모든 순서체 $R$과 그런 모든 $\vec{a}$에서 $R \models [f = 0][\vec{a}]$인 것은 정확히 $f(\vec{a}) = 0$일 때이고, $R \models [f > 0][\vec{a}]$인 것은 정확히 $f(\vec{a}) > 0$일 때이다. $[f = 0]$은 체를 구조로 보기의 (4)의 것이다.
2. (모형) $T_{\mathrm{of}}$의 모형은 정확히 순서체를 $L_A$-구조로 본 것이고, $T_{\mathrm{rcf}}$의 모형은 정확히 실폐체를 $L_A$-구조로 본 것이다. $\mathbb{R}$은 $T_{\mathrm{rcf}}$의 모형이다.
3. (타르스키) $T_{\mathrm{rcf}}$는 양화사를 제거한다.
4. (모든 실폐체는 같은 문장을 참으로 한다) $T_{\mathrm{rcf}}$는 모든 $L_A$-문장을 가른다. 따라서 모든 실폐체 $R$에서 $R \equiv \mathbb{R}$이고, $L_A$-문장 $A$에 대하여 $\mathbb{R} \models A$인 것은 정확히 $T_{\mathrm{rcf}} \models A$일 때이다.
5. (실폐체 사이의 준동형) $R$, $R'$이 실폐체이고 $\varphi : R \to R'$이 $1$을 $1$로 보내는 환 준동형이면, $\varphi$는 초등 매장이다. 특히 $R$이 순서체 $R'$의 부분체이고 둘 다 실폐체이면 $R$은 $R'$의 초등 부분구조이다.
6. (옮김 원리) $K$가 순서체이고 $R$, $R'$이 실폐체이며, $\varphi : K \to R$과 $\varphi' : K \to R'$이 $1$을 $1$로 보내고 순서를 지키는(곧 $a < b$이면 $\varphi(a) < \varphi(b)$인) 환 준동형이라 하자.
   - (i) 모든 $n$-논리식인 $L_A$-논리식 $A$와 $K$의 원소의 길이 $n$인 모든 열 $\vec{c}$에서, $R \models A[\varphi \circ \vec{c}]$인 것은 정확히 $R' \models A[\varphi' \circ \vec{c}]$일 때이다.
   - (ii) $k, m \ge 0$이고 $f_1, \dots, f_m \in K[X_1, \dots, X_k]$이며 $v \in \{-1, 0, 1\}^m$이라 하자. 모든 $i$에서 $\operatorname{sgn} f_i^{\varphi}(\vec{b}) = v_i$인 $\vec{b} \in R^k$가 있는 것은 정확히, 모든 $i$에서 $\operatorname{sgn} f_i^{\varphi'}(\vec{b}') = v_i$인 $\vec{b}' \in (R')^k$가 있을 때이다.
7. (순서 기호가 없을 때) $R$이 실폐체라 하고, $R$을 $L_{\mathrm{ring}}$-구조로 보자.
   - (i) $B_{<} = \exists x_3 (\neg\, x_3 \doteq \dot{0} \land x_1 \mathbin{\dot{+}} x_3 \mathbin{\dot{\times}} x_3 \doteq x_2)$로 두면, $a, b \in R$에서 $R \models B_{<}[a, b]$인 것은 정확히 $a < b$일 때이다.
   - (ii) 그러나 $\operatorname{Th}$를 $L_{\mathrm{ring}}$에서 잡은 이론 $\operatorname{Th}(R)$은 양화사를 제거하지 않는다. $1$-논리식 $\exists x_2\, x_2 \mathbin{\dot{\times}} x_2 \doteq x_1$은 이 이론에서 어떤 양화사 없는 $L_{\mathrm{ring}}$-논리식과도 동치가 아니다.
:::

:::english
**Ordered fields as structures.** For an ordered field $(R, <)$, regard $R$ as the $L_A$-structure whose reduct to $L_{\mathrm{ring}}$ is the field $R$ and in which $\dot{<}$ is interpreted as $\{\langle a, b \rangle : a < b\}$. The field $\mathbb{R}$ carries the usual order.

**The theory of ordered fields** $T_{\mathrm{of}}$ is $T_{\mathrm{field}}$ together with the five $L_A$-sentences displayed above, which say that $<$ is irreflexive, transitive and total, that it is preserved by adding an element, and that products of positive elements are positive.

**The theory of real closed fields.** For a variable $z$ and $k \ge 0$ define $L_{\mathrm{ring}}$-terms by $h_0^z = x_3$ and $h_{k+1}^z = (h_k^z \mathbin{\dot{\times}} z) \mathbin{\dot{+}} x_{k+4}$. For $n \ge 0$ and $z = x_{n+4}$ define $D_n$, $E_n$ and the $L_A$-sentence $\mathrm{IV}_n$ as displayed above. It says that if a polynomial of degree at most $n$ with coefficients $x_3, \dots, x_{n+3}$ is negative at $x_1$ and positive at $x_2 > x_1$, then it has a root in between. Put $T_{\mathrm{rcf}} = T_{\mathrm{of}} \cup \{\mathrm{IV}_n : n \ge 0\}$.

The following hold.

1. (Atomic formulas and signs) Let $n \ge 0$.
   - (i) For every atomic $L_A$-formula $C$ that is an $n$-formula there are $f \in \mathbb{Z}[X_1, \dots, X_n]$ and $S \subseteq \{-1, 0, 1\}$ such that for all ordered fields $R$ and all sequences $\vec{a}$ of length $n$ in $R$, $R \models C[\vec{a}]$ if and only if $\operatorname{sgn} f(\vec{a}) \in S$.
   - (ii) For every $f \in \mathbb{Z}[X_1, \dots, X_n]$ there are atomic $L_A$-formulas $[f = 0]$ and $[f > 0]$, both $n$-formulas, that hold at $\vec{a}$ in an ordered field $R$ if and only if $f(\vec{a}) = 0$ and $f(\vec{a}) > 0$, respectively.
2. (Models) The models of $T_{\mathrm{of}}$ are exactly the ordered fields regarded as $L_A$-structures, and the models of $T_{\mathrm{rcf}}$ are exactly the real closed fields regarded as $L_A$-structures. In particular $\mathbb{R}$ is a model of $T_{\mathrm{rcf}}$.
3. (Tarski) $T_{\mathrm{rcf}}$ has quantifier elimination.
4. (All real closed fields satisfy the same sentences) $T_{\mathrm{rcf}}$ decides every $L_A$-sentence. Hence $R \equiv \mathbb{R}$ for every real closed field $R$, and an $L_A$-sentence $A$ satisfies $\mathbb{R} \models A$ if and only if $T_{\mathrm{rcf}} \models A$.
5. (Homomorphisms between real closed fields) If $R$, $R'$ are real closed fields and $\varphi : R \to R'$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi$ is an elementary embedding. In particular, if $R$ is a subfield of the ordered field $R'$ and both are real closed, then $R$ is an elementary substructure of $R'$.
6. (Transfer principle) Let $K$ be an ordered field, $R$, $R'$ real closed fields, and $\varphi : K \to R$, $\varphi' : K \to R'$ ring homomorphisms that send $1$ to $1$ and preserve the order.
   - (i) For every $L_A$-formula $A$ that is an $n$-formula and every sequence $\vec{c}$ of length $n$ in $K$, $R \models A[\varphi \circ \vec{c}]$ if and only if $R' \models A[\varphi' \circ \vec{c}]$.
   - (ii) Let $k, m \ge 0$, $f_1, \dots, f_m \in K[X_1, \dots, X_k]$ and $v \in \{-1, 0, 1\}^m$. There is $\vec{b} \in R^k$ with $\operatorname{sgn} f_i^{\varphi}(\vec{b}) = v_i$ for all $i$ if and only if there is $\vec{b}' \in (R')^k$ with $\operatorname{sgn} f_i^{\varphi'}(\vec{b}') = v_i$ for all $i$.
7. (Without the order symbol) Let $R$ be a real closed field, regarded as an $L_{\mathrm{ring}}$-structure.
   - (i) For $B_{<} = \exists x_3 (\neg\, x_3 \doteq \dot{0} \land x_1 \mathbin{\dot{+}} x_3 \mathbin{\dot{\times}} x_3 \doteq x_2)$ and $a, b \in R$, $R \models B_{<}[a, b]$ if and only if $a < b$.
   - (ii) Nevertheless the $L_{\mathrm{ring}}$-theory $\operatorname{Th}(R)$ does not have quantifier elimination: the $1$-formula $\exists x_2\, x_2 \mathbin{\dot{\times}} x_2 \doteq x_1$ is not equivalent in it to any quantifier-free $L_{\mathrm{ring}}$-formula.
:::

## 직관

"이차방정식에 실근이 있다"를 우리는 "판별식이 $0$ 이상이다"로 바꾸어 말합니다. 앞의 말에는 "그런 $y$가 있다"가 들어 있고 뒤의 말에는 계수의 덧셈, 곱셈, 비교만 있습니다. (3)은 이런 번역이 언제나 된다는 정리입니다. 덧셈과 곱셈과 순서로 적은 문장이면 "어떤"과 "모든"이 몇 겹으로 얽혀 있어도 계수에 대한 부등식들로 바꿀 수 있습니다.

증명의 힘든 일은 [[sign-table-with-parameters|계수가 부호표를 정한다]]에서 끝났습니다. "등식과 부등식 몇 개를 만족하는 $y$가 있다"는 부호표에 어떤 항이 있다는 말이고, 부호표는 계수로 만든 다항식 유한 개의 부호로 정해집니다. 그 부호를 묻는 논리식에는 양화사가 없습니다.

(4)와 (6)은 실수에 대한 1차 논리의 문장을 실폐체 어디서나 쓸 수 있게 해 줍니다. 예를 들어 최대·최소 정리로 얻은 다항식 부등식이라도, 문장이 다항식만으로 적혀 있으면 상한이 없는 실폐체에서도 참입니다. 증명은 옮기지 않아도 되고 문장만 옮기면 됩니다.

(7)은 언어에 순서 기호를 넣은 까닭입니다. 순서는 "차이가 제곱이다"로 말할 수 있으므로 $L_{\mathrm{ring}}$으로도 표현할 수 있습니다. 그러나 그 말 자체에 양화사가 하나 들어 있고, 다항식의 등식만으로는 그 양화사를 없앨 수 없습니다.

## 증명

:::idea
원자 논리식을 정수 계수 다항식의 부호로 읽는다. 존재 양화사 하나가 붙은 논리식의 참은 부호표에서 읽히고, 부호표는 계수를 넣은 다항식 유한 개의 부호로 정해진다. 이것을 [[quantifier-elimination-criterion|양화사 제거의 판정]]에 넣으면 (3)이고, (4)–(6)은 양화사를 제거하는 이론의 일반적인 성질이다. (7)은 $L_{\mathrm{ring}}$의 양화사 없는 $1$-논리식이 정의하는 집합이 유한하거나 그 여집합이 유한하다는 것을 쓴다.
:::

:::hint
$t \mathrel{\dot{<}} t'$의 참을 다항식 $P_{t'} - P_t$의 부호로 말해 보라. 거꾸로 $f(\vec{a}) > 0$을 음수 계수 없이 적으려면 $f$를 어떻게 나누면 되는가?
:::

:::hint
원자 논리식 $C_1, \dots, C_l$에 들어 있는 다항식을 마지막 변수의 다항식으로 보라. $\vec{a}$와 $\vec{a}'$에서 어떤 다항식들의 부호가 같으면 두 부호표가 같은가?
:::

:::hint
(4)에서는 모든 실폐체에 공통으로 들어 있는 $L_A$-구조를 찾는다. 양화사를 제거하는 이론의 모형일 필요는 없다.
:::

:::proof
$L_A$-항과 $L_{\mathrm{ring}}$-항은 같은 것이고, 순서체 $R$을 $L_A$-구조로 본 것의 $L_{\mathrm{ring}}$으로의 축소는 체 $R$이다. 그래서 항의 값과 $L_{\mathrm{ring}}$-논리식의 만족은 두 구조에서 같다([[formula-with-parameters|원소를 넣은 논리식]]의 (9)의 (i)과 [[reduct-and-expansion-of-structures|구조의 축소와 확장]]). $L_A$의 원자 논리식은 $\bot$과 $t \doteq t'$과 $t \mathrel{\dot{<}} t'$뿐이다. $P_t$는 [[fields-as-structures|체를 구조로 보기]]의 (3)의 다항식이다.

**(1)** (i) $C$가 $\bot$이면 $f = 0$, $S = \emptyset$으로 둔다. $C$가 $t \doteq t'$이거나 $t \mathrel{\dot{<}} t'$이면 $f = P_{t'} - P_t$로 둔다. $f(\vec{a}) = P_{t'}(\vec{a}) - P_t(\vec{a})$이므로 체를 구조로 보기의 (3)의 (i)과 [[ordered-field|순서체]]의 (1)의 (ii)에 의해, 앞의 경우에는 $S = \{0\}$, 뒤의 경우에는 $S = \{1\}$로 두면 된다.

(ii) $[f = 0]$은 체를 구조로 보기의 (4)의 (i)에 있다. $f$의 양수인 계수만 남긴 다항식을 $f^+$, $-f$의 양수인 계수만 남긴 다항식을 $f^-$라 하면 $f = f^+ - f^-$이고 두 다항식의 계수는 $0$ 이상이다. 체를 구조로 보기의 (3)의 (ii)에 의해 $P_t = f^-$, $P_{t'} = f^+$인 항 $t$, $t'$이 있고, $f(\vec{a}) > 0$인 것은 정확히 $f^-(\vec{a}) < f^+(\vec{a})$일 때이므로 $t \mathrel{\dot{<}} t'$이 요구한 성질을 갖는다. 그런 원자 논리식 가운데 하나를 정해 $[f > 0]$으로 쓴다. 원자 $L_A$-논리식 전체에는 $\mathbb{N}$에서의 전사가 있으므로 가장 작은 번호의 것으로 정하면 된다.

**(2)** 순서체 $R$은 [[ordered-field|순서체]]의 정의에 의해 $T_{\mathrm{of}}$의 모형이다. 거꾸로 $\mathfrak{M}$이 $T_{\mathrm{of}}$의 모형이면, $\mathfrak{M}$의 $L_{\mathrm{ring}}$으로의 축소는 $T_{\mathrm{field}}$의 모형이므로 체를 구조로 보기의 (1)의 (ii)에 의해 어떤 체 $R$을 구조로 본 것이다. $\dot{<}$의 해석이 주는 $R$ 위의 관계를 $<$라 하면, 더한 문장들이 추이성, 덧셈과 순서, 곱셈과 순서를 준다. 셋째 문장에 의해 $a < b$, $a = b$, $b < a$ 가운데 적어도 하나가 성립하고, 첫째 문장과 추이성에 의해 둘이 함께 성립하지 않는다. 따라서 $(R, <)$는 순서체이고 $\mathfrak{M}$은 이 순서체를 $L_A$-구조로 본 것이다.

$R$이 순서체이고 $n \ge 0$이라 하자. 할당 $s$에서 $h_k^z$의 값은 $k$에 대한 귀납으로
$$
\sum_{i=0}^{k} s(x_{i+3})\, s(z)^{k-i}
$$
이다. $z = x_{n+4}$는 $x_1, \dots, x_{n+3}$과 다른 변수이다. 원소를 넣은 논리식의 (2)와 (4)의 (ii)에 의해 $R \models \mathrm{IV}_n$인 것은 정확히 다음일 때이다: $a, b, c_0, \dots, c_n \in R$이고 $f = \sum_{i=0}^{n} c_i Y^{n-i}$일 때 $a < b$이고 $f(a) < 0 < f(b)$이면, $a < c < b$이고 $f(c) = 0$인 $c \in R$가 있다. $0$이거나 차수가 $n$ 이하인 $f \in R[Y]$는 모두 이런 꼴로 쓰인다. 따라서 모든 $n$에서 $R \models \mathrm{IV}_n$인 것은 정확히 $R$이 [[real-closed-field|실폐체]]의 정의의 조건을 만족할 때이다. $\mathbb{R}$은 실폐체의 (7)의 (i)에 의해 실폐체이다.

**(3)** [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (3)의 (다)를 보인다. $n \ge 0$이고 $\vec{C} = \langle C_1, \dots, C_l \rangle$이 원자 논리식인 $(n+1)$-논리식의 유한 열이며 $\delta \in \{0, 1\}^{\{1, \dots, l\}}$이라 하고, $E = \exists x_{n+1} \vec{C}^{\,\delta}$로 둔다. (1)의 (i)로 $C_j$마다 $q_j \in \mathbb{Z}[X_1, \dots, X_{n+1}]$과 $S_j \subseteq \{-1, 0, 1\}$을 잡는다. $A = \mathbb{Z}[X_1, \dots, X_n]$이라 하면 체를 구조로 보기의 (5)에 의해, 모든 체 $R$과 $\vec{a}$, $b$에서 $f_j(\vec{a}, b) = q_j(a_1, \dots, a_n, b)$인 $f_j \in A[Y]$가 있다. $f_{l+1} = 1$을 더해 $s = l + 1 \ge 1$로 둔다. [[sign-table-with-parameters|계수가 부호표를 정한다]]의 (1)에 의해 $f_1, \dots, f_s$의 부호표를 정하는 유한집합 $G \subseteq A$가 있다. $\vec{g}$를, $G$의 원소 $g$마다 $[g = 0]$과 $[g > 0]$을 늘어놓은 유한 열이라 하자. 이들은 원자 논리식이고, 따라서 양화사 없는 $n$-논리식이다.

양화사 제거의 판정의 (2)의 (가)를 확인한다. $R$, $R'$이 $T_{\mathrm{rcf}}$의 모형, 곧 (2)에 의해 실폐체이고, $\vec{a}$, $\vec{a}'$이 각각의 원소의 길이 $n$인 열이며 $\operatorname{tv}_{R}(\vec{g}; \vec{a}) = \operatorname{tv}_{R'}(\vec{g}; \vec{a}')$이라 하자. 그러면 모든 $g \in G$에서 $\operatorname{sgn} g(\vec{a}) = \operatorname{sgn} g(\vec{a}')$이므로 두 부호표가 같다. $R \models E[\vec{a}]$라 하면 $R \models \vec{C}^{\,\delta}[\vec{a}, b]$인 $b \in R$이 있다. $v_i = \operatorname{sgn} f_i(\vec{a}, b)$로 두면 [[sign-table|부호표]]의 (2)에 의해 $v = (v_1, \dots, v_s)$는 공통의 부호표의 항이고, 다시 (2)에 의해 모든 $i$에서 $\operatorname{sgn} f_i(\vec{a}', b') = v_i$인 $b' \in R'$이 있다. $1 \le j \le l$이면 $R \models C_j[\vec{a}, b]$와 $R' \models C_j[\vec{a}', b']$은 모두 $v_j \in S_j$와 같은 조건이다. 따라서 $\vec{C}$의 진릿값 열이 두 곳에서 같고, 양화사 제거의 판정의 (1)의 (i)에 의해 $R' \models \vec{C}^{\,\delta}[\vec{a}', b']$이다. 곧 $R' \models E[\vec{a}']$이다.

**(4)** $R$이 순서체라 하고 $\lambda_R(k) = k \cdot 1$로 정한 함수 $\lambda_R : \mathbb{Z}_{\ge 0} \to R$를 보자. $\lambda_R$는 $0$, $1$을 더하는 함수, 덧셈, 곱셈을 지키고, 순서체의 (3)에 의해 $j < k$인 것은 정확히 $\lambda_R(j) < \lambda_R(k)$일 때이다. 특히 단사이므로 $\lambda_R$는 $\mathfrak{N}$에서 $R$로의 매장이다([[substructure|부분구조와 매장]]). 따라서 $\mathfrak{N}$은 $T_{\mathrm{rcf}}$의 모든 모형으로 매장되고, (3)과 [[quantifier-elimination|양화사 제거]]의 (6)의 (iii)에 의해 $T_{\mathrm{rcf}}$는 모든 문장을 가른다. $T_{\mathrm{rcf}}$는 모형 $\mathbb{R}$을 가지므로 나머지는 [[theories-that-decide-every-sentence|모든 문장을 가르는 이론]]의 (2)이다.

**(5)** 실폐체의 (2)의 (ii)에 의해 $a, b \in R$에서 $a < b$인 것은 정확히 $\varphi(a) < \varphi(b)$일 때이다. 특히 $\varphi$는 단사이고, 체를 구조로 보기의 (2)의 (i)에 의해 $L_{\mathrm{ring}}$의 함수 기호의 해석을 지키므로 $L_A$-구조의 매장이다. (3)과 양화사 제거의 (5)의 (ii)에 의해 초등 매장이다. $R$이 $R'$의 부분체이면 포함하는 함수에 이것을 쓴다. 이때 $R$의 순서는 하나뿐이므로 $R'$에서 물려받은 순서이다.

**(6)** (i) $K$를 $L_A$-구조로 보자. $\varphi$는 순서를 지키고 $K$의 순서는 전순서이므로, $K$에서 $a < b$인 것은 정확히 $\varphi(a) < \varphi(b)$일 때이다. 따라서 (5)에서와 같이 $\varphi$는 $K$에서 $R$로의 매장이고, $\varphi'$은 $K$에서 $R'$으로의 매장이다. (3)과 양화사 제거의 (5)의 (i)에서 결론이 나온다. $K$가 $T_{\mathrm{rcf}}$의 모형일 필요는 없다.

(ii) $f_1, \dots, f_m$ 가운데 하나에서라도 계수가 $0$이 아닌 지수 벡터를 모두 늘어놓은 유한 열을 $\alpha^{(1)}, \dots, \alpha^{(N)}$이라 하고, $n = mN$이라 하자. $f_i$의 $\alpha^{(j)}$에서의 계수를 $c_{(i-1)N + j}$로 써서 $K$의 원소의 길이 $n$인 열 $\vec{c}$를 정하고, $\mathbb{Z}[X_1, \dots, X_{n+k}]$의 원소
$$
\begin{aligned}
F_i = \sum_{j=1}^{N} X_{(i-1)N + j}\, &X_{n+1}^{\alpha^{(j)}_1} \cdots \\
&\cdots X_{n+k}^{\alpha^{(j)}_k}
\end{aligned}
$$
를 둔다. $\vec{b} \in R^k$이면 $F_i(\varphi \circ \vec{c}, \vec{b}) = f_i^{\varphi}(\vec{b})$이고 $\varphi'$에서도 같다. $B_i$를 $v_i = 0$이면 $[F_i = 0]$, $v_i = 1$이면 $[F_i > 0]$, $v_i = -1$이면 $[-F_i > 0]$이라 하고,
$$
A = \exists x_{n+1} \cdots \exists x_{n+k} \textstyle\bigwedge_{i=1}^{m} B_i
$$
로 두자. [[quantifier-free-formulas-and-embeddings|양화사 없는 논리식과 매장]]의 (4)의 (i)과 원소를 넣은 논리식의 (8)에 의해, $R \models A[\varphi \circ \vec{c}]$인 것은 정확히 모든 $i$에서 $\operatorname{sgn} f_i^{\varphi}(\vec{b}) = v_i$인 $\vec{b} \in R^k$가 있을 때이다. $R'$에서도 같으므로 (i)에서 결론이 나온다.

**(7)** (i) $R \models B_{<}[a, b]$인 것은 정확히 $b - a = z^2$이고 $z \ne 0$인 $z \in R$이 있을 때이다. $z \ne 0$이면 순서체의 (2)의 (i)에 의해 $z^2 > 0$이므로 $a < b$이다. 거꾸로 $a < b$이면 실폐체의 (2)의 (i)에 의해 $b - a = z^2$인 $z$가 있고 $b - a \ne 0$이므로 $z \ne 0$이다.

(ii) $B$가 양화사 없는 $L_{\mathrm{ring}}$-논리식인 $1$-논리식이라 하자. 양화사 제거의 판정의 (1)의 (ii)에 의해 $B$의 참은 원자 $L_{\mathrm{ring}}$-논리식인 $1$-논리식의 어떤 유한 열 $C_1, \dots, C_l$의 진릿값 열로 정해진다. 체를 구조로 보기의 (4)의 (ii)와 (5)에 의해($m = 0$으로 둔다) $\bar{f}_j \in R[Y]$가 있어 $R \models C_j[a]$인 것은 정확히 $\bar{f}_j(a) = 0$일 때이다. $E$를 $0$이 아닌 $\bar{f}_j$들의 근 전체의 집합이라 하면 $E$는 유한집합이고([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)), $a \in R - E$이면 $R \models C_j[a]$인 것은 정확히 $\bar{f}_j = 0$일 때이다. 따라서 $R - E$의 모든 $a$에서 $R \models B[a]$의 참이 같다. 곧 $\{a \in R : R \models B[a]\}$는 $E$에 포함되거나 $R - E$를 포함한다. 앞의 경우에는 유한집합이고 뒤의 경우에는 여집합이 유한집합이다.

한편 $\exists x_2\, x_2 \mathbin{\dot{\times}} x_2 \doteq x_1$이 정의하는 집합은 실폐체의 (2)의 (i)에 의해 $\{a \in R : a \ge 0\}$이다. 순서체의 (3)에 의해 자연수 $k$마다 $k \cdot 1$은 이 집합에 속하고 $-(k \cdot 1)$은 속하지 않으며 이들은 모두 서로 다르므로, 이 집합도 그 여집합도 무한집합이다. 따라서 이 논리식은 $R$에서, 그래서 $R$이 모형인 $\operatorname{Th}(R)$에서 어떤 양화사 없는 $1$-논리식 $B$와도 동치가 아니다. $x_1$이 아닌 변수가 나오는 양화사 없는 논리식 $B'$과 동치일 수도 없다. $B'$이 $n$-논리식이고 $n \ge 1$이라 하자. $\sigma : \{1, \dots, n\} \to \{1\}$에 대한 $B'_\sigma$는 양화사 없는 $1$-논리식이고, $R \models B'_\sigma[a]$인 것은 정확히 $R \models B'[a, \dots, a]$일 때이다(원소를 넣은 논리식의 (6)). 그래서 $B'$이 동치이면 $B'_\sigma$도 동치가 되어 앞의 결론에 어긋난다.
:::

## 예시와 반례

:::example[근이 있다는 말을 계수로 옮기기]
$A = \exists x_4\, [X_1X_4^2 + X_2X_4 + X_3 = 0]$은 $3$-논리식입니다. $R$이 실폐체이고 $\vec{a} = \langle a_1, a_2, a_3 \rangle$일 때 $R \models A[\vec{a}]$인 것은 정확히 다음 셋 가운데 하나가 성립할 때입니다.

- $a_1 \ne 0$이고 $a_2^2 - 4a_1a_3 \ge 0$입니다.
- $a_1 = 0$이고 $a_2 \ne 0$입니다.
- $a_1 = a_2 = a_3 = 0$입니다.

$a_1 \ne 0$이면
$$
\begin{aligned}
&4a_1(a_1y^2 + a_2y + a_3) \\
&\quad = (2a_1y + a_2)^2 - (a_2^2 - 4a_1a_3)
\end{aligned}
$$
이고, 실폐체에서 제곱인 원소는 $0$ 이상인 원소이기 때문입니다. $d = X_2^2 - 4X_1X_3$이라 하면 $T_{\mathrm{rcf}}$에서 $A$와 동치인 양화사 없는 논리식은 예컨대 다음과 같습니다.
$$
\begin{aligned}
&\bigl(\neg [X_1 = 0] \land ([d > 0] \lor [d = 0])\bigr) \\
&\lor \bigl([X_1 = 0] \land (\neg [X_2 = 0] \\
&\qquad \lor [X_3 = 0])\bigr)
\end{aligned}
$$
:::

:::example[실수의 해에서 대수적 수의 해로]
정수 계수 다항식의 등식과 부등식 몇 개로 된 연립이 $\mathbb{R}^k$에서 해를 갖는다고 합시다. 실수인 대수적 수 전체의 체 $R_0$는 실폐체이고([[real-closed-field|실폐체]]의 (7)의 (iii)) $\mathbb{R}$의 부분체입니다. (6)의 (ii)를 $K = \mathbb{Q}$에 쓰면 이 연립은 $R_0^k$에서도 해를 갖습니다. 처음 찾은 해가 초월수로 되어 있어도, 좌표가 모두 [[algebraic-number|대수적 수]]인 해가 따로 있습니다.
:::

:::counterexample[순서체 전체의 이론이 양화사를 제거한다는 주장]
$T_{\mathrm{of}}$는 양화사를 제거하지 않습니다. $\mathbb{Q}$와 $\mathbb{R}$은 모두 $T_{\mathrm{of}}$의 모형이고 $\mathbb{Q}$는 $\mathbb{R}$의 부분구조입니다. 양화사를 제거한다면 [[quantifier-elimination|양화사 제거]]의 (5)의 (ii)에 의해 두 구조에서 같은 문장이 참이어야 합니다. 그런데 "제곱이 $\dot{s}\dot{s}\dot{0}$인 원소가 있다"는 $\mathbb{R}$에서만 참입니다. $T_{\mathrm{rcf}}$에서는 문장 $\mathrm{IV}_2$가 $\mathbb{Q}$를 모형에서 뺍니다.

$L_{\mathrm{ring}}$에서 양화사를 제거하지 못하는 까닭은 (7)에서 집합의 크기로 보였습니다. 기호 $\dot{0}$과 $\dot{s}$도 없는 언어에서는 $\sqrt{2}$와 $-\sqrt{2}$를 견주는 다른 길이 있습니다. [[quantifier-elimination|양화사 제거]]의 반례 '덧셈과 곱셈만 있는 실수'를 보십시오.
:::

## 확인 질문

:::check[실수체와 같은 문장을 참으로 하는 순서체에도 모든 자연수보다 큰 원소는 없는가?]
있을 수 있습니다. 매개 상수 $\mathfrak{a}_1$과 숫자항 $\underline{k}$로 만든 문장의 집합
$$
T_{\mathrm{rcf}} \cup \{\underline{k} \mathrel{\dot{<}} \mathfrak{a}_1 : k \in \mathbb{N}\}
$$
의 유한 부분집합은 모두 $\mathfrak{a}_1$을 충분히 큰 자연수로 해석한 $\mathbb{R}$을 모형으로 갖습니다. [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 전체의 모형이 있고, 그것은 모든 $k \cdot 1$보다 큰 원소가 있는 실폐체입니다. (4)에 의해 이 실폐체는 $\mathbb{R}$과 같은 $L_A$-문장을 참으로 합니다. "모든 원소가 어떤 자연수보다 작다"는 자연수를 가리키는 말이 들어 있어서 $L_A$-문장 하나로 옮겨 적을 수 없습니다.
:::

:::check[(6)의 (ii)에서 K 의 순서를 빼고 K 가 공통의 부분체라고만 하면 어떻게 되는가?]
거짓이 될 수 있습니다. $K = \mathbb{Q}(\sqrt{2})$에서 $\mathbb{R}$로 가는 환 준동형 $\varphi$와 $\varphi'$을 각각 $\sqrt{2}$를 $\sqrt{2}$로, $\sqrt{2}$를 $-\sqrt{2}$로 보내는 것으로 잡고 $f = X_1^2 - \sqrt{2}$라 합시다. $f^{\varphi} = X_1^2 - \sqrt{2}$는 $\mathbb{R}$에 근이 있고 $f^{\varphi'} = X_1^2 + \sqrt{2}$는 없습니다. $K$의 순서를 하나 정하면 두 준동형 가운데 많아야 하나가 그 순서를 지킵니다. 한쪽에서는 $\sqrt{2}$의 상이 양수이고 다른 쪽에서는 음수이기 때문입니다.
:::
