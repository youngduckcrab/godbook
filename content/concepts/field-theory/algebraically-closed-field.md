---
title: 대수적으로 닫힌 체
title_en: Algebraically closed fields
aliases: [algebraically closed field, ACF, theory of algebraically closed fields, 대수적으로 닫힌 체의 이론, 가산 체의 대수적으로 닫힌 확대]
kind: definition
field: field-theory
msc: ["12F05", "03C60"]
level: undergrad
summary: "상수가 아닌 모든 다항식이 근을 갖는 체를 대수적으로 닫힌 체라 한다. 이것은 모든 다항식이 일차식들의 곱으로 분해된다는 것과 같고, 이런 체는 무한집합이며, 차수마다 문장을 하나씩 더한 이론의 모형과 같다. 원소를 번호로 늘어놓은 체는 모든 원소가 그 체 위에서 대수적인 대수적으로 닫힌 가산 확대체를 가지며, 이것을 콤팩트성 정리로 증명한다."
requires: [first-order-language, term-and-first-order-formula, reduct-and-expansion-of-structures, isomorphic-structures, theory-and-elementary-equivalence, formula-with-parameters, compactness-with-parameters, substructure, diagram-method, fields-as-structures, countably-infinite-set, operations-on-countable-sets, injective-surjective-bijective, finite-set, prime-number, integers-modulo-n, order-properties-of-reals, ring-homomorphism, subring, integral-domain, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, subfield, extension-field, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, tower-law, kronecker-theorem, splitting-field, number-of-elements-of-finite-vector-space, polynomials-and-polynomial-functions, complex-field, field-of-algebraic-numbers, algebraic-numbers-are-countable]
sources:
  - ref: zambella-creche-model-theory
    loc: "Some algebraic structures 장, Algebraically closed fields 절, algebraic.tex:553–575"
    checked: original
    note: "출처는 T_acf 를 정역의 이론에 역원의 공리와, 양의 정수 n 마다 n 차 모닉 다항식에 근이 있다는 공리를 더한 것으로 둔다(569–573행). (5)의 이론과 같은 꼴이다. 환의 언어가 조금 다른 것은 체를 구조로 보는 항목의 메모에 적었다."
  - ref: mathlib4-model-theory
    loc: "genericMonicPoly, genericMonicPolyHasRoot, realize_genericMonicPolyHasRoot, Theory.ACF, isAlgClosed_of_model_ACF, ACF_isSatisfiable, Mathlib/ModelTheory/Algebra/Field/IsAlgClosed.lean:54–82, 113–137; Monics, Vars, subProdXSubC, spanCoeffs, spanCoeffs_ne_top, maxIdeal, AlgebraicClosure, Mathlib/FieldTheory/IsAlgClosed/AlgebraicClosure.lean:18–27, 42–58, 100–128"
    checked: original
    note: "IsAlgClosed.lean 은 계수를 변수로 둔 n 차 모닉 다항식을 자유 가환환의 원소로 적고, 그 항의 값이 0 이 되는 원소가 있다는 문장을 체의 이론에 더한다. (5)의 문장이 이것이다. ACF_isSatisfiable 은 표수마다 모형이 있다는 것이고((7)), ℤ_p 와 ℚ 의 대수적 폐포를 쓴다. AlgebraicClosure.lean 은 모닉 다항식마다 근의 이름을 변수로 두고, 계수를 견준 등식들을 0 으로 만드는 극대 아이디얼로 다항식환을 나눈다. 그 아이디얼이 전체가 아니라는 것은 유한 개의 다항식의 분해체에서 확인한다. (6)의 증명도 계수의 등식을 요구하고 유한 개씩 분해체에서 확인한다. 극대 아이디얼로 나누는 대신 콤팩트성 정리로 가산인 모형을 얻고, 그 안의 대수적인 원소만 모은다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields 의 Algebraic Closure, 대수적으로 닫힌 체의 정의, Theorem 21.23, 21.25, Corollary 21.26 (p.267–268), Theorem 21.27, 21.28 (p.268); 21.5절 Exercises, 연습문제 14, 17, 18 (p.276); 22.4절 Exercises, 연습문제 12 (p.290)"
    checked: original
    note: "정의는 출처의 'algebraically closed if every nonconstant polynomial in F[x] has a root in F' 와 같다. (1)의 (가)와 (나)의 동치가 Theorem 21.25 이고, (2)의 (ii)가 Corollary 21.26 이다. Theorem 21.27 은 모든 체에 하나뿐인 대수적 폐포가 있다는 것이고, 출처는 증명을 다른 책에 맡긴다. 이 항목은 원소가 번호로 늘어놓인 체에서만 확대체를 만들고, 하나뿐이라는 것은 다루지 않는다. 유한체가 대수적으로 닫혀 있을 수 있는지 묻는 것이 22.4절 연습문제 12 이다((4)). 21.5절 연습문제 18 은 (1)의 (다)에서 (가)로 가는 방향이고, 연습문제 17 은 F 의 대수적 폐포에서 F 위의 다항식이 모두 일차식으로 분해됨을 보이라는 것이다. 21.5절 연습문제 14 는 E 가 F 위에서, K 가 E 위에서 대수적이면 K 가 F 위에서 대수적임을 보이라는 것이고, (2)의 (i)과 같은 사실이다. Theorem 21.23 은 확대체에서 F 위에서 대수적인 원소 전체가 체를 이룬다는 것이고, (2)의 (iii)의 앞부분에 해당한다."
  - ref: stacks-project-fields
    loc: "Algebraic closure 절, Definition definition-algebraically-closed, Lemma lemma-algebraically-closed 와 증명, Theorem theorem-existence-algebraic-closure 와 증명, fields.tex:891–1020"
    checked: original
    note: "출처는 대수적인 확대가 자기 자신뿐인 체를 대수적으로 닫힌 체라 정의하고, 기약 다항식이 모두 일차라는 것, 근이 있다는 것, 일차식들의 곱이라는 것과 같음을 보인다. (1)과 (2)의 (ii)에 해당한다. 모든 체에 대수적 폐포가 있다는 정리는 초른의 보조정리로 증명한다."
  - ref: macdonald-modern-algebra
    loc: "Field Extensions 장, Algebraic Closures 절의 Clooooosing Time 소절: Definition(def-algebraically-closed), Proposition(prop-equivalencies-of-algebraically-closed), Proposition(prop-collection-of-algebraic-elements-is-closed), source/main.ptx:19888–20007"
    checked: original
    note: "정의와 (1), (2)의 (ii)가 있다. 셋째 명제는 대수적으로 닫힌 체 안에서 부분체 위에서 대수적인 원소 전체가 다시 대수적으로 닫힌 체라는 것이고, (2)의 (iii)과 같은 내용이다."
  - ref: leinster-galois-theory
    loc: "3.2절 Factorizing polynomials, 대수적으로 닫힌 체의 정의와 Lemma 3.2.10 (p.42); 4.2절 Algebraic and transcendental elements, Digression 4.2.5 (p.55)"
    checked: original
    note: "정의가 같고, Lemma 3.2.10 은 (1)의 (가)에서 (나)로 가는 방향이다. Digression 4.2.5 는 대수적 수 전체가 대수적으로 닫혀 있다고 적는다((3)의 (i))."
  - ref: chen-napkin
    loc: "Things Galois 장, Field extensions, algebraic extension, and splitting fields 절, Theorem [Algebraic closures]와 뒤의 Example, alg-NT/galois.tex:126–152"
    checked: original
    note: "출처는 계수가 E 에 있는 모든 다항식이 일차식들의 곱인 체 E 를 대수적으로 닫힌 체라 한다. (1)의 (나)이다. 이어서 모든 체가 대수적으로 닫힌 확대체를 갖는다는 것을 증명 없이 적는다. 뒤의 Example 은 ℚ 의 대수적 폐포가 대수적 수 전체이고 ℂ 의 진부분체라고 적는다. '닫힌 체의 진짜 확대'와 같은 예이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 것이고, 부분체, 확대체, 유한 확대는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 체 $F$ 위의 다항식환의 부정원은 $Y$로 쓴다. 차수, 모닉, 상수 다항식은 [[degree-of-a-polynomial|다항식의 차수]]와 [[polynomial-ring|다항식환]]의 것이고, 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]]의 것이며, 기약은 [[irreducible-polynomial|기약 다항식]], "$F$에서 분해된다"는 [[splitting-field|분해체]], "$K$ 위에서 대수적"은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. $L_{\mathrm{ring}}$, $T_{\mathrm{field}}$, $\mathrm{Ch}_p$, 원자 논리식 $[f = 0]$과 체를 구조로 보는 약속은 [[fields-as-structures|체를 구조로 보기]]의 것이고, $\forall x_1 \cdots \forall x_n$은 [[formula-with-parameters|원소를 넣은 논리식]]의 닫기이다. 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 것이고, 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

**대수적으로 닫힌 체.** 체 $F$가 **대수적으로 닫혀 있다**(algebraically closed)는 것은 정확히, 상수 다항식이 아닌 모든 $f \in F[Y]$가 $F$ 안에 근을 가질 때이다. 이런 $F$를 **대수적으로 닫힌 체**라 한다.

**대수적으로 닫힌 체의 이론.** 정수 $n \ge 1$마다
$$
q_n = X_{n+1}^{\,n} + \sum_{i=0}^{n-1} X_{i+1} X_{n+1}^{\,i}
$$
으로 $q_n \in \mathbb{Z}[X_1, \dots, X_{n+1}]$을 정하고, $L_{\mathrm{ring}}$-문장
$$
\begin{aligned}
&\mathrm{Rt}_n \\
&= \forall x_1 \cdots \forall x_n \exists x_{n+1} [q_n = 0]
\end{aligned}
$$
을 정한다. $\mathrm{Rt}_n$은 "차수가 $n$인 모닉 다항식에 근이 있다"를 적은 문장이다. 이론
$$
T_{\mathrm{acf}} = T_{\mathrm{field}} \cup \{\mathrm{Rt}_n : n \ge 1\}
$$
을 **대수적으로 닫힌 체의 이론**이라 한다.

다음이 성립한다.

1. (같은 말) 체 $F$에 대하여 다음 넷은 동치이다.
   - (가) $F$는 대수적으로 닫혀 있다.
   - (나) 영다항식이 아닌 모든 $f \in F[Y]$가 $F$에서 분해된다.
   - (다) $F$ 위의 기약 다항식은 정확히 차수가 $1$인 다항식이다.
   - (라) 모든 정수 $n \ge 1$에서, 차수가 $n$인 모든 모닉 $f \in F[Y]$가 $F$ 안에 근을 갖는다.
2. (대수적인 원소)
   - (i) (이어지는 대수적 확대) $E$가 체이고 $K \subseteq A$가 $E$의 부분체이며 $A$의 모든 원소가 $K$ 위에서 대수적이라 하자. $\beta \in E$가 $A$ 위에서 대수적이면 $\beta$는 $K$ 위에서 대수적이다.
   - (ii) $F$가 체 $E$의 부분체이고 $F$가 대수적으로 닫혀 있으면, $F$ 위에서 대수적인 $E$의 원소는 모두 $F$에 속한다.
   - (iii) $K$가 대수적으로 닫힌 체 $F$의 부분체이면, $K$ 위에서 대수적인 $F$의 원소 전체는 $K$를 포함하는 $F$의 부분체이고 대수적으로 닫힌 체이다.
   - (iv) $\varphi : F \to F'$이 체 사이의 [[ring-homomorphism|환 동형사상]]이고 $F$가 대수적으로 닫혀 있으면 $F'$도 그렇다.
3. (예)
   - (i) $\mathbb{C}$와 $\mathbb{A}$는 대수적으로 닫힌 체이다.
   - (ii) $\mathbb{R}$의 부분체는 어느 것도 대수적으로 닫혀 있지 않다. 특히 $\mathbb{R}$과 $\mathbb{Q}$는 대수적으로 닫혀 있지 않다.
4. (무한집합이다) 대수적으로 닫힌 체는 [[finite-set|무한집합]]이다. 따라서 유한체는 대수적으로 닫혀 있지 않다.
5. (이론의 모형)
   - (i) $F$가 체이고 $n \ge 1$이면, $F \models \mathrm{Rt}_n$인 것은 정확히 차수가 $n$인 모든 모닉 $f \in F[Y]$가 $F$ 안에 근을 가질 때이다.
   - (ii) $T_{\mathrm{acf}}$의 모형은 정확히 대수적으로 닫힌 체를 $L_{\mathrm{ring}}$-구조로 본 것이다.
6. (가산 체의 확대) $K$가 체이고 $e : \mathbb{N} \to K$가 [[injective-surjective-bijective|전사]]라 하자. 그러면 다음을 모두 만족하는 체 $E$가 있다: $K$는 $E$의 부분체이다, $E$는 대수적으로 닫혀 있다, $E$는 가산 무한이다, $E$의 모든 원소는 $K$ 위에서 대수적이다. $K$가 대수적으로 닫혀 있으면 이런 $E$는 $K$뿐이다.
7. (표수마다)
   - (i) $p$가 소수이거나 $0$이면, $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$의 모형은 정확히 표수가 $p$인 대수적으로 닫힌 체를 $L_{\mathrm{ring}}$-구조로 본 것이고, 정의역이 가산 무한인 모형이 있다.
   - (ii) $p$가 소수이면, $\mathbb{Z}_p$를 부분체로 갖고 모든 원소가 $\mathbb{Z}_p$ 위에서 대수적인 가산 무한인 대수적으로 닫힌 체가 있다. 그런 체 $E$와 $E$의 유한 부분집합 $S$에 대하여, $S$를 포함하고 유한집합인 $E$의 부분체가 있다.
:::

:::english
Polynomials in one indeterminate over a field $F$ are written in $F[Y]$. "$f$ splits in $F$" means that $f$ is a constant times a product of polynomials $Y - c$ with $c \in F$. The language $L_{\mathrm{ring}}$, the theory $T_{\mathrm{field}}$, the sets $\mathrm{Ch}_p$ and the atomic formulas $[f = 0]$ are those of the entry on fields as structures, and $\mathbb{A}$ is the field of algebraic numbers.

**Algebraically closed fields.** A field $F$ is **algebraically closed** if and only if every nonconstant $f \in F[Y]$ has a root in $F$.

**The theory of algebraically closed fields.** For each integer $n \ge 1$ let $q_n = X_{n+1}^{\,n} + \sum_{i=0}^{n-1} X_{i+1} X_{n+1}^{\,i} \in \mathbb{Z}[X_1, \dots, X_{n+1}]$ and let $\mathrm{Rt}_n$ be the $L_{\mathrm{ring}}$-sentence $\forall x_1 \cdots \forall x_n \exists x_{n+1} [q_n = 0]$. It expresses that monic polynomials of degree $n$ have a root. The theory $T_{\mathrm{acf}} = T_{\mathrm{field}} \cup \{\mathrm{Rt}_n : n \ge 1\}$ is called the **theory of algebraically closed fields**.

The following hold.

1. (Equivalent conditions) For a field $F$ the following four are equivalent.
   - (a) $F$ is algebraically closed.
   - (b) Every nonzero $f \in F[Y]$ splits in $F$.
   - (c) The irreducible polynomials over $F$ are exactly the polynomials of degree $1$.
   - (d) For every integer $n \ge 1$, every monic $f \in F[Y]$ of degree $n$ has a root in $F$.
2. (Algebraic elements)
   - (i) (Successive algebraic extensions) Let $E$ be a field and $K \subseteq A$ subfields of $E$ such that every element of $A$ is algebraic over $K$. If $\beta \in E$ is algebraic over $A$, then $\beta$ is algebraic over $K$.
   - (ii) If $F$ is a subfield of a field $E$ and $F$ is algebraically closed, then every element of $E$ that is algebraic over $F$ belongs to $F$.
   - (iii) If $K$ is a subfield of an algebraically closed field $F$, then the set of elements of $F$ that are algebraic over $K$ is a subfield of $F$ containing $K$ and is an algebraically closed field.
   - (iv) If $\varphi : F \to F'$ is a ring isomorphism of fields and $F$ is algebraically closed, then so is $F'$.
3. (Examples)
   - (i) $\mathbb{C}$ and $\mathbb{A}$ are algebraically closed fields.
   - (ii) No subfield of $\mathbb{R}$ is algebraically closed. In particular $\mathbb{R}$ and $\mathbb{Q}$ are not algebraically closed.
4. (Infinite) An algebraically closed field is an infinite set. Hence no finite field is algebraically closed.
5. (Models of the theory)
   - (i) If $F$ is a field and $n \ge 1$, then $F \models \mathrm{Rt}_n$ if and only if every monic $f \in F[Y]$ of degree $n$ has a root in $F$.
   - (ii) The models of $T_{\mathrm{acf}}$ are exactly the algebraically closed fields regarded as $L_{\mathrm{ring}}$-structures.
6. (Extensions of countable fields) Let $K$ be a field and $e : \mathbb{N} \to K$ a surjection. Then there is a field $E$ satisfying all of the following: $K$ is a subfield of $E$, $E$ is algebraically closed, $E$ is countably infinite, and every element of $E$ is algebraic over $K$. If $K$ is algebraically closed, the only such $E$ is $K$.
7. (Every characteristic)
   - (i) If $p$ is a prime or $0$, the models of $T_{\mathrm{acf}} \cup \mathrm{Ch}_p$ are exactly the algebraically closed fields of characteristic $p$ regarded as $L_{\mathrm{ring}}$-structures, and there is a model whose domain is countably infinite.
   - (ii) If $p$ is a prime, there is a countably infinite algebraically closed field which has $\mathbb{Z}_p$ as a subfield and all of whose elements are algebraic over $\mathbb{Z}_p$. If $E$ is such a field and $S$ is a finite subset of $E$, there is a subfield of $E$ that contains $S$ and is a finite set.
:::

## 직관

복소수에서는 상수가 아닌 다항식이 늘 근을 갖습니다. 이 성질만 떼어 이름을 붙인 것이 대수적으로 닫힌 체입니다. 근이 하나 있으면 그 일차식으로 나눌 수 있고, 몫이 상수가 아니면 또 근이 있습니다. 그래서 근이 하나씩 있다는 말과 끝까지 일차식으로 쪼개진다는 말이 같습니다.

이 성질을 1차 문장으로 적을 때는 "모든 다항식"이라고 쓸 수 없습니다. 변수는 체의 원소만 움직이기 때문입니다. 대신 차수를 정하면 다항식은 계수 몇 개로 정해지고, 계수는 체의 원소입니다. 차수마다 문장을 하나씩 두어 무한히 많은 문장으로 말합니다.

(6)은 체 $K$에 모자라는 근을 모두 채워 넣는 일입니다. 다항식 하나의 근은 분해체를 만들어 채울 수 있습니다. 다항식마다 차례로 분해체를 만들어 가려면 단계마다 분해체를 하나씩 고르게 되는데, 여기서는 그 일을 하지 않습니다. 채워야 할 것을 모두 문장으로 적어 두고, 그 가운데 유한 개만 보면 분해체 하나로 충분하다는 것을 확인한 다음 콤팩트성 정리를 한 번 씁니다. 그렇게 얻은 체에는 필요 없는 원소가 있을 수 있으므로 $K$ 위에서 대수적인 것만 남깁니다. $K$의 계수를 갖는 다항식의 근만 채웠는데도 남은 체가 대수적으로 닫혀 있다는 것이 증명의 핵심입니다. 새로 생긴 원소를 계수로 갖는 다항식의 근도 결국 $K$의 계수를 갖는 어떤 다항식의 근이기 때문입니다.

## 성질의 증명

:::proof
[[subfield|부분체]]의 (3)에 의해, $K$가 체 $E$의 부분체이면 $K[Y] \subseteq E[Y]$이고 합과 곱을 어느 쪽에서 계산해도 같다. 차수와 모닉인지, $K$의 원소에서의 값도 [[degree-of-a-polynomial|다항식의 차수]]의 (8)과 [[evaluation-homomorphism|대입 준동형]]의 (8)에 의해 어느 쪽에서 보아도 같다. 아래에서 이것을 따로 말하지 않고 쓴다. 체는 정역이다.

**(1)** (가)에서 (다)를 보인다. $F$ 위의 기약 다항식 $h$는 차수가 $1$ 이상이므로 상수 다항식이 아니고, (가)에 의해 근을 갖는다. [[irreducible-polynomial|기약 다항식]]의 (4)에 의해 $\deg h \ge 2$일 수 없으므로 $\deg h = 1$이다. 거꾸로 차수가 $1$인 다항식은 기약 다항식의 (3)의 (ii)에 의해 기약이다.

(다)에서 (나)를 보인다. 모닉 기약 다항식의 차수가 모두 $1$이므로 [[splitting-field|분해체]]의 (2)에 의해 영다항식이 아닌 모든 $f$가 $F$에서 분해된다.

(나)이면 (라)인 것은 분해체의 (1)의 (ii)에서 나온다.

(라)에서 (가)를 보인다. $f$가 상수 다항식이 아니면 $n = \deg f \ge 1$이다. $f$의 최고차계수를 $u$라 하면 $u^{-1}f$는 차수가 $n$인 모닉 다항식이므로 근 $c \in F$를 갖고, $f(c) = u \cdot (u^{-1}f)(c) = 0$이다.

**(2)** (i) $g(\beta) = 0$인 영이 아닌 $g \in A[Y]$를 잡고 그 계수를 $b_0, \dots, b_N$이라 하자. 이들은 $K$ 위에서 대수적이므로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (1)과 (4)에 의해 $E$의 부분체 $K_1 = K(b_0, \dots, b_N)$이 있고 $K_1$은 $K$의 유한 확대이다. $g \in K_1[Y]$이므로 $\beta$는 $K_1$ 위에서 대수적이고, 다시 (4)에 의해 $K_1(\beta)$는 $K_1$의 유한 확대이다. [[tower-law|차수의 곱셈 공식]]의 (2)에 의해 $K_1(\beta)$는 $K$의 유한 확대이고, 유한 확대와 대수적 확대의 (3)에 의해 그 원소 $\beta$는 $K$ 위에서 대수적이다.

(ii) $\alpha \in E$가 $F$ 위에서 대수적이라 하자. $\alpha$의 $F$ 위의 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)에 의해 $F$ 위에서 기약이므로 (1)에 의해 차수가 $1$이다. 같은 항목의 (6)에 의해 $\alpha \in F$이다.

(iii) 그 집합을 $A$라 하자. 유한 확대와 대수적 확대의 (6)에 의해 $A$는 $K$를 포함하는 $F$의 부분체이다. $g \in A[Y]$가 상수 다항식이 아니면 $F$에 근 $c$가 있다. $c$는 $A$ 위에서 대수적이므로 (i)에 의해 $K$ 위에서 대수적이고, 따라서 $c \in A$이다.

(iv) $\psi = \varphi^{-1}$이라 하고 $g \in F'[Y]$가 상수 다항식이 아니라 하자. 대입 준동형의 (3)의 (i)에 의해 $g^{\psi} \in F[Y]$는 $g$와 차수가 같으므로 근 $c \in F$를 갖는다. 같은 항목의 (4)와 (5)에 의해 $g = (g^{\psi})^{\varphi}$는 $\varphi(c)$를 근으로 갖는다.

**(3)** (i) $\mathbb{C}$에 대해서는 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (ii)이다. $f \in \mathbb{A}[Y]$가 상수 다항식이 아니면 $f(z) = 0$인 $z \in \mathbb{C}$가 있고, [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (2)의 (i)에 의해 $z \in \mathbb{A}$이다.

(ii) $K$가 $\mathbb{R}$의 부분체이면 $Y^2 + 1 \in K[Y]$이고, 모든 $c \in K$에서 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 $c^2 + 1 \ge 1 > 0$이다. 따라서 이 다항식은 $K$ 안에 근을 갖지 않는다.

**(4)** 대수적으로 닫힌 체 $F$가 유한집합이라 하자. $F$의 원소를 빠짐없이 늘어놓은 열 $c_1, \dots, c_k$를 잡으면 $0 \in F$이므로 $k \ge 1$이다. 다항식
$$
f = (Y - c_1) \cdots (Y - c_k) + 1
$$
의 첫 항은 분해체의 (1)의 (i)에 의해 차수가 $k$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (3)에 의해 $\deg f = k \ge 1$이다. 그런데 모든 $j$에서 $f(c_j) = 0 + 1 \ne 0$이므로 $f$는 근을 갖지 않는다. 이것은 $F$가 대수적으로 닫혀 있다는 것에 어긋난다.

**(5)** (i) $a_1, \dots, a_n, b \in F$라 하자. $q_n$에 이 열을 대입하는 함수는 환 준동형이므로 $q_n(a_1, \dots, a_n, b)$는 다항식
$$
Y^n + \sum_{i=0}^{n-1} a_{i+1} Y^i
$$
의 $b$에서의 값이다. 체를 구조로 보기의 (4)의 (i)과 원소를 넣은 논리식의 (2), (4)에 의해 $F \models \mathrm{Rt}_n$인 것은 정확히, $F$의 원소의 길이 $n$인 모든 열 $a_1, \dots, a_n$에서 이 다항식이 $F$ 안에 근을 가질 때이다. 다항식의 차수의 (1)에 의해 차수가 $n$인 모닉 다항식은 정확히 이런 꼴의 다항식이다.

(ii) 체를 구조로 보기의 (1)의 (ii)에 의해 $T_{\mathrm{acf}}$의 모형은 정확히 모든 $n \ge 1$에서 $F \models \mathrm{Rt}_n$인 체 $F$이다. (i)과 (1)의 (라)에 의해 이것은 대수적으로 닫힌 체이다.

**(6)** *첫째: 분해된다는 문장.* $d \ge 1$이라 하고 $B = \mathbb{Z}[X_1, \dots, X_{2d}]$에 대하여 $B[Y]$의 원소
$$
\begin{aligned}
G_d &= Y^d + \sum_{i=0}^{d-1} X_{i+1} Y^i \\
&\quad - (Y - X_{d+1}) \cdots (Y - X_{2d})
\end{aligned}
$$
를 생각하자. 차수가 $d$인 두 모닉 다항식의 차이므로 $i \ge d$인 $i$에서 $Y^i$의 계수는 $0$이다. $0 \le i \le d - 1$에서 $Y^i$의 계수를 $g_{d,i} \in B$라 하고, 유한 연언 $\bigwedge_{i=0}^{d-1} [g_{d,i} = 0]$의 앞에 $\exists x_{2d}$, $\exists x_{2d-1}$, …, $\exists x_{d+1}$을 이 순서로 하나씩 붙인 $d$-논리식을 $H_d$라 하자.

$R$이 체이고 $a_1, \dots, a_d, b_1, \dots, b_d \in R$이라 하자. $u \in B$에 $u(a_1, \dots, a_d, b_1, \dots, b_d)$를 대응시키는 환 준동형의 계수 사상은 $G_d$를
$$
\begin{aligned}
&Y^d + \sum_{i=0}^{d-1} a_{i+1} Y^i \\
&\quad - (Y - b_1) \cdots (Y - b_d)
\end{aligned}
$$
로 보낸다. 이것이 영다항식인 것은 정확히 모든 $i$에서 $g_{d,i}$의 값이 $0$일 때이다. 따라서 체를 구조로 보기의 (4)의 (i)과 원소를 넣은 논리식의 (2), (8)에 의해 다음을 얻는다.

$R \models H_d[a_1, \dots, a_d]$인 것은 정확히, $Y^d + \sum_{i=0}^{d-1} a_{i+1} Y^i = (Y - b_1) \cdots (Y - b_d)$인 $b_1, \dots, b_d \in R$이 있을 때이다. 분해체의 (1)의 (i)에 의해 이것은 왼쪽의 다항식이 $R$에서 분해된다는 것이다.

*둘째: 문장의 집합.* 자연수의 유한 열 $w = \langle n_1, \dots, n_d \rangle$($d \ge 1$)마다
$$
\begin{gathered}
f_w = Y^d + \sum_{i=0}^{d-1} e(n_{i+1}) Y^i \in K[Y], \\
H_w = H_d(\mathfrak{a}_{n_1}/x_1) \cdots (\mathfrak{a}_{n_d}/x_d)
\end{gathered}
$$
로 둔다. $H_w$는 $L_{\mathrm{ring}}(\mathfrak{a})$-문장이다. $e$가 전사이므로 차수가 $1$ 이상인 모든 모닉 다항식이 어떤 $f_w$와 같다. $L_{\mathrm{ring}}(\mathfrak{a})$-구조 $\mathfrak{B}$의 $L_{\mathrm{ring}}$으로의 축소가 체 $R$이면, 원소를 넣은 논리식의 (5)의 (i)과 (9)의 (i)에 의해 $\mathfrak{B} \models H_w$인 것은 정확히, 계수를 $\mathfrak{a}_{n_1}, \dots, \mathfrak{a}_{n_d}$의 해석으로 둔 다항식
$$
Y^d + \sum_{i=0}^{d-1} \mathfrak{a}_{n_{i+1}}^{\mathfrak{B}} Y^i
$$
이 $R$에서 분해될 때이다. 이제
$$
\begin{aligned}
\Gamma &= T_{\mathrm{field}} \cup \operatorname{Dg}(K, e) \\
&\quad \cup \{H_w : w \text{는 길이가 } 1 \text{ 이상인} \\
&\qquad\quad \text{자연수의 유한 열}\}
\end{aligned}
$$
로 둔다. $\operatorname{Dg}(K, e)$는 [[diagram-method|도표 방법]]의 도표이다.

*셋째: $\Gamma$의 유한 부분집합은 만족가능하다.* $\Gamma_0 \subseteq \Gamma$가 유한집합이라 하고, $\Gamma_0$의 원소 가운데 $H_w$ 꼴인 것이 모두 $H_{w_1}, \dots, H_{w_m}$ 가운데 있도록 유한 열 $w_1, \dots, w_m$을 잡자($m \ge 0$). $f = Y f_{w_1} \cdots f_{w_m}$은 차수가 $1$ 이상인 모닉 다항식이므로, 분해체의 (10)에 의해 체 $N$과 $\iota(1) = 1$인 단사인 환 준동형 $\iota : K \to N$으로서 $f^{\iota}$가 $N$에서 분해되는 것이 있다. 계수 사상은 환 준동형이므로 $f_{w_j}^{\iota}$는 $f^{\iota}$를 나누고, 분해체의 (3)의 (i)에 의해 $N$에서 분해된다. $N$을 $L_{\mathrm{ring}}$-구조로 보고 모든 자연수 $n$에서 $\mathfrak{a}_n$을 $\iota(e(n))$으로 해석한 $L_{\mathrm{ring}}(\mathfrak{a})$-구조를 $\mathfrak{N}$이라 하자. $N$은 체이므로 $\mathfrak{N} \models T_{\mathrm{field}}$이다. 체를 구조로 보기의 (7)의 (i)에 의해 $\iota$는 매장이므로 도표 방법의 (1)에 의해 $\mathfrak{N} \models \operatorname{Dg}(K, e)$이다. $f_{w_j}^{\iota}$의 계수는 해당하는 $\mathfrak{a}_n$의 해석이므로 둘째의 결과에 의해 $\mathfrak{N} \models H_{w_j}$이다. 따라서 $\mathfrak{N} \models \Gamma_0$이다.

*넷째: 가산인 모형.* [[compactness-with-parameters|매개 상수와 원소가 있는 콤팩트성]]의 (2)에 의해 정의역이 가산인 $\Gamma$의 모형 $\mathfrak{M}$이 있다. 그 $L_{\mathrm{ring}}$으로의 축소는 $T_{\mathrm{field}}$의 모형이므로 체 $F$이다. 도표 방법의 (1)과 체를 구조로 보기의 (7)의 (i)에 의해, 모든 $n$에서 $h(e(n)) = \mathfrak{a}_n^{\mathfrak{M}}$이고 $h(1) = 1$인 단사인 환 준동형 $h : K \to F$가 있다. [[extension-field|확대체]]의 (3)의 (iii)에 의해 $K' = h(K)$는 $F$의 부분체이다. $K'[Y]$의 차수가 $1$ 이상인 모닉 다항식은 어떤 $w$에 대한 $f_w^{h}$이고, 그 계수는 $\mathfrak{a}_n$들의 해석이다. $\mathfrak{M} \models H_w$이므로 둘째의 결과에 의해 이런 다항식은 모두 $F$에서 분해된다.

*다섯째: 대수적인 원소만 모은다.* $K'$ 위에서 대수적인 $F$의 원소 전체의 집합을 $A$라 하자. 유한 확대와 대수적 확대의 (6)에 의해 $A$는 $K'$을 포함하는 $F$의 부분체이다. $A$가 대수적으로 닫혀 있음을 보이자. $g \in A[Y]$가 상수 다항식이 아니라 하자. [[kronecker-theorem|크로네커 정리]]의 (3)의 (iii)에 의해 체 $L$, $\iota(1) = 1$인 단사인 환 준동형 $\iota : A \to L$, $g^{\iota}$의 근 $\alpha \in L$이 있다. 확대체의 (5)의 (i)에 의해 $\iota(K') \subseteq \iota(A)$는 $L$의 부분체이고, 대수적 원소와 최소다항식의 (10)에 의해 $\iota(A)$의 원소는 모두 $\iota(K')$ 위에서 대수적이다. $\alpha$는 영이 아닌 $g^{\iota} \in \iota(A)[Y]$의 근이므로 $\iota(A)$ 위에서 대수적이고, (2)의 (i)에 의해 $\iota(K')$ 위에서 대수적이다.

$\alpha$의 $\iota(K')$ 위의 최소다항식을 $m$이라 하자. $\iota$는 $K'$에서 $\iota(K')$으로의 환 동형사상을 주므로, 대입 준동형의 (3)에 의해 $m = r^{\iota}$이고 $\deg r = \deg m \ge 1$인 모닉 $r \in K'[Y]$가 있다. 넷째의 결과에 의해 $F$의 원소 $b_1, \dots, b_d$로
$$
r = (Y - b_1) \cdots (Y - b_d)
$$
이다. 각 $b_j$는 $r$의 근이므로 $K'$ 위에서 대수적이고, 따라서 $A$에 속한다. 그래서 이 등식은 $A[Y]$에서의 등식이고, 분해체의 (5)를 $\iota : A \to L$에 쓰면 $L$ 안의 $r^{\iota} = m$의 근은 $\iota(b_1), \dots, \iota(b_d)$뿐이다. $m(\alpha) = 0$이므로 $\alpha = \iota(b_j)$인 $j$가 있다. $g^{\iota}(\iota(b_j)) = 0$이고 $\iota$가 단사이므로 대입 준동형의 (5)에 의해 $g(b_j) = 0$이다. 곧 $g$는 $A$ 안에 근을 갖는다.

$A$는 가산집합의 부분집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)에 의해 가산이고, 이 항목의 (4)에 의해 무한집합이다. 따라서 $A$는 가산 무한이다.

*여섯째: $K$를 부분체로 갖게 한다.* $K' \subseteq A$이므로 $h$는 $K$에서 $A$로의 매장이다. [[substructure|부분구조와 매장]]의 (7)에 의해 $K$를 부분구조로 갖는 $L_{\mathrm{ring}}$-구조 $E$와 $A$에서 $E$로의 동형사상 $\theta$로서 모든 $a \in K$에서 $\theta(h(a)) = a$인 것이 있다. [[isomorphic-structures|구조의 동형]]의 (4)에 의해 $E$도 $T_{\mathrm{field}}$의 모형이므로 체이고, 체를 구조로 보기의 (2)의 (iii)에 의해 $\theta$는 환 동형사상이다. (2)의 (iv)에 의해 $E$는 대수적으로 닫혀 있고, $\theta$가 전단사이므로 가산 무한이다. 부분구조와 매장의 (2)의 (i)과 체를 구조로 보기의 (7)의 (i)에 의해 $a$를 $a$로 보내는 함수 $K \to E$는 $1$을 $1$로 보내는 단사인 환 준동형이다. 그래서 $K$의 연산은 $E$의 연산을 제한한 것이고, 확대체의 (3)의 (iii)에 의해 $K$는 $E$의 부분체이다. $A$의 원소는 $h(K)$ 위에서 대수적이고 $\theta(h(K)) = K$이므로, 대수적 원소와 최소다항식의 (10)에 의해 $E$의 원소는 모두 $K$ 위에서 대수적이다.

$K$가 대수적으로 닫혀 있고 $E$가 네 조건을 만족하면, (2)의 (ii)에 의해 $E$의 모든 원소가 $K$에 속하므로 $E = K$이다. 이때 앞에서 보인 존재에 의해 $K$는 실제로 네 조건을 만족한다.

**(7)** (ii)를 먼저 보인다. [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고, 자연수 $n$에 $[n]$을 대응시키는 함수 $\mathbb{N} \to \mathbb{Z}_p$는 전사이므로 (6)에 의해 그런 체가 있다. $E$가 그런 체이고 $S = \{\alpha_1, \dots, \alpha_k\}$이면($k \ge 0$), 유한 확대와 대수적 확대의 (1)과 (4)에 의해 $E$의 부분체 $\mathbb{Z}_p(\alpha_1, \dots, \alpha_k)$는 $S$를 포함하고 $\mathbb{Z}_p$의 유한 확대이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 이 부분체는 유한집합이다.

(i) 앞부분은 (5)의 (ii)와 체를 구조로 보기의 (6)의 (ii)에서 나온다. $p$가 소수이면 (ii)의 체 $E$는 $\mathbb{Z}_p$를 부분체로 가지므로 [[characteristic-of-a-ring|환의 표수]]의 (4)와 (5)의 (iii)에 의해 표수가 $p$이다. $p = 0$이면 $\mathbb{A}$가 그런 체이다. $\mathbb{A}$는 (3)의 (i)에 의해 대수적으로 닫혀 있고 [[algebraic-numbers-are-countable|대수적 수 전체는 가산 무한 집합이다]]의 (2)에 의해 가산 무한이다. [[complex-field|복소수체]]의 (2)의 $\iota : \mathbb{R} \to \mathbb{C}$는 $1$을 $1$로 보내는 단사인 환 준동형이고 $\mathbb{R}$의 표수는 $0$이므로, 환의 표수의 (4)와 (5)에 의해 $\mathbb{C}$와 그 부분체 $\mathbb{A}$의 표수는 $0$이다.
:::

## 예시와 반례

:::example[차수가 2 인 문장을 풀어 읽기]
$q_2 = X_3^2 + X_2 X_3 + X_1$이므로 $\mathrm{Rt}_2$는 "모든 $a_1$, $a_2$에 $b^2 + a_2 b + a_1 = 0$인 $b$가 있다"는 문장입니다. $\mathbb{R}$에서는 $a_1 = 1$, $a_2 = 0$일 때 그런 $b$가 없으므로 거짓입니다. $\mathbb{Z}_2$에서는 $a_1 = a_2 = 1$일 때 없습니다. $b^2 + b + 1$의 값이 $b = 0$과 $b = 1$에서 모두 $1$이기 때문입니다.
:::

:::example[원소가 3 개인 체에서 근이 없는 다항식]
(4)의 증명의 다항식을 $\mathbb{Z}_3$에서 써 보면
$$
\begin{aligned}
f &= Y(Y - 1)(Y - 2) + 1 \\
&= Y^3 + 2Y + 1
\end{aligned}
$$
입니다. $Y$에 $0$, $1$, $2$를 넣으면 값이 $1$, $4$, $13$이고, $3$으로 나눈 나머지는 모두 $1$입니다. 그래서 $\mathbb{Z}_3$에서는 $\mathrm{Rt}_3$이 거짓입니다.
:::

:::example[이차식이 분해된다는 논리식]
$d = 2$이면 (6)의 증명의 $G_2$는
$$
\begin{aligned}
&Y^2 + X_2 Y + X_1 \\
&\quad - (Y - X_3)(Y - X_4) \\
&= (X_2 + X_3 + X_4) Y \\
&\quad + (X_1 - X_3 X_4)
\end{aligned}
$$
입니다. 그래서 $H_2$는 $b_1 + b_2 = -a_2$이고 $b_1 b_2 = a_1$인 $b_1$, $b_2$가 있다는 논리식입니다. $K = \mathbb{Z}_2$에서 $Y^2 + Y + 1$을 분해하려면 $b_1 + b_2 = 1$, $b_1 b_2 = 1$인 원소가 필요하고, 그런 원소는 $\mathbb{Z}_2$에 없습니다. $Y^2 + Y + 1$의 근 $\alpha$를 붙인 원소 $4$개인 체에서는 $\alpha$와 $\alpha + 1$이 그런 원소입니다.
:::

:::counterexample[홀수 차 문장만 참인 체]
$\mathbb{R}$에서 $\mathrm{Rt}_n$은 $n$이 홀수이면 참이고 짝수이면 거짓입니다. 홀수 차 실계수 다항식은 양쪽 끝에서 부호가 달라지므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 실근을 갖고, $n$이 짝수이면 $Y^n + 1$에 실근이 없습니다. 그래서 $\mathbb{R}$은 $T_{\mathrm{acf}}$의 문장 가운데 무한히 많은 것을 참으로 만들지만 모형은 아닙니다.
:::

:::counterexample[닫힌 체의 진짜 확대]
$\mathbb{A}$는 대수적으로 닫혀 있지만 $\mathbb{C}$는 $\mathbb{A}$보다 큰 체입니다. (2)의 (ii)에 어긋나지 않습니다. $\mathbb{C}$의 원소 가운데 $\mathbb{A}$에 없는 것은 모두 $\mathbb{A}$ 위에서 대수적이 아닙니다. $\mathbb{C}$에는 초월수가 있으므로, (6)을 $\mathbb{A}$에 쓸 때 $\mathbb{C}$는 $E$가 될 수 없습니다. $\mathbb{A}$에서 그런 $E$는 $\mathbb{A}$뿐입니다.
:::

## 확인 질문

:::check[(6)의 문장 $H_w$를 "모든 원소에서 $f_w$의 값이 일차식들의 곱의 값과 같다"로 바꾸면 왜 안 되는가?]
값이 모두 같다고 다항식이 같지는 않기 때문입니다. $\mathbb{Z}_2$에서 $Y^3 + Y^2 + Y$와 $Y^3$은 $0$에서 값이 $0$이고 $1$에서 값이 $1$입니다. 뒤의 것은 일차식들의 곱이지만, 앞의 것은 $Y(Y^2 + Y + 1)$이고 $Y^2 + Y + 1$에 근이 없으므로 $\mathbb{Z}_2$에서 분해되지 않습니다. 그래서 계수를 견준 등식 $g_{d,i} = 0$으로 적습니다.
:::

:::check[$K = \mathbb{Z}_2$일 때 (6)의 $E$는 유한 확대인가?]
아닙니다. $E$가 $\mathbb{Z}_2$의 유한 확대이면 유한집합인데, (4)에 의해 $E$는 무한집합입니다. $E$의 원소는 하나하나 $\mathbb{Z}_2$ 위에서 대수적이고 유한 개씩은 유한 부분체에 들어가지만, 모든 원소를 한꺼번에 담는 유한 부분체는 없습니다.
:::

:::check[(6)의 증명에서 $F$의 원소 가운데 $K'$ 위에서 대수적인 것만 모은 것은 무엇 때문인가?]
$F$가 콤팩트성 정리로 얻은 모형이라 어떤 원소가 더 들어 있는지 모르기 때문입니다. $\Gamma$의 문장은 $K'$의 계수를 갖는 다항식이 $F$에서 분해된다는 것까지만 말합니다. $F$에 $K'$ 위에서 초월적인 원소가 있으면, 그런 원소를 계수로 갖는 다항식의 근에 대해서는 아무것도 말해 주지 않습니다. $A$의 원소를 계수로 갖는 다항식이라면 근이 $K'$의 계수를 갖는 다항식의 근이 되므로 $\Gamma$의 문장으로 충분합니다.
:::
