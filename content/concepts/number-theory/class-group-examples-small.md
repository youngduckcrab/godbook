---
title: 류수가 1 인 이차 수체의 예
title_en: Quadratic Fields of Class Number One
aliases: [류수 1 인 예, 류수가 1 인 정수환, examples of class number one, class number one examples]
kind: proposition
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: d = −1, −2, −3, −7, −11, −19, −43, −67, −163 과 d = 2, 3, 5, 6, 7, 13 에서 이차 수체의 정수환 𝒪_d 의 류수는 1 이고, 따라서 𝒪_d 는 주 아이디얼 정역이자 유일 인수분해 정역이다. B_d 이하인 소수마다, 관성임을 법 p 근이 없다는 것으로 보이거나 노름의 절댓값이 p 인 원소를 하나 찾아서 보인다.
requires: [prime-number, square-root-exists, ring-of-integers-of-quadratic-field, ideal-generated-by-two-elements-in-quadratic-ring, principal-ideal-domain, unique-factorization-domain, splitting-of-primes, primes-of-form-norm, ideal-class-group, class-group-bound, finiteness-of-class-group, class-number-one-iff-pid-iff-ufd, norm-euclidean-quadratic-rings]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절, Example 7.1.4, p.78–79; 7.2절 Class Number 1, p.83; 7.3절 More About Computing Class Groups, Example 7.3.2, p.84; Example 7.3.3, p.85"
    checked: original
    note: "7.2절은 판별식이 1000 이하인 실이차체 가운데 류수가 1 인 것의 판별식 목록(5, 8, 12, 13, 17, 21, 24, 28, …)과, 판별식이 −1000 이상인 허이차체 가운데 류수가 1 인 것의 판별식 목록 −3, −4, −7, −8, −11, −19, −43, −67, −163 을 계산 결과로 싣는다. 이 항목의 열다섯 d 는 판별식으로 −3, −4, −7, −8, −11, −19, −43, −67, −163 과 8, 12, 5, 24, 28, 13 이고 모두 그 목록에 있다. Example 7.3.2 는 ℚ(i) 에서 상수 B_K = 8/π 가 3 보다 작으므로 류군이 2 를 나누는 소 아이디얼로 생성되고, 2O_K = (1 + i)² 이며 (1 + i) 가 주 아이디얼이어서 류군이 자명하다고 보인다. Example 7.3.3 은 ℚ(√5) 에서 상수가 3 보다 작아 2 를 나누는 소 아이디얼만 보면 되고, x² − x − 1 이 법 2 로 기약이어서 2O_K 가 소 아이디얼이며 주 아이디얼이라는 것으로 류군이 자명하다고 보인다. 이 항목의 증명의 d = −1 과 d = 5 는 같은 판정을 상수 B_d 로 한 것이다. 예시 'd = 17 에서 같은 판정'의 17 도 그 실이차체 목록에 있다. Example 7.1.4(p.78–79)는 ℚ(√10) 에서 (2, √10) 이 주 아이디얼이라면 x² − 10y² = ±2 의 정수해가 있어야 하는데 법 5 의 제곱수가 0, ±1 뿐이어서 해가 없다고 보인다. 반례 'd = 10 에서 주 아이디얼이 아닌 2 위의 소 아이디얼'은 같은 대상의 같은 논법이다. 7.2절은 그 목록 뒤에 류수가 1 인 허이차체가 그 아홉 개뿐이라는 것을 Heegner, Stark, Baker 가 서로 다른 방법으로 증명했다고 적는다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Computation of class numbers 절, proposition alg-NT/classgrp.tex:672–707, theorem :709–724, proposition :728–748; 문제 절, problem :1120–1133"
    checked: original
    note: "672–707행의 proposition 은 ℚ(√−67) 의 류수가 1 이라고 진술하고, M_K ≈ 5.2 로 두어 2, 3, 5 를 법 p 로 줄인 다항식이 기약이어서 (2), (3), (5) 가 소 아이디얼이라는 것으로 보인다. 이 항목은 상수 B_{−67} 이 그보다 커서 7 까지 본다. 709–724행의 theorem 은 ℚ(i) 의 류수가 1 이라고 M_K < 2 로 보인다. 728–748행의 proposition 은 ℚ(√7) 의 류수가 1 이라고 진술하고, (2, √7 − 1) = (3 − √7) 를 확인 질문으로 남긴다. 이 항목의 증명이 d = 7 에서 쓰는 η_3 = √7 − 3 은 그 3 − √7 의 −1 배이다. 그 증명은 법 2 로 줄일 다항식을 x² + 7 로 적고(ℤ[√7] 의 원소 √7 의 최소다항식은 x² − 7 이다), 'the prime ideal (2) actually splits'라고 적지만, 7 ≡ 3 (mod 4) 이므로 2 는 분기하고 (2, √7 − 1) 과 (2, √7 + 1) 은 √7 + 1 = (√7 − 1) + 2 이므로 같은 아이디얼이다. 1120–1133행의 문제는 ℚ(√−163) 의 류군이 자명함을 보이라고 하고, 각주는 류수가 1 인 ℚ(√−n) 의 n 의 완전한 목록을 1, 2, 3, 7, 11, 19, 43, 67, 163 이라 적는다. 같은 각주는 Euler 의 소수 생성 다항식 t² + t + 41 을 언급한다. 확인 질문 'd = −163 에서 41 은 관성인가?'의 r² − r + 41 은 그 다항식에 t = r − 1 을 넣은 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 열다섯 d 의 어림과 증인 원소를 다시 따졌다"
updated: 2026-12-16
---

:::statement
정수환 $\mathcal{O}_d$와 $\operatorname{Nm}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 류수 $|\operatorname{Cl}_d|$는 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 것이다. 주 아이디얼 정역은 [[principal-ideal-domain|주 아이디얼 정역]]의 것, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이며, "관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다.

다음이 성립한다.

1. (허이차 수체) $d$가 $-1$, $-2$, $-3$, $-7$, $-11$, $-19$, $-43$, $-67$, $-163$ 가운데 하나이면 $|\operatorname{Cl}_d| = 1$이다.
2. (실이차 수체) $d$가 $2$, $3$, $5$, $6$, $7$, $13$ 가운데 하나이면 $|\operatorname{Cl}_d| = 1$이다.
3. (따름) (1)과 (2)의 열다섯 $d$에서 $\mathcal{O}_d$는 주 아이디얼 정역이고 유일 인수분해 정역이며, [[prime-number|소수]] $p$에 대하여 $|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있는 것은 정확히 $p$가 관성이 아닐 때이다.
:::

:::english
The ring of integers $\mathcal{O}_d$ and $\operatorname{Nm}_d$ are as in the entry on the ring of integers of a quadratic field, and the class number $|\operatorname{Cl}_d|$ is as in the entry on finiteness of the class group. Principal ideal domains and unique factorization domains are as in the entries of those names, and "inert" is as in the entry on splitting of primes.

The following hold.

1. (Imaginary quadratic fields) If $d$ is one of $-1$, $-2$, $-3$, $-7$, $-11$, $-19$, $-43$, $-67$, $-163$, then $|\operatorname{Cl}_d| = 1$.
2. (Real quadratic fields) If $d$ is one of $2$, $3$, $5$, $6$, $7$, $13$, then $|\operatorname{Cl}_d| = 1$.
3. (Consequence) For the fifteen values of $d$ in (1) and (2), $\mathcal{O}_d$ is a principal ideal domain and a unique factorization domain, and for a prime $p$ there is $\alpha \in \mathcal{O}_d$ with $|\operatorname{Nm}_d(\alpha)| = p$ exactly when $p$ is not inert.
:::

## 직관

[[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)는 류수가 $1$임을 보이는 일을 유한한 계산으로 바꿉니다. $B_d$ 이하인 소수 $p$마다 $\operatorname{Nm}_d(\eta_r)$를 $r = 0, 1, \dots, p - 1$에서 계산해, $p$의 배수가 하나도 없으면 $p$는 관성이고, 그렇지 않으면 노름의 절댓값이 $p$인 원소를 하나 찾으면 됩니다. 이 항목의 열다섯 $d$에서는 이 계산이 모두 성공합니다.

$d = -43, -67, -163$에서는 $B_d$ 이하인 소수가 모두 관성이라는 것이 눈에 띕니다. 예컨대 $d = -163$이면 $\operatorname{Nm}_{-163}(\eta_r) = r^2 - r + 41$이고, $r = 0, 1, \dots, 12$에서 이 값은 $41, 41, 43, 47, 53, \dots$로 $13$ 이하인 소수의 배수가 되지 않습니다. 관성인 소수 $p$ 위의 소 아이디얼은 $\iota(p)\mathcal{O}_d$ 하나뿐이고 주 아이디얼이므로, 노름이 $B_d$ 이하인 소 아이디얼은 모두 주 아이디얼입니다. 예컨대 $d = -43$이면 $\iota(2)\mathcal{O}_{-43}$은 노름이 $4$로 $B_{-43}$ 이하이지만 주 아이디얼입니다.

이 가운데 $d$가 $-11$, $-7$, $-3$, $-2$, $-1$, $2$, $3$, $5$, $13$인 아홉 경우는 [[norm-euclidean-quadratic-rings|노름 유클리드인 이차 정수환]]의 (4)가 이미 주 아이디얼 정역임을 보인 것이고, 이 항목은 같은 결론을 다른 길로 얻습니다. $d$가 $-19$, $-43$, $-67$, $-163$, $6$, $7$인 여섯 경우는 그 항목의 목록에 없습니다.

## 증명

:::idea
$d$마다 $B_d$의 위 어림을 제곱으로 구해 살펴볼 소수를 정하고, 그 소수마다 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)의 (i)로 관성임을 보이거나 노름의 절댓값이 $p$인 $\eta_r$을 찾아 (4)의 (ii)에 넣는다. (3)은 류수가 $1$일 조건이다.
:::

:::hint
$d \equiv 1 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - r - \frac{d - 1}{4}$이고, $d \equiv 2, 3 \pmod 4$이면 $r^2 - d$이다.
:::

:::proof
**쓰는 사실.** 줄여서 "유한성의 (4)"는 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)이고, $B_d$는 [[class-group-bound|아이디얼 류의 비둘기집 어림]]의 상수이다. $\eta_r \in \mathcal{O}_d$와 그 노름의 식은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 설정과 (1)의 것이다. $d \equiv 2, 3 \pmod 4$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - d$이고, $d = 4k + 1$이면 $\operatorname{Nm}_d(\eta_r) = r^2 - r - k$이다.

각 $d$에서 할 일은 유한성의 (4)의 (ii)의 가정, 곧 $B_d$ 이하인 소수 $p$마다 "$p$가 관성이다"이거나 "$|\operatorname{Nm}_d(\alpha)| = p$인 $\alpha \in \mathcal{O}_d$가 있다"를 보이는 것이다. 관성은 유한성의 (4)의 (i)로, 곧 $r = 0, 1, \dots, p - 1$에서 $\operatorname{Nm}_d(\eta_r)$가 $p$의 배수가 아님을 보여서 얻는다. 원소는 $|\operatorname{Nm}_d(\eta_r)| = p$인 $\eta_r$을 적는다.

**$B_d$의 위 어림.** $B_d$의 정의에 의해 $d < 0$이면 $d \equiv 2, 3 \pmod 4$일 때 $B_d = 2\sqrt{-d}$, $d \equiv 1 \pmod 4$일 때 $B_d = 1 + \sqrt{1 - d}$이고, $d > 0$이면 $B_d = \sqrt{d}$이다. 음이 아닌 실수 $x$, $y$에서 $x^2 < y^2$이면 $x < y$이므로, 아래 각 줄의 정수 부등식에서 그 줄의 어림이 나온다.

- $B_{-1} = 2$이고, $B_{-2} = 2\sqrt{2} = \sqrt{8} < 3$($8 < 9$)이다.
- $B_{-3} = 1 + \sqrt{4} = 3$, $B_{-7} = 1 + \sqrt{8} < 4$, $B_{-11} = 1 + \sqrt{12} < 5$, $B_{-19} = 1 + \sqrt{20} < 6$이다($8 < 9$, $12 < 16$, $20 < 25$).
- $B_{-43} = 1 + \sqrt{44} < 8$, $B_{-67} = 1 + \sqrt{68} < 10$, $B_{-163} = 1 + \sqrt{164} < 14$이다($44 < 49$, $68 < 81$, $164 < 169$).
- $B_2 = \sqrt{2} < 2$, $B_3 = \sqrt{3} < 2$이고, $B_5 = \sqrt{5}$, $B_6 = \sqrt{6}$, $B_7 = \sqrt{7}$은 $3$보다 작으며($5, 6, 7 < 9$), $B_{13} = \sqrt{13} < 4$이다.

**(1)** 각 $d$에서 $B_d$ 이하인 소수와 그 판정은 다음과 같다.

- $d = -1$: 소수 $2$. $r^2 + 1$은 $r = 1$에서 $2$이므로 $|\operatorname{Nm}_{-1}(\eta_1)| = 2$이다.
- $d = -2$: 소수 $2$. $r^2 + 2$는 $r = 0$에서 $2$이므로 $|\operatorname{Nm}_{-2}(\eta_0)| = 2$이다.
- $d = -3$($k = -1$, $r^2 - r + 1$): 소수 $2$, $3$. $r = 0, 1$에서 값은 $1, 1$이므로 $2$는 관성이다. $r = 2$에서 값은 $3$이므로 $|\operatorname{Nm}_{-3}(\eta_2)| = 3$이다.
- $d = -7$($k = -2$, $r^2 - r + 2$): 소수 $2$, $3$. $r = 0$에서 값은 $2$이다. $r = 0, 1, 2$에서 값은 $2, 2, 4$이므로 $3$은 관성이다.
- $d = -11$($k = -3$, $r^2 - r + 3$): 소수 $2$, $3$. $r = 0, 1$에서 값은 $3, 3$이므로 $2$는 관성이다. $r = 0$에서 값은 $3$이다.
- $d = -19$($k = -5$, $r^2 - r + 5$): 소수 $2$, $3$, $5$. $r = 0, 1$에서 값은 $5, 5$, $r = 0, 1, 2$에서 $5, 5, 7$이므로 $2$와 $3$은 관성이다. $r = 0$에서 값은 $5$이다.
- $d = -43$($k = -11$, $r^2 - r + 11$): 소수 $2$, $3$, $5$, $7$. $r = 0, 1, \dots, 6$에서 값은 $11, 11, 13, 17, 23, 31, 41$이다. 앞의 둘은 $2$의, 앞의 셋은 $3$의, 앞의 다섯은 $5$의, 일곱 모두는 $7$의 배수가 아니므로 네 소수는 모두 관성이다.
- $d = -67$($k = -17$, $r^2 - r + 17$): 소수 $2$, $3$, $5$, $7$. $r = 0, 1, \dots, 6$에서 값은 $17, 17, 19, 23, 29, 37, 47$이고, 같은 방식으로 네 소수는 모두 관성이다.
- $d = -163$($k = -41$, $r^2 - r + 41$): 소수 $2$, $3$, $5$, $7$, $11$, $13$. $r = 0, 1, \dots, 12$에서 값은
  $$
  \begin{aligned}
  &41, 41, 43, 47, 53, 61, 71, \\
  &83, 97, 113, 131, 151, 173
  \end{aligned}
  $$
  이다. 이 열의 처음 $p$개는 $p \in \{2, 3, 5, 7, 11, 13\}$의 배수가 아니므로 여섯 소수는 모두 관성이다.

각 $d$에서 유한성의 (4)의 (ii)의 가정이 성립하므로 $|\operatorname{Cl}_d| = 1$이다.

**(2)**

- $d = 2$, $d = 3$: $B_d < 2$이므로 $B_d$ 이하인 소수가 없고, 유한성의 (4)의 (ii)의 가정은 저절로 성립한다.
- $d = 5$($k = 1$, $r^2 - r - 1$): 소수 $2$. $r = 0, 1$에서 값은 $-1, -1$이므로 $2$는 관성이다.
- $d = 6$($r^2 - 6$): 소수 $2$. $r = 2$에서 값은 $-2$이므로 $|\operatorname{Nm}_6(\eta_2)| = 2$이다.
- $d = 7$($r^2 - 7$): 소수 $2$. $r = 3$에서 값은 $2$이므로 $|\operatorname{Nm}_7(\eta_3)| = 2$이다.
- $d = 13$($k = 3$, $r^2 - r - 3$): 소수 $2$, $3$. $r = 0, 1$에서 값은 $-3, -3$이므로 $2$는 관성이다. $r = 0$에서 값은 $-3$이므로 $|\operatorname{Nm}_{13}(\eta_0)| = 3$이다.

각 $d$에서 유한성의 (4)의 (ii)에 의해 $|\operatorname{Cl}_d| = 1$이다.

**(3)** (1)과 (2)의 $d$에서 $|\operatorname{Cl}_d| = 1$이므로 [[class-number-one-iff-pid-iff-ufd|류수가 1 일 조건]]의 (1)에 의해 $\mathcal{O}_d$는 주 아이디얼 정역이고 유일 인수분해 정역이며, 같은 항목의 (3)에 의해 노름에 대한 말이 성립한다.
:::

## 예시와 반례

:::example[d = 17 에서 같은 판정]
$d = 17 > 0$이므로 $B_{17} = \sqrt{17} < 5$이고($17 < 25$), 살펴볼 소수는 $2$와 $3$입니다. $17 = 4 \cdot 4 + 1$이므로 [[splitting-of-primes|소수의 분해]]의 (1)에 의해 $\operatorname{Nm}_{17}(\eta_r) = r^2 - r - 4$입니다.

- $p = 2$: $r = 2$에서 값은 $4 - 2 - 4 = -2$이므로 $|\operatorname{Nm}_{17}(\eta_2)| = 2$입니다.
- $p = 3$: $r = 0, 1, 2$에서 값은 $-4, -4, -2$이고 어느 것도 $3$의 배수가 아니므로 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)의 (i)에 의해 $3$은 관성입니다.

유한성의 (4)의 (ii)에 의해 $|\operatorname{Cl}_{17}| = 1$입니다.
:::

:::counterexample[d = 10 에서 주 아이디얼이 아닌 2 위의 소 아이디얼]
판정이 늘 성공하는 것은 아닙니다. $d = 10$이면 $B_{10} = \sqrt{10} < 4$이므로 살펴볼 소수는 $2$와 $3$입니다. $10 \equiv 2 \pmod 4$이므로 [[splitting-of-primes|소수의 분해]]의 (6)에 의해 $2$는 분기하고, 관성이 아닙니다. 그런데 $|\operatorname{Nm}_{10}(\alpha)| = 2$인 $\alpha$는 없습니다. [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (3)에 의해 그런 $\alpha$가 있다는 것은 $m^2 - 10n^2 = \pm 2$인 정수 $m$, $n$이 있다는 것인데, 그러면 $m^2$을 $5$로 나눈 나머지가 $2$이거나 $3$이어야 하고, 제곱수를 $5$로 나눈 나머지는 $0$, $1$, $4$뿐입니다.

그래서 $2$에서 [[finiteness-of-class-group|아이디얼 류군의 유한성]]의 (4)의 (ii)의 가정이 깨집니다. 더 나아가 노름의 절댓값이 소수인 원소의 (1)에 의해, $2$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼 가운데 주 아이디얼인 것이 없습니다. $\sqrt{10} = \eta_0$이고 $\operatorname{Nm}_{10}(\eta_0) = -10$은 $2$의 배수이므로, 소수의 분해의 (3)에 의해 아이디얼 $(2, \sqrt{10})$은 $2$가 그 아래의 소수인 $\{0\}$이 아닌 소 아이디얼이고 주 아이디얼이 아닙니다. 따라서 [[ideal-class-group|아이디얼 류군]]의 (2)에 의해 $|\operatorname{Cl}_{10}| \ne 1$입니다.
:::

:::check[d = −163 에서 41 은 관성인가?]
아닙니다. $\operatorname{Nm}_{-163}(\eta_0) = 41$이므로 $|\operatorname{Nm}_{-163}(\eta_0)| = 41$이고, [[primes-of-form-norm|노름의 절댓값이 소수인 원소]]의 (1)의 (i)에서 (iii)으로 가는 방향에 의해 $41$은 관성이 아닙니다. $41$은 $B_{-163} < 14$보다 커서 증명에서는 살펴보지 않은 소수입니다.
:::

:::check[d = 13 에서 노름의 절댓값이 2 인 원소가 있는가?]
없습니다. 증명에서 본 것처럼 $2$는 $\mathcal{O}_{13}$에서 관성이고, (3)에 의해 노름의 절댓값이 $2$인 원소는 정확히 $2$가 관성이 아닐 때만 있습니다.
:::
