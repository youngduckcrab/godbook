---
title: 르장드르 기호로 가르는 소수의 분해
title_en: Splitting of Odd Primes and the Legendre Symbol
aliases: [르장드르 기호와 소수의 분해, (d/p) 로 판정하기, splitting by Legendre symbol, decomposition law for quadratic fields]
kind: theorem
field: number-theory
msc: ["11R11", "11A15"]
level: undergrad
summary: 홀수인 소수 p 가 이차 수체의 정수환 𝒪_d 에서 어떻게 쪼개지는지는 르장드르 기호 (d/p) 하나로 정해진다. (d/p) = 1 이면 갈라지고, (d/p) = −1 이면 관성이며, (d/p) = 0, 곧 p 가 d 를 나누면 분기한다. 법 p 근의 개수는 1 + (d/p) 이다.
requires: [prime-number, divisibility, legendre-symbol, legendre-symbol-of-minus-one, quadratic-congruences-modulo-p, squarefree-integer-for-quadratic-fields, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, discriminant-of-quadratic-field, ideal-generated-by-two-elements-in-quadratic-ring, splitting-of-primes]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.2절 Decomposition of Primes: efg = n, 9.2.1소절 Quadratic Extensions, ℚ(√5) 의 예, p.103"
    checked: original
    note: "출처는 K = ℚ(√5) 에서 ℤ[√5] 의 지표가 2 이므로 p ≠ 2 이면 x² − 5 를 F_p[x] 에서 인수분해해 p 의 분해를 정할 수 있다고 하고, p ≠ 2, 5 이면 x² − 5 가 서로 다른 두 인수로 쪼개지는 것이 (5/p) = 1 과 같다고 적은 뒤 이차 상호법칙으로 (5/p) 를 p ≡ ±1 이면 +1, p ≡ ±2 (mod 5) 이면 −1 로 계산한다. 이 항목의 (1)–(3)이 아무 d 에서 같은 판정이고, 출처의 x² − 5 대신 𝒪_d 의 둘째 기저 원소의 이차식을 쓰므로 p = 2 를 뺄 까닭이 d ≡ 1 (mod 4) 에서도 생기지 않는다. 다만 르장드르 기호가 홀수인 소수에서만 정의되어 있어 p = 2 는 소수의 분해의 (6)이 맡는다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, 문제(Korea national olympiad 2014) alg-NT/classgrp.tex:1176–1194 의 풀이 :1183–1193; 문제(p ≡ 1 mod 4 인 소수와 a² + b²) :1162–1174 의 주석 처리된 풀이 :1168–1173"
    checked: original
    note: "1183–1193행의 풀이는 홀수인 소수 p 가 k² + 5 를 나누면 x² + 5 가 법 p 로 (x + k)(x − k) 로 쪼개지므로 (p) = (p, √−5 + k)(p, √−5 − k) 라 하고, 'For p > 5 the prime p does not ramify and we have 𝔭₁ ≠ 𝔭₂, since Δ_K = −20' 이라고 적는다. 이 항목의 (1)이 그 까닭(홀수인 p 는 p | d 일 때만 분기한다)이고, d = −5 에서 (−5/p) = 1 인 홀수 p 는 (2)에 의해 갈라진다. 1162–1174행의 문제의 풀이는 주석(1168–1173행)으로만 있으며, p ≡ 1 (mod 4) 이면 x² + 1 ≡ (x + t)(x − t) (mod p) 이므로 ℤ[i] 에서 (p) = (p, t + i)(p, t − i) 라고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 분해 정리의 증명 단계와 p = 2 경계를 다시 따지고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 판별식 $\Delta_d$는 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 것이다. $t_d$, $\eta_r$, 법 $p$ 근, "갈라진다, 분기한다, 관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이고, 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고 $p$는 홀수인 [[prime-number|소수]]이다.

1. (분기) $p$가 $\mathcal{O}_d$에서 분기하는 것은 정확히 $\left(\frac{d}{p}\right) = 0$일 때, 곧 $p \mid d$일 때이다.
2. (갈라짐) $p$가 $\mathcal{O}_d$에서 갈라지는 것은 정확히 $\left(\frac{d}{p}\right) = 1$일 때이다.
3. (관성) $p$가 $\mathcal{O}_d$에서 관성인 것은 정확히 $\left(\frac{d}{p}\right) = -1$일 때이다.
4. (근의 개수) $0 \le r \le p - 1$인 법 $p$ 근 $r$ 전체의 집합은 원소를 $1 + \left(\frac{d}{p}\right)$개 갖는 유한집합이다.
5. (판별식의 기호) $\left(\frac{\Delta_d}{p}\right) = \left(\frac{d}{p}\right)$이다.
:::

:::english
Let $d \ne 1$ be squarefree and $p$ an odd prime. Then $p$ ramifies in $\mathcal{O}_d$ exactly when $\left(\frac{d}{p}\right) = 0$, i.e. $p \mid d$; it splits exactly when $\left(\frac{d}{p}\right) = 1$; and it is inert exactly when $\left(\frac{d}{p}\right) = -1$. The number of roots modulo $p$ in $\{0, \dots, p - 1\}$ is $1 + \left(\frac{d}{p}\right)$, and $\left(\frac{\Delta_d}{p}\right) = \left(\frac{d}{p}\right)$.
:::

## 직관

법 $p$ 근은 이차식 $X^2 - d$나 $X^2 - X - k$를 법 $p$로 푼 해이고, 정수론 2 의 [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]에 의해 이차 합동식의 해의 개수는 판별식의 르장드르 기호로 정해집니다. 두 이차식의 판별식은 모두 $\Delta_d$이고, $\Delta_d$와 $d$는 제곱 인수 $4$만큼 다르므로 기호가 같습니다. 해가 두 개이면 갈라지고, 하나이면 분기하고, 없으면 관성입니다.

## 증명

:::idea
[[quadratic-congruences-modulo-p|법 p의 이차 합동식]]의 (2)를 $\operatorname{Nm}_d(\eta_x)$의 이차식에 쓰고, 해의 개수 $2$, $1$, $0$을 소수의 분해의 (5)의 세 조건과 맞춘다.
:::

:::proof
**쓰는 사실.** "분해의 (n)"은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (n), "기호의 (n)"은 [[legendre-symbol|르장드르 기호]]의 (n)이다.

**5의 증명.** $d \equiv 1 \pmod 4$이면 $\Delta_d = d$이다. $d \equiv 2, 3 \pmod 4$이면 $\Delta_d = 2^2 d$이고 $p \nmid 2$이므로 기호의 (5)에 의해 $\left(\frac{\Delta_d}{p}\right) = \left(\frac{d}{p}\right)$이다.

**4의 증명.** 분해의 (1)에 의해 모든 정수 $x$에서 $\operatorname{Nm}_d(\eta_x)$는, $d \equiv 2, 3 \pmod 4$이면 $1 \cdot x^2 + 0 \cdot x + (-d)$이고 $d \equiv 1 \pmod 4$이면 $1 \cdot x^2 + (-1)x + (-k)$이다. 두 경우의 $D = b^2 - 4ac$는 차례로 $0 + 4d = \Delta_d$, $1 + 4k = d = \Delta_d$이다. $p \nmid 1$이므로 [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]의 (2)를 쓸 수 있고, 그 항목의 $M$은 $0 \le r \le p - 1$인 법 $p$ 근 전체의 집합이며 $|M| = 1 + \left(\frac{\Delta_d}{p}\right)$이다. (5)에 의해 이것은 $1 + \left(\frac{d}{p}\right)$이다.

**1–3의 증명.** $M$을 (4)의 집합이라 하자. 법 $p$ 근 $r$이 있으면, $r$을 $p$로 나눈 나머지는 $r$과 합동이므로 분해의 (2)에 의해 법 $p$ 근이고 $M$에 든다.

- $\left(\frac{d}{p}\right) = 1$이면 $|M| = 2$이므로 $M$에 서로 다른 두 원소 $x$, $y$가 있다. $0 \le x, y \le p - 1$이므로 $x \not\equiv y \pmod p$이고, 분해의 (2)에 의해 $y \equiv t_d - x$이다. 따라서 $x \not\equiv t_d - x$이고, 분해의 (5)에 의해 $p$는 갈라진다.
- $\left(\frac{d}{p}\right) = 0$이면 $|M| = 1$이므로 $M = \{x\}$이다. 분해의 (2)에 의해 $t_d - x$는 법 $p$ 근이고 그 나머지가 $M$에 들므로 $t_d - x \equiv x$이다. 분해의 (5)에 의해 $p$는 분기한다.
- $\left(\frac{d}{p}\right) = -1$이면 $M$이 비어 있으므로 법 $p$ 근이 없고, 분해의 (5)에 의해 $p$는 관성이다.

기호의 (1)에 의해 $\left(\frac{d}{p}\right)$는 $1$, $0$, $-1$ 가운데 정확히 하나이고, 분해의 (5)에 의해 세 경우는 함께 성립하지 않으므로 세 문장의 "정확히"가 따른다. 기호의 (1)에 의해 $\left(\frac{d}{p}\right) = 0$인 것은 정확히 $p \mid d$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 6 에서 5 와 7]
$\left(\frac{6}{5}\right) = \left(\frac{1}{5}\right) = 1$이므로 $5$는 $\mathcal{O}_6$에서 갈라집니다. 실제로 $r^2 - 6 \equiv 0 \pmod 5$의 해는 $r = 1, 4$이고, $\iota(5)\mathcal{O}_6$는 아이디얼 $(5, \sqrt{6} - 1)$과 아이디얼 $(5, \sqrt{6} + 1)$의 곱입니다. 한편 $6 \equiv -1 \pmod 7$이고 $7 \equiv 3 \pmod 4$이므로 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{6}{7}\right) = -1$이고, $7$은 $\mathcal{O}_6$에서 관성입니다. $r = 0, 1, \dots, 6$에서 $r^2 - 6$을 $7$로 나눈 나머지는 $1, 2, 5, 3, 3, 5, 2$로 $0$이 없습니다.
:::

:::counterexample[p = 2 에서 d 가 제곱수와 합동인지로 가르기]
(1)–(3)은 홀수인 소수에서만의 말입니다. $p = 2$에서 "$d$가 법 $2$로 어떤 정수의 제곱과 합동이면 갈라진다"고 옮기면 틀립니다. $d = 5$는 $1^2$과 법 $2$로 합동이지만 $5 \equiv 5 \pmod 8$이므로 소수의 분해의 (6)에 의해 $2$는 $\mathcal{O}_5$에서 관성입니다. $d = 3$도 $1^2$과 법 $2$로 합동이지만 $2$는 $\mathcal{O}_3$에서 분기합니다.
:::

## 확인 질문

:::check[$p \mid d$일 때 $0 \le r \le p - 1$인 법 $p$ 근은 무엇인가?]
(4)에 의해 하나뿐입니다. $d \equiv 2, 3 \pmod 4$이면 $r^2 - d$에서 $r = 0$입니다. $d \equiv 1 \pmod 4$이면 $4(r^2 - r - k) = (2r - 1)^2 - d$이므로 $p \mid 2r - 1$인 $r$, 곧 $p = 2m + 1$로 쓸 때 $r = m + 1$입니다.
:::

:::check[$d = 13$에서 $3$은 어떻게 쪼개지는가?]
$13 \equiv 1 \pmod 3$이므로 르장드르 기호의 (2)와 (5)에 의해 $\left(\frac{13}{3}\right) = \left(\frac{1}{3}\right) = 1$이고, 이 항목의 (2)에 의해 $3$은 갈라집니다. $13 \equiv 1 \pmod 4$, $k = 3$이므로 법 $3$ 근은 $r^2 - r - 3$이 $3$의 배수인 $r$이고, $r = 0$과 $r = 1$이 그렇습니다. $\iota(3)\mathcal{O}_{13}$은 아이디얼 $(3, \frac{1 + \sqrt{13}}{2})$와 아이디얼 $(3, \frac{1 + \sqrt{13}}{2} - 1)$의 곱입니다.
:::
