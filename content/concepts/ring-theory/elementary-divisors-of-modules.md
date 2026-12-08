---
title: 기본 인자 꼴
title_en: Elementary Divisor Form
aliases: [기본 인자, 가군의 기본 인자, 기본 인자 꼴의 구조 정리, 가군의 중국인의 나머지 정리, elementary divisors of modules, elementary divisor form, structure theorem in elementary divisor form]
kind: theorem
field: ring-theory
msc: ["13C05", "13F10"]
level: undergrad
summary: 유클리드 정역 D 에서 aD + bD = D 이면 D/abD ≅ D/aD ⊕ D/bD 이다. 이것으로 0 이 아니고 가역원이 아닌 d 의 D/dD 를 서로 연관원이 아닌 기약원 q_j 의 거듭제곱에 대한 D/q_j^{e_j}D 들의 직합으로 나눈다. 그래서 유한생성 D-가군은 기약원의 거듭제곱 q^e 에 대한 D/q^eD 들과 Dʳ 의 직합과 동형이고, 그런 분해에서 q 가 p 와 연관원이고 지수가 k 이상인 성분의 개수는 β_{p,k}(M) − r 로 가군만으로 정해진다. 이 q^e 들을 기본 인자라 한다.
requires: [set, subset, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, strong-induction, function, ring, integral-domain, field, ideal, quotient-ring, product-of-ideals, comaximal-ideals, chinese-remainder-theorem-for-rings, finite-products-in-a-commutative-ring, polynomial-ring, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, euclidean-domain-is-a-pid, proper-divisor-has-smaller-value, euclidean-domain-is-a-ufd, ring-examples, module, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, direct-sum-of-modules, structure-theorem-invariant-factor-form, torsion-free-finitely-generated-module-is-free, counting-invariants-of-modules, uniqueness-of-invariant-factors-of-modules]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Elementary Divisors 소절: 'Classification of Finitely Generated Modules over a PID using Elementary Divisors'(thm-ftfgmopriff), source/main.ptx:17500–17525; 'Sunzi's Remainder Theorem (Rings)'(thm-sunzis-remainder-theorem-rings), 17527–17561; 'Elementary Divisor (Module)'(def-elementary-divisor-module), 17563–17570; '\\Z/90'(exe-z90), 17572–17576; 'Direct Sums and \\Z', 17578–17586. Group Products 장, Finitely Generated Abelian Groups 절: 'Sunzi's Remainder Theorem'(thm-sunzi), 9705–9735; 'Fundamental Theorem of Finitely Generated Abelian Groups (FTFGAG)'(thm-ftfgag)와 그 증명, 9751–9819; 'Elementary Divisor Form to Invariant Factor Form'(ex-if-to-ed), 9845–9865; 'Invariant Factor Form to Elementary Divisor Form'(ex-ed-to-if), 9867–9879"
    checked: original
    note: "출처 'Classification of Finitely Generated Modules over a PID using Elementary Divisors' 는 주 아이디얼 정역 위의 유한생성 가군이 R^r 과 소원의 거듭제곱 p_i^{e_i}(같은 것이 겹쳐도 된다)에 대한 R/(p_i^{e_i}) 들의 직합과 동형이고, r, s 와 'the list p_1^{e_1}, …, p_s^{e_s} is unique up to associates and reordering' 이라고 진술한다(17505–17507). 출처의 증명은 불변 인자 꼴에서 각 d_i 를 소원의 거듭제곱의 곱 ∏_{j=n_i}^{n_{i+1}} p_j^{e_j} 로 쓰고 CRT 로 나누는데(17515–17517), 이 첨자 범위로는 j = n_{i+1} 인 인수가 d_i 와 d_{i+1} 에 함께 들어간다. 유일성은 'follows from the uniqueness of the invariant factor form and of the prime factorizations of each d_i' 라고만 한다(17522). 이 항목은 (2)에서 D/dD 의 쪼개기를 ν(d) 에 대한 귀납으로 하고, (4)에서 기본 인자의 개수를 셈 불변량으로 읽는다. 출처는 유일성을 '연관원과 순서 바꾸기를 빼고 같은 목록' 으로 말하고, 이 항목의 (4)는 그것을 '기약원 p 와 연관원이고 지수가 k 인 성분의 개수가 같다' 는 꼴로 진술한다. 출처 'Sunzi's Remainder Theorem (Rings)' 는 I + J = R 이면 I ∩ J = IJ 이고 R/(IJ) ≅ R/I ⊕ R/J 인 R-가군 동형이 있다고 진술하고 x b + y a 로 전사를 보인다(17531–17553). 이 항목의 (1)은 그 주 아이디얼판이다. 예 '\\Z/90' 은 ℤ/90 ≅ ℤ/9 ⊕ ℤ/2 ⊕ ℤ/5 라 적고 기본 인자를 '9, 2 and 3' 이라 하는데(17574), 이 분해에서 기본 인자는 9, 2, 5 이다. 예 'Direct Sums and \\Z' 는 G = ℤ/90 ⊕ ℤ/9 ⊕ ℤ/6 ⊕ ℤ/3 ⊕ ℤ/4 의 기본 인자를 9, 2, 5, 9, 2, 3, 3, 4 로 구한다(17580). 군의 장의 'Sunzi's Remainder Theorem'(9705–9735)은 서로 다른 소수의 거듭제곱의 곱 m 에 대하여 ℤ/m 을 ℤ/(p_i^{e_i}) 들의 곱으로 나누는 동형을 진술하며, (1)과 (2)를 D = ℤ 에서 한꺼번에 한 것이다. 같은 절의 FTFGAG 의 증명(9797–9815)은 기본 인자 꼴에서 소수마다 가장 큰 거듭제곱을 모아 불변 인자를 만들고 거꾸로 CRT 로 불변 인자를 나눈다. (5)가 그 대응을 셈 불변량으로 진술한 것이다. 예시 'ℤ/360ℤ의 기본 인자' 는 출처 '\\Z/90' 과 같은 발상이고, 확인 질문 'ℤ-가군 ℤ/6ℤ ⊕ ℤ/12ℤ의 기본 인자는 무엇인가?' 는 'Invariant Factor Form to Elementary Divisor Form'(ex-ed-to-if, 9867–9879)이 ℤ⁴ × ℤ/6 × ℤ/36 × ℤ/180 의 기본 인자를 구하는 것과 같은 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. 나누어떨어짐 $a \mid b$와 $a \nmid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 연관원, 기약원, 가역원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]과 [[field|가역원과 체]]의 것이며, 거듭제곱과 유한 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것이다. 아이디얼의 합과 주 아이디얼은 [[ideal|아이디얼]]의 것이다. 몫가군 $D/aD$는 [[quotient-module|몫가군]]의 (6)의 것, 동형과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것, 직합 $\bigoplus$과 $M \oplus M'$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $\mathcal{Z}(c; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 유한생성 가군의 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이고, 불변 인자의 열은 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)의 것이다. 유한집합의 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다.

1. (서로소 쪼개기) $a, b \in D$이고 $aD + bD = D$이면, 함수 $D/abD \to D/aD \oplus D/bD$로서 모든 $x \in D$에서 $x + abD$를 $(x + aD, x + bD)$로 보내는 것이 정확히 하나 있고, 그것은 동형사상이다. 따라서 $D/abD \cong D/aD \oplus D/bD$이다.
2. (기약원의 거듭제곱으로 나누기) $d \in D$가 $0$이 아니고 가역원이 아니라 하자. $d$의 **소인수 꼴**이란 자연수 $n$과, 서로 연관원이 아닌 기약원의 열 $q_1, \dots, q_n$($j \ne j'$이면 $q_j$와 $q_{j'}$은 연관원이 아니다)과, 자연수의 열 $e_1, \dots, e_n$으로서 $d$와 $q_1^{e_1} \cdots q_n^{e_n}$이 연관원인 것을 말한다.
   - (i) $d$의 소인수 꼴이 있다.
   - (ii) $n$, $q_j$, $e_j$가 $d$의 소인수 꼴이면
     $$
     D/dD \cong \bigoplus_{j=1}^{n} D/q_j^{e_j}D
     $$
     이다. 오른쪽은 $j$에서의 값이 $D/q_j^{e_j}D$인 열의 직합이다. 또 기약원 $p$와 자연수 $k$에서 $p^k \mid d$인 것은 정확히 $q_j$가 $p$와 연관원이고 $k \le e_j$인 $j$가 있을 때이고, $q_j$가 $p$와 연관원인 $j$는 있으면 하나뿐이다.
   - (iii) (한 기약원의 거듭제곱) 특히 $q$가 기약원이고 $e$가 자연수이면, 기약원 $p$와 자연수 $k$에 대하여 $p^k \mid q^e$인 것은 정확히 $q$가 $p$와 연관원이고 $k \le e$일 때이다. $q$와 $p$가 연관원이 아니면 $p \nmid q^e$이다.
3. (기본 인자 꼴) $M$이 유한생성 $D$-가군이면, $0$ 이상인 정수 $m$, $r$와 기약원의 열 $q_1, \dots, q_m$과 자연수의 열 $e_1, \dots, e_m$으로서, $c_i = q_i^{e_i}$로 둔 열 $c_1, \dots, c_m$에 대하여
   $$
   M \cong \mathcal{Z}(c; r)
   $$
   인 것이 있다. 곧 $M$은 $D/q_1^{e_1}D, \dots, D/q_m^{e_m}D$와 $r$개의 $D$를 차례로 늘어놓은 열의 직합과 동형이다. 여기서 $q_i$들은 서로 연관원이어도 된다. 이런 $c_1, \dots, c_m$을 $M$의 **기본 인자의 열**이라 하고, 그 항 $c_i = q_i^{e_i}$를 $M$의 **기본 인자**(elementary divisor)라 한다.
4. (기본 인자의 셈) (3)의 $m$, $r$, $q_i$, $e_i$에 대하여 $r$는 $M$의 자유 계수이고, 모든 기약원 $p$와 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \le m : q_i \sim p,\ e_i \ge k\}| \\
   &\quad = \beta_{p,k}(M) - r
   \end{aligned}
   $$
   이다. 여기서 $i$는 $1$ 이상인 정수이고 $q_i \sim p$는 $q_i$와 $p$가 연관원이라는 뜻이다. 따라서 $q_i \sim p$이고 $e_i = k$인 $i$의 개수는 $\beta_{p,k}(M) - \beta_{p,k+1}(M)$이고, $M$으로 정해진다. 두 유한생성 $D$-가군이 동형인 것은 정확히 자유 계수가 같고, 각각의 기본 인자의 열에서 모든 기약원 $p$와 자연수 $k$에 대하여 $q_i \sim p$이고 $e_i \ge k$인 $i$의 개수가 같을 때이다.
5. (불변 인자와의 관계) $d_1, \dots, d_s$가 $M$의 불변 인자의 열이면, 모든 기약원 $p$와 자연수 $k$에서
   $$
   \begin{aligned}
   &|\{i \le s : p^k \mid d_i\}| \\
   &\quad = |\{i \le m : q_i \sim p,\ e_i \ge k\}|
   \end{aligned}
   $$
   이다. 각 $d_i$의 소인수 꼴 $n_i$, $q_{i,j}$, $e_{i,j}$를 잡아 $q_{i,j}^{e_{i,j}}$들을 $i$ 순서대로, 같은 $i$ 안에서는 $j$ 순서대로 늘어놓은 열은 $M$의 기본 인자의 열이다.
6. (정수와 다항식) $D = \mathbb{Z}$이면 (3)의 $q_i$를 모두 양의 소수로 잡을 수 있고, $F$가 체이고 $D = F[X]$이면 모두 모닉인 기약 다항식으로 잡을 수 있다.
:::

:::english
Let $D$ be a Euclidean domain with Euclidean function $\nu$. Divisibility $a \mid b$ and $a \nmid b$ are those of (6) of the entry on polynomial rings; associates, irreducible elements and units are those of the entries on divisibility in integral domains and on units and fields; powers and finite products are those of the entry on finite products in a commutative ring. Sums of ideals and principal ideals are those of the entry on ideals. The quotient module $D/aD$ is that of (6) of the entry on quotient modules, isomorphisms and $\cong$ those of the entry on module homomorphisms, and direct sums $\bigoplus$ and $M \oplus M'$ those of the entry on finite direct sums of modules. $\mathcal{Z}(c; r)$ is that of the entry on the structure theorem (invariant factor form), the free rank of a finitely generated module is that of (2) of the entry on torsion-free finitely generated modules, $\beta_{p,k}$ is that of the entry on counting invariants of modules, and sequences of invariant factors are those of (4) of the entry on uniqueness of invariant factors of modules. The number of elements $|\cdot|$ of a finite set is that of the entry on the uniqueness of the number of elements.

1. (Coprime splitting) If $a, b \in D$ and $aD + bD = D$, there is exactly one function $D/abD \to D/aD \oplus D/bD$ sending $x + abD$ to $(x + aD, x + bD)$ for all $x \in D$, and it is an isomorphism. Hence $D/abD \cong D/aD \oplus D/bD$.
2. (Splitting into powers of irreducibles) Let $d \in D$ be nonzero and not a unit. A **prime-power form** of $d$ consists of a natural number $n$, a sequence $q_1, \dots, q_n$ of pairwise non-associate irreducibles ($q_j$ and $q_{j'}$ are not associates for $j \ne j'$), and a sequence $e_1, \dots, e_n$ of natural numbers such that $d$ and $q_1^{e_1} \cdots q_n^{e_n}$ are associates.
   - (i) $d$ has a prime-power form.
   - (ii) If $n$, $q_j$, $e_j$ is a prime-power form of $d$, then
     $$
     D/dD \cong \bigoplus_{j=1}^{n} D/q_j^{e_j}D.
     $$
     The right side is the direct sum of the sequence whose value at $j$ is $D/q_j^{e_j}D$. Moreover, for an irreducible $p$ and a natural number $k$, $p^k \mid d$ precisely when there is $j$ with $q_j$ an associate of $p$ and $k \le e_j$, and a $j$ with $q_j$ an associate of $p$, if it exists, is unique.
   - (iii) (Powers of a single irreducible) In particular, if $q$ is irreducible and $e$ is a natural number, then for an irreducible $p$ and a natural number $k$, $p^k \mid q^e$ precisely when $q$ is an associate of $p$ and $k \le e$. If $q$ and $p$ are not associates, $p \nmid q^e$.
3. (Elementary divisor form) If $M$ is a finitely generated $D$-module, there are integers $m$, $r \ge 0$, a sequence $q_1, \dots, q_m$ of irreducibles and a sequence $e_1, \dots, e_m$ of natural numbers such that, for the sequence $c_1, \dots, c_m$ with $c_i = q_i^{e_i}$,
   $$
   M \cong \mathcal{Z}(c; r);
   $$
   that is, $M$ is isomorphic to the direct sum of the sequence listing $D/q_1^{e_1}D, \dots, D/q_m^{e_m}D$ and $r$ copies of $D$ in order. The $q_i$ may be associates of each other. Such $c_1, \dots, c_m$ is called a **sequence of elementary divisors** of $M$, and its terms $c_i = q_i^{e_i}$ are called **elementary divisors** of $M$.
4. (Counting elementary divisors) For $m$, $r$, $q_i$, $e_i$ as in (3), $r$ is the free rank of $M$, and for every irreducible $p$ and natural number $k$,
   $$
   \begin{aligned}
   &|\{i \le m : q_i \sim p,\ e_i \ge k\}| \\
   &\quad = \beta_{p,k}(M) - r.
   \end{aligned}
   $$
   Here $i$ is an integer $\ge 1$ and $q_i \sim p$ means that $q_i$ and $p$ are associates. Hence the number of $i$ with $q_i \sim p$ and $e_i = k$ is $\beta_{p,k}(M) - \beta_{p,k+1}(M)$ and is determined by $M$. Two finitely generated $D$-modules are isomorphic precisely when they have the same free rank and, in their respective sequences of elementary divisors, the numbers of $i$ with $q_i \sim p$ and $e_i \ge k$ agree for every irreducible $p$ and natural number $k$.
5. (Relation to invariant factors) If $d_1, \dots, d_s$ is a sequence of invariant factors of $M$, then for every irreducible $p$ and natural number $k$,
   $$
   \begin{aligned}
   &|\{i \le s : p^k \mid d_i\}| \\
   &\quad = |\{i \le m : q_i \sim p,\ e_i \ge k\}|.
   \end{aligned}
   $$
   Choosing a prime-power form $n_i$, $q_{i,j}$, $e_{i,j}$ of each $d_i$ and listing the $q_{i,j}^{e_{i,j}}$ in order of $i$, and of $j$ within each $i$, gives a sequence of elementary divisors of $M$.
6. (Integers and polynomials) If $D = \mathbb{Z}$, the $q_i$ of (3) can all be chosen to be positive primes; if $F$ is a field and $D = F[X]$, they can all be chosen to be monic irreducible polynomials.
:::

## 직관

정수에서 $\mathbb{Z}/12\mathbb{Z}$는 "$4$로 나눈 나머지"와 "$3$으로 나눈 나머지"의 쌍으로 완전히 기술됩니다. 중국인의 나머지 정리가 이것을 말하고, 그 가군판이 (1)입니다. 서로소인 두 원소의 곱으로 나눈 나머지는 각각으로 나눈 나머지의 쌍과 같습니다. 이것을 거듭 쓰면 $D/dD$가 $d$에 든 기약원마다 한 성분씩으로 쪼개집니다.

불변 인자 꼴의 성분 $D/d_iD$를 모두 이렇게 쪼개면, 성분이 모두 "기약원의 거듭제곱으로 나눈 몫"인 분해가 나옵니다. 불변 인자 꼴은 성분이 한 줄로 나누어떨어지도록 묶은 것이고, 기본 인자 꼴은 기약원마다 따로 풀어 놓은 것입니다. 기본 인자 꼴에는 순서의 조건이 없어서 같은 가군을 성분의 순서만 바꿔 여러 가지로 쓸 수 있지만, "$p$의 $k$제곱 이상인 성분이 몇 개인가"는 셈 불변량으로 정해집니다.

## 증명

:::proof
**(1)의 증명.** [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $(aD)(bD) = abD$이고, [[comaximal-ideals|서로소인 아이디얼]]의 (2)에 의해 $abD = aD \cap bD$이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (5)의 (ii)에 의해 각 $x$를 $(x + aD, x + bD)$로 보내는 함수 $g : D \to D/aD \oplus D/bD$는 $D$-준동형이다(성분은 표준 사상). $g(x) = 0$인 것은 정확히 $x \in aD$이고 $x \in bD$일 때이므로 $\operatorname{Ker} g = aD \cap bD = abD$이다. 전사: $a\alpha + b\beta = 1$인 $\alpha$, $\beta$를 잡으면 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (1)을 $I = aD$, $J = bD$와 $a\alpha \in I$, $b\beta \in J$에 써서, 모든 $y$, $z \in D$에서 $x = y\,b\beta + z\,a\alpha$가 $x + aD = y + aD$, $x + bD = z + bD$를 만족한다. 몫가군 $D/aD$의 원소는 모두 $y + aD$ 꼴이므로 $g$는 전사이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $D/abD \to D/aD \oplus D/bD$인 동형사상이 있고, 그것은 $x + abD$를 $g(x)$로 보낸다. 그런 함수가 하나뿐인 것은 $D/abD$의 원소가 모두 $x + abD$ 꼴이고 그 값이 정해져 있기 때문이다.

**(2)의 증명.** (iii)을 먼저 보인다. [[counting-invariants-of-modules|가군의 셈 불변량]]의 (8)에 의해, $q$와 $p$가 연관원이면 $p^k = u^kq^k$인 가역원 $u$가 있고, $p^k \mid q^e$인 것은 정확히 $q^k \mid q^e$일 때이며 셈 불변량의 (1)의 (ii)(떼어 내기에서 $q^e = q^e \cdot 1$이고 $q \nmid 1$)에 의해 정확히 $k \le e$일 때이다. $q$와 $p$가 연관원이 아니라 하자. $p \mid q$라면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (5)에 의해 $p$는 가역원이거나 $q$와 연관원이어야 하므로 $p \nmid q$이다. $p^k \mid q^e$라면 $k \ge 1$이므로 $p \mid q^e$이고, [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (4)에 의해 $p$는 소원이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (7)에 의해 $p \mid q$가 되어 어긋난다. 그래서 $p^k \nmid q^e$이다.

(i)을 $\nu(d)$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $d$가 $0$이 아니고 가역원이 아니므로 [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (1)에 의해 기약원 분해를 갖고, 그 첫째 항 $p$는 $d$를 나누는 기약원이다. 셈 불변량의 (1)의 (i)에 의해 $d = p^ed'$이고 $p \nmid d'$인 $e$가 있고, $p \mid d$이므로 같은 (1)의 (ii)에 의해 $e \ge 1$이다. $d'$이 가역원이면 $n = 1$, $q_1 = p$, $e_1 = e$가 소인수 꼴이다. $d'$이 가역원이 아니면 $d' \ne 0$이고, $p^e$는 가역원이 아니므로 [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (1)에 의해 $\nu(d') < \nu(d)$이다. 귀납 가정에 의해 $d'$의 소인수 꼴 $n'$, $q_1, \dots, q_{n'}$, $e_1, \dots, e_{n'}$이 있다. $q_j$가 $p$와 연관원인 $j$가 있다면 $p \mid q_j^{e_j}$이고 $q_j^{e_j}$는 $d'$을 나누므로 $p \mid d'$이 되어 어긋난다. 그래서 $n = n' + 1$, $q_n = p$, $e_n = e$로 늘인 열은 $d$의 소인수 꼴이다.

(ii)를 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $d = w\,q_1^{e_1} \cdots q_n^{e_n}$인 가역원 $w$를 잡고, $n \ge 2$이면 $d'' = q_1^{e_1} \cdots q_{n-1}^{e_{n-1}}$로 둔다($n = 1$이면 $d'' = 1$). 그러면 $d = w\,d''q_n^{e_n}$이다.

$q_n \nmid d''$이다. $n = 1$이면 $q_n$은 가역원이 아니므로 $1$을 나누지 않고, $n \ge 2$이면 $q_n$은 소원([[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (4))이므로 $q_n \mid d''$이면 [[principal-ideal-domain|주 아이디얼 정역]]의 (7)에 의해 어떤 $j < n$에서 $q_n \mid q_j^{e_j}$이고, (iii)에 의해 $q_n$과 $q_j$가 연관원이 되어 어긋난다. 그래서 셈 불변량의 (1)의 (i)을 $q_n$과 $d$에 쓰면, $d = q_n^{e_n}(wd'')$이고 $q_n \nmid wd''$이므로 $d$의 떼어 내기의 지수는 $e_n$이다.

동형: $n = 1$이면 $dD = q_1^{e_1}D$([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2))이므로 $D/dD$와 $D/q_1^{e_1}D$는 같은 몫가군이고, 가군의 유한 직합의 (2)에 의해 길이 $1$인 열의 직합과 동형이다. $n \ge 2$이면 $n - 1$, $q_1, \dots, q_{n-1}$, $e_1, \dots, e_{n-1}$은 $d''$의 소인수 꼴이고, 셈 불변량의 (1)의 (iii)에 의해 $q_n^{e_n}D + d''D = D$이다. $dD = d''q_n^{e_n}D$이므로 (1)과 귀납 가정과 가군의 유한 직합의 (9)의 (i), (6)에 의해
$$
\begin{aligned}
D/dD &\cong D/d''D \oplus D/q_n^{e_n}D \\
&\cong \Bigl(\bigoplus_{j=1}^{n-1} D/q_j^{e_j}D\Bigr) \oplus D/q_n^{e_n}D \\
&\cong \bigoplus_{j=1}^{n} D/q_j^{e_j}D
\end{aligned}
$$
이다.

나누어떨어짐: $p$가 기약원이고 $k$가 자연수라 하자. $p$가 $q_n$과 연관원이면, 셈 불변량의 (8)에 의해 $p^k \mid d$인 것은 정확히 $q_n^k \mid d$일 때이고, 앞의 떼어 내기와 셈 불변량의 (1)의 (ii)에 의해 정확히 $k \le e_n$일 때이다. 이때 $j < n$인 $q_j$는 $p$와 연관원이 아니다(연관원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 동치관계이다). $p$가 $q_n$과 연관원이 아니면 (iii)에 의해 $p \nmid q_n^{e_n}$이고, 셈 불변량의 (1)의 (iii)을 $p$와 $c = q_n^{e_n}$에 쓰면 $p^ku + q_n^{e_n}v = 1$인 $u$, $v$가 있다. $p^k \mid d$이면 $p^k \mid d''q_n^{e_n}$이고 $d'' = p^kud'' + v\,d''q_n^{e_n}$이므로 $p^k \mid d''$이며, 거꾸로 $p^k \mid d''$이면 $p^k \mid d$이다. $n = 1$이면 $p^k \nmid 1$이므로 $p^k \nmid d$이고, $n \ge 2$이면 귀납 가정에 의해 $p^k \mid d''$인 것은 정확히 $q_j \sim p$이고 $k \le e_j$인 $j < n$이 있을 때이다. $q_j$가 $p$와 연관원인 $j$가 둘이면 그 둘이 서로 연관원이 되므로 하나뿐이다.

**(3)의 증명.** 구조 정리(불변 인자 꼴)의 (2)에 의해 $M \cong \mathcal{Z}(d; r)$인 구조 정리의 조건을 만족하는 $d_1, \dots, d_s$와 $r$가 있다. 각 $d_i$는 $0$이 아니고 가역원이 아니므로 (2)의 (i)에 의해 소인수 꼴 $n_i$, $q_{i,1}, \dots, q_{i,n_i}$, $e_{i,1}, \dots, e_{i,n_i}$이 있고, (2)의 (ii)에 의해 $D/d_iD \cong \bigoplus_{j=1}^{n_i} D/q_{i,j}^{e_{i,j}}D$이다. $1 \le l \le s$에 대하여, $d_1, \dots, d_l$의 성분을 차례로 이어 붙인 열 $c^{(l)}$에 대하여 $\mathcal{Z}(d_1, \dots, d_l; 0) \cong \mathcal{Z}(c^{(l)}; 0)$임을 $l$에 대한 수학적 귀납법으로 보인다($l = 0$이면 둘 다 영가군). 가군의 유한 직합의 (9)의 (i)로 마지막 성분을 떼고, (6)으로 성분마다 동형을 쓰고, (9)의 (ii)로 이어 붙이면 된다. $l = s$일 때 같은 방법으로 $D$ 성분 $r$개를 이어 붙이면 $\mathcal{Z}(d; r) \cong \mathcal{Z}(c^{(s)}; r)$이다. 이 열이 (5)의 마지막 문장의 열이기도 하다.

**(4)의 증명.** 기약원의 거듭제곱은 $0$이 아니므로, 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $r$는 $M$의 자유 계수이다. 셈 불변량의 (3), (7)에 의해 $\beta_{p,k}(M) = r + |\{i \le m : p^k \mid q_i^{e_i}\}|$이고, (2)의 (iii)에 의해 $p^k \mid q_i^{e_i}$인 것은 정확히 $q_i \sim p$이고 $e_i \ge k$일 때이다. $e_i = k$인 $i$의 집합은 $e_i \ge k$인 $i$의 집합에서 $e_i \ge k + 1$인 $i$의 집합을 뺀 것이므로, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 그 개수는 $(\beta_{p,k}(M) - r) - (\beta_{p,k+1}(M) - r)$이다.

동형 판정: $M \cong M'$이면 셈 불변량의 (3)과 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 자유 계수와 셈 불변량이 같으므로 개수가 같다. 거꾸로 자유 계수 $r$와 모든 개수가 같다고 하자. 앞 문단에 의해 모든 $p$, $k$에서 $\beta_{p,k}(M) - r = \beta_{p,k}(M') - r$이다. [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (6)의 (iii)에서 (i)에 의해 $M \cong M'$이다.

**(5)의 증명.** 불변 인자의 유일성의 (3)과 셈 불변량의 (7)에 의해 왼쪽은 $\beta_{p,k}(M) - r$이고, (4)에 의해 오른쪽도 그렇다. 마지막 문장은 (3)의 증명이다.

**(6)의 증명.** $D = \mathbb{Z}$이면 정역의 나누어떨어짐과 기약원의 (9)의 (ii), (iii)에 의해 기약원 $q_i$는 $q_i$나 $-q_i$가 소수이고, 그 소수 $q'_i$는 $q_i$와 연관원이다. $F[X]$이면 주 아이디얼 정역의 (3)에 의해 $q_i$와 연관원인 모닉 다항식 $q'_i$가 있고, 연관원인 기약원이다(셈 불변량의 (8)). 어느 경우든 $q'_i = uq_i$이면 $q_i'^{e_i} = u^{e_i}q_i^{e_i}$이므로 $q_i'^{e_i}D = q_i^{e_i}D$이고, $D/q_i'^{e_i}D$와 $D/q_i^{e_i}D$는 같은 몫가군이다. 그래서 $\mathcal{Z}(c'; r) = \mathcal{Z}(c; r)$이다.
:::

## 예시와 반례

:::example[ℤ/360ℤ의 기본 인자]
$360 = 2^3 \cdot 3^2 \cdot 5$입니다. (2)의 증명처럼 $p = 2$를 먼저 떼면 $360 = 2^3 \cdot 45$이고 $2^3\mathbb{Z} + 45\mathbb{Z} = \mathbb{Z}$($45 \cdot 5 - 8 \cdot 28 = 1$)이므로 $\mathbb{Z}/360\mathbb{Z} \cong \mathbb{Z}/45\mathbb{Z} \oplus \mathbb{Z}/8\mathbb{Z}$입니다. 다시 $45 = 3^2 \cdot 5$이고 $9 \cdot (-1) + 5 \cdot 2 = 1$이므로 $\mathbb{Z}/45\mathbb{Z} \cong \mathbb{Z}/5\mathbb{Z} \oplus \mathbb{Z}/9\mathbb{Z}$입니다. 그래서 $\mathbb{Z}/360\mathbb{Z} \cong \mathbb{Z}/5\mathbb{Z} \oplus \mathbb{Z}/9\mathbb{Z} \oplus \mathbb{Z}/8\mathbb{Z}$이고 기본 인자는 $5, 9, 8$입니다.

(4)로 확인하면 $\beta_{2,k}(\mathbb{Z}/360\mathbb{Z})$는 $k = 1, 2, 3$에서 $1$, $k = 4$에서 $0$이므로 $2$와 연관원이고 지수가 $3$인 기본 인자가 하나, 지수가 $1$이나 $2$인 것은 없습니다. $3$과 $5$에 대해서도 같은 방법으로 지수 $2$인 것 하나, 지수 $1$인 것 하나가 나옵니다.
:::

:::counterexample[서로소가 아닌 2와 2에서는 ℤ/4ℤ가 ℤ/2ℤ ⊕ ℤ/2ℤ로 쪼개지지 않는다]
(1)에서 $aD + bD = D$라는 가정은 빠질 수 없습니다. $a = b = 2$이면 $2\mathbb{Z} + 2\mathbb{Z} = 2\mathbb{Z} \ne \mathbb{Z}$이고, $\mathbb{Z}/4\mathbb{Z}$와 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 반례처럼 $\beta_{2,1}$이 $1$과 $2$로 달라 동형이 아닙니다. 그래서 기약원의 거듭제곱 $D/q^eD$는 더 쪼개지지 않는 성분으로 남습니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ/6ℤ ⊕ ℤ/12ℤ의 기본 인자는 무엇인가?]
$6 = 2 \cdot 3$, $12 = 2^2 \cdot 3$이고 (1)에 의해 $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$, $\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$입니다. 그래서 기본 인자는 $3, 2, 3, 4$이고, (6)의 정규화로 소수는 양수로 잡았습니다. (5)에 맞게 열 $6, 12$는 이 가군의 불변 인자의 열이고, $2$가 나누는 불변 인자 둘, $4$가 나누는 것 하나는 지수 $1$ 이상인 $2$의 기본 인자 둘($2$, $4$), 지수 $2$ 이상인 것 하나($4$)와 맞습니다.
:::

:::check[영가군의 기본 인자의 열은 무엇인가?]
빈 열입니다. 영가군은 $m = r = 0$인 $\mathcal{Z}(c; 0)$이고, (4)에 의해 모든 $p$, $k$에서 기본 인자의 개수는 $\beta_{p,k} - 0 = 0$입니다.
:::
