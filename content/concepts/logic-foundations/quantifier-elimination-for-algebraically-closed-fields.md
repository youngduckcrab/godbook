---
title: 대수적으로 닫힌 체의 양화사 제거
title_en: Quantifier elimination for algebraically closed fields
aliases: [ACF 의 양화사 제거, 대수적으로 닫힌 체의 이론의 양화사 제거, quantifier elimination for ACF, elimination of quantifiers in algebraically closed fields]
kind: theorem
field: logic-foundations
msc: ["03C10", "03C60", "12F05"]
level: undergrad
summary: 계수에 매개변수가 있는 다항식 몇 개의 공통근 가운데 다른 다항식의 값을 0 이 아니게 하는 것이 있는지는, 매개변수의 정수 계수 다항식 유한 개의 값이 0 인지만으로 정해지고, 이것은 대수적으로 닫힌 모든 체에서 같다. 그래서 대수적으로 닫힌 체의 이론은 양화사를 제거하고, 대수적으로 닫힌 부분체는 초등 부분구조이다.
requires: [fields-as-structures, algebraically-closed-field, pseudo-division-with-parameters, quantifier-elimination, quantifier-elimination-criterion, quantifier-free-formulas-and-embeddings, elementary-substructure, substructure, formula-with-parameters, theory-and-elementary-equivalence, term-and-first-order-formula, isomorphic-structures, field-of-algebraic-numbers, strong-induction, well-ordering-principle, finite-set, ring, ring-homomorphism, integral-domain, field, subfield, extension-field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, splitting-field, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, sqrt2-is-irrational, square-root-exists]
proof: full
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장의 첫 문단, algebraic.tex:8–12; Algebraically closed fields 절, Proposition(prop_acf_cons_sodd), Lemma(lem_acf_ricco_nonnumer), Corollary(corol_acfUltraOmog2), Corollary(corol_QE_acf), algebraic.tex:577–666"
    checked: original
    note: "Corollary(corol_QE_acf)가 (2)이다. 출처의 증명은 두 모형을 충분히 큰 초등 확대로 바꾸어 부분 매장을 원소 하나씩 넓히는 길이다. 새 원소가 이미 있는 원소들 위에서 대수적인 경우와 초월적인 경우로 나눈다. 이 항목은 큰 확대를 쓰지 않고, 매개변수가 있는 다항식의 차수에 대한 귀납으로 (1)을 먼저 증명한 다음 양화사 제거의 판정에 넣는다. 출처는 장의 첫 문단(9행)에서 이 결과를 가환대수에서 'Chevalley's Theorem on constructible sets' 라 부른다고 적는다."
  - ref: mathlib4-model-theory
    loc: "ACF_categorical, ACF_isComplete, Mathlib/ModelTheory/Algebra/Field/IsAlgClosed.lean:141–172"
    checked: original
    note: "이 파일은 비가산인 크기가 같고 표수가 같은 모형이 서로 동형이라는 것에서 표수를 정한 이론이 모든 문장을 가른다는 것을 얻는다. 이 강의는 그 결론을 양화사 제거에서 얻는다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
언어 $L_{\mathrm{ring}}$, 체를 구조로 보는 약속, $f \in \mathbb{Z}[X_1, \dots, X_m]$의 값 $f(\vec{a})$, $f \in \mathbb{Z}[X_1, \dots, X_m][Y]$의 $f(\vec{a}, Y)$와 $f(\vec{a}, b)$, 원자 논리식 $[f = 0]$은 [[fields-as-structures|체를 구조로 보기]]의 것이고, 대수적으로 닫힌 체와 이론 $T_{\mathrm{acf}}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 것이다. 양화사 제거와 "$T$에서 동치"는 [[quantifier-elimination|양화사 제거]]의 것이고, $n$-논리식과 $\mathfrak{M} \models A[\vec{a}]$는 [[formula-with-parameters|원소를 넣은 논리식]]의 것이며, 초등 부분구조는 [[elementary-substructure|초등 부분구조와 초등 매장]]의 것이고, 옮긴 열 $\sigma \circ \vec{c}$는 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다. 부분체는 [[subfield|부분체]]의 것이고, 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 것이다. 다음이 성립한다.

1. (한 변수의 조건은 매개변수의 다항식 유한 개가 정한다) $m, r \ge 0$이 정수이고 $P_1, \dots, P_r, Q \in \mathbb{Z}[X_1, \dots, X_m][Y]$라 하자. 그러면 다음을 만족하는 유한집합 $G \subseteq \mathbb{Z}[X_1, \dots, X_m]$이 있다. $F$, $F'$이 대수적으로 닫힌 체이고 $\vec{a}$, $\vec{a}'$이 각각 $F$, $F'$의 원소의 길이 $m$인 열이며, 모든 $g \in G$에서 $g(\vec{a}) = 0$인 것이 정확히 $g(\vec{a}') = 0$일 때이면, 다음 둘은 동치이다.
   - $1 \le i \le r$인 모든 $i$에서 $P_i(\vec{a}, y) = 0$이고 $Q(\vec{a}, y) \ne 0$인 $y \in F$가 있다.
   - $1 \le i \le r$인 모든 $i$에서 $P_i(\vec{a}', y') = 0$이고 $Q(\vec{a}', y') \ne 0$인 $y' \in F'$이 있다.

   $F$와 $F'$의 표수는 다를 수 있다.
2. (양화사 제거) $T_{\mathrm{acf}}$는 양화사를 제거한다.
3. (대수적으로 닫힌 부분체) $F$가 대수적으로 닫힌 체이고 $K$가 대수적으로 닫혀 있는 $F$의 부분체이면, $K$는 $F$의 초등 부분구조이다. 특히 $\mathbb{A}$는 $\mathbb{C}$의 초등 부분구조이다.
4. (계수를 공통의 환에서 잡은 논리식) $R$이 단위원을 갖는 가환환이고 $F$, $F'$이 대수적으로 닫힌 체이며 $\sigma : R \to F$와 $\sigma' : R \to F'$이 $1$을 $1$로 보내는 단사인 [[ring-homomorphism|환 준동형]]이라 하자. 그러면 모든 $n \ge 0$과 $n$-논리식인 모든 $L_{\mathrm{ring}}$-논리식 $A$와 $R$의 원소의 길이 $n$인 모든 열 $\vec{c}$에서
   $$
   \begin{gathered}
   F \models A[\sigma \circ \vec{c}] \text{인 것은 정확히} \\
   F' \models A[\sigma' \circ \vec{c}] \text{일 때}
   \end{gathered}
   $$
   이다. 특히 $K$가 $F$의 부분체이고 $F'$의 부분체이면, $K$의 원소의 모든 열 $\vec{c}$에서 $F \models A[\vec{c}]$인 것은 정확히 $F' \models A[\vec{c}]$일 때이다.
5. (근이 있을 조건) $n \ge 0$이고 $f = \sum_{i=0}^{n} X_{i+1} X_{n+2}^{\,i}$이면, $(n+1)$-논리식 $\exists x_{n+2} [f = 0]$은 $T_{\mathrm{acf}}$에서
   $$
   [X_1 = 0] \lor \textstyle\bigvee_{i=1}^{n} \neg\, [X_{i+1} = 0]
   $$
   과 동치이다. 곧 대수적으로 닫힌 체에서, 계수가 $a_1, \dots, a_{n+1}$인 다항식 $\sum_{i=0}^{n} a_{i+1} Y^i$에 근이 있는 것은 정확히 이것이 $0$이 아닌 상수 다항식이 아닐 때이다.
:::

:::english
The language $L_{\mathrm{ring}}$, fields as structures, the values $f(\vec{a})$ of $f \in \mathbb{Z}[X_1, \dots, X_m]$, the notation $f(\vec{a}, Y)$ and $f(\vec{a}, b)$ for $f \in \mathbb{Z}[X_1, \dots, X_m][Y]$ and the atomic formulas $[f = 0]$ are those of the entry on fields as structures; algebraically closed fields and the theory $T_{\mathrm{acf}}$ are those of the entry on algebraically closed fields. Quantifier elimination, equivalence in $T$, $n$-formulas, elementary substructures and the field $\mathbb{A}$ of algebraic numbers are those of the corresponding entries.

1. (Finitely many polynomials in the parameters decide a condition in one variable) Let $m, r \ge 0$ be integers and $P_1, \dots, P_r, Q \in \mathbb{Z}[X_1, \dots, X_m][Y]$. There is a finite set $G \subseteq \mathbb{Z}[X_1, \dots, X_m]$ with the following property. If $F$, $F'$ are algebraically closed fields, $\vec{a}$, $\vec{a}'$ are sequences of length $m$ of elements of $F$, $F'$ respectively, and for every $g \in G$ we have $g(\vec{a}) = 0$ if and only if $g(\vec{a}') = 0$, then the following are equivalent.
   - There is $y \in F$ with $P_i(\vec{a}, y) = 0$ for all $i$ with $1 \le i \le r$ and $Q(\vec{a}, y) \ne 0$.
   - There is $y' \in F'$ with $P_i(\vec{a}', y') = 0$ for all $i$ with $1 \le i \le r$ and $Q(\vec{a}', y') \ne 0$.

   The characteristics of $F$ and $F'$ may differ.
2. (Quantifier elimination) $T_{\mathrm{acf}}$ has quantifier elimination.
3. (Algebraically closed subfields) If $F$ is an algebraically closed field and $K$ is a subfield of $F$ that is algebraically closed, then $K$ is an elementary substructure of $F$. In particular $\mathbb{A}$ is an elementary substructure of $\mathbb{C}$.
4. (Parameters from a common ring) Let $R$ be a commutative ring with identity, $F$ and $F'$ algebraically closed fields, and $\sigma : R \to F$, $\sigma' : R \to F'$ injective ring homomorphisms sending $1$ to $1$. Then for every $n \ge 0$, every $L_{\mathrm{ring}}$-formula $A$ that is an $n$-formula and every sequence $\vec{c}$ of length $n$ of elements of $R$,
   $$
   \begin{gathered}
   F \models A[\sigma \circ \vec{c}] \text{ if and only if} \\
   F' \models A[\sigma' \circ \vec{c}].
   \end{gathered}
   $$
   In particular, if $K$ is a subfield of $F$ and of $F'$, then for every sequence $\vec{c}$ of elements of $K$ we have $F \models A[\vec{c}]$ if and only if $F' \models A[\vec{c}]$.
5. (When there is a root) Let $n \ge 0$ and $f = \sum_{i=0}^{n} X_{i+1} X_{n+2}^{\,i}$. The $(n+1)$-formula $\exists x_{n+2} [f = 0]$ is equivalent in $T_{\mathrm{acf}}$ to
   $$
   [X_1 = 0] \lor \textstyle\bigvee_{i=1}^{n} \neg\, [X_{i+1} = 0].
   $$
   That is, in an algebraically closed field the polynomial $\sum_{i=0}^{n} a_{i+1} Y^i$ with coefficients $a_1, \dots, a_{n+1}$ has a root if and only if it is not a nonzero constant polynomial.
:::

## 직관

"$P_1, \dots, P_r$의 공통근이면서 $Q$의 근은 아닌 $y$가 있는가?"라는 물음을 $y$ 없이 답하려고 합니다. 다항식을 줄여 나가면 됩니다. 두 다항식의 공통근은 차수가 큰 쪽을 작은 쪽으로 나눈 나머지와 작은 쪽의 공통근과 같습니다. 이것을 되풀이하면 차수가 $1$ 이상인 다항식이 많아야 하나 남습니다.

하나 남은 $P$의 차수가 $d$라고 합시다. 대수적으로 닫힌 체에서 $P$는 일차식 $d$개의 곱입니다. $P$의 근이 모두 $Q$의 근이면 이 일차식들이 저마다 $Q$를 나누므로 $P$가 $Q^d$를 나눕니다. 그래서 "$Q$의 근이 아닌 $P$의 근이 있다"는 "$Q^d$를 $P$로 나눈 나머지가 $0$이 아니다"와 같고, 이것은 나머지의 계수를 보면 압니다. 하나도 남지 않으면 $Q$가 영다항식이 아닌지만 보면 됩니다. 대수적으로 닫힌 체는 무한집합이어서 영이 아닌 다항식의 근이 아닌 원소가 늘 있기 때문입니다.

계수가 매개변수의 다항식이면 어느 계수가 $0$이 되는지에 따라 계산이 갈라집니다. 하지만 갈라지는 자리마다 묻는 것은 "정수 계수 다항식 하나의 값이 $0$인가"이고, 물음은 유한 개입니다. 두 체에서 이 물음의 답이 모두 같으면 두 체의 계산은 같은 길을 가고 답도 같습니다. $G$는 이 물음들을 모은 집합입니다. 도함수를 쓰지 않으므로 표수가 무엇이든 같은 $G$로 됩니다.

## 증명

:::idea
(1)은 $P_1, \dots, P_r$의 크기의 합에 대한 강한 귀납으로 증명한다. 최고차계수의 값이 $0$인 다항식에서는 최고차항을 지우고, 차수가 $1$ 이상인 다항식이 둘이면 하나를 나머지로 바꾼다. (2)는 (1)의 $G$를 양화사 제거의 판정에 넣은 것이고, (3)과 (4)는 양화사 제거의 일반적인 따름이다.
:::

:::hint
$P$가 $F$에서 일차식 $d$개의 곱으로 분해된다고 하자. $P$의 모든 근이 $Q$의 근이면 $P$는 $Q$의 몇 제곱을 나누는가?
:::

:::hint
$c$가 $P_i$의 최고차계수이면 $c(\vec{a}) = 0$인 경우와 아닌 경우를 나눈다. 앞의 경우에 $P_i(\vec{a}, Y)$는 $P_i$에서 최고차항을 지운 다항식에 $\vec{a}$를 넣은 것과 같다.
:::

:::hint
(2)에서 여러 개의 "$\ne 0$"은 곱 하나의 "$\ne 0$"으로 모을 수 있다.
:::

:::proof
**쓰는 사실.** "나머지의 (n)"은 [[pseudo-division-with-parameters|매개변수가 있는 나머지]]의 (n), "닫힌 체의 (n)"은 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (n), "구조의 (n)"은 [[fields-as-structures|체를 구조로 보기]]의 (n)이다. $D = \mathbb{Z}[X_1, \dots, X_m]$으로 쓴다. $D$는 정역이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)). $P \in D[Y]$에 $P(\vec{a}, Y)$를 대응시키는 함수는 $1$을 $1$로 보내는 환 준동형 $D[Y] \to F[Y]$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4), [[evaluation-homomorphism|대입 준동형]]의 (3)). 그래서 $(PQ)(\vec{a}, Y) = P(\vec{a}, Y)\,Q(\vec{a}, Y)$이고 거듭제곱에서도 같다.

**1의 증명.** $P_1, \dots, P_r$의 모든 항의 공통근이면서 $Q$의 값을 $0$이 아니게 하는 원소가 있다는 것을, 곧 진술의 첫 조건을 "$(P_1, \dots, P_r; Q)$가 $\vec{a}$에서 풀린다"고 하자. 진술의 성질을 갖는 유한집합 $G$를 "$(P_1, \dots, P_r; Q)$를 정하는 집합"이라 하자. $P \in D[Y]$에 대하여 $P = 0$이면 $w(P) = 0$, 아니면 $w(P) = \deg P + 1$로 둔다. $r$을 하나 정하고, $N \ge 0$에 대한 다음 명제를 [[strong-induction|강한 귀납법]]으로 증명한다: "$w(P_1) + \cdots + w(P_r) = N$이면, 모든 $Q \in D[Y]$에서 $(P_1, \dots, P_r; Q)$를 정하는 유한집합이 있다." $N$보다 작은 값에서는 성립한다고 하자.

*경우 1: 모든 $P_i$가 상수 다항식일 때.* $r = 0$일 때와 $N = 0$일 때가 여기에 든다. $P_i = p_i$, $p_i \in D$라 하자. $G$를 $p_1, \dots, p_r$과 $Q$의 $0$이 아닌 계수 전체의 집합이라 하자. $P_i(\vec{a}, y) = p_i(\vec{a})$는 $y$와 상관없다. $Q(\vec{a}, Y) \ne 0$이면 이 다항식의 근은 유한 개인데([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)) $F$는 무한집합이므로(닫힌 체의 (4)) $Q(\vec{a}, y) \ne 0$인 $y \in F$가 있다. 그래서 $\vec{a}$에서 풀리는 것은 정확히 모든 $i$에서 $p_i(\vec{a}) = 0$이고 $h(\vec{a}) \ne 0$인 $Q$의 계수 $h$가 있을 때이다. $F'$과 $\vec{a}'$에서도 같으므로 $G$가 정하는 집합이다.

*경우 2: 상수 다항식이 아닌 $P_i$가 정확히 하나일 때.* 그것을 $P = P_i$라 하고 $d = \deg P \ge 1$, $c$를 $P$의 최고차계수라 하자. $j \ne i$이면 $P_j = p_j$는 상수 다항식이다. $\tilde{P} = P - cY^d$로 두면 $\tilde{P} = 0$이거나 $\deg \tilde{P} < d$이므로 $w(\tilde{P}) < w(P)$이다. 귀납 가정에 의해 $P_i$를 $\tilde{P}$로 바꾼 자료를 정하는 유한집합 $G_1$이 있다. 또 $Q^d$에 대하여 "$Q^d = 0$이거나 $\deg Q^d < d + e$"인 정수 $e \ge 0$을 하나 잡고, 나머지의 (1)에 의해
$$
\begin{aligned}
&c^e Q^d = uP + h, \\
&h = 0 \text{이거나 } \deg h < d
\end{aligned}
$$
인 $u, h \in D[Y]$를 얻는다. $H$를 $h$의 $0$이 아닌 계수 전체의 집합이라 하고
$$
\begin{aligned}
G = {}&\{c\} \cup G_1 \cup H \\
&\cup \{p_j : j \ne i\}
\end{aligned}
$$
로 둔다. $\vec{a}$, $\vec{a}'$이 모든 $g \in G$에 대해 진술의 가정을 만족한다고 하자.

$c(\vec{a}) = 0$이면 $c(\vec{a}') = 0$이다. 이때 $P(\vec{a}, Y) = \tilde{P}(\vec{a}, Y)$, $P(\vec{a}', Y) = \tilde{P}(\vec{a}', Y)$이므로 $G_1$의 성질에서 두 조건이 동치이다.

$c(\vec{a}) \ne 0$이면 $c(\vec{a}') \ne 0$이다. 이때 다음을 보인다.

(★) $\vec{a}$에서 풀리는 것은 정확히, $j \ne i$인 모든 $j$에서 $p_j(\vec{a}) = 0$이고 $g(\vec{a}) \ne 0$인 $g \in H$가 있을 때이다.

$j \ne i$인 어떤 $j$에서 $p_j(\vec{a}) \ne 0$이면 양쪽이 모두 거짓이다. 그런 $j$가 없다고 하자. $\vec{a}$에서 풀리지 않는 것은 정확히 $P(\vec{a}, Y)$의 $F$ 안의 모든 근이 $Q(\vec{a}, Y)$의 근일 때이다. 나머지의 (2)에 의해 $P(\vec{a}, Y)$의 차수는 $d$이고, 이것이 $Q(\vec{a}, Y)^d$를 나누는 것은 정확히 모든 $g \in H$에서 $g(\vec{a}) = 0$일 때이다. 그러므로 다음을 보이면 된다: $P(\vec{a}, Y)$의 모든 근이 $Q(\vec{a}, Y)$의 근인 것은 정확히 $P(\vec{a}, Y)$가 $Q(\vec{a}, Y)^d$를 나눌 때이다.

$P(\vec{a}, Y)$가 $Q(\vec{a}, Y)^d$를 나누고 $y$가 $P(\vec{a}, Y)$의 근이면 $Q(\vec{a}, y)^d = 0$이고, $F$는 정역이므로 $Q(\vec{a}, y) = 0$이다. 거꾸로 $P(\vec{a}, Y)$의 모든 근이 $Q(\vec{a}, Y)$의 근이라 하자. 닫힌 체의 (1)의 (나)와 [[splitting-field|분해체]]의 (1)에 의해 $b = c(\vec{a})$와 어떤 $c_1, \dots, c_d \in F$에서
$$
P(\vec{a}, Y) = b\,(Y - c_1) \cdots (Y - c_d)
$$
이고 $c_1, \dots, c_d$는 모두 $P(\vec{a}, Y)$의 근이다. 인수 정리에 의해 $1 \le k \le d$인 모든 $k$에서 $Y - c_k$가 $Q(\vec{a}, Y)$를 나눈다. $Q(\vec{a}, Y) = (Y - c_k)\,q_k$인 $q_k$는 하나뿐이므로(다항식의 인수 정리와 근의 개수의 (1)) $k$마다 그것을 잡고 이 등식 $d$개를 곱하면
$$
\begin{aligned}
&Q(\vec{a}, Y)^d \\
&\ = (Y - c_1) \cdots (Y - c_d)\, q_1 \cdots q_d \\
&\ = P(\vec{a}, Y)\, b^{-1} q_1 \cdots q_d
\end{aligned}
$$
이다. $c_k$ 가운데 같은 것이 있어도 된다. (★)이 증명되었다.

(★)은 $F'$과 $\vec{a}'$에서도 성립하고, 오른쪽 조건은 $G$의 원소의 값이 $0$인지만 묻는다. 따라서 두 조건은 동치이다.

*경우 3: 상수 다항식이 아닌 $P_i$가 둘 이상일 때.* 그 가운데 두 번호 $i \ne j$를 $\deg P_i \ge \deg P_j \ge 1$이 되게 잡고, $c$를 $P_j$의 최고차계수, $\tilde{P}_j = P_j - cY^{\deg P_j}$라 하자. "$\deg P_i < \deg P_j + e$"인 정수 $e \ge 0$을 하나 잡고 $h$를 $P_i$를 $P_j$로 나눈, $c^e$을 곱한 나머지라 하자. $h = 0$이거나 $\deg h < \deg P_j \le \deg P_i$이므로 $w(h) < w(P_i)$이고, $w(\tilde{P}_j) < w(P_j)$이다. 귀납 가정에 의해 $P_j$를 $\tilde{P}_j$로 바꾼 자료를 정하는 유한집합 $G_1$과 $P_i$를 $h$로 바꾼 자료를 정하는 유한집합 $G_2$가 있다. $G = \{c\} \cup G_1 \cup G_2$로 둔다.

$\vec{a}$, $\vec{a}'$이 가정을 만족한다고 하자. $c(\vec{a}) = 0$이면 $c(\vec{a}') = 0$이고, 경우 2에서처럼 $G_1$에서 두 조건이 동치이다. $c(\vec{a}) \ne 0$이면 $c(\vec{a}') \ne 0$이다. $P_j(\vec{a}, y) = 0$인 $y \in F$에서 $P_i(\vec{a}, y) = 0$인 것은 정확히 $h(\vec{a}, y) = 0$일 때이므로(나머지의 (3)), $\vec{a}$에서 원래 자료가 풀리는 것은 정확히 $P_i$를 $h$로 바꾼 자료가 풀릴 때이다. $\vec{a}'$에서도 같으므로 $G_2$에서 두 조건이 동치이다.

세 경우가 모든 경우이므로 귀납이 끝난다.

**2의 증명.** [[quantifier-elimination-criterion|양화사 제거의 판정]]의 (3)의 (다)를 보인다. $n \ge 0$이고 $C_1, \dots, C_l$이 원자 논리식인 $(n+1)$-논리식의 열, $\delta \in \{0, 1\}^{\{1, \dots, l\}}$이라 하자. 구조의 (4)의 (ii)와 (5)에 의해 $1 \le j \le l$마다 $f_j \in \mathbb{Z}[X_1, \dots, X_n][Y]$로서, 모든 체 $F$와 그 원소의 길이 $n$인 열 $\vec{a}$와 $y \in F$에서 $F \models C_j[\vec{a}, y]$인 것이 정확히 $f_j(\vec{a}, y) = 0$일 때인 것이 있다. $\delta(j) = 1$인 $f_j$를 늘어놓은 열을 $P_1, \dots, P_r$이라 하고, $Q$를 $\delta(j) = 0$인 $f_j$ 모두의 곱(없으면 $1$)이라 하자. $F$는 정역이므로 $Q(\vec{a}, y) \ne 0$인 것은 정확히 $\delta(j) = 0$인 모든 $j$에서 $f_j(\vec{a}, y) \ne 0$일 때이다. 따라서 $E = \exists x_{n+1} \vec{C}^{\,\delta}$로 두면, 모든 체 $F$에서 $F \models E[\vec{a}]$인 것은 정확히 $(P_1, \dots, P_r; Q)$가 $\vec{a}$에서 풀릴 때이다([[formula-with-parameters|원소를 넣은 논리식]]의 (2), (8)).

(1)을 $m = n$에 쓴 유한집합 $G$의 원소를 $g_1, \dots, g_k$로 늘어놓고 $\vec{g} = \langle [g_1 = 0], \dots, [g_k = 0] \rangle$으로 둔다. $\vec{g}$는 양화사 없는 $n$-논리식의 유한 열이다. $T_{\mathrm{acf}}$의 모형은 대수적으로 닫힌 체이므로(닫힌 체의 (5)의 (ii)), 두 모형 $F$, $F'$과 열 $\vec{a}$, $\vec{a}'$에서 $\vec{g}$의 진릿값 열이 같으면 (1)에 의해 $F \models E[\vec{a}]$인 것은 정확히 $F' \models E[\vec{a}']$일 때이다. 양화사 제거의 판정의 (2)의 (가)가 성립하므로 (다)가 성립하고, 같은 항목의 (3)에 의해 $T_{\mathrm{acf}}$는 양화사를 제거한다.

**3의 증명.** $K$와 $F$는 $T_{\mathrm{acf}}$의 모형이다. 포함 함수 $K \to F$는 $1$을 $1$로 보내는 단사인 환 준동형이므로([[subfield|부분체]]의 (3)) 구조의 (7)의 (i)에 의해 매장이고, [[substructure|부분구조와 매장]]의 (2)의 (i)에 의해 $K$는 $F$의 부분구조이다. (2)와 양화사 제거의 (5)의 (ii)에 의해 $K$는 $F$의 초등 부분구조이다. $\mathbb{A}$는 $\mathbb{C}$의 부분체이고(대수적 수 전체의 체의 (1)) 둘 다 대수적으로 닫혀 있다(닫힌 체의 (3)의 (i)).

**4의 증명.** $R$을 $L_{\mathrm{ring}}$-구조로 보면 구조의 (7)의 (i)에 의해 $\sigma$와 $\sigma'$은 매장이다. $F$와 $F'$이 $T_{\mathrm{acf}}$의 모형이므로 (2)와 양화사 제거의 (5)의 (i)에서 주장이 나온다. $K$에 대한 문장은 $R = K$이고 $\sigma$, $\sigma'$이 포함 함수인 경우이다.

**5의 증명.** $F$가 대수적으로 닫힌 체이고 $\vec{a} = \langle a_1, \dots, a_{n+1} \rangle$이 $F$의 원소의 열이라 하자. $q = \sum_{i=0}^{n} a_{i+1} Y^i \in F[Y]$로 두면 $F \models (\exists x_{n+2}[f = 0])[\vec{a}]$인 것은 정확히 $q$가 $F$ 안에 근을 가질 때이다. $1 \le i \le n$인 어떤 $i$에서 $a_{i+1} \ne 0$이면 $q$는 상수 다항식이 아니므로 근을 갖는다. 그런 $i$가 없으면 $q$는 상수 다항식 $a_1$이고, 근이 있는 것은 정확히 $a_1 = 0$일 때이다. 이것은 오른쪽 논리식이 $\vec{a}$에서 성립한다는 것과 같다. $n = 0$이면 선언은 빈 선언 $\bot$이다.
:::

## 예시와 반례

:::example[두 이차식의 공통근]
$P_1 = Y^2 + X_1$, $P_2 = Y^2 + X_2 Y$이고 $Q = 1$이라 합시다($m = r = 2$). $P_2$로 $P_1$을 나눈 나머지는 $h = -X_2 Y + X_1$입니다. 이제 $h$와 $P_2$의 공통근을 봅니다.

$\vec{a}$가 $a_2 = 0$이면 $h(\vec{a}, Y) = a_1$이고 $P_2(\vec{a}, Y) = Y^2$이므로, 공통근이 있는 것은 정확히 $a_1 = 0$일 때입니다. $a_2 \ne 0$이면 $P_2$를 $h$로 나눕니다. $h$의 최고차계수가 $-X_2$이고
$$
\begin{aligned}
&(-X_2)^2 P_2 = u h + r_1, \\
&u = -X_2 Y - X_1 - X_2^2, \\
&r_1 = X_1^2 + X_1 X_2^2
\end{aligned}
$$
이므로 공통근이 있는 것은 정확히 $a_1(a_1 + a_2^2) = 0$일 때입니다. $a_2 = 0$일 때에도 이 식은 $a_1^2 = 0$이라는 말이 되어 맞습니다. 그래서 두 경우를 합쳐 $T_{\mathrm{acf}}$에서
$$
\begin{aligned}
&\exists x_3 \bigl([X_3^2 + X_1 = 0] \\
&\qquad \land [X_3^2 + X_2 X_3 = 0]\bigr)
\end{aligned}
$$
은 $[X_1^2 + X_1 X_2^2 = 0]$과 동치입니다. $P_2 = Y(Y + X_2)$의 근은 $0$과 $-a_2$이고, 여기서 $P_1$의 값은 $a_1$과 $a_2^2 + a_1$이므로 직접 보아도 같습니다.
:::

:::example[Q 의 거듭제곱을 나눈 나머지]
$r = 1$, $P = Y^2$, $Q = Y + X_1$이라 합시다. $d = 2$이고 $Q^2 = P + (2X_1 Y + X_1^2)$이므로 나머지의 계수는 $2X_1$과 $X_1^2$입니다. (1)의 증명에 따르면 $Q$의 근이 아닌 $P$의 근이 있는 것은 정확히 $2a_1$과 $a_1^2$ 가운데 $0$이 아닌 것이 있을 때, 곧 $a_1 \ne 0$일 때입니다. $P$의 근은 $0$뿐이고 $Q(\vec{a}, 0) = a_1$이니 맞습니다. 표수가 $2$인 체에서는 $2a_1 = 0$이지만 $a_1^2$이 남아 답이 바뀌지 않습니다.
:::

:::counterexample[근의 존재를 묻는 문장과 유리수체]
$T_{\mathrm{field}}$는 양화사를 제거하지 않습니다. $\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로 $T_{\mathrm{field}}$의 두 모형 $\mathbb{Q}$, $\mathbb{R}$에서 $\mathbb{Q}$는 $\mathbb{R}$의 부분구조입니다. $T_{\mathrm{field}}$가 양화사를 제거한다면 [[quantifier-elimination|양화사 제거]]의 (5)의 (ii)에 의해 $\mathbb{Q}$는 $\mathbb{R}$의 초등 부분구조일 것입니다. 그런데 문장 $\exists x_1 [X_1^2 - 2 = 0]$은 $\mathbb{R}$에서 참이고 $\mathbb{Q}$에서 거짓입니다. (3)에서도 $K$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다. 같은 문장이 $\mathbb{C}$에서 참이고 $\mathbb{C}$의 부분체 $\iota(\mathbb{Q})$에서 거짓이기 때문입니다.
:::

## 확인 질문

:::check[(1)에서 두 체가 대수적으로 닫혀 있다는 가정은 증명의 어디에 쓰이나요?]
두 곳입니다. 경우 1에서 $F$가 무한집합이라는 데 쓰고, 경우 2에서 $P(\vec{a}, Y)$가 일차식들의 곱으로 분해된다는 데 씁니다. 두 번째 것이 없으면 (★)이 틀립니다. $\mathbb{R}$에서 $P = Y^2 + 1$, $Q = Y$이면 $P$에 근이 없으므로 풀리지 않지만, $Y^2 = P - 1$이어서 나머지 $-1$은 $0$이 아닙니다. 최고차계수가 $0$이 아닌 다항식으로 나눈 나머지로 바꾸는 경우 3의 계산은 어느 체에서나 됩니다.
:::

:::check[$m = 0$이고 $P_1 = 2Y - 1$, $Q = 1$이면 $G$로 무엇을 잡으면 되나요?]
$m = 0$이면 $G$의 원소는 정수입니다. $G = \{2\}$로 충분합니다. $2 \cdot 1 \ne 0$인 체, 곧 표수가 $2$가 아닌 체에서는 근 $2^{-1}$이 있고, 표수가 $2$인 체에서는 $P_1$이 상수 $-1$이 되어 근이 없습니다. 증명이 주는 집합은 $\{2\}$보다 클 수 있지만, 늘어난 원소는 결론을 해치지 않습니다. 이처럼 매개변수가 없는 문장의 참은 체의 표수에만 달려 있고, 다음 항목이 이것을 다룹니다.
:::
