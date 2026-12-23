---
title: 체를 구조로 보기
title_en: Fields as structures
aliases: [환의 언어, 체의 이론, 가환환의 이론, language of rings, theory of fields, theory of commutative rings]
kind: definition
field: logic-foundations
msc: ["03C60", "12L12"]
level: undergrad
summary: "0, 1 을 더하는 함수, 덧셈, 곱셈의 기호로 된 환의 언어를 정하고, 체가 문장 열한 개의 모형과 같은 것임을 보인다. 이 언어의 항은 계수가 0 이상인 정수 계수 다항식과 같은 값을 주고, 원자 논리식은 정수 계수 다항식의 값이 0 이라는 말과 같다. 표수가 p 라는 것은 문장 하나로, 표수가 0 이라는 것은 무한히 많은 문장으로 적을 수 있고 유한 개로는 적을 수 없다. 구조의 매장은 1 을 1 로 보내는 단사인 환 준동형이고, 부분구조는 0 과 1 을 품고 덧셈과 곱셈에 닫힌 부분집합이어서 부분환이 아닐 수 있다."
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, isomorphic-structures, formulas-of-countable-language-are-countable, nonstandard-model-of-arithmetic, theory-and-elementary-equivalence, formula-with-parameters, finitely-axiomatizable-class, substructure, mathematical-induction, well-ordering-principle, countably-infinite-set, finite-set, prime-number, infinitely-many-primes, integers-modulo-n, power-in-a-group, laws-of-exponents, ring, ring-basic-properties, ring-examples, ring-homomorphism, subring, integral-domain, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, polynomial-ring, evaluation-homomorphism, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables]
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장, Commutative rings 절, algebraic.tex:366–389, 397–425; Integral domains 절, algebraic.tex:443–466; Algebraically closed fields 절, algebraic.tex:553–567"
    checked: original
    note: "출처의 환의 언어는 상수 0 과 1, 한 자리 기호 −, 두 자리 기호 + 와 · 로 되어 있다(369–371행). 이 항목은 1 과 − 대신 산술의 언어의 ṡ 를 쓰므로, 1 은 항 ṡ0̇ 이고 뺄셈은 항으로 적을 수 없다. 그래서 덧셈의 역원에 관한 공리가 '있다'는 문장이 되고, (3)의 다항식의 계수가 0 이상이다. 출처는 정역의 이론에 0 ≠ 1 을 따로 넣고(451–455행), 소수 p 마다 1 을 p 번 더한 것이 0 이라는 공리와, 모든 p 에서 그 부정을 넣은 이론을 둔다(459–463행). (6)의 문장들이 그것이다. 체의 이론은 정역의 이론에 역원이 있다는 공리를 더한 것이다(559–564행). 출처의 Proposition prop_formacanonicaterminiau(418–425행)는 변수가 하나일 때 매개변수가 있는 원자 논리식이 다항식의 값이 0 이라는 식과 동치라는 것이고, 항을 같은 값을 갖는 것끼리 묶은 것이 다항식환과 동형이라고 적는다. 매개변수 없이 정수 계수로, 변수 n 개에서 적은 것이 (3)과 (4)이다. 출처는 체의 부분구조가 정역일 뿐이라고 적는다(565–567행). 뺄셈 기호가 있는 언어에서의 말이고, 이 항목의 언어에서는 (7)의 (ii)처럼 부분구조가 부분환이 아닐 수도 있다."
  - ref: mathlib4-model-theory
    loc: "Mathlib/ModelTheory/Algebra 아래의 파일. Language.ring, Ring/Basic.lean:58–62; compatibleRingOfRing, Ring/Basic.lean:226–239; languageEquivEquivRingEquiv, Ring/Basic.lean:241–258; exists_term_realize_eq_freeCommRing, termOfFreeCommRing, realize_termOfFreeCommRing, Ring/FreeCommRing.lean:36–67; FieldAxiom, FieldAxiom.toSentence, Theory.field, fieldOfModelField, Field/Basic.lean:41–63, 80–81, 106–129; eqZero, Theory.fieldOfChar, charP_iff_model_fieldOfChar, Field/CharP.lean:37–52, 67–75"
    checked: original
    note: "출처의 환의 언어도 +, *, −, 0, 1 이고, 체의 이론은 문장 아홉 개이다. 0 ≠ 1 대신 서로 다른 두 원소가 있다는 문장을 쓴다(50, 63행). FreeCommRing.lean 은 정수 계수의 자유 가환환의 원소마다, 부정원을 값으로 넣었을 때 그 원소가 되는 항이 있다는 것을 보이고, 그 항의 값이 다른 환에서도 대입한 값과 같다는 것을 항에 대한 귀납으로 증명한다. (3)의 증명에서 항의 값을 다항식환에서 먼저 계산하는 길이 이와 같다. fieldOfChar 는 p 가 0 이면 모든 소수 q 에서 q 가 0 이 아니라는 문장을, p 가 소수이면 p 가 0 이라는 문장을 더한 것이고, (6)의 이론과 같은 꼴이다. languageEquivEquivRingEquiv 는 구조의 동형과 환의 동형이 같다는 것이다((2)의 (iii))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
언어와 함수 기호는 [[first-order-language|1차 언어]]의 것이고, 항, 논리식, 원자 논리식, $\mathrm{At}_L$, 화면 표기와 줄임말은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이다. 구조, 정의역, 해석과 언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$는 [[structure-for-a-language|L-구조]]의 것이고, 할당과 항의 값 $t^{\mathfrak{M}}[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이며, 닫힌 항의 값 $t^{\mathfrak{M}}$과 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이다. 숫자항 $\underline{k}$는 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이고, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, 이론은 [[theory-and-elementary-equivalence|이론과 초등 동치]]의 것이고, 동형사상은 [[isomorphic-structures|구조의 동형]]의 것이다. 환, 가환환, 단위원을 갖는 환, 정수배 $k \cdot a$는 [[ring|환]]의 것이고, 체는 [[field|가역원과 체]]의 것이다. 단위원을 갖는 환에서는 $1 \ne 0$이다. 환 준동형은 [[ring-homomorphism|환 준동형]]의 것이고 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다. $\mathbb{Z}[X_1, \dots, X_n]$과 계수 $\operatorname{coef}_\alpha$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이다.

**환의 언어.** $L_A$에서 관계 기호를 뺀 언어
$$
L_{\mathrm{ring}} = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}\}
$$
를 **환의 언어**라 한다. $\dot{0}$은 상수 기호, $\dot{s}$는 한 자리, $\dot{+}$와 $\dot{\times}$는 두 자리 함수 기호이다. $\dot{<}$는 관계 기호이므로 $L_{\mathrm{ring}}$-항과 $L_A$-항은 같은 것이고, 숫자항 $\underline{k}$는 $L_{\mathrm{ring}}$-항이다. $R$이 단위원을 갖는 가환환일 때, 정의역이 $R$이고 $a, b \in R$에서
$$
\begin{gathered}
\dot{0}^{R} = 0, \quad \dot{s}^{R}(a) = a + 1, \\
\dot{+}^{R}(a, b) = a + b, \\
\dot{\times}^{R}(a, b) = ab
\end{gathered}
$$
인 $L_{\mathrm{ring}}$-구조를 **$R$을 $L_{\mathrm{ring}}$-구조로 본 것**이라 한다. 구조가 올 자리에 $R$을 쓰면 이 구조를 뜻한다. 그래서 $R \models A$, $t^{R}[s]$처럼 쓰고, 위 식의 $R$도 그 뜻이다.

**가환환의 이론과 체의 이론.** 다음 열 개의 $L_{\mathrm{ring}}$-문장의 집합을 $T_{\mathrm{cr}}$로 쓰고 **가환환의 이론**이라 한다.
$$
\begin{aligned}
&\forall x_1 \forall x_2 \forall x_3 \bigl((x_1 \mathbin{\dot{+}} x_2) \mathbin{\dot{+}} x_3 \\
&\qquad \doteq x_1 \mathbin{\dot{+}} (x_2 \mathbin{\dot{+}} x_3)\bigr), \\
&\forall x_1 \forall x_2 (x_1 \mathbin{\dot{+}} x_2 \doteq x_2 \mathbin{\dot{+}} x_1), \\
&\forall x_1 (x_1 \mathbin{\dot{+}} \dot{0} \doteq x_1), \\
&\forall x_1 \exists x_2 (x_1 \mathbin{\dot{+}} x_2 \doteq \dot{0}), \\
&\forall x_1 \forall x_2 \forall x_3 \bigl((x_1 \mathbin{\dot{\times}} x_2) \mathbin{\dot{\times}} x_3 \\
&\qquad \doteq x_1 \mathbin{\dot{\times}} (x_2 \mathbin{\dot{\times}} x_3)\bigr), \\
&\forall x_1 \forall x_2 (x_1 \mathbin{\dot{\times}} x_2 \doteq x_2 \mathbin{\dot{\times}} x_1), \\
&\forall x_1 (x_1 \mathbin{\dot{\times}} \dot{s}\dot{0} \doteq x_1), \\
&\forall x_1 \forall x_2 \forall x_3 \bigl(x_1 \mathbin{\dot{\times}} (x_2 \mathbin{\dot{+}} x_3) \\
&\qquad \doteq (x_1 \mathbin{\dot{\times}} x_2) \mathbin{\dot{+}} (x_1 \mathbin{\dot{\times}} x_3)\bigr), \\
&\forall x_1 (\dot{s} x_1 \doteq x_1 \mathbin{\dot{+}} \dot{s}\dot{0}), \\
&\neg\, \dot{0} \doteq \dot{s}\dot{0}
\end{aligned}
$$
여기에 문장
$$
\begin{aligned}
&\forall x_1 \bigl(\neg\, x_1 \doteq \dot{0} \\
&\qquad \to \exists x_2 (x_1 \mathbin{\dot{\times}} x_2 \doteq \dot{s}\dot{0})\bigr)
\end{aligned}
$$
을 더한 집합을 $T_{\mathrm{field}}$로 쓰고 **체의 이론**이라 한다.

**정수 계수 다항식의 값.** $R$이 단위원을 갖는 가환환이면, 정수 $k$를 $k \cdot 1$로 보내는 함수 $\lambda_R : \mathbb{Z} \to R$는 $1$을 $1$로 보내는 환 준동형이다. $n \ge 0$, $f \in \mathbb{Z}[X_1, \dots, X_n]$이고 $\vec{a} = \langle a_1, \dots, a_n \rangle$이 $R$의 원소의 길이 $n$인 열일 때, [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)의 값 $f^{\lambda_R}(\vec{a}) \in R$를 $f(\vec{a})$로 쓴다.

다음이 성립한다.

1. (모형)
   - (i) $R$이 단위원을 갖는 가환환이면 $R \models T_{\mathrm{cr}}$이다. 거꾸로 $T_{\mathrm{cr}}$의 모든 모형 $\mathfrak{M}$은, 정의역이 $\mathfrak{M}$의 정의역과 같은 정확히 하나의 단위원을 갖는 가환환을 $L_{\mathrm{ring}}$-구조로 본 것이다.
   - (ii) 단위원을 갖는 가환환 $R$에서 $R \models T_{\mathrm{field}}$인 것은 정확히 $R$이 체일 때이다. 그래서 $T_{\mathrm{field}}$의 모형은 정확히 체를 $L_{\mathrm{ring}}$-구조로 본 것이다.
2. (준동형) $R$, $R'$이 단위원을 갖는 가환환이고 $h : R \to R'$이 함수라 하자.
   - (i) $h$가 $1$을 $1$로 보내는 환 준동형인 것은 정확히, $L_{\mathrm{ring}}$의 모든 $k$자리 함수 기호 $g$와 $R$의 원소의 길이 $k$인 모든 열 $w$에서 $g$의 $R$에서의 해석의 $w$에서의 값을 $h$로 보낸 것이 $g$의 $R'$에서의 해석의 $h \circ w$에서의 값과 같을 때이다.
   - (ii) $h$가 $1$을 $1$로 보내는 환 준동형이면, 모든 $L_{\mathrm{ring}}$-항 $t$와 $R$ 위의 모든 할당 $s$에서 $h(t^{R}[s]) = t^{R'}[h \circ s]$이고, 모든 $f \in \mathbb{Z}[X_1, \dots, X_n]$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $h(f(\vec{a})) = f(h \circ \vec{a})$이다.
   - (iii) $h$가 $L_{\mathrm{ring}}$-구조의 동형사상인 것은 정확히 $h$가 환 동형사상일 때이다.
3. (항과 다항식) $n \ge 0$이라 하자.
   - (i) $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$인 $L_{\mathrm{ring}}$-항 $t$마다 다음을 만족하는 $P_t \in \mathbb{Z}[X_1, \dots, X_n]$이 정확히 하나 있다: 모든 단위원을 갖는 가환환 $R$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서, $1 \le i \le n$인 모든 $i$에서 $s(x_i) = a_i$인 모든 할당 $s$에 대하여
     $$
     t^{R}[s] = P_t(\vec{a})
     $$
     이다.
   - (ii) $P_t$의 계수는 모두 $0$ 이상이다. 거꾸로 계수가 모두 $0$ 이상인 $f \in \mathbb{Z}[X_1, \dots, X_n]$마다 $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$이고 $P_t = f$인 $L_{\mathrm{ring}}$-항 $t$가 있다.
4. (원자 논리식과 다항식) $n \ge 0$이라 하자.
   - (i) $f \in \mathbb{Z}[X_1, \dots, X_n]$마다 $t \doteq t'$ 꼴의 원자 $L_{\mathrm{ring}}$-논리식인 $n$-논리식 $A$로서, 모든 단위원을 갖는 가환환 $R$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $R \models A[\vec{a}]$인 것이 정확히 $f(\vec{a}) = 0$일 때인 것이 있다. 전사 $e : \mathbb{N} \to \mathrm{At}_{L_{\mathrm{ring}}}$ 하나를 정해 두고, 이런 $A = e(j)$ 가운데 $j$가 가장 작은 것을 $[f = 0]$으로 쓴다.
   - (ii) 거꾸로 원자 $L_{\mathrm{ring}}$-논리식인 $n$-논리식 $A$마다 $f \in \mathbb{Z}[X_1, \dots, X_n]$으로서, 모든 단위원을 갖는 가환환 $R$과 $R$의 원소의 길이 $n$인 모든 열 $\vec{a}$에서 $R \models A[\vec{a}]$인 것이 정확히 $f(\vec{a}) = 0$일 때인 것이 있다.
5. (변수 하나를 따로 볼 때) $m \ge 0$이고 $A = \mathbb{Z}[X_1, \dots, X_m]$이라 하자. 단위원을 갖는 가환환 $R$과 $R$의 원소의 길이 $m$인 열 $\vec{a}$에 대하여, $f \in A[Y]$의 계수 $h$를 모두 $h(\vec{a})$로 바꾼 $R[Y]$의 원소를 $f(\vec{a}, Y)$로, $b \in R$을 대입한 그 값을 $f(\vec{a}, b)$로 쓴다. $f \in A[Y]$마다, 모든 $R$, $\vec{a}$, $b$에서 $g(a_1, \dots, a_m, b) = f(\vec{a}, b)$인 $g \in \mathbb{Z}[X_1, \dots, X_{m+1}]$이 있고, 거꾸로 그런 $g$마다 모든 $R$, $\vec{a}$, $b$에서 같은 등식을 만족하는 $f \in A[Y]$가 있다.
6. (표수) 소수 $p$에서 $\mathrm{Ch}_p = \{\underline{p} \doteq \dot{0}\}$으로 두고, $\mathrm{Ch}_0 = \{\neg\, \underline{q} \doteq \dot{0} : q \text{는 소수}\}$로 둔다.
   - (i) $k \in \mathbb{Z}_{\ge 0}$이고 $R$이 단위원을 갖는 가환환이면 $\underline{k}^{R} = k \cdot 1$이고, $R \models \underline{k} \doteq \dot{0}$인 것은 정확히 $R$의 표수가 $k$를 나눌 때이다.
   - (ii) $p$가 소수이거나 $0$이면, $T_{\mathrm{field}} \cup \mathrm{Ch}_p$의 모형은 정확히 표수가 $p$인 체를 $L_{\mathrm{ring}}$-구조로 본 것이다.
   - (iii) $T_{\mathrm{field}} \cup \mathrm{Ch}_0$은 [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수]] 없다.
7. (부분구조와 매장) $R$, $R'$이 단위원을 갖는 가환환이라 하자. 부분구조와 구조의 매장은 [[substructure|부분구조와 매장]]의 것이고, 부분환은 [[subring|부분환]]의 것이다.
   - (i) 함수 $h : R \to R'$이 $L_{\mathrm{ring}}$-구조의 매장인 것은 정확히 $h$가 $1$을 $1$로 보내는 단사인 환 준동형일 때이다.
   - (ii) $B \subseteq R$이 $R$의 어떤 부분구조의 정의역인 것은 정확히 $0, 1 \in B$이고 $B$가 덧셈과 곱셈에 대해 닫혀 있을 때이다. $1 \in B$인 부분환 $B$는 이 조건을 만족하고, 이 조건을 만족하는 $B$가 부분환인 것은 정확히 모든 $a \in B$에서 $-a \in B$일 때이다.
   - (iii) $\mathbb{Z}_{\ge 0}$은 환 $\mathbb{Z}$의 부분구조의 정의역이지만 부분환이 아니다.
:::

:::english
**The language of rings** is $L_{\mathrm{ring}} = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}\}$, the language $L_A$ of arithmetic without its relation symbol. So $L_{\mathrm{ring}}$-terms and $L_A$-terms are the same, and the numerals $\underline{k}$ are $L_{\mathrm{ring}}$-terms. A commutative ring $R$ with $1 \ne 0$ is regarded as an $L_{\mathrm{ring}}$-structure with domain $R$ by putting $\dot{0}^{R} = 0$, $\dot{s}^{R}(a) = a + 1$, $\dot{+}^{R}(a, b) = a + b$ and $\dot{\times}^{R}(a, b) = ab$. Where a structure is expected, $R$ denotes this structure.

**The theory of commutative rings** $T_{\mathrm{cr}}$ consists of the ten displayed sentences: addition is associative and commutative with neutral element $\dot{0}$ and has inverses, multiplication is associative and commutative with neutral element $\dot{s}\dot{0}$, the distributive law, $\dot{s}x_1 \doteq x_1 \mathbin{\dot{+}} \dot{s}\dot{0}$, and $\neg\, \dot{0} \doteq \dot{s}\dot{0}$. **The theory of fields** $T_{\mathrm{field}}$ adds the sentence saying that every nonzero element has a multiplicative inverse.

**Values of integer polynomials.** The map $\lambda_R : \mathbb{Z} \to R$ sending $k$ to $k \cdot 1$ is a ring homomorphism with $\lambda_R(1) = 1$. For $f \in \mathbb{Z}[X_1, \dots, X_n]$ and a sequence $\vec{a}$ of length $n$ in $R$, write $f(\vec{a})$ for $f^{\lambda_R}(\vec{a}) \in R$.

The following hold. "Ring" means commutative ring with $1 \ne 0$.

1. (Models)
   - (i) If $R$ is a ring, then $R \models T_{\mathrm{cr}}$. Conversely, every model $\mathfrak{M}$ of $T_{\mathrm{cr}}$ is exactly one ring, with the same domain, regarded as an $L_{\mathrm{ring}}$-structure.
   - (ii) A ring $R$ satisfies $R \models T_{\mathrm{field}}$ if and only if $R$ is a field. So the models of $T_{\mathrm{field}}$ are exactly the fields regarded as $L_{\mathrm{ring}}$-structures.
2. (Homomorphisms) Let $R$, $R'$ be rings and $h : R \to R'$ a function.
   - (i) $h$ is a ring homomorphism with $h(1) = 1$ if and only if, for every $k$-ary function symbol $g$ of $L_{\mathrm{ring}}$ and every sequence $w$ of length $k$ in $R$, $h$ sends the value at $w$ of the interpretation of $g$ in $R$ to the value at $h \circ w$ of its interpretation in $R'$.
   - (ii) If $h$ is a ring homomorphism with $h(1) = 1$, then $h(t^{R}[s]) = t^{R'}[h \circ s]$ for every $L_{\mathrm{ring}}$-term $t$ and every assignment $s$ in $R$, and $h(f(\vec{a})) = f(h \circ \vec{a})$ for every $f \in \mathbb{Z}[X_1, \dots, X_n]$ and every sequence $\vec{a}$ of length $n$ in $R$.
   - (iii) $h$ is an isomorphism of $L_{\mathrm{ring}}$-structures if and only if it is a ring isomorphism.
3. (Terms and polynomials) Let $n \ge 0$.
   - (i) For every $L_{\mathrm{ring}}$-term $t$ with $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$ there is exactly one $P_t \in \mathbb{Z}[X_1, \dots, X_n]$ such that, for every ring $R$, every sequence $\vec{a}$ of length $n$ in $R$ and every assignment $s$ with $s(x_i) = a_i$ for $1 \le i \le n$, we have $t^{R}[s] = P_t(\vec{a})$.
   - (ii) All coefficients of $P_t$ are $\ge 0$. Conversely, for every $f \in \mathbb{Z}[X_1, \dots, X_n]$ with all coefficients $\ge 0$ there is an $L_{\mathrm{ring}}$-term $t$ with $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$ and $P_t = f$.
4. (Atomic formulas and polynomials) Let $n \ge 0$.
   - (i) For every $f \in \mathbb{Z}[X_1, \dots, X_n]$ there is an atomic $L_{\mathrm{ring}}$-formula $A$ of the form $t \doteq t'$ which is an $n$-formula and satisfies, for every ring $R$ and every sequence $\vec{a}$ of length $n$ in $R$: $R \models A[\vec{a}]$ if and only if $f(\vec{a}) = 0$. Fix a surjection $e : \mathbb{N} \to \mathrm{At}_{L_{\mathrm{ring}}}$; among these $A = e(j)$, the one with the least $j$ is denoted by $[f = 0]$.
   - (ii) Conversely, for every $n$-formula $A$ that is an atomic $L_{\mathrm{ring}}$-formula there is $f \in \mathbb{Z}[X_1, \dots, X_n]$ such that, for every ring $R$ and every sequence $\vec{a}$ of length $n$ in $R$, $R \models A[\vec{a}]$ if and only if $f(\vec{a}) = 0$.
5. (Separating one variable) Let $m \ge 0$ and $A = \mathbb{Z}[X_1, \dots, X_m]$. For a ring $R$ and a sequence $\vec{a}$ of length $m$ in $R$, let $f(\vec{a}, Y) \in R[Y]$ be obtained from $f \in A[Y]$ by replacing every coefficient $h$ by $h(\vec{a})$, and let $f(\vec{a}, b)$ be its value at $b \in R$. For every $f \in A[Y]$ there is $g \in \mathbb{Z}[X_1, \dots, X_{m+1}]$ with $g(a_1, \dots, a_m, b) = f(\vec{a}, b)$ for all $R$, $\vec{a}$, $b$, and conversely for every such $g$ there is $f \in A[Y]$ satisfying the same equality for all $R$, $\vec{a}$, $b$.
6. (Characteristic) For a prime $p$ let $\mathrm{Ch}_p = \{\underline{p} \doteq \dot{0}\}$, and let $\mathrm{Ch}_0 = \{\neg\, \underline{q} \doteq \dot{0} : q \text{ prime}\}$.
   - (i) For $k \in \mathbb{Z}_{\ge 0}$ and a ring $R$ we have $\underline{k}^{R} = k \cdot 1$, and $R \models \underline{k} \doteq \dot{0}$ if and only if the characteristic of $R$ divides $k$.
   - (ii) If $p$ is a prime or $0$, the models of $T_{\mathrm{field}} \cup \mathrm{Ch}_p$ are exactly the fields of characteristic $p$ regarded as $L_{\mathrm{ring}}$-structures.
   - (iii) $T_{\mathrm{field}} \cup \mathrm{Ch}_0$ is not finitely axiomatizable.
7. (Substructures and embeddings) Let $R$, $R'$ be rings.
   - (i) A function $h : R \to R'$ is an embedding of $L_{\mathrm{ring}}$-structures if and only if it is an injective ring homomorphism with $h(1) = 1$.
   - (ii) A subset $B \subseteq R$ is the domain of a substructure of $R$ if and only if $0, 1 \in B$ and $B$ is closed under addition and multiplication. A subring $B$ with $1 \in B$ satisfies this condition, and a set $B$ satisfying it is a subring if and only if $-a \in B$ for every $a \in B$.
   - (iii) $\mathbb{Z}_{\ge 0}$ is the domain of a substructure of the ring $\mathbb{Z}$, but it is not a subring.
:::

## 직관

환의 언어로 적을 수 있는 항은 변수와 $0$에서 시작해 $1$을 더하고, 더하고, 곱해서 만든 식입니다. 괄호를 풀어 정리하면 다항식이 됩니다. 뺄셈 기호가 없으므로 계수는 $0$ 이상인 정수이고, 나눗셈 기호가 없으므로 분모도 나타나지 않습니다. 원자 논리식은 두 항이 같다는 식이므로, 한쪽으로 옮겨 적으면 "정수 계수 다항식의 값이 $0$이다"가 됩니다. 이때 비로소 음의 계수가 생깁니다.

체에 관한 1차 논리식은 이런 방정식을 "아니다", "이고", "이거나", "모든", "어떤"으로 이은 것입니다. 그래서 체를 다루는 논리의 문제가 여러 변수의 다항식의 문제로 바뀝니다. 같은 방정식 $f = 0$을 아무 환에서나 읽을 수 있다는 점이 중요합니다. 정수 계수는 어느 환에서든 $1$을 그만큼 더한 원소로 읽힙니다.

표수는 이 읽는 방법이 낳는 가장 간단한 차이입니다. $\underline{5} \doteq \dot{0}$은 표수가 $5$인 체에서 참이고 다른 체에서는 거짓입니다. 표수가 $0$이라는 것은 소수마다 하나씩, 무한히 많은 문장을 한꺼번에 요구하는 일입니다. 유한 개만 요구하면 그 문장에 나오지 않은 소수의 표수를 갖는 체가 빠져나갑니다.

## 성질의 증명

:::proof
**표기에 대하여.** [[term-and-first-order-formula|항과 1차 논리식]]의 (4)에 의해 $L_A$-항이 $L_{\mathrm{ring}}$-항인 것은 거기에 나오는 함수 기호가 모두 $L_{\mathrm{ring}}$의 원소일 때이고, 항에는 관계 기호가 나오지 않으므로 두 언어의 항은 같다. [[laws-of-exponents|지수법칙]]의 (6)에 의해 $(k + l) \cdot 1 = k \cdot 1 + l \cdot 1$이고 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(k \cdot 1)(l \cdot 1) = (kl) \cdot 1$이며 $1 \cdot 1 = 1$이므로, $\lambda_R$은 $1$을 $1$로 보내는 환 준동형이다. 여러 변수의 대입 준동형의 (4)에 의해 $\vec{a}$를 정해 두고 $f$에 $f(\vec{a})$를 대응시키는 함수 $\mathbb{Z}[X_1, \dots, X_n] \to R$는 $1$을 $1$로 보내는 환 준동형이고, $X_i$를 $a_i$로 보낸다.

**(1)** [[formula-with-parameters|원소를 넣은 논리식]]의 (2)와 (4)에 의해, 열한 개의 문장이 구조 $\mathfrak{M}$에서 참이라는 것은 기호를 해석으로 읽고 변수가 정의역의 원소를 움직이는 등식과 조건이 성립한다는 것이다. $R$이 단위원을 갖는 가환환이면 $\dot{s}\dot{0}$의 값은 $0 + 1 = 1$이다. 그래서 $T_{\mathrm{cr}}$의 문장은 차례로 덧셈의 결합법칙과 교환법칙, 항등원 $0$, 덧셈의 역원, 곱셈의 결합법칙과 교환법칙, 단위원 $1$, 분배법칙, $a + 1 = a + 1$, $0 \ne 1$이고, 모두 성립한다. 더한 문장은 $0$이 아닌 모든 $a \in R$에 $ab = 1$인 $b \in R$이 있다는 것이다. 곱셈이 교환법칙을 만족하므로 이것은 $0$이 아닌 모든 원소가 가역원이라는 말이고, 이로써 (ii)의 첫 문장이 나온다.

거꾸로 $\mathfrak{M}$이 정의역이 $D$인 $T_{\mathrm{cr}}$의 모형이라 하자. $\dot{+}$, $\dot{\times}$의 해석을 덧셈과 곱셈으로 쓰고 $0 = \dot{0}^{\mathfrak{M}}$, $1 = (\dot{s}\dot{0})^{\mathfrak{M}}$으로 두자. 문장들에 의해 덧셈은 $0$을 항등원으로 하는 아벨군의 연산이고, 곱셈은 결합법칙과 교환법칙을 만족하며 $1$이 그 항등원이고, 분배법칙은 한쪽이 성립하면 곱셈의 교환법칙에 의해 다른 쪽도 성립한다. $0 \ne 1$이므로 $D$는 단위원 $1$을 갖는 가환환이다. 아홉째 문장에 의해 $\dot{s}$의 해석은 $a$를 $a + 1$로 보내므로, $\mathfrak{M}$은 이 환을 $L_{\mathrm{ring}}$-구조로 본 것이다. 다른 환을 구조로 본 것이 $\mathfrak{M}$과 같으면 그 환의 덧셈과 곱셈은 $\dot{+}$와 $\dot{\times}$의 해석이므로 같은 환이다. 이로써 (i)이 나오고, (i)과 (ii)의 첫 문장에서 (ii)의 둘째 문장이 나온다.

**(2)** (i) 오른쪽 조건은 모든 $a, b \in R$에서 $h(0) = 0$, $h(a + 1) = h(a) + 1$, $h(a + b) = h(a) + h(b)$, $h(ab) = h(a)h(b)$라는 것이다. $h$가 $1$을 $1$로 보내는 환 준동형이면 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $h(0) = 0$이고 나머지도 성립한다. 거꾸로 네 등식이 성립하면 $h$는 환 준동형이고 $h(1) = h(0 + 1) = h(0) + 1 = 1$이다.

(ii) 첫 등식은 항에 대한 귀납([[term-and-first-order-formula|항과 1차 논리식]]의 (2))으로 보인다. $t$가 변수 $x$이면 양쪽이 $h(s(x))$이다. $t = g t_1 \dots t_k$이고 $t_1, \dots, t_k$에서 성립하면, [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)과 (i)에 의해 $t$에서도 성립한다. 둘째 등식을 보이자. $k \cdot 1$의 상은 환 준동형의 (1)에 의해 $k \cdot h(1) = k \cdot 1$이므로 $h \circ \lambda_R = \lambda_{R'}$이다. 여러 변수의 대입 준동형의 (5)에 의해 $h(f^{\lambda_R}(\vec{a})) = f^{h \circ \lambda_R}(h \circ \vec{a}) = f(h \circ \vec{a})$이다.

(iii) $L_{\mathrm{ring}}$에는 관계 기호가 없으므로 동형사상은 (i)의 오른쪽 조건을 만족하는 전단사이다. (i)에 의해 이것은 $1$을 $1$로 보내는 환 동형사상이고, 환 동형사상은 전사이므로 환 준동형의 (5)에 의해 $1$을 $1$로 보낸다.

**(3)** $B = \mathbb{Z}[X_1, \dots, X_n]$이라 하자. $B$는 단위원을 갖는 가환환이므로 $L_{\mathrm{ring}}$-구조로 볼 수 있다. $i \le n$이면 $s_0(x_i) = X_i$, $i > n$이면 $s_0(x_i) = 0$인 $B$ 위의 할당 $s_0$을 잡고
$$
P_t = t^{B}[s_0]
$$
으로 둔다.

*(i)의 존재.* $R$, $\vec{a}$, $s$가 진술의 것이고 $\eta : B \to R$가 $f$에 $f(\vec{a})$를 대응시키는 환 준동형이라 하자. $\eta(1) = 1$이므로 (2)의 (ii)에 의해 $P_t(\vec{a}) = \eta(t^{B}[s_0]) = t^{R}[\eta \circ s_0]$이다. $i \le n$이면 $\eta(s_0(x_i)) = \eta(X_i) = a_i = s(x_i)$이므로 $\eta \circ s_0$과 $s$는 $\operatorname{FV}(t)$에서 같고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)에 의해 오른쪽은 $t^{R}[s]$이다.

*(i)의 유일성.* $f \in B$가 같은 조건을 만족한다고 하자. $R = B$, $\vec{a} = \langle X_1, \dots, X_n \rangle$, $s = s_0$에 쓰면 $f(X_1, \dots, X_n) = P_t$이다. 정수 $k$에서 $k \cdot 1$은 상수 다항식 $k$이므로 $\lambda_B$는 상수 다항식을 대응시키는 함수이고, 여러 변수의 대입 준동형의 (8)의 (i)에 의해 왼쪽은 $f$이다.

*(ii)의 앞부분.* 계수가 모두 $0$ 이상인 $B$의 원소 전체의 집합을 $B_+$라 하자. $0$, $1$과 $X_1, \dots, X_n$은 $B_+$에 속하고, 합과 곱의 계수의 식([[polynomial-ring-in-several-variables|여러 변수의 다항식환]])에 의해 $B_+$의 두 원소의 합과 곱은 $B_+$에 속한다. 그래서 모든 변수 $x$에서 $s_0(x) \in B_+$이고, $t_1, \dots, t_k$의 $s_0$ 아래에서의 값이 $B_+$에 속하면 $g t_1 \dots t_k$의 값도 $B_+$에 속한다. 항에 대한 귀납으로 $P_t \in B_+$이다.

*(ii)의 뒷부분.* $\operatorname{FV}(t) \subseteq \{x_1, \dots, x_n\}$인 항 $t$의 $P_t$ 전체의 집합을 $\mathcal{T}$라 하자. $P_t$의 정의와 항의 값의 (1)에 의해
$$
\begin{gathered}
P_{\dot{0}} = 0, \quad P_{x_i} = X_i, \quad P_{\dot{s} t} = P_t + 1, \\
P_{t \mathbin{\dot{+}} t'} = P_t + P_{t'}, \quad P_{t \mathbin{\dot{\times}} t'} = P_t P_{t'}
\end{gathered}
$$
이므로 $\mathcal{T}$는 $0$과 $X_1, \dots, X_n$을 원소로 갖고, $1$을 더하는 것과 합과 곱에 대해 닫혀 있다. $c$에 대한 귀납으로 $c \ge 0$인 모든 상수 다항식 $c$가 $\mathcal{T}$에 속한다. 모든 지수 벡터 $\alpha$에서 $X^\alpha \in \mathcal{T}$라는 것은 전체 차수 $|\alpha|$에 대한 귀납으로 보인다. $|\alpha| = 0$이면 $X^\alpha = 1$이다. $|\alpha| \ge 1$이면 [[exponent-vectors|지수 벡터]]의 (4)의 (iv)에 의해 $\alpha = \beta + \mathbf{u}_k$이고 $|\beta| = |\alpha| - 1$인 $k$와 $\beta$가 있고, 여러 변수의 다항식환의 (4)의 (i)에 의해 $X^\alpha = X^\beta X_k \in \mathcal{T}$이다.

이제 $f \in B_+$이면 $f \in \mathcal{T}$라는 것을 $\operatorname{supp} f$의 원소의 개수에 대한 귀납으로 보인다. 개수가 $0$이면 $f = 0 \in \mathcal{T}$이다. 개수가 $1$ 이상이면 $\alpha \in \operatorname{supp} f$를 하나 잡고 $c = \operatorname{coef}_\alpha(f) > 0$이라 하자. $f_1 = f - cX^\alpha$는 $\alpha$에서의 계수가 $0$이고 다른 계수는 $f$와 같으므로 $f_1 \in B_+$이고 받침의 원소가 하나 적다. 그래서 $f_1 \in \mathcal{T}$이고 $f = f_1 + cX^\alpha \in \mathcal{T}$이다.

**(4)** (i) $f$의 계수가 $0$ 이상인 곳에서는 그 계수를 갖고 나머지에서는 계수가 $0$인 다항식을 $f^{+}$, $f^{-} = f^{+} - f$로 두자. $f^{-}$의 $\alpha$에서의 계수는 $\operatorname{coef}_\alpha(f) < 0$이면 $-\operatorname{coef}_\alpha(f)$이고 아니면 $0$이므로, $f^{+}$와 $f^{-}$의 계수는 모두 $0$ 이상이다. (3)의 (ii)에 의해 $P_t = f^{+}$, $P_{t'} = f^{-}$이고 $\operatorname{FV}(t)$와 $\operatorname{FV}(t')$이 $\{x_1, \dots, x_n\}$의 부분집합인 항 $t$, $t'$이 있다. 항의 값과 만족의 (2)의 (ii)와 (3)의 (i)에 의해 $R \models (t \doteq t')[\vec{a}]$인 것은 정확히 $f^{+}(\vec{a}) = f^{-}(\vec{a})$일 때이고, $f$에 $f(\vec{a})$를 대응시키는 함수가 환 준동형이므로 이것은 $f(\vec{a}) = 0$이라는 것이다. [[formulas-of-countable-language-are-countable|1차 논리식과 문장 전체는 가산]]의 (3)에 의해 전사 $e$가 있고, [[well-ordering-principle|정렬 원리]]에 의해 가장 작은 $j$가 있다.

(ii) $L_{\mathrm{ring}}$에는 관계 기호가 없으므로 원자 $L_{\mathrm{ring}}$-논리식은 $\bot$이거나 $t \doteq t'$ 꼴이다. $A$가 $t \doteq t'$이면 $f = P_t - P_{t'}$로 두면 (3)의 (i)에 의해 된다. $A$가 $\bot$이면 $f = 1$로 둔다. $f(\vec{a}) = 1 \ne 0$이고 $\bot$은 어느 열에서도 성립하지 않는다.

**(5)** $B = \mathbb{Z}[X_1, \dots, X_{m+1}]$이라 하고, $R$, $\vec{a}$, $b$를 정해 두자. $\varphi : A \to R$는 $h$에 $h(\vec{a})$를, $\eta : B \to R$는 $g$에 $g(a_1, \dots, a_m, b)$를 대응시키는 환 준동형이다. 둘 다 $1$을 $1$로 보낸다. [[evaluation-homomorphism|대입 준동형]]의 계수 사상의 표기로 $f(\vec{a}, Y) = f^{\varphi}$이고 $f(\vec{a}, b) = f^{\varphi}(b)$이다.

$f \in A[Y]$라 하자. $\psi : A \to B$를 $h$에 $h(X_1, \dots, X_m) \in B$를 대응시키는 환 준동형이라 하고 $g = f^{\psi}(X_{m+1}) \in B$로 둔다. $g$는 $R$, $\vec{a}$, $b$를 쓰지 않고 정했다. (2)의 (ii)에 의해 $\eta(\psi(h)) = h(\vec{a})$, 곧 $\eta \circ \psi = \varphi$이다. 대입 준동형의 (5)와 (4)에 의해
$$
\begin{aligned}
\eta(g) &= (f^{\psi})^{\eta}(\eta(X_{m+1})) \\
&= f^{\eta \circ \psi}(b) = f^{\varphi}(b)
\end{aligned}
$$
이다.

거꾸로 $g \in B$라 하자. $C = A[Y]$는 단위원을 갖는 가환환이므로 $f = g(X_1, \dots, X_m, Y) \in C$로 둘 수 있고, 이것도 $R$, $\vec{a}$, $b$를 쓰지 않고 정한 것이다. 대입 준동형의 (6)에 의해 $q \in C$에 $q^{\varphi}(b) = q(\vec{a}, b)$를 대응시키는 함수 $\theta : C \to R$는 $1$을 $1$로 보내는 환 준동형이고, $\theta(X_i) = \varphi(X_i) = a_i$, $\theta(Y) = b$이다. (2)의 (ii)에 의해 $f(\vec{a}, b) = \theta(f) = g(a_1, \dots, a_m, b)$이다.

**(6)** (i) 숫자항의 정의에서 $\underline{0} = \dot{0}$이고 $\underline{k+1} = \dot{s}\,\underline{k}$이므로 $\underline{0}^{R} = 0$, $\underline{k+1}^{R} = \underline{k}^{R} + 1$이다. $k$에 대한 귀납으로 $\underline{k}^{R} = k \cdot 1$이고, [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $k \cdot 1 = 0$인 것은 정확히 표수가 $k$를 나눌 때이다.

(ii) (1)에 의해 $T_{\mathrm{field}}$의 모형은 체 $F$이다. 체는 정역이므로 환의 표수의 (3)에 의해 그 표수 $c$는 $0$이거나 소수이다. $p$가 소수이면 (i)에 의해 $F \models \mathrm{Ch}_p$인 것은 정확히 $c \mid p$일 때이고, $0$은 $p$를 나누지 않고 소수 $c$가 소수 $p$를 나누면 $c = p$이므로 이것은 $c = p$라는 것이다. $F \models \mathrm{Ch}_0$인 것은 정확히 $c$가 어느 소수도 나누지 않을 때이다. $c$가 소수이면 $c$는 자신을 나누고, $c = 0$이면 $c$는 $0$이 아닌 정수를 나누지 않으므로 이것은 $c = 0$이라는 것이다.

(iii) $T_0$이 $T = T_{\mathrm{field}} \cup \mathrm{Ch}_0$의 유한 부분집합이라 하자. $\neg\, \underline{q} \doteq \dot{0} \in T_0$인 소수 $q$ 전체의 집합 $S$는, 다른 $q$에서 $\underline{q}$의 길이가 달라 이 문장들이 서로 다르므로 유한집합이다. $S$의 어느 원소와도 다른 소수 $p$가 있다. $S = \emptyset$이면 $p = 2$로 두고, 아니면 [[infinitely-many-primes|소수는 무한히 많다]]에 의해 있다. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고 환의 표수의 (4)에 의해 그 표수는 $p$이다. $q \in S$이면 $p$는 $q$를 나누지 않으므로 (i)에 의해 $\mathbb{Z}_p$는 $T_0$의 모형이다. $\mathbb{Z}_p \models \underline{p} \doteq \dot{0}$이므로 $T$의 모형은 아니다. [[finitely-axiomatizable-class|유한 개의 문장으로 말할 수 있는 성질]]의 (2)에 의해 $T$를 유한 개의 문장으로 말할 수 없다.

**(7)** (i) $L_{\mathrm{ring}}$에는 관계 기호가 없으므로 매장은 (2)의 (i)의 오른쪽 조건을 만족하는 단사이다. (2)의 (i)에 의해 이것은 $1$을 $1$로 보내는 단사인 환 준동형이다.

(ii) 정의역은 공집합이 아니므로, [[substructure|부분구조와 매장]]의 (1)의 (i)에 의해 $B$가 부분구조의 정의역인 것은 정확히 $B \ne \emptyset$이고 $B$가 네 기호의 해석에 대해 닫혀 있을 때이다. 곧 $0 \in B$이고 모든 $a, b \in B$에서 $a + 1$, $a + b$, $ab$가 $B$의 원소라는 것이다. 이때 $1 = 0 + 1 \in B$이다. 거꾸로 $0, 1 \in B$이고 $B$가 덧셈과 곱셈에 대해 닫혀 있으면 $a \in B$에서 $a + 1 \in B$이므로 네 조건이 모두 성립한다.

$B$가 $1 \in B$인 부분환이면 덧셈과 곱셈에 대해 닫혀 있고, [[subring|부분환]]의 (1)에 의해 $0 \in B$이며 모든 $a \in B$에서 $-a \in B$이다. 거꾸로 $B$가 앞의 조건을 만족하고 모든 $a \in B$에서 $-a \in B$라 하자. $a, b \in B$이면 $a - b = a + (-b) \in B$이고 $ab \in B$이며 $B \ne \emptyset$이므로, 부분환의 (2)에 의해 $B$는 부분환이다.

(iii) $0$과 $1$은 $\mathbb{Z}_{\ge 0}$의 원소이고 $0$ 이상인 두 정수의 합과 곱은 $0$ 이상이므로 (ii)에 의해 부분구조의 정의역이다. $1 \in \mathbb{Z}_{\ge 0}$인데 $-1 \notin \mathbb{Z}_{\ge 0}$이므로 부분환이 아니다.
:::

## 예시와 반례

:::example[항에서 다항식을 읽기]
항 $t = (x_1 \mathbin{\dot{+}} \underline{2}) \mathbin{\dot{\times}} \dot{s} x_2$의 다항식은
$$
\begin{aligned}
P_t &= (X_1 + 2)(X_2 + 1) \\
&= X_1 X_2 + X_1 + 2X_2 + 2
\end{aligned}
$$
입니다. 환 $\mathbb{Z}_5$에서 $x_1$에 $[4]$, $x_2$에 $[3]$을 넣으면 항의 값은 $([4] + [2])([3] + [1]) = [24] = [4]$이고, 다항식의 값은 $[12 + 4 + 6 + 2] = [24]$로 같습니다.
:::

:::example[음의 계수를 옮겨 적기]
$f = X_1^2 - 3X_2 + 1$에서 $f^{+} = X_1^2 + 1$, $f^{-} = 3X_2$입니다. 그래서 $f$의 값이 $0$이라는 것은 원자 논리식
$$
\dot{s}(x_1 \mathbin{\dot{\times}} x_1) \doteq \underline{3} \mathbin{\dot{\times}} x_2
$$
으로 적을 수 있습니다. 실수체에서는 $a_2 = (a_1^2 + 1)/3$일 때 성립합니다. 표수가 $3$인 환에서는 오른쪽이 언제나 $0$이므로 $a_2$와 상관없이 $a_1^2 + 1 = 0$일 때 성립합니다. 식은 하나인데 읽는 환에 따라 뜻이 달라집니다.
:::

:::example[문장 하나가 참인 체의 표수]
문장 $\underline{5} \mathbin{\dot{\times}} \underline{7} \doteq \underline{2}$는 표수가 $33$을 나누는 체에서 참입니다. 체의 표수는 $0$이거나 소수이므로 이런 체는 정확히 표수가 $3$이나 $11$인 체입니다. $\mathbb{Z}_3$에서는 $35$와 $2$를 $3$으로 나눈 나머지가 모두 $2$이고, $\mathbb{Z}_{11}$에서도 두 수의 나머지가 모두 $2$입니다. 표수가 $0$인 체에서는 거짓입니다.
:::

:::counterexample[환 하나에서 값이 늘 같은 두 항]
$\mathbb{Z}_2$에서는 $x_1 \mathbin{\dot{\times}} x_1$과 $x_1$의 값이 언제나 같습니다. 그러나 두 항의 다항식 $X_1^2$과 $X_1$은 다릅니다. 환 $\mathbb{Z}_3$에서 $x_1$에 $[2]$를 넣으면 값이 $[1]$과 $[2]$로 갈립니다. $P_t$가 하나로 정해지는 것은 (3)의 (i)이 모든 환을 한꺼번에 보기 때문입니다.
:::

:::counterexample[뺄셈을 하는 항을 찾기]
$\operatorname{FV}(t) \subseteq \{x_1\}$이고, 모든 환에서 $x_1$에 $a$를 넣은 값이 $-a$인 $L_{\mathrm{ring}}$-항 $t$는 없습니다. $\mathbb{Z}$에서 $x_1$에 $1$을 넣은 값 $P_t(1)$은 계수의 합이라 $0$ 이상이므로 $-1$이 아닙니다. 환 $\mathbb{Z}_3$ 하나에서는 $\underline{2} \mathbin{\dot{\times}} x_1$이 그런 항입니다.
:::

:::counterexample[산술의 표준 모형]
$0$ 이상인 정수에서 $\dot{0}$, $\dot{s}$, $\dot{+}$, $\dot{\times}$을 산술의 표준 모형과 같이 해석한 구조는 $T_{\mathrm{cr}}$의 넷째 문장, 곧 덧셈의 역원이 있다는 문장만 거짓으로 만듭니다. $1$에 더해 $0$이 되는 $0$ 이상인 정수가 없습니다. 나머지 아홉 문장은 정수에서 성립하는 등식과 $0 \ne 1$이므로 참입니다.
:::

## 확인 질문

:::check[$n = 0$이면 (3)은 무엇을 말하는가?]
변수가 나오지 않는 항, 곧 닫힌 항을 말합니다. 부정원이 없는 다항식은 상수이므로 $P_t$는 $0$ 이상인 정수 $k$ 하나이고, $t$의 값은 모든 환에서 $k \cdot 1$입니다. 그래서 $t \doteq \underline{k}$는 단위원을 갖는 모든 가환환에서 참입니다. 예컨대 $\dot{s}(\underline{2} \mathbin{\dot{\times}} \underline{3})$의 다항식은 $7$입니다.
:::

:::check[실수의 집합에서 $\dot{s}$를 $a$에 $a - 1$을 대응시키는 함수로 바꾸고 나머지 해석을 그대로 두면, $T_{\mathrm{cr}}$의 어느 문장이 거짓이 되는가?]
일곱째 문장 $\forall x_1 (x_1 \mathbin{\dot{\times}} \dot{s}\dot{0} \doteq x_1)$만 거짓입니다. $\dot{s}\dot{0}$의 값이 $-1$이 되어 $a \cdot (-1) = a$가 $a = 1$에서 깨집니다. 아홉째 문장은 $a - 1 = a + (-1)$이라 참이고, 마지막 문장도 $0 \ne -1$이라 참입니다. 나머지 일곱 문장에는 $\dot{s}$가 나오지 않습니다.
:::

:::check[$f = -X_1 - 1$일 때 $f$의 값이 $0$이라는 원자 논리식을 적어라. 이 식을 만족시키는 원소는 환마다 몇 개인가?]
$f^{+} = 0$, $f^{-} = X_1 + 1$이므로 $\dot{0} \doteq \dot{s} x_1$로 적을 수 있습니다. 단위원을 갖는 가환환에서 이 식을 만족시키는 원소는 $-1$ 하나입니다. 앞의 반례의 구조에서 같은 식을 읽으면 만족시키는 원소가 없습니다. 그 구조는 환이 아니므로 (4)에 어긋나지 않습니다.
:::

:::check[소수 $2$, $3$, $5$, $7$에서 $\neg\, \underline{q} \doteq \dot{0}$을 $T_{\mathrm{field}}$에 더해도 표수가 $0$이라고 할 수 없는 까닭은?]
$\mathbb{Z}_{11}$이 이 유한한 이론의 모형인데 표수가 $11$입니다. (6)의 (iii)은 문장을 더 골라도, 심지어 다른 $L_{\mathrm{ring}}$-문장을 써도 유한 개로는 되지 않는다는 것입니다.
:::
