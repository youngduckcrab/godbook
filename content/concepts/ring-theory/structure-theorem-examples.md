---
title: 구조 정리의 예
title_en: Examples of the Structure Theorem
aliases: [불변 인자와 기본 인자의 예, 구조 정리의 계산 예, examples of the structure theorem, invariant factors and elementary divisors examples]
kind: proposition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 구조 정리를 구체적인 가군에 써 본다. ℤ/2ℤ ⊕ ℤ/3ℤ ≅ ℤ/6ℤ, ℤ/4ℤ ⊕ ℤ/6ℤ 의 불변 인자 2, 12 와 기본 인자 4, 2, 3 과 셈 불변량, 3 × 2 정수 행렬이 제시하는 ℤ/2ℤ ⊕ ℤ/4ℤ ⊕ ℤ, 소멸 아이디얼이 같아도 β 로 갈리는 두 ℚ[X]-가군, 같은 네 다항식으로 만든 가군의 ℝ[X] 와 ℤ₂[X] 위의 불변 인자와 기본 인자를 계산한다.
requires: [set, function, ring, rational-numbers-field, principal-ideal-domain, integral-domain, field, ideal, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, order-properties-of-reals, integers-modulo-n, finite-integral-domain-is-a-field, ring-examples, divisibility-in-integral-domains, euclidean-domain, module, module-homomorphism, quotient-module, direct-sum-of-modules, cyclic-module-and-annihilator, matrix-over-a-ring, elementary-matrix-over-a-ring, equivalent-matrices, smith-normal-form, cokernel-of-a-matrix, cokernel-of-a-diagonal-matrix, torsion-submodule, structure-theorem-invariant-factor-form, torsion-free-finitely-generated-module-is-free, counting-invariants-of-modules, uniqueness-of-invariant-factors-of-modules, elementary-divisors-of-modules]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절. Invariant Factors 소절의 'k[x]-Modules of Dimension 4'(exe-kx-modules-of-dimension-4), source/main.ptx:17435–17490; Elementary Divisors 소절의 '\\Z/90'(exe-z90), 17572–17576, 'Direct Sums and \\Z', 17578–17586, 'Finding IFs and EDs'(exe-finding-ifs-and-eds), 17588–17611; Canonical Forms 장, Rational Canonical Form 절, Rational Heads Prevail 소절의 'Similarity Classes of 4\\times 4 Matrices'(exe-similarity-classes-of-4times-4-matrices), 17939–17989; Group Products 장, Finitely Generated Abelian Groups 절의 'Elementary Divisor Form to Invariant Factor Form'(ex-if-to-ed), 9845–9865, 예 'Abelian Groups of Order 75', 9885–9915; Qualifying Exams 부록의 January 2023 절 Section II 'Problem 6', 23869–23904, January 2022 절 Section II 'Problem 6', 24929–25021"
    checked: original
    note: "(5)와 (6)은 출처 'Finding IFs and EDs' 의 k[x]-가군 M = k[x]/(x^2 − 1) ⊕ k[x]/(x − 1) ⊕ k[x]/(x^2 + 1) ⊕ k[x]/(x^2 + 2x + 1) 을 k = ℝ, k = ℤ/2 에서 푼 것이다. 출처는 이 문제를 k = ℤ/2, ℝ, ℂ 의 세 경우로 낸다. (2)는 출처 'Direct Sums and \\Z' 가 ℤ/90 ⊕ ℤ/9 ⊕ ℤ/6 ⊕ ℤ/3 ⊕ ℤ/4 를 CRT 로 기본 인자 꼴(9, 2, 5, 9, 2, 3, 3, 4)로 바꾼 뒤 소수마다 가장 큰 거듭제곱을 모아 불변 인자 3, 6, 18, 180 을 얻는 것과 같은 계산을 작은 가군에 한 것이고, 이 항목의 직관이 말하는 모으는 방법이 그 방법이다. (1)은 출처 '\\Z/90' 이 ℤ/90 ≅ ℤ/9 ⊕ ℤ/2 ⊕ ℤ/5 로 기본 인자를 읽는 것과 같은 발상이다. (4)의 두 열 X, X, X^2 와 X^2, X^2 는 출처 'k[x]-Modules of Dimension 4' 가 불변 인자 꼴로 나누는 다섯 경우 가운데 넷째(f_1 = f_2 가 일차, f_3 이 이차)와 셋째(f_1 = f_2 가 이차)에 든다. 그 예는 17447 에서 'dim_F k[x]/g = deg(g)' 라고 적는데 그 예의 체는 k 이다. 같은 예가 17488 에서 k = ℤ/p 일 때의 개수를 '2p + 2p^2 + p^4' 로 적는데, 그 예가 센 다섯 경우의 개수 p^4, p^3, p^2, p^2, p 를 더하면 p^4 + p^3 + 2p^2 + p 이다(p = 2 이면 34). 같은 개수를 닮음류로 세는 'Similarity Classes of 4\\times 4 Matrices' 는 k = 3 인 경우를 p^3 으로 적어 합을 p^4 + p^2 + p^3 + p^3 + p 로 내는데(17975, 17983), 그 경우는 f_1 의 p 가지와 일차 모닉 g 의 p 가지로 p^2 이다. (4)와 같은 두 열은 자격시험 부록에도 나온다. January 2022 절 Section II 'Problem 6' 의 풀이는 4 × 4 행렬에서 특성다항식이 x^4, 최소다항식이 x^2 이면 불변 인자의 열이 {x^2, x^2} 와 {x, x, x^2} 의 두 가지라고 적고(24996), January 2023 절 Section II 'Problem 6' 은 불변 인자가 (x − 2)^2, (x − 2)^2 인 행렬과 (x − 2), (x − 2), (x − 2)^2 인 행렬이 닮지 않았다고 결론짓는다(23893–23901). 예시 'ℤ/12ℤ ⊕ ℤ/18ℤ의 불변 인자를 기본 인자에서 모으기' 는 군의 장의 'Elementary Divisor Form to Invariant Factor Form'(9845–9865)이 소수마다 가장 큰 거듭제곱을 CRT 로 모아 불변 인자를 얻는 것과 같은 방법이다. 반례 '소멸 아이디얼과 원소의 개수가 같아도 동형이 아닌 ℤ-가군' 은 예 'Abelian Groups of Order 75'(9885–9915)가 원소의 개수가 같은 두 아벨군 ℤ/25 × ℤ/3 과 ℤ/5 × ℤ/5 × ℤ/3 이 동형이 아님을 보이는 것과 같은 종류의 물음이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$\mathbb{Z}$, $\mathbb{R}$은 [[ring-examples|환의 예]]의 것, $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것, 환 $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]의 것이고, 다항식환 $F[X]$는 [[polynomial-ring|다항식환]]의 것이다. $\mathcal{Z}(d; r)$, 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 것, $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것, 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 것, 기본 인자의 열은 [[elementary-divisors-of-modules|기본 인자 꼴]]의 것이다. 불변 인자의 열은 그 항목의 (5)대로 $\mathbb{Z}$에서는 $2$ 이상인 정수로, 체 위의 다항식환에서는 모닉 다항식으로 정규화한 것을 적는다.

1. ($\mathbb{Z}/6\mathbb{Z}$) $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z} \cong \mathbb{Z}/6\mathbb{Z}$이다. $\mathbb{Z}/6\mathbb{Z}$의 불변 인자의 열은 $6$이고, $2, 3$은 기본 인자의 열이다.
2. ($\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$) $M = \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$이라 하자. $M$의 자유 계수는 $0$이고
   $$
   \begin{aligned}
   &\beta_{2,1}(M) = 2, \quad \beta_{2,2}(M) = 1, \\
   &\beta_{2,3}(M) = 0, \quad \beta_{3,1}(M) = 1, \\
   &\beta_{3,2}(M) = 0
   \end{aligned}
   $$
   이며, $5$ 이상인 소수 $p$와 자연수 $k$에서 $\beta_{p,k}(M) = 0$이다. $M$의 불변 인자의 열은 $2, 12$이고, $4, 2, 3$은 $M$의 기본 인자의 열이다. $M$은 $\mathbb{Z}/24\mathbb{Z}$와도 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$와도 동형이 아니다.
3. (행렬이 제시하는 가군) $A \in M_{3 \times 2}(\mathbb{Z})$의 첫째 열이 $(2, 6, 4)$이고 둘째 열이 $(4, 8, 4)$라 하자. $\operatorname{Coker} A \cong \mathcal{Z}(2, 4; 1)$이다. 곧 $\operatorname{Coker} A$의 자유 계수는 $1$이고 불변 인자의 열은 $2, 4$이며, 꼬임 부분가군은 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$와 동형이다.
4. (소멸 아이디얼이 같은 두 가군) $\mathbb{Q}[X]$-가군 $N_1 = \mathcal{Z}(X, X, X^2; 0)$과 $N_2 = \mathcal{Z}(X^2, X^2; 0)$은 둘 다 소멸 아이디얼이 $X^2\mathbb{Q}[X]$이지만, $\beta_{X,1}(N_1) = 3$, $\beta_{X,1}(N_2) = 2$이므로 동형이 아니다.
5. ($\mathbb{R}[X]$) $\mathbb{R}[X]$의 원소 $f_1 = X^2 - 1$, $f_2 = X - 1$, $f_3 = X^2 + 1$, $f_4 = X^2 + 2X + 1$에 대하여 $\mathbb{R}[X]$-가군 $M_{\mathbb{R}} = \mathcal{Z}(f_1, f_2, f_3, f_4; 0)$의 기본 인자의 열은 $X - 1, X + 1, X - 1, X^2 + 1, (X + 1)^2$이고, 불변 인자의 열은 $X^2 - 1, X^5 + X^4 - X - 1$이다. 여기서 $X^5 + X^4 - X - 1 = (X - 1)(X + 1)^2(X^2 + 1)$이다.
6. ($\mathbb{Z}_2[X]$) $\mathbb{Z}_2$는 체이다. (5)의 네 다항식의 계수를 $\mathbb{Z}_2$로 옮긴 $\mathbb{Z}_2[X]$의 원소 $g_1 = X^2 - [1]$, $g_2 = X - [1]$, $g_3 = X^2 + [1]$, $g_4 = X^2 + [2]X + [1]$에 대하여 $\mathbb{Z}_2[X]$-가군 $M_2 = \mathcal{Z}(g_1, g_2, g_3, g_4; 0)$을 생각하고, $u = X + [1]$이라 하자. $M_2$의 불변 인자의 열은 $u, u^2, u^2, u^2$이고, 이 열은 기본 인자의 열이기도 하다.
:::

:::english
$\mathbb{Z}$ and $\mathbb{R}$ are those of the entry on examples of rings, $\mathbb{Q}$ that of the entry on the field of rationals, and the ring $\mathbb{Z}_2$ that of the entry on integers modulo $n$, and polynomial rings $F[X]$ are those of the entry on polynomial rings. $\mathcal{Z}(d; r)$ and the structure-theorem condition are those of the entry on the structure theorem (invariant factor form), the free rank that of the entry on torsion-free finitely generated modules, $\beta_{p,k}$ that of the entry on counting invariants of modules, sequences of invariant factors that of the entry on uniqueness of invariant factors of modules, and sequences of elementary divisors that of the entry on the elementary divisor form. Sequences of invariant factors are written normalized as in (5) of that entry: integers $\ge 2$ over $\mathbb{Z}$ and monic polynomials over a polynomial ring over a field.

1. ($\mathbb{Z}/6\mathbb{Z}$) $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z} \cong \mathbb{Z}/6\mathbb{Z}$. The sequence of invariant factors of $\mathbb{Z}/6\mathbb{Z}$ is $6$, and $2, 3$ is a sequence of elementary divisors.
2. ($\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$) Let $M = \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$. The free rank of $M$ is $0$, and
   $$
   \begin{aligned}
   &\beta_{2,1}(M) = 2, \quad \beta_{2,2}(M) = 1, \\
   &\beta_{2,3}(M) = 0, \quad \beta_{3,1}(M) = 1, \\
   &\beta_{3,2}(M) = 0,
   \end{aligned}
   $$
   and $\beta_{p,k}(M) = 0$ for primes $p \ge 5$ and natural numbers $k$. The sequence of invariant factors of $M$ is $2, 12$, and $4, 2, 3$ is a sequence of elementary divisors of $M$. $M$ is isomorphic neither to $\mathbb{Z}/24\mathbb{Z}$ nor to $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$.
3. (A module presented by a matrix) Let $A \in M_{3 \times 2}(\mathbb{Z})$ have first column $(2, 6, 4)$ and second column $(4, 8, 4)$. Then $\operatorname{Coker} A \cong \mathcal{Z}(2, 4; 1)$; that is, $\operatorname{Coker} A$ has free rank $1$ and sequence of invariant factors $2, 4$, and its torsion submodule is isomorphic to $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$.
4. (Two modules with the same annihilator) The $\mathbb{Q}[X]$-modules $N_1 = \mathcal{Z}(X, X, X^2; 0)$ and $N_2 = \mathcal{Z}(X^2, X^2; 0)$ both have annihilator $X^2\mathbb{Q}[X]$, but $\beta_{X,1}(N_1) = 3$ and $\beta_{X,1}(N_2) = 2$, so they are not isomorphic.
5. ($\mathbb{R}[X]$) For the elements $f_1 = X^2 - 1$, $f_2 = X - 1$, $f_3 = X^2 + 1$, $f_4 = X^2 + 2X + 1$ of $\mathbb{R}[X]$, the $\mathbb{R}[X]$-module $M_{\mathbb{R}} = \mathcal{Z}(f_1, f_2, f_3, f_4; 0)$ has sequence of elementary divisors $X - 1, X + 1, X - 1, X^2 + 1, (X + 1)^2$ and sequence of invariant factors $X^2 - 1, X^5 + X^4 - X - 1$. Here $X^5 + X^4 - X - 1 = (X - 1)(X + 1)^2(X^2 + 1)$.
6. ($\mathbb{Z}_2[X]$) $\mathbb{Z}_2$ is a field. Consider the elements $g_1 = X^2 - [1]$, $g_2 = X - [1]$, $g_3 = X^2 + [1]$, $g_4 = X^2 + [2]X + [1]$ of $\mathbb{Z}_2[X]$, obtained by moving the coefficients of the four polynomials of (5) to $\mathbb{Z}_2$, the $\mathbb{Z}_2[X]$-module $M_2 = \mathcal{Z}(g_1, g_2, g_3, g_4; 0)$, and let $u = X + [1]$. The sequence of invariant factors of $M_2$ is $u, u^2, u^2, u^2$, and this sequence is also a sequence of elementary divisors.
:::

## 직관

불변 인자 꼴과 기본 인자 꼴 사이를 오가는 계산은 두 가지 동작으로 됩니다. 기본 인자 꼴로 갈 때는 각 성분을 서로소인 기약원의 거듭제곱으로 쪼개고, 불변 인자 꼴로 갈 때는 기약원마다 가장 큰 거듭제곱부터 하나씩 골라 곱해 마지막 불변 인자를 만들고, 남은 것으로 같은 일을 되풀이합니다. 예를 들어 (5)에서 $X - 1$은 지수 $1$인 것이 둘, $X + 1$은 지수 $1$과 $2$인 것이 하나씩, $X^2 + 1$은 하나 있으므로, 가장 큰 것끼리 곱한 $(X - 1)(X + 1)^2(X^2 + 1)$이 마지막 불변 인자이고 남은 $(X - 1)(X + 1)$이 그 앞의 것입니다.

같은 네 다항식이라도 계수의 체가 바뀌면 기약원 분해가 바뀌어 답이 달라집니다. $\mathbb{Z}_2$에서는 $-1 = 1$, $2 = 0$이라 네 다항식이 모두 $X + [1]$의 거듭제곱이 되고, 기약원이 하나뿐이라 기본 인자의 열을 크기순으로 늘어놓은 것이 바로 불변 인자의 열이 됩니다.

## 증명

:::proof
아래에서 $\mathbb{Z}$의 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $p$나 $-p$가 소수인 정수이고, [[counting-invariants-of-modules|가군의 셈 불변량]]의 (8)에 의해 $\beta_{-p,k} = \beta_{p,k}$이므로 양의 소수 $p$에서만 계산하면 된다. 셈 불변량은 그 항목의 (7)로, 곧 $\mathcal{Z}(d; r)$에서 $r$에 $p^k$가 나누는 $d_i$의 개수를 더해 계산한다. 직합의 성분의 순서를 바꾸는 것은 [[direct-sum-of-modules|가군의 유한 직합]]의 (10)에 의해 동형을 준다.

**(1)의 증명.** $2 \cdot (-1) + 3 \cdot 1 = 1$이므로 $2\mathbb{Z} + 3\mathbb{Z} = \mathbb{Z}$이고, 기본 인자 꼴의 (1)에 의해 $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}$이다. $\mathbb{Z}/6\mathbb{Z} = \mathcal{Z}(6; 0)$이고 열 $6$은 구조 정리의 조건을 만족하므로 불변 인자의 열이다. $2$와 $3$은 소수이므로 $2, 3$은 기본 인자의 열이다.

**(2)의 증명.** $M = \mathcal{Z}(4, 6; 0)$이므로 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 자유 계수는 $0$이다. 셈 불변량의 (7)로 세면 $2$는 $4$, $6$을, $4$는 $4$만 나누고 $8$은 둘 다 나누지 않으며, $3$은 $6$만 나누고 $9$는 둘 다 나누지 않으므로 적힌 값이 나온다. $5$ 이상인 소수는 $4$도 $6$도 나누지 않는다.

$N = \mathcal{Z}(2, 12; 0)$은 $2 \mid 12$이므로 구조 정리의 조건을 만족하고, 같은 방법으로 $\beta_{2,1}(N) = 2$($2 \mid 2$, $2 \mid 12$), $\beta_{2,2}(N) = 1$($4 \mid 12$), $\beta_{2,3}(N) = 0$($8 \nmid 12$), $\beta_{3,1}(N) = 1$, $\beta_{3,2}(N) = 0$($9 \nmid 12$)이며 $5$ 이상인 소수에서는 $0$이다. $M$과 $N$은 자유 계수가 같고 모든 셈 불변량이 같으므로, 불변 인자의 유일성의 (6)의 (iii)에서 (i)에 의해 $M \cong N$이고 $2, 12$가 $M$의 불변 인자의 열이다. (1)과 같은 방법으로 $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}$이므로 가군의 유한 직합의 (6)과 (9)의 (ii)에 의해 $M \cong \mathcal{Z}(4, 2, 3; 0)$이고, $4 = 2^2$, $2$, $3$은 소수의 거듭제곱이므로 기본 인자의 열이다.

$\beta_{2,1}(\mathbb{Z}/24\mathbb{Z}) = 1$이고($\mathbb{Z}/24\mathbb{Z} = \mathcal{Z}(24; 0)$), $\beta_{2,1}(\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}) = 3$이다. 둘 다 $\beta_{2,1}(M) = 2$와 다르므로 셈 불변량의 (3)에 의해 $M$과 동형이 아니다.

**(3)의 증명.** $A$에 다음 기본 연산을 차례로 한다: 둘째 행에서 첫째 행의 $3$배를 빼고, 셋째 행에서 첫째 행의 $2$배를 빼면 행이 $(2, 4)$, $(0, -4)$, $(0, -4)$가 된다. 셋째 행에서 둘째 행을 빼면 셋째 행이 $(0, 0)$이 되고, 둘째 열에서 첫째 열의 $2$배를 빼면 첫째 행이 $(2, 0)$이 되며, 둘째 행에 $-1$을 곱하면 둘째 행이 $(0, 4)$가 된다. 결과 $S$는 $(1, 1)$ 성분이 $2$, $(2, 2)$ 성분이 $4$이고 나머지가 $0$인 행렬이고, $2 \mid 4$이므로 [[smith-normal-form|스미스 표준형]]이며, [[equivalent-matrices|동치인 행렬]]의 (3)에 의해 $A$와 동치이다. 그래서 $S$는 $A$의 스미스 표준형이고 영이 아닌 대각성분은 $2, 4$이다. $2$와 $4$는 가역원이 아니므로 구조 정리의 (1)에서 $t = 2$, $p = 0$, $s = 2$, $r = 3 - 2 = 1$이고 $\operatorname{Coker} A \cong \mathcal{Z}(2, 4; 1)$이다. 열 $2, 4$는 구조 정리의 조건을 만족하므로 불변 인자의 열이고, 자유 계수는 $1$이며, 구조 정리의 (5)에 의해 꼬임 부분가군은 $\mathcal{Z}(2, 4; 0) = \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$와 동형이다.

**(4)의 증명.** $X$와 $X^2$는 $0$이 아니고 차수가 $1$ 이상이라 가역원이 아니며([[irreducible-polynomial|기약 다항식]]의 (1)), $X \mid X \mid X^2$, $X^2 \mid X^2$이므로 두 열은 구조 정리의 조건을 만족한다. 구조 정리의 (6)에 의해 두 소멸 아이디얼은 마지막 항이 생성하는 $X^2\mathbb{Q}[X]$이다. $X$는 차수가 $1$이므로 기약 다항식의 (3)의 (ii)와 (1)에 의해 기약원이다. 셈 불변량의 (7)에 의해 $\beta_{X,1}(N_1)$은 $X$가 나누는 항 $X, X, X^2$의 개수 $3$이고, $\beta_{X,1}(N_2) = 2$이다. 셈 불변량의 (3)에 의해 두 가군은 동형이 아니다.

**(5)의 증명.** 차수가 $1$인 $X - 1$, $X + 1$은 기약 다항식의 (3)의 (ii)에 의해 기약이다. 실수 $c$에서 $X^2 + 1$의 값은 [[evaluation-homomorphism|대입 준동형]]에 의해 $cc + 1 \cdot 1$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iv)에 의해 이것이 $0$이면 $1 = 0$이 되어 어긋나므로 $X^2 + 1$은 $\mathbb{R}$ 안에 근이 없다. 기약 다항식의 (5)에 의해 $X^2 + 1$은 기약이다. 세 모닉 기약 다항식 $X - 1$, $X + 1$, $X^2 + 1$은 서로 다르므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (3)(한 다항식과 연관원인 모닉 다항식은 하나뿐이다)에 의해 서로 연관원이 아니다. 다항식의 곱으로 $X^2 - 1 = (X - 1)(X + 1)$, $X^2 + 2X + 1 = (X + 1)^2$이고
$$
\begin{aligned}
&(X - 1)(X + 1)^2(X^2 + 1) \\
&\quad = X^5 + X^4 - X - 1
\end{aligned}
$$
이다.

기본 인자: $f_1 = X^2 - 1$의 소인수 꼴 $X - 1$, $X + 1$(지수 $1$, $1$)에 기본 인자 꼴의 (2)의 (ii)를 쓰면 $\mathbb{R}[X]/(X^2 - 1)\mathbb{R}[X] \cong \mathcal{Z}(X - 1, X + 1; 0)$이다. $f_2$, $f_3$, $f_4 = (X + 1)^2$은 그대로 두고 가군의 유한 직합의 (6)과 (9)의 (ii)로 이어 붙이면 $M_{\mathbb{R}} \cong \mathcal{Z}(X - 1, X + 1, X - 1, X^2 + 1, (X + 1)^2; 0)$이고, 항이 모두 기약원의 거듭제곱이므로 이것이 기본 인자의 열이다.

불변 인자: $h = X^5 + X^4 - X - 1$의 소인수 꼴 $X - 1$, $X + 1$, $X^2 + 1$(지수 $1$, $2$, $1$)에 같은 (2)의 (ii)를 쓰면 $\mathbb{R}[X]/h\mathbb{R}[X] \cong \mathcal{Z}(X - 1, (X + 1)^2, X^2 + 1; 0)$이다. 그래서
$$
\begin{aligned}
&\mathcal{Z}(X^2 - 1, h; 0) \\
&\quad \cong \mathcal{Z}(X - 1, X + 1, X - 1, \\
&\qquad (X + 1)^2, X^2 + 1; 0)
\end{aligned}
$$
이고, 오른쪽은 앞 문단의 열과 넷째, 다섯째 항의 순서만 다르므로 $M_{\mathbb{R}}$과 동형이다. $X^2 - 1$과 $h$는 $0$이 아니고 차수가 $1$ 이상이라 가역원이 아니며 $h = (X^2 - 1)(X + 1)(X^2 + 1)$이므로 $X^2 - 1 \mid h$이다. 그래서 열 $X^2 - 1, h$는 구조 정리의 조건을 만족하는 모닉 다항식의 열이고 $M_{\mathbb{R}}$의 불변 인자의 열이다.

**(6)의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체이다. $\mathbb{Z}_2$에서 $-[1] = [1]$, $[2] = [0]$이므로 $\mathbb{Z}_2[X]$에서 $g_2 = X + [1] = u$이고 $g_1 = X^2 + [1]$, $g_4 = X^2 + [1]$이며, $u^2 = X^2 + [2]X + [1] = X^2 + [1]$이다. 그래서 $g_1 = g_3 = g_4 = u^2$이고 $M_2 = \mathcal{Z}(u^2, u, u^2, u^2; 0)$이며, 가군의 유한 직합의 (10)으로 첫째와 둘째 성분의 순서를 바꾸면 $M_2 \cong \mathcal{Z}(u, u^2, u^2, u^2; 0)$이다. $u$는 차수가 $1$이라 기약 다항식의 (3)의 (ii)와 (1)에 의해 기약원이므로 이 열의 항은 모두 기약원의 거듭제곱이다. 항은 모두 모닉이고 차수가 $1$ 이상이라 가역원이 아니며, $u \mid u^2$이고 $u^2 \mid u^2$이므로 구조 정리의 조건도 만족한다. 따라서 이 열은 모닉 다항식으로 된 불변 인자의 열이면서 기본 인자의 열이다.
:::

## 예시와 반례

:::example[ℤ/12ℤ ⊕ ℤ/18ℤ의 불변 인자를 기본 인자에서 모으기]
$12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$이므로 $\mathbb{Z}/12\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z}$의 기본 인자는 $4, 3, 2, 9$입니다. 소수마다 가장 큰 거듭제곱 $4$와 $9$를 곱한 $36$이 마지막 불변 인자이고, 남은 $3$과 $2$를 곱한 $6$이 그 앞의 것입니다. 그래서 불변 인자의 열은 $6, 36$이고 $6 \mid 36$입니다. 셈 불변량으로 확인하면 $\beta_{2,1} = 2$, $\beta_{2,2} = 1$, $\beta_{3,1} = 2$, $\beta_{3,2} = 1$로 두 꼴에서 같습니다.
:::

:::counterexample[소멸 아이디얼과 원소의 개수가 같아도 동형이 아닌 ℤ-가군]
$\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$와 $\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$는 둘 다 원소가 $32$개이고 소멸 아이디얼이 $4\mathbb{Z}$입니다. 그러나 $\beta_{2,2}$가 각각 $2$와 $1$이므로 동형이 아닙니다. 불변 인자가 하나 이상인 유한생성 꼬임 가군에서 소멸 아이디얼은 마지막 불변 인자가 생성하는 아이디얼이므로, 앞의 불변 인자들은 소멸 아이디얼만으로 정해지지 않습니다.
:::

## 확인 질문

:::check[(3)의 행렬 A에서 셋째 행을 지운 2 × 2 행렬이 제시하는 가군은 무엇인가?]
행이 $(2, 4)$, $(6, 8)$인 행렬은 같은 연산(둘째 행에서 첫째 행의 $3$배를 빼고, 둘째 열에서 첫째 열의 $2$배를 빼고, 둘째 행에 $-1$을 곱하기)으로 대각성분이 $2, 4$인 스미스 표준형이 됩니다. 행이 $2$개이므로 $r = 2 - 2 = 0$이고, 제시하는 가군은 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$입니다. 셋째 행이 있던 (3)에서는 그 행이 영행이 되어 $\mathbb{Z}$ 하나가 더 남았습니다.
:::

:::check[ℚ[X]-가군 ℚ[X]/X³ℚ[X]의 β_{X,1}, β_{X,2}, β_{X,3}, β_{X,4}는 무엇인가?]
셈 불변량의 (6)에 의해 $X^k \mid X^3$인 것은 $k \le 3$일 때이므로 $\beta_{X,1} = \beta_{X,2} = \beta_{X,3} = 1$이고 $\beta_{X,4} = 0$입니다. 기본 인자도 불변 인자도 $X^3$ 하나입니다.
:::
