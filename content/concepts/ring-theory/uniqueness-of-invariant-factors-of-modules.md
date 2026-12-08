---
title: 가군의 불변 인자의 유일성
title_en: Uniqueness of the Invariant Factors of a Module
aliases: [불변 인자의 유일성, 가군의 불변 인자, 불변 인자의 열, 연관원 판정, 유한생성 가군의 동형 판정, 가군의 소거, uniqueness of invariant factors of modules, invariant factors of a module, cancellation for finitely generated modules]
kind: theorem
field: ring-theory
msc: ["13C05", "13F10"]
level: undergrad
summary: 유클리드 정역 D 위의 유한생성 가군을 구조 정리의 꼴 𝒵(d; r) 로 두 가지로 나타내면, D 의 개수 r 과 길이 s 가 같고 d_i 들은 차례로 연관원이다. 증명은 셈 불변량으로 각 기약원의 거듭제곱 p^k 가 나누는 d_i 의 개수를 읽고, d_1 | ⋯ | d_s 이므로 그런 i 가 끝 구간을 이룬다는 것과, 모든 p^k 에 대해 나누어떨어짐이 같은 두 원소는 연관원이라는 판정을 쓴다. 이렇게 정해지는 d_1, …, d_s 를 가군의 불변 인자라 하고, ℤ 에서는 2 이상의 정수로, F[X] 에서는 모닉 다항식으로 하나로 정한다. 두 유한생성 가군은 자유 계수와 불변 인자가 같을 때에만 동형이고, M ⊕ N ≅ M ⊕ N′ 이면 N ≅ N′ 이다.
requires: [set, subset, finite-set, number-of-elements-is-unique, mathematical-induction, strong-induction, well-ordering-principle, function, ring, integral-domain, field, ideal, polynomial-ring, divisibility-in-integral-domains, principal-ideal-domain, euclidean-domain, proper-divisor-has-smaller-value, euclidean-domain-is-a-ufd, factorization-into-irreducibles, ring-examples, module, generated-submodule, module-homomorphism, quotient-module, direct-sum-of-modules, rank-of-free-module-over-a-domain, torsion-submodule, structure-theorem-invariant-factor-form, torsion-free-finitely-generated-module-is-free, counting-invariants-of-modules]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Invariant Factors 소절: 'Classification of Finitely Generated Modules over a PID using Invariant Factors'(thm-ftfgmopidiff), source/main.ptx:17383–17414; 'Invariant Factors'(def-invariant-factors), 17416–17427; Elementary Divisors 소절: 'Sunzi's Remainder Theorem (Rings)'(thm-sunzis-remainder-theorem-rings), 17527–17561. Canonical Forms 장, Rational Canonical Form 절: 'Rational Canonical Form'(thm-rcf)의 증명, 17875–17893. Group Products 장, Finitely Generated Abelian Groups 절: 'Fundamental Theorem of Finitely Generated Abelian Groups (FTFGAG)'(thm-ftfgag), 9751–9819"
    checked: original
    note: "출처의 분류 정리는 'Moreover r and k are uniquely determined by M, and the d_i are unique up to associates' 라고 진술한다(17392). 증명은 'Moreover, k is unique and the d_i are uniquely determined up to associates (ie, up to multiplication by units) by A, hence by B' 라고만 말해(17400) 하나의 제시 행렬 A 에서 정해진다는 것만 주장하고, 같은 가군의 서로 다른 두 제시나 두 분해를 잇지 않는다. 이 항목의 (3)은 이 유일성을 셈 불변량 β_{p,k} 와 자유 계수로 증명한다. 출처 'Invariant Factors' 는 이 꼴의 동형이 있을 때 d_1, …, d_k 를 M 의 'invariant factors' 라 부르고(17422), 이 항목의 (4)가 같은 이름을 둔다. 출처의 정의는 d_i 를 연관원까지만 정해지는 것으로 다루고, 이 항목의 (5)는 ℤ 와 F[X] 에서 하나를 고르는 정규화를 둔다. 군의 장의 FTFGAG 는 D = ℤ 인 경우를 n_i ≥ 2 인 정수로 적고 n_1, …, n_t 가 G 로 정해진다고 증명 없이 진술하며(9782, 9788), 유리 표준형 정리의 증명은 F[x]-가군의 불변 인자를 'unique list of monic, non-constant polynomials' 로 적는다(17879). FTFGAG 는 열을 n_{i+1} | n_i 로 큰 것부터 적고(9782) 가군의 분류 정리는 d_1 | d_2 로 작은 것부터 적는다(17388). 반례 '나눗셈 조건이 없으면 열 4, 2와 2, 4가 같은 가군을 준다' 는 이 차례가 열을 정하는 데 들어간다는 것을 보인다. 확인 질문 'ℤ-가군 ℤ/6ℤ와 ℤ/2ℤ ⊕ ℤ/3ℤ가 동형이라는 것을 (6)의 (iii)으로 확인할 수 있는가?' 의 동형은 출처 'Sunzi's Remainder Theorem (Rings)' 의 UFD 경우(17534–17535)를 R = ℤ, x = 2, y = 3 에 쓴 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. 나누어떨어짐 $a \mid b$는 [[polynomial-ring|다항식환]]의 (6)의 것이고, 연관원, 기약원, 가역원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]과 [[field|가역원과 체]]의 것이다. 유한생성 $D$-가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 동형과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것, 직합 $M \oplus N$은 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $\mathcal{Z}(d; r)$과 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것, 유한생성 가군의 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, $\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이다. 유한집합의 원소의 개수 $|\cdot|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다.

1. (연관원 판정) $a$, $b$가 $0$이 아닌 $D$의 원소이고, $D$의 모든 기약원 $p$와 모든 자연수 $e$에서 "$p^e \mid a$인 것은 정확히 $p^e \mid b$일 때"라고 하자. 그러면 $a$와 $b$는 연관원이다.
2. (끝 구간) $s \ge 0$이고 $d_1, \dots, d_s$가 $1 \le i < s$에서 $d_i \mid d_{i+1}$인 $D$의 원소의 열이며 $c \in D$라 하자. $t = |\{i \in \{1, \dots, s\} : c \mid d_i\}|$로 두면, $1 \le i \le s$인 $i$에 대하여 $c \mid d_i$인 것은 정확히 $i \ge s - t + 1$일 때이다.
3. (유일성) $M$이 유한생성 $D$-가군이고, $d_1, \dots, d_s$와 $r$, $d'_1, \dots, d'_{s'}$과 $r'$이 둘 다 구조 정리의 조건을 만족하며 $M \cong \mathcal{Z}(d; r)$, $M \cong \mathcal{Z}(d'; r')$이라 하자. 그러면 $r = r'$이고 $s = s'$이며, $1 \le i \le s$인 모든 $i$에서 $d_i$와 $d'_i$는 연관원이다. $r$는 $M$의 자유 계수이다.
4. (불변 인자) $M$이 유한생성 $D$-가군이라 하자. 구조 정리의 조건을 만족하는 열 $d_1, \dots, d_s$로서 어떤 $r \ge 0$에서 $M \cong \mathcal{Z}(d; r)$인 것을 $M$의 **불변 인자의 열**이라 하고, 그 항 $d_i$를 $M$의 **불변 인자**(invariant factor)라 한다. 구조 정리의 (2)에 의해 불변 인자의 열이 있고, (3)에 의해 그 길이 $s$는 $M$으로 정해지며 $i$번째 항은 연관원을 빼면 $M$으로 정해진다. 거꾸로 $d_1, \dots, d_s$가 $M$의 불변 인자의 열이고, 모든 $i$에서 $d''_i$가 $d_i$와 연관원이면 $d''_1, \dots, d''_s$도 $M$의 불변 인자의 열이다.
5. (정규화) $D = \mathbb{Z}$이면, 유한생성 $\mathbb{Z}$-가군의 불변 인자의 열로서 모든 항이 $2$ 이상인 정수인 것이 정확히 하나 있다. $F$가 체이고 $D = F[X]$이면, 유한생성 $F[X]$-가군의 불변 인자의 열로서 모든 항이 모닉 다항식인 것이 정확히 하나 있다.
6. (동형 판정) $M$, $M'$이 유한생성 $D$-가군이고 $d_1, \dots, d_s$와 $d'_1, \dots, d'_{s'}$이 각각 $M$과 $M'$의 불변 인자의 열이라 하자. 다음 셋은 서로 동치이다.
   - (i) $M \cong M'$이다.
   - (ii) $M$과 $M'$의 자유 계수가 같고, $s = s'$이며, 모든 $i$에서 $d_i$와 $d'_i$가 연관원이다.
   - (iii) $M$과 $M'$의 자유 계수가 같고, $D$의 모든 기약원 $p$와 모든 자연수 $k$에서 $\beta_{p,k}(M) = \beta_{p,k}(M')$이다.
7. (소거) $M$, $N$, $N'$이 유한생성 $D$-가군이고 $M \oplus N \cong M \oplus N'$이면 $N \cong N'$이다.
:::

:::english
Let $D$ be a Euclidean domain with Euclidean function $\nu$. Divisibility $a \mid b$ is that of (6) of the entry on polynomial rings, and associates, irreducible elements and units are those of the entries on divisibility in integral domains and on units and fields. Finitely generated $D$-modules are as in the entry on generated submodules, isomorphisms and $\cong$ as in the entry on module homomorphisms, and direct sums $M \oplus N$ as in the entry on finite direct sums of modules. $\mathcal{Z}(d; r)$ and the structure-theorem condition are those of the entry on the structure theorem (invariant factor form), the free rank of a finitely generated module is that of (2) of the entry on torsion-free finitely generated modules, and $\beta_{p,k}$ is that of the entry on counting invariants of modules. The number of elements $|\cdot|$ of a finite set is that of the entry on the uniqueness of the number of elements.

1. (Associate criterion) Let $a$, $b$ be nonzero elements of $D$ such that for every irreducible $p$ of $D$ and every natural number $e$, $p^e \mid a$ precisely when $p^e \mid b$. Then $a$ and $b$ are associates.
2. (End interval) Let $s \ge 0$, let $d_1, \dots, d_s$ be a sequence of elements of $D$ with $d_i \mid d_{i+1}$ for $1 \le i < s$, and let $c \in D$. Putting $t = |\{i \in \{1, \dots, s\} : c \mid d_i\}|$, for $1 \le i \le s$ we have $c \mid d_i$ precisely when $i \ge s - t + 1$.
3. (Uniqueness) Let $M$ be a finitely generated $D$-module, and suppose $d_1, \dots, d_s$ with $r$ and $d'_1, \dots, d'_{s'}$ with $r'$ both satisfy the structure-theorem condition and $M \cong \mathcal{Z}(d; r)$, $M \cong \mathcal{Z}(d'; r')$. Then $r = r'$, $s = s'$, and $d_i$ and $d'_i$ are associates for every $1 \le i \le s$. Moreover $r$ is the free rank of $M$.
4. (Invariant factors) Let $M$ be a finitely generated $D$-module. A sequence $d_1, \dots, d_s$ satisfying the structure-theorem condition with $M \cong \mathcal{Z}(d; r)$ for some $r \ge 0$ is called a **sequence of invariant factors** of $M$, and its terms $d_i$ are called **invariant factors** of $M$. By (2) of the structure theorem a sequence of invariant factors exists, and by (3) its length $s$ is determined by $M$ and its $i$-th term is determined by $M$ up to associates. Conversely, if $d_1, \dots, d_s$ is a sequence of invariant factors of $M$ and $d''_i$ is an associate of $d_i$ for every $i$, then $d''_1, \dots, d''_s$ is also a sequence of invariant factors of $M$.
5. (Normalization) If $D = \mathbb{Z}$, a finitely generated $\mathbb{Z}$-module has exactly one sequence of invariant factors all of whose terms are integers $\ge 2$. If $F$ is a field and $D = F[X]$, a finitely generated $F[X]$-module has exactly one sequence of invariant factors all of whose terms are monic polynomials.
6. (Isomorphism criterion) Let $M$, $M'$ be finitely generated $D$-modules with sequences of invariant factors $d_1, \dots, d_s$ and $d'_1, \dots, d'_{s'}$ respectively. The following three are equivalent.
   - (i) $M \cong M'$.
   - (ii) $M$ and $M'$ have the same free rank, $s = s'$, and $d_i$ and $d'_i$ are associates for every $i$.
   - (iii) $M$ and $M'$ have the same free rank, and $\beta_{p,k}(M) = \beta_{p,k}(M')$ for every irreducible $p$ of $D$ and every natural number $k$.
7. (Cancellation) If $M$, $N$, $N'$ are finitely generated $D$-modules and $M \oplus N \cong M \oplus N'$, then $N \cong N'$.
:::

## 직관

구조 정리는 분해가 있다는 것만 말하므로, 같은 가군을 두 사람이 다른 제시 행렬에서 출발해 분해하면 다른 결과가 나오지 않을까 걱정할 수 있습니다. 이 항목은 그런 일이 없음을 보입니다. 가군만으로 정해지는 수, 곧 자유 계수와 셈 불변량 $\beta_{p,k}$를 분해에서 계산하면 "$D$의 개수"와 "$p^k$가 나누는 $d_i$의 개수"가 나옵니다. 두 분해에서 이 개수가 모두 같아야 합니다.

나누는 개수만 알면 $d_i$ 자체가 정해지는 것은 $d_1 \mid d_2 \mid \cdots \mid d_s$라는 조건 덕분입니다. $p^k$가 $d_i$를 나누면 뒤의 $d_{i+1}, \dots, d_s$도 모두 나누므로, $p^k$가 나누는 항은 늘 끝에서부터 몇 개입니다. 그래서 개수를 알면 어느 $d_i$를 나누는지까지 알게 되고, 모든 $p^k$에 대해 나누어떨어짐이 같은 두 원소는 기약원 분해가 같으므로 연관원입니다. 조건이 없으면 이 읽기가 깨집니다. 예를 들어 열 $4, 2$와 $2, 4$는 같은 가군을 주지만 항이 차례로 연관원이 아닙니다.

## 증명

:::proof
**(1)의 증명.** $n \ge \nu(1)$인 정수 $n$에 대하여 $S_n$을 "$\nu(a) \le n$인 $0$이 아닌 모든 $a$와 $0$이 아닌 모든 $b$에서, (1)의 가정이 성립하면 $a$와 $b$는 연관원"이라는 명제로 두고 [[strong-induction|강한 귀납법]]으로 보인다. 기초 단계와 귀납 단계를 함께 다루려고, $S_{\nu(1)}, \dots, S_{n-1}$을 가정하고(n = ν(1)이면 가정이 없다) $\nu(a) = n$인 $a$에서 보이면 된다.

$a$가 가역원인 경우: $b$가 가역원이 아니라 하자. $b$는 $0$이 아니고 가역원이 아니므로 [[euclidean-domain-is-a-ufd|유클리드 정역은 유일 인수분해 정역이다]]의 (1)에 의해 기약원 분해 $b = p_1 \cdots p_m$($m \ge 1$)을 갖고, $p = p_1$은 $p \mid b$인 기약원이다. 가정에 의해 $p \mid a$이고, $a \mid 1$이므로 $p \mid 1$이 되어 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (3)에 의해 $p$는 가역원이다. 이것은 기약원이 가역원이 아니라는 것과 어긋난다. 그래서 $b$도 가역원이고, 같은 (3)에 의해 $a$와 $b$는 둘 다 $1$과 연관원이므로 같은 항목의 (2)에 의해 서로 연관원이다.

$a$가 가역원이 아닌 경우: 앞 문단처럼 $p \mid a$인 기약원 $p$가 있고, 가정에 의해 $p \mid b$이다. $a = pa'$, $b = pb'$으로 쓰면 $a'$, $b'$은 $0$이 아니다. $q$가 기약원이고 $e$가 자연수일 때 다음을 보이자: $q^e \mid a'$인 것은 정확히 $q^e \mid b'$일 때이다.

- $q$와 $p$가 연관원이면 $p = uq$인 가역원 $u$가 있고, $a = uqa'$이다. $q^e \mid a'$이면 $q^{e+1} \mid a$이고, 거꾸로 $a = q^{e+1}c$이면 정역의 소거로 $ua' = q^ec$, 곧 $a' = q^e(u^{-1}c)$이다. 그래서 $q^e \mid a'$인 것은 정확히 $q^{e+1} \mid a$일 때이고, $b'$에 대해서도 같다. 가정에 의해 $q^{e+1} \mid a$인 것은 정확히 $q^{e+1} \mid b$일 때이다.
- $q$와 $p$가 연관원이 아니면 $q \nmid p$이다. $q \mid p$라면 같은 항목의 (5)에 의해 $q$는 가역원이거나 $p$와 연관원이어야 하기 때문이다. [[counting-invariants-of-modules|가군의 셈 불변량]]의 (1)의 (iii)을 기약원 $q$와 $c = p$에 쓰면 $q^eu + pv = 1$인 $u$, $v$가 있다. $q^e \mid a$이면 $a' = q^eua' + v(pa') = q^eua' + va$이므로 $q^e \mid a'$이다. 거꾸로 $q^e \mid a'$이면 $q^e \mid pa' = a$이다. 그래서 $q^e \mid a'$인 것은 정확히 $q^e \mid a$일 때이고, $b'$에 대해서도 같다.

따라서 $a'$, $b'$도 (1)의 가정을 만족한다. $p$는 가역원이 아니므로 [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (1)에 의해 $\nu(a') < \nu(pa') = n$이고, 귀납 가정 $S_{\nu(a')}$에 의해 $a'$과 $b'$은 연관원이다. $a' = wb'$인 가역원 $w$가 있으므로 $a = pa' = w(pb') = wb$이고, $a$와 $b$는 연관원이다.

**(2)의 증명.** $A = \{i \in \{1, \dots, s\} : c \mid d_i\}$로 두자. 먼저 $i \in A$이고 $i \le i' \le s$이면 $i' \in A$이다. $i'$에 대한 시작점이 $i$인 [[mathematical-induction|수학적 귀납법]]으로, $c \mid d_{i'}$이고 $i' + 1 \le s$이면 $d_{i'} \mid d_{i'+1}$이므로 나누어떨어짐의 추이성에 의해 $c \mid d_{i'+1}$이기 때문이다. $A = \emptyset$이면 $t = 0$이고 $i \ge s + 1$인 $i \le s$는 없으므로 성립한다. $A \ne \emptyset$이면 [[well-ordering-principle|정렬 원리]]의 (3)에 의해 $A$의 최소 원소 $j$가 있고, 앞 문장에 의해 $A = \{j, j + 1, \dots, s\}$이다. 각 $i$를 $i - j + 1$로 보내는 함수는 이 집합에서 $\{1, \dots, s - j + 1\}$로의 전단사이므로 $t = s - j + 1$, 곧 $j = s - t + 1$이다.

**(3)의 증명.** 구조 정리의 조건을 만족하는 열은 항이 모두 $0$이 아니므로, 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $r$와 $r'$은 둘 다 $M$의 자유 계수이고 $r = r'$이다.

$p$가 기약원이고 $k$가 자연수이면 가군의 셈 불변량의 (3)과 (7)에 의해
$$
\begin{aligned}
&r + |\{i \le s : p^k \mid d_i\}| \\
&\quad = \beta_{p,k}(M) \\
&\quad = r' + |\{i \le s' : p^k \mid d'_i\}|
\end{aligned}
$$
이다($i$는 $1$ 이상인 정수). $r = r'$이므로 두 집합의 원소의 개수가 같다. 이 개수를 $t_{p,k}$라 하자.

$s = s'$을 보이자. $s \ge 1$이라 하자. $d_1$은 $0$이 아니고 가역원이 아니므로 (1)의 증명처럼 $p \mid d_1$인 기약원 $p$가 있고, (2)의 증명의 첫 문장에 의해 $p$는 모든 $d_i$를 나누므로 $t_{p,1} = s$이다. 한편 $t_{p,1}$은 $\{1, \dots, s'\}$의 부분집합의 원소의 개수이므로 $t_{p,1} \le s'$이다. 그래서 $s \le s'$이다. 같은 논법을 바꿔 쓰면 $s' \ge 1$일 때 $s' \le s$이다. $s = 0$이고 $s' \ge 1$이면 $s' \le s = 0$이 되어 어긋나고, $s' = 0$이고 $s \ge 1$이어도 같다. 따라서 $s = s'$이다.

$1 \le i \le s$이고 $p$가 기약원, $e$가 자연수이면, (2)에 의해 $p^e \mid d_i$인 것은 정확히 $i \ge s - t_{p,e} + 1$일 때이고, 같은 이유로 $p^e \mid d'_i$인 것도 정확히 $i \ge s - t_{p,e} + 1$일 때이다. 그래서 $d_i$와 $d'_i$는 (1)의 가정을 만족하고 연관원이다.

**(4)의 증명.** 존재와 결정은 구조 정리의 (2)와 이 항목의 (3)이다. $d''_i$가 $d_i$와 연관원이면 정역의 나누어떨어짐과 기약원의 (2)에 의해 $d''_iD = d_iD$이므로 $D/d''_iD$와 $D/d_iD$는 같은 몫가군이고, 따라서 $\mathcal{Z}(d''; r)$과 $\mathcal{Z}(d; r)$은 같은 가군이다. $d''_i$는 $0$이 아니고($d''_i = 0$이면 $d_i = 0$) 가역원이 아니며($d''_i$가 가역원이면 $d_i = u^{-1}d''_i$도 가역원), $d''_i \mid d_i \mid d_{i+1} \mid d''_{i+1}$이므로 $d''_i \mid d''_{i+1}$이다. 그래서 $d''$는 구조 정리의 조건을 만족하고 $M \cong \mathcal{Z}(d''; r)$이다.

**(5)의 증명.** $D = \mathbb{Z}$이면 구조 정리의 (7)에 의해 모든 항이 $2$ 이상인 불변 인자의 열이 있다. 두 열 $d$, $d'$이 모두 그런 열이면 (3)에 의해 길이가 같고 $d_i$와 $d'_i$는 연관원이며, 정역의 나누어떨어짐과 기약원의 (9)의 (ii)에 의해 $d_i = d'_i$이거나 $d_i = -d'_i$이다. 둘 다 양수이므로 $d_i = d'_i$이다. $D = F[X]$이면 구조 정리의 (7)에 의해 모든 항이 모닉인 불변 인자의 열이 있고, 두 열의 $i$번째 항은 서로 연관원인 모닉 다항식이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (3)에 의해 같다.

**(6)의 증명.** $r$, $r'$을 각각 $M$, $M'$의 자유 계수라 하자. (3)에 의해 $M \cong \mathcal{Z}(d; r)$, $M' \cong \mathcal{Z}(d'; r')$이다.

(i)에서 (ii): $M \cong M'$이면 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $r = r'$이고, $M' \cong M \cong \mathcal{Z}(d; r)$이므로 $d$는 $M'$의 불변 인자의 열이기도 하다. (3)에 의해 $s = s'$이고 $d_i$와 $d'_i$는 연관원이다.

(ii)에서 (i): (4)의 증명처럼 $\mathcal{Z}(d'; r') = \mathcal{Z}(d; r)$이므로 [[module-homomorphism|가군 준동형]]의 (4)의 (iii)에 의해 $M \cong M'$이다.

(i)에서 (iii): 가군의 셈 불변량의 (3)이다.

(iii)에서 (ii): 셈 불변량의 (7)에 의해 모든 $p$, $k$에서 $r + |\{i \le s : p^k \mid d_i\}| = r' + |\{i \le s' : p^k \mid d'_i\}|$이고 $r = r'$이다. 이것은 (3)의 증명에서 쓴 것과 같은 등식이므로, (3)의 증명의 나머지를 그대로 따라가면 $s = s'$이고 $d_i$와 $d'_i$는 연관원이다.

**(7)의 증명.** 꼬임 없는 유한생성 가군은 자유의 (6)에 의해 $M \oplus N$의 자유 계수는 $M$과 $N$의 자유 계수의 합이고, $M \oplus N'$도 같다. 두 가군은 동형이므로 같은 항목의 (2)에 의해 자유 계수가 같고, 따라서 $N$과 $N'$의 자유 계수가 같다. 가군의 셈 불변량의 (3), (4)에 의해 모든 $p$, $k$에서 $\beta_{p,k}(M) + \beta_{p,k}(N) = \beta_{p,k}(M) + \beta_{p,k}(N')$이므로 $\beta_{p,k}(N) = \beta_{p,k}(N')$이다. 구조 정리의 (2)와 (4)에 의해 $N$, $N'$에는 불변 인자의 열이 있으므로, (6)의 (iii)에서 (i)에 의해 $N \cong N'$이다.
:::

## 예시와 반례

:::example[ℤ/2ℤ ⊕ ℤ/4ℤ ⊕ ℤ의 불변 인자를 셈 불변량으로 읽기]
$\mathbb{Z}$-가군 $M = \mathcal{Z}(2, 4; 1) = \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}$의 불변 인자를 셈 불변량으로 다시 읽어 봅시다. 자유 계수는 $1$입니다. (7)과 셈 불변량의 (7)에 의해 $\beta_{2,1}(M) = 1 + 2 = 3$, $\beta_{2,2}(M) = 1 + 1 = 2$, $\beta_{2,3}(M) = 1 + 0 = 1$이고, 홀수인 소수 $p$에서는 $\beta_{p,k}(M) = 1$입니다. 그래서 $t_{2,1} = 2$, $t_{2,2} = 1$, $t_{2,3} = 0$, $t_{p,k} = 0$이고, (2)에 의해 $2$는 $d_1$, $d_2$를 나누고 $4$는 $d_2$만 나누며 $8$과 홀수인 소수는 아무것도 나누지 않습니다. (1)에 의해 $d_1$은 $2$와, $d_2$는 $4$와 연관원입니다.

같은 가군을 첫 두 성분의 순서를 바꾼 $\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}$로 적어도, 셈 불변량은 직합의 성분마다 더한 것이라 같으므로 같은 결론이 나옵니다. 정규화한 불변 인자의 열은 $2, 4$입니다.
:::

:::counterexample[나눗셈 조건이 없으면 열 4, 2와 2, 4가 같은 가군을 준다]
$\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$와 $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/4\mathbb{Z}$는 [[direct-sum-of-modules|가군의 유한 직합]]의 (10)에 의해 동형입니다. 두 열 $4, 2$와 $2, 4$는 첫 항이 서로 연관원이 아니므로, (3)은 구조 정리의 조건이 없는 열에서는 성립하지 않습니다. 같은 이유로 $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}$에서 열 $6$과 $2, 3$은 길이부터 다릅니다. 열 $2, 3$은 $2 \nmid 3$이라 구조 정리의 조건을 만족하지 않고, 조건을 만족하는 열 $6$이 $\mathbb{Z}/6\mathbb{Z}$의 불변 인자의 열입니다.
:::

## 확인 질문

:::check[ℤ-가군 ℤ/6ℤ와 ℤ/2ℤ ⊕ ℤ/3ℤ가 동형이라는 것을 (6)의 (iii)으로 확인할 수 있는가?]
네. 두 가군 모두 자유 계수가 $0$입니다. 셈 불변량의 (6), (7)에 의해 둘 다 $\beta_{2,1} = \beta_{3,1} = 1$이고 그 밖의 $\beta_{p,k}$는 $0$입니다. (6)의 (iii)에서 (i)에 의해 두 가군은 동형이고, (5)의 정규화한 불변 인자의 열은 둘 다 $6$ 하나입니다.
:::

:::check[영가군의 불변 인자의 열은 무엇인가?]
빈 열입니다. 영가군은 $\mathcal{Z}(\,; 0)$, 곧 $s = r = 0$인 꼴이고 빈 열은 구조 정리의 조건을 만족합니다. (3)에 의해 다른 불변 인자의 열도 길이가 $0$이어야 하므로, 영가군의 불변 인자의 열은 빈 열 하나뿐입니다.
:::
