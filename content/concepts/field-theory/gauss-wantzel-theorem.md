---
title: 가우스–방첼 정리
title_en: Gauss–Wantzel Theorem
aliases: [가우스-방첼 정리, 정다각형의 작도 가능성, Gauss–Wantzel theorem, constructibility of regular polygons]
kind: theorem
field: field-theory
msc: ["12F10", "51M15", "11A41"]
level: undergrad
summary: "자연수 n 에서 ω_n 이 작도할 수 있는 점인 것은 정확히 φ(n) 이 2 의 거듭제곱일 때이다. 따라서 3 이상인 n 에서 정 n각형을 작도할 수 있는 것은 정확히 n 을 나누는 홀수인 소수가 모두 페르마 소수이고 그 제곱은 n 을 나누지 않을 때이다. 홀수인 소수 p 에서 정 p각형을 작도할 수 있는 것은 정확히 p 가 페르마 소수일 때이다."
requires: [constructible-point, constructible-iff-in-a-quadratic-tower, degree-of-a-constructible-point, splitting-fields-in-complex-numbers, roots-of-unity, cyclotomic-field, subfields-of-cyclotomic-field-of-prime-order, splitting-field-of-degree-power-of-two, fermat-prime, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-a-power-of-two, prime-number, well-ordering-principle, prime-power-divisors, euler-phi-is-multiplicative, euclids-lemma, moduli-with-primitive-roots, quadratic-residue, constructible-regular-polygon]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.14 다음의 정다각형 문단 (p.82)"
    checked: original
    note: "출처(p.82)는 'it can be shown that the regular n-sided polygon is constructible if and only if n = 2^r p_1 ⋯ p_k for some r, k ≥ 0 and distinct Fermat primes p_1, …, p_k' 라고 적고 'We will not do the proof, but it involves cyclotomic polynomials' 라고 한다. 이어 소수 p 에서 작도할 수 있으면 deg_Q(e^{2πi/p}) 가 2 의 거듭제곱이고 Example 5.1.6(ii) 에 의해 p − 1 이므로 p 가 페르마 소수라는 한 방향을 보인다. 이 항목의 (3)의 ⇒ 은 같은 길이다. (2)는 n 의 꼴을 곱 대신 홀수인 소인수마다의 조건 (iii)으로 진술하고, 두 방향을 모두 증명한다."
  - ref: judson-abstract-algebra
    loc: "18장 Historical Note (p.234); 21.5 Exercises 6 (p.276)"
    checked: original
    note: "Historical Note(p.234)는 가우스가 정17각형을 자와 컴퍼스로 작도했고 N = 2^{2^n} + 1 이 소수이면 정 N각형을 작도할 수 있음을 보였다고 적는다. 이것은 (3)의 ⇐ 이다. 예 '정 $17$각형'은 같은 대상이다. 21.5 Exercises 6(p.276)의 'Show that the regular 9-gon is not constructible with a straightedge and compass, but that the regular 20-gon is constructible' 은 확인 질문 '정 $20$각형과 정 $25$각형을 작도할 수 있는가?'의 앞의 것과 같은 n = 20 을 다룬다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(Judson 역사 노트 대조, φ 판정의 n = 1, 2, 4 경계와 3 ≤ n ≤ 20 의 표 다시 셈, 부분군 근거의 번호). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, $\omega_n = \exp(2\pi i / n)$은 [[roots-of-unity|1 의 n제곱근]]의 것이며, "정 $n$각형을 작도할 수 있다"는 [[constructible-regular-polygon|작도할 수 있는 정다각형]]의 것이다. 오일러 피 함수 $\varphi$는 [[euler-phi-function|오일러 피 함수]], 정수의 거듭제곱 $2^j$($j$는 $0$ 이상인 정수, $2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], 페르마 소수는 [[fermat-prime|페르마 소수]]의 것이고, 홀수인 소수는 [[moduli-with-primitive-roots|원시근이 있는 법]]에서처럼 $2$가 아닌 소수이다.

1. (1 의 $n$제곱근) $n$이 자연수이면, $\omega_n \in \operatorname{Con}$인 것은 정확히 $\varphi(n) = 2^j$인 $0$ 이상인 정수 $j$가 있을 때이다.
2. (가우스–방첼 정리) $n$이 $3$ 이상인 자연수이면 다음 세 조건은 서로 같다.
   - (i) 정 $n$각형을 작도할 수 있다.
   - (ii) $\varphi(n) = 2^j$인 $0$ 이상인 정수 $j$가 있다.
   - (iii) $n$을 나누는 모든 홀수인 소수 $p$에서 $p^2 \nmid n$이고 $p$는 페르마 소수이다.
3. (소수) $p$가 홀수인 소수이면, 정 $p$각형을 작도할 수 있는 것은 정확히 $p$가 페르마 소수일 때이다. 특히 정 $3$각형, 정 $5$각형, 정 $17$각형, 정 $257$각형을 작도할 수 있다.
4. ($2$의 거듭제곱) $a \ge 2$인 정수 $a$에서 정 $2^a$각형을 작도할 수 있다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", $\omega_n = \exp(2\pi i / n)$ is as in "Roots of Unity", and "the regular $n$-gon is constructible" is as in "Constructible Regular Polygons". Euler's phi function $\varphi$ is as in "Euler's Phi Function", the integer power $2^j$ ($j$ a nonnegative integer, $2^0 = 1$) as in "Powers of a Prime and Their Divisors", and Fermat primes as in "Fermat Primes"; an odd prime is, as in "Moduli with Primitive Roots", a prime other than $2$.

1. (The $n$th roots of unity) For a natural number $n$, $\omega_n \in \operatorname{Con}$ if and only if $\varphi(n) = 2^j$ for some nonnegative integer $j$.
2. (Gauss–Wantzel theorem) For a natural number $n \ge 3$, the following three conditions are equivalent.
   - (i) The regular $n$-gon is constructible.
   - (ii) $\varphi(n) = 2^j$ for some nonnegative integer $j$.
   - (iii) For every odd prime $p$ dividing $n$, $p^2 \nmid n$ and $p$ is a Fermat prime.
3. (Primes) If $p$ is an odd prime, then the regular $p$-gon is constructible if and only if $p$ is a Fermat prime. In particular, the regular $3$-gon, $5$-gon, $17$-gon and $257$-gon are constructible.
4. (Powers of $2$) For every integer $a \ge 2$, the regular $2^a$-gon is constructible.
:::

## 직관

정 $n$각형을 작도할 수 있다는 것은 $\omega_n$ 하나가 작도된다는 것이고, $\omega_n$을 $\iota(\mathbb{Q})$에 붙인 체가 $n$번째 원분체입니다. 원분체는 $X^n - 1$의 근을 모두 붙인 분해체이고 차수가 $\varphi(n)$입니다. 두 방향은 서로 다른 도구를 씁니다.

- 작도할 수 있으면: 작도할 수 있는 점의 차수는 $2$의 거듭제곱이므로([[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]) $\varphi(n)$이 $2$의 거듭제곱입니다.
- $\varphi(n)$이 $2$의 거듭제곱이면: 원소 하나의 차수가 $2$의 거듭제곱이라는 것만으로 작도된다는 것을 이끌어 내지는 못하지만, 여기서는 **분해체 전체**의 차수가 $2$의 거듭제곱입니다. 그래서 [[splitting-field-of-degree-power-of-two|차수가 2의 거듭제곱인 분해체]]에 의해 원분체 전체가 이차 탑의 꼭대기이고, $\omega_n$이 작도됩니다.

(ii)와 (iii)이 같다는 것은 정수론인 [[euler-phi-is-a-power-of-two|φ(n) 이 2의 거듭제곱인 n]]입니다. 그래서 정다각형의 작도 문제는 "어떤 소수가 페르마 소수인가"로 바뀝니다. 알려진 페르마 소수는 $3$, $5$, $17$, $257$, $65537$의 다섯뿐이고 더 있는지는 알려져 있지 않으므로, 꼭짓점의 수가 홀수인 작도할 수 있는 정다각형이 유한 개인지도 알려져 있지 않습니다.

## 증명

:::idea
(1)의 ⇒ 은 작도할 수 있는 점의 차수와 원분체의 차수 $\varphi(n)$을 맞춘다. ⇐ 은 원분체가 $X^n - 1$의 근을 모두 붙인 체라는 것과 차수가 $2$의 거듭제곱인 분해체의 정리이다. (2)는 (1)과 정수론의 판정, (3)과 (4)는 그 특별한 경우이다.
:::

:::proof
$F = \iota(\mathbb{Q})$로 두고, $E = F(\omega_n)$을 $n$번째 원분체([[cyclotomic-field|원분체]])라 한다. 원분체의 (2)에 의해 $E$는 $F$의 유한 확대이고 $[E : F] = \varphi(n)$이다.

**1.** ($\Rightarrow$) $\omega_n \in \operatorname{Con}$이면 [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (1)에 의해 $[F(\omega_n) : F] = 2^j$인 $0$ 이상인 정수 $j$가 있다. $F(\omega_n) = E$이므로 $\varphi(n) = [E : F] = 2^j$이다.

($\Leftarrow$) $\varphi(n) = 2^j$라 하자. $f = X^n - 1$로 두면 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $1$과 $-1$은 $F$의 원소이므로 $f \in F[X]$이고, $f$는 영다항식이 아니며 $\deg f = n \ge 1$이다. $f$의 $\mathbb{C}$ 안의 근 전체의 집합은 $\mu_n$이고, 원분체의 (1)의 (i)에 의해 $E = F(\mu_n)$, 곧 $E$는 ℂ 안의 분해체의 (3)의 (ii)의 $F(R)$을 $f = X^n - 1$에 쓴 것이다. $[E : F] = 2^j$이므로 [[splitting-field-of-degree-power-of-two|차수가 2의 거듭제곱인 분해체]]의 (4)의 (ii)를 $k = j$로 쓰면 $E \subseteq \operatorname{Con}$이다. $\omega_n \in E$이므로 $\omega_n \in \operatorname{Con}$이다.

**2.** $n \ge 3$이면 [[constructible-regular-polygon|작도할 수 있는 정다각형]]의 정의에 의해 (i)은 $\omega_n \in \operatorname{Con}$이라는 뜻이므로, (1)에 의해 (i)과 (ii)는 같다. [[euler-phi-is-a-power-of-two|φ(n) 이 2의 거듭제곱인 n]]의 (1)에 의해 (ii)와 (iii)은 같다.

**3.** $p$가 홀수인 소수이면 소수의 거듭제곱과 그 약수의 (2)에 의해 $p \ge 2$이고 $p \ne 2$이므로 [[well-ordering-principle|정렬 원리]]의 (Z5)와 [[prime-number|소수]]의 (Z1)에 의해 $p \ge 3$이다. (2)에 의해 정 $p$각형을 작도할 수 있는 것은 정확히 $\varphi(p) = 2^j$인 $j$가 있을 때이고, φ(n) 이 2의 거듭제곱인 n 의 (2)에 의해 $\varphi(p) = p - 1$이 $2$의 거듭제곱인 것은 정확히 $p = 2$이거나 $p$가 페르마 소수일 때이다. $p \ne 2$이므로 정 $p$각형을 작도할 수 있는 것은 정확히 $p$가 페르마 소수일 때이다. [[fermat-prime|페르마 소수]]의 (3)에 의해 $3$, $5$, $17$, $257$은 페르마 소수이고, 페르마 소수의 (2)에 의해 이들은 홀수인 소수이므로 이 네 정다각형을 작도할 수 있다.

**4.** $a \ge 2$이면 $2^a \ge 4 \ge 3$이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)). [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)에 의해 $\varphi(2^a) = 2^{a-1}(2 - 1) = 2^{a-1}$이므로 (2)의 (ii)가 성립하고, 정 $2^a$각형을 작도할 수 있다.
:::

## 예시와 반례

:::example[정 $17$각형]
$17 = 2^{2^2} + 1$은 페르마 소수이므로((3)) 정 $17$각형을 작도할 수 있습니다. 작도가 어떤 제곱근을 거치는지도 보입니다. $17 - 1 = 16 = 2^4$이므로 [[subfields-of-cyclotomic-field-of-prime-order|소수 p 의 원분체의 중간체]]의 (6)에 의해 $17$번째 원분체 $E$에는 중간체의 사슬
$$
\begin{aligned}
\iota(\mathbb{Q}) &= K_1 \subseteq K_2 \subseteq K_4 \\
&\subseteq K_8 \subseteq K_{16} = E
\end{aligned}
$$
이 있고 한 단계마다 차수가 $2$입니다. 곧 $\omega_{17}$은 제곱근을 네 번 붙여 닿는 점입니다. 차수가 2의 거듭제곱인 분해체의 (1)–(3)이 일반적으로 만드는 사슬이 여기서는 이 하나로 정해집니다($K_e$는 차수가 $e$인 하나뿐인 중간체입니다).
:::

:::counterexample[정 $7$각형]
$7$은 홀수인 소수이고($3^2 = 9 > 7$, $7 = 3 \cdot 2 + 1$, [[quadratic-residue|이차잉여]]의 (8)) $7 - 1 = 6$입니다. $2^2 = 4 < 6 < 8 = 2^3$이고 소수의 거듭제곱과 그 약수의 (2)에 의해 $j \le 2$이면 $2^j \le 4$, $j \ge 3$이면 $2^j \ge 8$이므로 $6$은 $2$의 거듭제곱이 아닙니다. 따라서 φ(n) 이 2의 거듭제곱인 n 의 (2)에 의해 $7$은 페르마 소수가 아니고, (3)에 의해 정 $7$각형은 작도할 수 없습니다. $\omega_7$의 $\iota(\mathbb{Q})$ 위의 차수는 $\varphi(7) = 6$으로, $2$의 거듭제곱이 아닌 $3$을 약수로 가집니다.
:::

## 확인 질문

:::check[정 $20$각형과 정 $25$각형을 작도할 수 있는가?]
정 $20$각형은 작도할 수 있고 정 $25$각형은 작도할 수 없습니다. $20 = 2^2 \cdot 5$이고 $5 \nmid 4$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(5, 4) = 1$이며, [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)에 의해 $\varphi(20) = \varphi(4)\,\varphi(5) = 2 \cdot 4 = 8 = 2^3$이어서 (2)의 (ii)가 성립합니다. $25 = 5^2$이면 홀수인 소수 $5$에서 $5^2 \mid 25$이어서 (2)의 (iii)이 성립하지 않습니다. 실제로 $\varphi(25) = 5 \cdot 4 = 20$이고 $20 = 5 \cdot 4$는 홀수인 소수 $5$로 나누어떨어집니다.
:::

:::check[정 $255$각형을 작도할 수 있는가?]
있습니다. $255 = 3 \cdot 5 \cdot 17$이고, 소수 $p$가 $255$를 나누면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 $3$, $5$, $17$ 가운데 하나를 나누므로 $p \in \{3, 5, 17\}$입니다. 셋 모두 페르마 소수이고 $9 \nmid 255$($255 = 28 \cdot 9 + 3$), $25 \nmid 255$($255 = 10 \cdot 25 + 5$), $289 > 255$이므로 (2)의 (iii)이 성립합니다. $5 \nmid 3$이고 $17 \nmid 15$($15 < 17$)이므로 소수의 거듭제곱과 그 약수의 (4)에 의해 $\gcd(5, 3) = 1$, $\gcd(17, 15) = 1$이며, 오일러 피 함수의 곱셈성의 (3)을 두 번 쓰면 $\varphi(255) = 2 \cdot 4 \cdot 16 = 128 = 2^7$입니다.
:::
