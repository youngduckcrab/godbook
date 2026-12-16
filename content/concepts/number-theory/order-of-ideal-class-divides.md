---
title: 아이디얼 류의 위수
title_en: Order of an Ideal Class
aliases: [류의 위수, 아이디얼의 거듭제곱이 주 아이디얼, order of an ideal class, power of an ideal is principal]
kind: theorem
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 {0} 이 아닌 아이디얼 I 에 대하여, 류 [I] 의 위수는 류수 |Cl_d| 를 나누고, I^k 가 주 아이디얼인 것은 정확히 그 위수가 k 를 나눌 때이다. 특히 I^{|Cl_d|} 는 늘 주 아이디얼이고, k 가 류수와 서로소이며 I^k 가 주 아이디얼이면 I 도 주 아이디얼이다.
requires: [greatest-common-divisor, common-divisor-divides-gcd, group, power-in-a-group, order-of-an-element, order-divides-group-order, ideal, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, norm-of-an-ideal-in-quadratic-ring, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, splitting-of-primes, primes-of-form-norm, non-unique-factorization-z-sqrt-minus-5, ideal-class-relation, ideal-class-group, finiteness-of-class-group]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The factoring algorithm 절, example alg-NT/dedekind.tex:404–417, :451–462; Minkowski bound and class groups 장, Computation of class numbers 절, proposition alg-NT/classgrp.tex:773–819; 문제 절, problem :1176–1194, problem :1196–1208"
    checked: original
    note: "1196–1208행의 문제는 영이 아닌 소 아이디얼 𝔭 마다 그 아이디얼에만 드는 원소를 찾으라는 것이고, 힌트와 풀이는 𝔭ⁿ 이 주 아이디얼인 양의 정수 n 을 잡으라고 하며 예로 n = |Cl_K| 를 든다. 이 항목의 (2)는 그 사실을 이차 수체에서 모든 {0} 이 아닌 아이디얼에 대해 진술한 것이다. 773–819행의 proposition 의 증명은 ℚ(√−17) 에서 𝔭² = (2) 이고 𝔭 가 주 아이디얼이 아니므로 [𝔭] 의 위수가 2 라 하고, 라그랑주 정리로 류군의 위수가 2 이거나 4 라고 적는다. 이 항목의 (1)과 같은 생각이다. 1176–1194행의 문제(Korea 2014)의 풀이는 ℚ(√−5) 의 류군의 위수가 2 이므로 𝔭₁², 𝔭₂² 가 주 아이디얼이라고 적는다. dedekind.tex 404–417행과 451–462행은 ℤ[√−5] 에서 (2) = 𝔭² 이고 𝔭 가 주 아이디얼이 아니라고 보인다. 예시 'd = −5 에서 위수가 2 인 류'는 같은 대상에서 위수가 2 임을 보인 것이다."
  - ref: stein-algebraic-number-theory
    loc: "7.1절, Example 7.1.4, p.78–79; 7.3절, Example 7.3.4, p.85; 12.1절, Theorem 12.1.1 의 증명의 개요, p.128–129"
    checked: original
    note: "Example 7.1.4 는 ℚ(√10) 에서 (2, √10) 이 주 아이디얼이 아니고 그 제곱이 주 아이디얼 2O_K 이므로 위수가 2 이고 2 | #C_K 라고 적는다. 이 항목의 (1)과 같은 생각이다. Example 7.3.4 는 ℚ(√−6) 에서 𝔭₂ = (2, √−6) 가 𝔭₂² = 2O_K 이고 a² + 6b² = 2 의 해가 없어 주 아이디얼이 아니므로 위수가 2 라고 적는다. 반례 'd = −6 에서 제곱은 주 아이디얼이지만 자신은 아닌 아이디얼'은 같은 대상이다. Theorem 12.1.1 의 증명의 개요는 h 를 류수라 하고 각 소 아이디얼 p_i 에 대하여 p_i^h = (α_i) 인 α_i 가 있다고 적는다. 이 항목의 (2)와 같은 사실이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 열다섯 d 의 어림과 증인 원소를 다시 따졌다"
updated: 2026-12-16
---

:::statement
정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 아이디얼과 주 아이디얼은 [[ideal|아이디얼]]의 것이며, 아이디얼의 거듭제곱 $I^k$는 [[product-of-finitely-many-ideals|아이디얼의 유한 곱]]의 것이다. $\mathcal{I}_d$는 [[ideal-class-relation|아이디얼의 동치]]의 것, $\operatorname{Cl}_d$와 류 $[I]$는 [[ideal-class-group|아이디얼 류군]]의 것이고, 류수 $|\operatorname{Cl}_d|$는 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 것이다. 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이고, $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, $I \in \mathcal{I}_d$이다.

다음이 성립한다.

1. (위수와 주 아이디얼) $\operatorname{Cl}_d$에서 $[I]$의 위수는 유한하고 $\operatorname{ord}([I]) \mid |\operatorname{Cl}_d|$이다. $0$ 이상인 정수 $k$에 대하여 $I^k$가 주 아이디얼인 것은 정확히 $\operatorname{ord}([I]) \mid k$일 때이다.
2. (류수 제곱) $I^{|\operatorname{Cl}_d|}$는 주 아이디얼이다.
3. (가장 작은 지수) $\operatorname{ord}([I])$는 $I^n$이 주 아이디얼인 자연수 $n$ 가운데 가장 작은 것이다.
4. (최대공약수 지수) $k$, $m$이 둘 다 $0$은 아닌 $0$ 이상인 정수이고 $I^k$와 $I^m$이 주 아이디얼이면 $I^{\gcd(k, m)}$도 주 아이디얼이다. 특히 $k$가 $0$ 이상인 정수이고 $\gcd(k, |\operatorname{Cl}_d|) = 1$이며 $I^k$가 주 아이디얼이면 $I$는 주 아이디얼이다.
:::

:::english
The ring of integers $\mathcal{O}_d$ is as in the entry on the ring of integers of a quadratic field, ideals and principal ideals are as in the entry on ideals, and the power $I^k$ of an ideal is as in the entry on finite products of ideals. $\mathcal{I}_d$ is as in the entry on equivalence of ideals, $\operatorname{Cl}_d$ and classes $[I]$ are as in the entry on the ideal class group, and the class number $|\operatorname{Cl}_d|$ is as in the entry on finiteness of the class group. The order $\operatorname{ord}$ of an element is as in the entry on the order of an element, and $\gcd$ is as in the entry on the greatest common divisor.

**Setting.** $d$ is a squarefree integer different from $1$, and $I \in \mathcal{I}_d$.

The following hold.

1. (Order and principal ideals) The class $[I]$ has finite order in $\operatorname{Cl}_d$ and $\operatorname{ord}([I]) \mid |\operatorname{Cl}_d|$. For an integer $k \ge 0$, $I^k$ is principal exactly when $\operatorname{ord}([I]) \mid k$.
2. (Power by the class number) $I^{|\operatorname{Cl}_d|}$ is principal.
3. (Smallest exponent) $\operatorname{ord}([I])$ is the smallest natural number $n$ for which $I^n$ is principal.
4. (Exponent the gcd) If $k$, $m$ are integers $\ge 0$, not both $0$, and $I^k$ and $I^m$ are principal, then $I^{\gcd(k, m)}$ is principal. In particular, if $k \ge 0$ is an integer with $\gcd(k, |\operatorname{Cl}_d|) = 1$ and $I^k$ is principal, then $I$ is principal.
:::

## 직관

류군에서 류 $[I]$를 $k$번 곱한 것은 $I^k$의 류이고, 그 류가 항등원인 것은 $I^k$가 주 아이디얼인 것입니다. 그러니 "$I$의 몇 제곱이 주 아이디얼인가"는 군의 원소의 위수에 대한 물음이 되고, 유한군의 원소의 위수는 군의 원소의 개수를 나눕니다. 그래서 류수가 작으면 아이디얼의 낮은 거듭제곱이 이미 주 아이디얼이 됩니다. 예컨대 류수가 $2$이면 모든 아이디얼의 제곱이 주 아이디얼입니다.

(4)의 뒷부분은 거꾸로 쓰는 법입니다. 류수가 홀수이면 제곱이 주 아이디얼인 아이디얼은 그 자신이 주 아이디얼입니다.

## 증명

:::idea
류군의 곱과 아이디얼의 곱이 맞물린다는 것($[I^k] = [I]^k$)과 항등원인 류가 정확히 주 아이디얼의 류라는 것으로, 아이디얼의 거듭제곱에 대한 물음을 유한군 $\operatorname{Cl}_d$의 원소의 위수에 대한 물음으로 옮긴다.
:::

:::hint
$I^k$가 주 아이디얼인 것은 $[I]^k = [\mathcal{O}_d]$인 것이다.
:::

:::proof
**쓰는 사실.** 줄여서 "류군의 (n)"은 [[ideal-class-group|아이디얼 류군]]의 (n), "위수의 (n)"은 [[order-of-an-element|원소의 위수]]의 (n)이다. 류군의 (1)에 의해 $\operatorname{Cl}_d$는 항등원이 $[\mathcal{O}_d]$인 [[group|군]]이고, [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (1)에 의해 유한군이다.

**보조 사실.** $0$ 이상인 정수 $k$에 대하여 $I^k$가 주 아이디얼인 것은 정확히 $[I]^k = [\mathcal{O}_d]$일 때이다. 실제로 류군의 (4)에 의해 $I^k \in \mathcal{I}_d$이고 $[I^k] = [I]^k$이며, 류군의 (2)에 의해 $I^k$가 주 아이디얼인 것은 정확히 $[I^k] = [\mathcal{O}_d]$일 때이다.

**(1)** $\operatorname{Cl}_d$가 유한군이므로 [[order-divides-group-order|원소의 위수는 군의 위수를 나눈다]]의 (1)에 의해 $[I]$의 위수는 유한하고 $\operatorname{ord}([I]) \mid |\operatorname{Cl}_d|$이다. $k \ge 0$이면 보조 사실과 위수의 (2)에 의해 $I^k$가 주 아이디얼인 것은 정확히 $[I]^k = [\mathcal{O}_d]$일 때, 곧 정확히 $\operatorname{ord}([I]) \mid k$일 때이다.

**(2)** (1)에서 $k = |\operatorname{Cl}_d|$로 둔다. $\operatorname{ord}([I]) \mid |\operatorname{Cl}_d|$이므로 $I^{|\operatorname{Cl}_d|}$는 주 아이디얼이다.

**(3)** 위수의 정의에 의해 $\operatorname{ord}([I])$는 $[I]^n = [\mathcal{O}_d]$인 자연수 $n$ 가운데 가장 작은 것이다. 보조 사실에 의해 자연수 $n$에 대하여 $[I]^n = [\mathcal{O}_d]$인 것은 정확히 $I^n$이 주 아이디얼일 때이므로, 두 조건을 만족하는 자연수의 집합은 같고 가장 작은 원소도 같다.

**(4)** $k$, $m$이 둘 다 $0$은 아닌 $0$ 이상인 정수이고 $I^k$, $I^m$이 주 아이디얼이라 하자. (1)에 의해 $\operatorname{ord}([I]) \mid k$이고 $\operatorname{ord}([I]) \mid m$이므로 [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 (1)에 의해 $\operatorname{ord}([I]) \mid \gcd(k, m)$이다. $\gcd(k, m)$은 자연수이므로 (1)에 의해 $I^{\gcd(k, m)}$은 주 아이디얼이다.

특히 $k \ge 0$이고 $\gcd(k, |\operatorname{Cl}_d|) = 1$이며 $I^k$가 주 아이디얼이라 하자. $|\operatorname{Cl}_d|$는 자연수이므로 $k$와 $|\operatorname{Cl}_d|$는 둘 다 $0$은 아니고, (2)에 의해 $I^{|\operatorname{Cl}_d|}$는 주 아이디얼이다. 앞 문단에 의해 $I^1$이 주 아이디얼이고, [[product-of-finitely-many-ideals|아이디얼의 유한 곱]]의 (8)의 (i)에 의해 $I^1 = I$이다.
:::

## 예시와 반례

:::example[d = −5 에서 위수가 2 인 류]
$d = -5 \equiv 3 \pmod 4$이므로 [[splitting-of-primes|소수의 분해]]의 (6)에 의해 $2$는 분기하고, $P$를 아이디얼 $(2, \sqrt{-5} - 1)$이라 하면 $\iota(2)\mathcal{O}_{-5} = P^2$입니다. 곧 $P^2$은 주 아이디얼입니다.

$P$는 주 아이디얼이 아닙니다. $\sqrt{-5} - 1 = \eta_1$이고 $\operatorname{Nm}_{-5}(\eta_1) = 1 + 5 = 6$은 $2$의 배수이므로, 소수의 분해의 (3)에 의해 $[\mathcal{O}_{-5} : P] = 2$입니다. $P = \alpha\mathcal{O}_{-5}$이면 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{-5}(\alpha)| = 2$인데, [[non-unique-factorization-z-sqrt-minus-5|√−5 를 붙인 정수환에서 6 의 두 분해]]의 (2)에 의해 $\mathcal{O}_{-5}$의 원소의 노름은 $0$ 이상이고 $2$가 아닙니다.

따라서 (1)에 의해 $\operatorname{ord}([P]) \mid 2$이고, $\operatorname{ord}([P]) = 1$이면 (1)에 의해 $P^1 = P$가 주 아이디얼이 되므로 $\operatorname{ord}([P]) = 2$입니다. 그러면 (1)에 의해 $P^k$가 주 아이디얼인 것은 정확히 $k$가 짝수일 때이고, $2 \mid |\operatorname{Cl}_{-5}|$입니다.
:::

:::counterexample[d = −6 에서 제곱은 주 아이디얼이지만 자신은 아닌 아이디얼]
(4)의 뒷부분에서 $k$가 류수와 서로소라는 가정을 뺄 수 없습니다. $d = -6 \equiv 2 \pmod 4$이므로 [[splitting-of-primes|소수의 분해]]의 (6)에 의해 아이디얼 $Q = (2, \sqrt{-6})$는 $Q^2 = \iota(2)\mathcal{O}_{-6}$을 만족하고, $Q^2$은 주 아이디얼입니다. 그런데 $Q$는 주 아이디얼이 아닙니다. $\sqrt{-6} = \eta_0$이고 $\operatorname{Nm}_{-6}(\eta_0) = 6$은 $2$의 배수이므로 소수의 분해의 (3)에 의해 $[\mathcal{O}_{-6} : Q] = 2$이고, $Q = \alpha\mathcal{O}_{-6}$이면 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $|\operatorname{Nm}_{-6}(\alpha)| = 2$입니다. [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (3)에 의해 이것은 $|m^2 + 6n^2| = 2$인 정수 $m$, $n$이 있다는 것인데, $n \ne 0$이면 $m^2 + 6n^2 \ge 6$이고 $n = 0$이면 $m^2$은 제곱수여서 $2$가 아닙니다.

따라서 $k = 2$에서 $Q^k$는 주 아이디얼이지만 $Q$는 주 아이디얼이 아니고, (4)의 뒷부분에 의해 $\gcd(2, |\operatorname{Cl}_{-6}|) \ne 1$, 곧 $|\operatorname{Cl}_{-6}|$은 짝수입니다.
:::

:::check[|Cl_d| 가 홀수이고 I² 이 주 아이디얼이면 I 는 주 아이디얼인가?]
그렇습니다. $|\operatorname{Cl}_d|$가 홀수이면 $\gcd(2, |\operatorname{Cl}_d|) = 1$이므로 (4)의 뒷부분에 의해 $I$는 주 아이디얼입니다.
:::

:::check[ord([I]) = 3 이면 I⁶ 과 I⁴ 은 주 아이디얼인가?]
(1)에 의해 $3 \mid 6$이므로 $I^6$은 주 아이디얼이고, $3 \nmid 4$이므로 $I^4$은 주 아이디얼이 아닙니다.
:::
