---
title: 갈루아 군과 원시원의 켤레
title_en: The Galois Group and the Conjugates of a Primitive Element
aliases: [원시원의 켤레, 원시원의 최소다항식의 분해, 켤레 원소, 갈루아 군의 원소는 원시원의 상으로 정해진다, conjugates of a primitive element, conjugates over F, Galois group acts simply transitively on conjugates]
kind: theorem
field: field-theory
msc: ["12F10"]
level: undergrad
summary: "갈루아 이론의 기본정리의 설정에서 γ 가 E 의 F 위의 원시원이고 m 이 그 최소다항식이면, 갈루아 군의 원소 σ 에 σ(γ) 를 대응시키는 함수는 갈루아 군에서 E 안의 m 의 근(γ 의 켤레) 전체로 가는 전단사이고, σ 는 σ(γ) 로 정해진다. m 은 E[X] 에서 ∏_{σ∈G}(X − σ(γ)) 로 서로 다른 일차식의 곱으로 분해되고, γ 의 켤레는 모두 원시원이다."
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, group, ring, ring-homomorphism, field, integral-domain, real-number-arithmetic, square-root-exists, rational-numbers-field, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, subfield, extension-field, algebraic-element-and-minimal-polynomial, simple-algebraic-extension, field-extension-examples, splitting-field, separable-polynomial, automorphism-group-of-extension, automorphisms-permute-roots, characteristic-of-a-ring, fixed-field, order-of-galois-group, fundamental-theorem-of-galois-theory, galois-group-examples, primitive-element, finitely-many-intermediate-fields, primitive-element-theorem]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "23.1절 Field Automorphisms, Proposition 23.5 와 그 증명, 켤레(conjugate)의 정의와 예 (p.294), Proposition 23.6, Theorem 23.7 과 그 증명 (p.295); Example 23.4 (p.294), Example 23.10, 23.11 (p.296); 21.5 Exercises 21 (p.277)"
    checked: original
    note: "켤레의 정의는 출처 p.294 의 'Two elements α, β ∈ E are conjugate over F if they have the same minimal polynomial' 이고, 출처는 ℚ(√2) 의 √2 와 −√2 를 예로 든다. 진술의 켤레는 이 정의를 E 안의 m 의 근으로 적은 것이다((1)). σ(R_m) = R_m 과 (2)의 σ(g(γ)) = g(σ(γ)) 는 출처 Proposition 23.5(p.294)와 그 증명의 σ(a₀ + a₁α + ⋯ + aₙαⁿ) = a₀ + a₁σ(α) + ⋯ + aₙ[σ(α)]ⁿ 계산과 같다. 출처 Theorem 23.7 의 증명(p.295)은 기약 인수 p(x) 의 근 α 에서 출발해 'there are exactly d isomorphisms ϕ : F(α) → F(β_i) that fix F, one for each root β_1, …, β_d of p(x)' 라 하고 그것을 E 로 연장해 |G(E/F)| = [E : F] 를 센다. 출처 Proposition 23.6(p.295)은 F 위의 켤레 α, β 에 대하여 F 위에서 항등인 동형 F(α) → F(β) 가 있다는 것이다. (1)은 F(α) = E 인 경우에 이 셈을 거꾸로 읽은 것이다: 이 항목은 |G| = [E : F] 를 기본정리에서 받아 σ 에 σ(γ) 를 대응시키는 함수가 단사이고 근이 [E : F] 개 이하라는 것으로 전단사를 얻는다. 예시 '$\\sqrt{2} + \\sqrt{5}$의 켤레 넷'은 출처 Example 23.4(p.294)와 Example 23.10(p.296)이 Q(√3, √5) 의 자기동형 id, σ, τ, µ = στ 를 √3, √5 의 부호를 바꾸는 것으로 적는 것과 같은 발상이다. 출처 Example 23.11(p.296)은 Q(ω)(ω = cos(2π/5) + i sin(2π/5)) 의 자기동형을 σ_i(ω) = ω^i 로 정하고 [Q(ω) : Q] = |G(Q(ω)/Q)| = 4 로 그것이 전부라고 한다. 원시원의 상으로 갈루아 군의 원소를 세는 (1)과 같은 발상이다. 21.5 Exercises 21(p.277)은 F 위에서 항등인 E 의 자기동형이 α 의 최소다항식의 E 안의 근 전체를 치환한다는 것을 보이게 한다. σ(R_m) = R_m 과 같은 결론이다."
  - ref: leinster-galois-theory
    loc: "Definition 6.3.9 (p.94), Proposition 7.1.9 와 그 증명 (p.101), Remark 8.2.3 (iii) (p.120)"
    checked: original
    note: "출처 Definition 6.3.9(p.94)는 원소의 순서쌍이 K 위에서 conjugate 라는 것을 다항식의 근이 되는 조건이 같다는 것으로 정의하고, k = 1 이면 'α and α′ are conjugate' 라 한다. 출처 Proposition 7.1.9(p.101)는 'Let M : K be a finite normal extension and α, α′ ∈ M. Then α and α′ are conjugate over K ⇔ α′ = φ(α) for some φ ∈ Gal(M : K)' 이고, 증명은 K(α) → K(α′) 의 동형을 M 의 자기동형으로 연장한다. (1)의 전사는 이 명제를 원시원에 쓴 것과 같은 결론이다. 이 항목은 정규 확대를 정의하지 않으므로 동형의 연장 대신 개수로 보인다. 출처 Remark 8.2.3 (iii)(p.120)은 분해체 안의 f 의 근 α, β 에 대하여 'there is an element of the Galois group mapping α to β if and only if α and β are conjugate over K (have the same minimal polynomial)' 이라 하고 Proposition 7.1.9 에서 나온다고 적는다."
  - ref: mathlib4-cyclotomic
    loc: "Mathlib/FieldTheory/PrimitiveElement.lean:371–375 (primitive_element_iff_minpoly_natDegree_eq), :386–393 (primitive_element_iff_algHom_eq_of_eval')"
    checked: original
    note: "출처 primitive_element_iff_minpoly_natDegree_eq(:371–375)는 F⟮α⟯ = ⊤ 인 것이 최소다항식의 차수가 finrank F E 인 것과 같다는 것이고, primitive_element_iff_algHom_eq_of_eval'(:386–393)는 분리 확대이고 최소다항식이 A 에서 분해될 때 'F⟮α⟯ = ⊤ ↔ Function.Injective fun φ : E →ₐ[F] A ↦ φ α' 이다. (1)과 (2)의 단사는 A = E 인 경우의 ⇒ 방향과 같은 결론이다. 출처의 증명은 E →ₐ[F] A 의 개수와 근의 개수를 맞춘다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(비둘기집 논법과 개수 상한, 원시원 예의 c_k 와 최소다항식 재계산)"
updated: 2026-12-16
---

:::statement
[[field|체]]는 [[field|가역원과 체]]의 뜻이고, 부분체, 확대체, 차수 $[E : F]$는 [[subfield|부분체]]와 [[extension-field|확대체]]의 것이다. 다항식환 $E[X]$, 부정원 $X$, 상수 다항식과 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $g(a)$와 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다. 대수적, 최소다항식은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, $F(\gamma)$는 [[simple-algebraic-extension|단순 대수적 확대]]의 (1)의 것이며, 원시원은 [[primitive-element|원시원]]의 것이다. $\operatorname{Aut}(E/F)$와 그 곱(합성)은 [[automorphism-group-of-extension|확대의 자기동형군]]의 것이다. 곱 $\prod_{\sigma \in G}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**설정.** $E$, $F$, $f$가 [[fundamental-theorem-of-galois-theory|갈루아 이론의 기본정리]]의 설정의 것이고 $G = \operatorname{Aut}(E/F)$라 하자. $\gamma$가 $E$의 $F$ 위의 원시원이고, $m$이 $\gamma$의 $F$ 위의 최소다항식, $d = \deg m$이라 하자. $E$ 안의 $m$의 근 전체의 집합을
$$
R_m = \{\beta \in E : m(\beta) = 0\}
$$
으로 두고, $R_m$의 원소를 $\gamma$의 ($E$ 안의) **$F$ 위의 켤레**(conjugate over $F$)라 한다.

1. (켤레와 갈루아 군) $\beta \in E$가 $\gamma$의 $F$ 위의 켤레인 것은 정확히 $\beta$가 $F$ 위에서 대수적이고 그 최소다항식이 $m$일 때이다. $d = [E : F] = |G|$이고, $R_m$은 원소를 정확히 $d$개 갖는 유한집합이다. 모든 $\sigma \in G$에서 $\sigma(\gamma) \in R_m$이고, 각 $\sigma \in G$에 $\sigma(\gamma)$를 대응시키는 함수 $\theta : G \to R_m$은 전단사이다. 곧 $\gamma$의 $F$ 위의 켤레 $\beta$마다 $\sigma(\gamma) = \beta$인 $\sigma \in G$가 정확히 하나 있다.
2. (원시원의 상으로 정해진다) $E$의 모든 원소는 $g \in F[X]$에 대하여 $g(\gamma)$의 꼴로 쓰이고, 모든 $\sigma \in G$와 $g \in F[X]$에서 $\sigma(g(\gamma)) = g(\sigma(\gamma))$이다. 따라서 $\sigma, \tau \in G$이고 $\sigma(\gamma) = \tau(\gamma)$이면 $\sigma = \tau$이다.
3. (최소다항식의 분해) $E[X]$에서
   $$
   \begin{aligned}
   m &= \prod_{\sigma \in G} \bigl(X - \sigma(\gamma)\bigr) \\
   &= \prod_{\beta \in R_m} (X - \beta)
   \end{aligned}
   $$
   이다. 곧 $m$은 $E[X]$에서 서로 다른 일차식 $d$개의 곱이다.
4. (켤레도 원시원) $\gamma$의 $F$ 위의 켤레는 모두 $E$의 $F$ 위의 원시원이다.
:::

:::english
Let $E$, $F$, $f$ be as in the setting of the fundamental theorem of Galois theory and let $G = \operatorname{Aut}(E/F)$. Let $\gamma$ be a primitive element of $E$ over $F$, let $m$ be its minimal polynomial over $F$ and $d = \deg m$. Let $R_m = \{\beta \in E : m(\beta) = 0\}$; its elements are called the conjugates of $\gamma$ over $F$ (in $E$).

1. (Conjugates and the Galois group) An element $\beta \in E$ is a conjugate of $\gamma$ over $F$ exactly when $\beta$ is algebraic over $F$ with minimal polynomial $m$. We have $d = [E : F] = |G|$, and $R_m$ is a finite set with exactly $d$ elements. For every $\sigma \in G$ we have $\sigma(\gamma) \in R_m$, and the function $\theta : G \to R_m$ sending each $\sigma$ to $\sigma(\gamma)$ is a bijection. That is, for each conjugate $\beta$ of $\gamma$ over $F$ there is exactly one $\sigma \in G$ with $\sigma(\gamma) = \beta$.
2. (Determined by the image of the primitive element) Every element of $E$ is $g(\gamma)$ for some $g \in F[X]$, and $\sigma(g(\gamma)) = g(\sigma(\gamma))$ for all $\sigma \in G$ and $g \in F[X]$. Hence if $\sigma, \tau \in G$ and $\sigma(\gamma) = \tau(\gamma)$, then $\sigma = \tau$.
3. (Factorization of the minimal polynomial) In $E[X]$,
   $$
   \begin{aligned}
   m &= \prod_{\sigma \in G} \bigl(X - \sigma(\gamma)\bigr) \\
   &= \prod_{\beta \in R_m} (X - \beta).
   \end{aligned}
   $$
   That is, $m$ is a product of $d$ distinct linear polynomials in $E[X]$.
4. (Conjugates are primitive) Every conjugate of $\gamma$ over $F$ is a primitive element of $E$ over $F$.
:::

여기서 "켤레"는 체의 원소에 대한 말입니다. 군의 원소의 켤레 $gAg^{-1}$, 켤레류 $\operatorname{cl}(a)$, 켤레복소수 $\overline{z}$와는 다른 뜻입니다.

## 직관

갈루아 군의 원소 $\sigma$는 $F$의 원소를 고정하므로 다항식의 근을 근으로 보냅니다. 그래서 $\gamma$를 $\gamma$의 켤레로 보냅니다. $E = F(\gamma)$이므로 $E$의 원소는 모두 $\gamma$의 다항식이고, $\sigma$가 $\gamma$를 어디로 보내는지 알면 $\sigma$ 전체를 압니다. 곧 $\sigma$에 $\sigma(\gamma)$를 대응시키는 함수는 단사입니다.

이제 개수를 맞춥니다. 갈루아 군의 원소는 기본정리에 의해 $[E : F]$개이고, 원시원의 최소다항식의 차수도 $[E : F]$이며, 차수 $d$인 다항식의 근은 $d$개 이하입니다. 단사인 함수가 원소 $d$개짜리 집합에서 원소 $d$개 이하인 집합으로 가므로, 근은 정확히 $d$개이고 함수는 전단사입니다. 그러면 $m$은 $E$에서 서로 다른 근 $d$개를 가지므로 일차식 $d$개로 쪼개집니다.

$\gamma$는 $f$의 근이 아닐 수 있습니다. 예를 들어 아래 예시의 $\sqrt{2} + \sqrt{5}$는 $(X^2 - 2)(X^2 - 5)$의 근이 아닙니다. 그래서 [[automorphisms-permute-roots|자기동형은 근을 근으로 옮긴다]]의 (3)의 (ii)(분해체 안의 $f$의 근의 궤도는 그 최소다항식의 근 전체)를 $\gamma$에 바로 쓸 수 없고, 위의 개수 논법이 그 자리를 대신합니다. 원시원이 있다는 것 자체는 표수가 $0$이면 [[primitive-element-theorem|원시원 정리]]의 (2)가 줍니다.

## 증명

:::idea
(2)는 자기동형이 덧셈과 곱셈과 $F$의 원소를 지킨다는 것입니다. (1)은 (2)의 단사와 $|G| = [E : F] = d \ge |R_m|$을 맞대어 얻습니다. (3)은 $P = \prod_{\sigma \in G}(X - \sigma(\gamma))$의 계수가 $G$의 모든 원소에 의해 고정되어 $F$에 든다는 것(기본정리의 $E^G = F$)과, $P$가 $\gamma$를 근으로 갖는 차수 $d$인 모닉 다항식이라는 것에서 나옵니다.
:::

:::proof
기본정리의 (3)에 의해 $G$는 유한군이고 $|G| = [E : F]$입니다. $\gamma$가 원시원이므로 $E = F(\gamma)$이고, [[simple-algebraic-extension|단순 대수적 확대]]의 (3)의 (iii)에 의해 $[E : F] = [F(\gamma) : F] = d$입니다. 따라서 $|G| = [E : F] = d$입니다. [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (i)에 의해 $m(\gamma) = 0$이고 $\deg m \ge 1$이며 $m$은 $F$ 위의 모닉 기약 다항식이므로, $m$은 영다항식이 아니고 $\gamma \in R_m$입니다.

**(2).** 단순 대수적 확대의 (1)에 의해 $E = F(\gamma) = F[\gamma] = \{g(\gamma) : g \in F[X]\}$입니다. $\sigma \in G$이고 $g \in F[X]$라 합시다. $g$가 영다항식이면 $g(\gamma) = 0$이고 $g(\sigma(\gamma)) = 0$이며 $\sigma(0) = 0$입니다. $g$가 영다항식이 아니면 [[automorphisms-permute-roots|자기동형은 근을 근으로 옮긴다]]의 (1)의 (ii)를 $g$에 쓰면 $\sigma(g(\gamma)) = g(\sigma(\gamma))$입니다. 이제 $\sigma, \tau \in G$이고 $\sigma(\gamma) = \tau(\gamma)$라 합시다. $E$의 원소 $a$는 어떤 $g \in F[X]$에 대하여 $a = g(\gamma)$이므로
$$
\sigma(a) = g(\sigma(\gamma)) = g(\tau(\gamma)) = \tau(a)
$$
이고, 따라서 함수로서 $\sigma = \tau$입니다.

**(1).** 먼저 켤레의 두 꼴이 같다는 것입니다. $\beta \in R_m$이면 $m$은 $F$ 위의 모닉 기약 다항식이고 $\beta$를 근으로 가지므로, 대수적 원소와 최소다항식의 (5)에 의해 $\beta$는 $F$ 위에서 대수적이고 그 최소다항식은 $m$입니다. 거꾸로 $\beta$가 $F$ 위에서 대수적이고 그 최소다항식이 $m$이면 그 (3)의 (i)에 의해 $m(\beta) = 0$, 곧 $\beta \in R_m$입니다.

자기동형은 근을 근으로 옮긴다의 (1)의 (i)과 (ii)를 $m$에 쓰면 $R_m$은 유한집합이고 $|R_m| \le d$이며, 모든 $\sigma \in G$에서 $\sigma(R_m) = R_m$입니다. $\gamma \in R_m$이므로 $\sigma(\gamma) \in R_m$이고, 함수 $\theta : G \to R_m$이 정해집니다. (2)에 의해 $\theta$는 단사입니다.

$\theta$의 치역을 $T = \theta(G) \subseteq R_m$이라 하면, $\theta$를 $G \to T$로 선언한 함수는 단사이고 전사이므로 [[injective-surjective-bijective|단사, 전사, 전단사]]의 뜻으로 전단사입니다. $G$는 원소를 $d$개 가지므로 [[finite-set|유한집합]]의 (F4)에 의해 $T$도 원소를 $d$개 갖습니다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)을 $T \subseteq R_m$에 쓰면 $d = |T| \le |R_m|$이고, 위에서 $|R_m| \le d$이므로 $|R_m| = d$입니다. 그러면 유한집합의 부분집합의 (2)에 의해 $T = R_m$입니다. 따라서 $\theta$는 전사이고, 단사이므로 전단사입니다.

**(3).** $P = \prod_{\sigma \in G}(X - \sigma(\gamma)) \in E[X]$로 둡니다(환 $E[X]$에서의 곱). [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (10)의 (i)에 의해 $P$는 차수가 $|G| = d$인 모닉 다항식입니다.

$P$의 계수가 $F$에 든다는 것을 봅니다. $\tau \in G$라 합시다. $\tau$는 $1$을 $1$로 보내는 환 준동형 $E \to E$이므로([[automorphism-group-of-extension|확대의 자기동형군]]의 (2)), 가환환 값의 유한집합 위의 곱의 (10)의 (ii)에 의해
$$
\begin{aligned}
P^{\tau} &= \prod_{\sigma \in G} \bigl(X - \tau(\sigma(\gamma))\bigr) \\
&= \prod_{\sigma \in G} \bigl(X - (\tau\sigma)(\gamma)\bigr)
\end{aligned}
$$
입니다. 함수 $\lambda : G \to G$, $\lambda(\sigma) = \tau\sigma$는 [[group|군]]의 결합법칙과 역원으로 전단사입니다: $\tau\sigma = \tau\sigma'$이면 왼쪽에 $\tau^{-1}$을 곱해 $\sigma = \sigma'$이고, $\rho \in G$이면 $\lambda(\tau^{-1}\rho) = \rho$입니다. 가환환 값의 유한집합 위의 곱의 (3)을 전단사 $\lambda$와, $\rho \in G$에 $X - \rho(\gamma)$를 대응시키는 함수에 쓰면 $P^{\tau} = P$입니다. [[evaluation-homomorphism|대입 준동형]]의 계수 사상의 정의에 의해 $0$ 이상인 모든 정수 $n$에서 $\tau(\operatorname{coef}_n(P)) = \operatorname{coef}_n(P^{\tau}) = \operatorname{coef}_n(P)$입니다. $\tau \in G$는 아무것이었으므로 $P$의 모든 계수는 고정체 $E^G$([[fixed-field|고정체]])에 듭니다. 기본정리의 (1)을 $K = F$에 쓰면 $\operatorname{Aut}(E/F) = G$이므로 $E^G = F$입니다. $F$는 $E$의 부분체이므로 $1 \in F$인 부분환이고, [[polynomial-ring|다항식환]]의 (7)의 (i)에 의해 $P \in F[X]$입니다.

가환환 값의 유한집합 위의 곱의 (10)의 (ii)에 의해 $P(\gamma) = \prod_{\sigma \in G}(\gamma - \sigma(\gamma))$이고, $\sigma = i_E$에서의 값은 $\gamma - \gamma = 0$입니다. [[field|가역원과 체]]의 (3)에 의해 체 $E$는 정역이므로, 가환환 값의 유한집합 위의 곱의 (8)에 의해 $P(\gamma) = 0$입니다. $P$는 $\gamma$를 근으로 갖는 $F$ 위의 모닉 다항식이고 $\deg P = d = \deg m$이므로, 대수적 원소와 최소다항식의 (3)의 (iii)에 의해 $P = m$입니다. 이것이 첫째 등식입니다.

둘째 등식은 (1)의 전단사 $\theta : G \to R_m$과, $\beta \in R_m$에 $X - \beta$를 대응시키는 함수에 가환환 값의 유한집합 위의 곱의 (3)을 쓴 것입니다: $\prod_{\sigma \in G}(X - \theta(\sigma)) = \prod_{\beta \in R_m}(X - \beta)$. $\theta$가 단사이므로 일차식 $X - \sigma(\gamma)$들은 서로 다르고, 그 개수는 $|G| = d$입니다.

**(4).** $\beta$가 $\gamma$의 $F$ 위의 켤레라 합시다. (1)에 의해 $\beta = \sigma(\gamma)$인 $\sigma \in G$가 있습니다. $\sigma$는 단사인 환 준동형 $E \to E$이므로 단순 대수적 확대의 (5)에 의해 $\sigma(\gamma)$는 $\sigma(F)$ 위에서 대수적이고 $\sigma(F(\gamma)) = \sigma(F)(\sigma(\gamma))$입니다. $\sigma$는 $F$의 원소를 모두 고정하므로 $\sigma(F) = F$이고, $\sigma$는 $E$에서 $E$로의 전단사이므로 $\sigma(E) = E$입니다. 따라서 $\beta$는 $F$ 위에서 대수적이고 $E = \sigma(E) = \sigma(F(\gamma)) = F(\beta)$이며, 원시원의 정의에 의해 $\beta$는 $E$의 $F$ 위의 원시원입니다.
:::

## 예시와 반례

:::example[$\sqrt{2} + \sqrt{5}$의 켤레 넷]
$E = \mathbb{Q}(\sqrt{2}, \sqrt{5})$, $f = (X^2 - 2)(X^2 - 5)$, $G = \{i_E, \sigma, \tau, \sigma\tau\}$는 [[galois-group-examples|갈루아 군의 예]]의 설정과 (1)의 것입니다. 그 (1)에 의해 $E$는 $\mathbb{Q}$ 위에서 $f$의 분해체입니다. [[characteristic-of-a-ring|환의 표수]]의 (4)와 (5)의 (iii)에 의해 $\operatorname{char} \mathbb{Q} = 0$이므로, [[finitely-many-intermediate-fields|분해체의 중간체는 유한 개]]의 (4)의 (i)에 의해 $E$, $\mathbb{Q}$, $f$는 기본정리의 설정을 만족합니다. [[field-extension-examples|체의 확대의 예]]의 (3)에 의해 $\gamma = \sqrt{2} + \sqrt{5}$는 원시원이고 그 최소다항식은 $m = X^4 - 14X^2 + 9$입니다.

갈루아 군의 예의 (1)의 식으로 계산하면
$$
\begin{aligned}
i_E(\gamma) &= \sqrt{2} + \sqrt{5}, \\
\sigma(\gamma) &= -\sqrt{2} + \sqrt{5}, \\
\tau(\gamma) &= \sqrt{2} - \sqrt{5}, \\
(\sigma\tau)(\gamma) &= -\sqrt{2} - \sqrt{5}
\end{aligned}
$$
이고, 이 넷은 서로 다릅니다. (1)에 의해 이것이 $\gamma$의 $\mathbb{Q}$ 위의 켤레 전부입니다. (3)을 확인하면, $(\sqrt{2} + \sqrt{5})^2 = 7 + 2\sqrt{10}$, $(\sqrt{5} - \sqrt{2})^2 = 7 - 2\sqrt{10}$이므로
$$
\begin{aligned}
&\bigl(X^2 - (7 + 2\sqrt{10})\bigr) \\
&\quad \cdot \bigl(X^2 - (7 - 2\sqrt{10})\bigr) \\
&\quad = (X^2 - 7)^2 - 40 \\
&\quad = X^4 - 14X^2 + 9
\end{aligned}
$$
이고, 왼쪽은 $(X - \gamma)(X + \gamma)\bigl(X - \sigma(\gamma)\bigr)\bigl(X + \sigma(\gamma)\bigr)$이며 $-\gamma = (\sigma\tau)(\gamma)$, $-\sigma(\gamma) = \tau(\gamma)$입니다.
:::

:::counterexample[원시원이 아닌 $\sqrt{2}$에서는 단사가 아니다]
위 예시의 $E$와 $G$에서 $\gamma$ 대신 $\sqrt{2}$를 넣어 봅니다. $\sqrt{2}$는 $E$의 $\mathbb{Q}$ 위의 원시원이 아닙니다([[primitive-element|원시원]]의 (3): 그 차수 $2$가 $[E : \mathbb{Q}] = 4$와 다릅니다). 갈루아 군의 예의 (1)에 의해 $i_E(\sqrt{2}) = \tau(\sqrt{2}) = \sqrt{2}$이므로 $i_E \ne \tau$인데 두 값이 같습니다. 곧 $G$의 원소에 그 원소의 $\sqrt{2}$에서의 값을 대응시키는 함수는 단사가 아니고, $G$의 원소 $4$개가 $\sqrt{2}$의 켤레 $\pm\sqrt{2}$ 두 개로 갑니다. (1)과 (2)에서 $\gamma$가 원시원이라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[$E = F$이면 이 정리는 무엇을 말하는가?]
[[primitive-element|원시원]]의 (4)에 의해 $F$의 모든 원소 $\gamma$가 원시원이고, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 그 최소다항식은 $m = X - \gamma$이며 $d = 1$입니다. [[automorphism-group-of-extension|확대의 자기동형군]]의 (1)의 (ii)에 의해 $G = \operatorname{Aut}(E/E) = \{i_E\}$이고, $R_m = \{\gamma\}$입니다. (1)은 $\theta(i_E) = \gamma$인 전단사 $\{i_E\} \to \{\gamma\}$이고, (3)은 $X - \gamma = X - \gamma$입니다.
:::

:::check[(3)의 첫째 등식의 증명에서 $P$가 $F[X]$에 든다는 것이 왜 필요했는가?]
최소다항식의 유일성(대수적 원소와 최소다항식의 (3)의 (iii))은 $\gamma$를 근으로 갖는 **$F$ 위의** 모닉 다항식 가운데 차수가 $\deg m$인 것이 $m$뿐이라는 것입니다. $P$는 처음에 $E[X]$의 원소로 만들어졌으므로, 그 계수가 $F$에 든다는 것을 먼저 보여야 이 유일성을 쓸 수 있습니다. $E[X]$에서는 $X - \gamma$도 $\gamma$를 근으로 갖는 모닉 다항식이지만 $d \ge 2$이면 차수가 다릅니다.
:::
