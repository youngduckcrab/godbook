---
title: 소수의 분해의 예
title_en: Examples of Splitting of Primes
aliases: ["ℚ(i), ℚ(√−3), ℚ(√5) 에서 소수의 분해", 10 의 소 아이디얼 분해, examples of splitting of primes, factoring (10) in Q(sqrt 11)]
kind: proposition
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: d = −1, −3, 5 에서 2 와 d 를 나누는 소수가 어떻게 쪼개지고, 나머지 홀수인 소수가 p 를 4, 3, 5 로 나눈 나머지에 따라 갈라지는지 관성인지를 정한다. d = 7 에서 2 와 3, d = 11 에서 10 의 소 아이디얼 분해를 구하고, 나오는 소 아이디얼이 모두 주 아이디얼임을 생성원으로 보인다.
requires: [prime-number, ideal, product-of-ideals, product-of-finitely-many-ideals, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, norm-and-divisibility-in-quadratic-ring, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, existence-of-prime-ideal-factorization, legendre-symbol-of-minus-one, legendre-symbol-of-three-and-five, gaussian-primes, splitting-of-primes, splitting-and-legendre-of-discriminant]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "9.2절 Decomposition of Primes: efg = n, 9.2.1소절 Quadratic Extensions, ℚ(√5) 의 예, p.103; 7.3절 More About Computing Class Groups, Example 7.3.2 와 Example 7.3.3, p.84–85; 20장 Exercises, 연습문제 17, p.203"
    checked: original
    note: "9.2.1소절의 ℚ(√5) 예는 5O_K = (√5)² 라서 5 가 분기한다고 하고, p ≠ 2, 5 이면 (5/p) 와 이차 상호법칙으로 p ≡ ±1 (mod 5) 이면 갈라지고 p ≡ ±2 (mod 5) 이면 관성이라고 적는다. 이 항목의 (3)이 같은 판정이다. Example 7.3.2 는 ℚ(i) 에서 2O_K = (1 + i)² 라고 적고(이 항목의 (1)의 2 의 분해), Example 7.3.3 은 ℚ(√5) 에서 γ = (1 + √5)/2 의 최소다항식 x² − x − 1 이 법 2 로 기약이라 2O_K 가 소 아이디얼이라고 적는다(이 항목의 (3)의 2). 연습문제 17 은 ℚ(√11) 의 정수환에서 아이디얼 (10) 을 소 아이디얼의 곱으로 나타내라고 하고 컴퓨터를 써도 된다고 적는다. 이 항목의 (5)가 그 답을 손으로 구한 것이다. 확인 질문 '$d = 5$에서 $11$과 $13$은 어떻게 쪼개지는가?' 는 9.2.1소절의 ℚ(√5) 판정을 p = 11, 13 에 쓴 것이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Computation of class numbers 절, Proposition [ℤ[√7] is a UFD] alg-NT/classgrp.tex:728–748; Unique factorization (finally!) 장, The factoring algorithm 절, 연습 alg-NT/dedekind.tex:547–549; 같은 장 끝의 문제 절, 문제 prob:prove_factoring_algorithm 의 풀이의 각주 :788–794"
    checked: original
    note: "classgrp.tex 728–748행의 증명은 ℚ(√7) 에서 '(2) = (2, √7 − 1)(2, √7 + 1)' 과 '(2, √7 − 1) = (3 − √7)' 을 적는다. 이 항목의 (4)의 2 의 분해와 같은 등식이고, 반례 'd = 7 에서 아이디얼 (2, √7 + 1)' 이 같은 대상이다(3 − √7 = (3 + √7)(8 − 3√7) 이고 8 − 3√7 의 노름은 1 이므로 두 원소는 연관원이다). 출처는 이 계산에서 다항식을 'x^2+7' 이라 적지만 √7 의 최소다항식은 x² − 7 이고, 마지막 문장은 '(2) actually splits' 라고 적지만 (2, √7 − 1) 과 (2, √7 + 1) 은 차가 2 라서 같은 아이디얼이므로 (2) 는 그 제곱이고, 이 사이트의 말로 2 는 분기한다(이 항목의 (4)). dedekind.tex 788–794행의 각주는 (3, 1 + √7)(3, 1 − √7) 이 (3) 에 포함된다는 것을 예로 든다. 이 항목의 (4)의 3 의 분해와 같은 두 아이디얼이다(3, 1 + √7 은 아이디얼 (3, √7 + 1), 3, 1 − √7 은 아이디얼 (3, √7 − 1) 과 같다). 547–549행의 연습은 ℤ[i] 에서 (29) 를 인수분해하라고 하고, 29 ≡ 1 (mod 4) 이므로 이 항목의 (1)에 의해 29 는 갈라진다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 분해 정리의 증명 단계와 p = 2 경계를 다시 따지고 출처 오류 지적을 원문으로 확인했다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이다. 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이고 $I^2 = II$이며, 아이디얼 $(\alpha, \beta)$는 [[ideal-generated-by-two-elements-in-quadratic-ring|두 원소로 생성되는 아이디얼]]의 것, 소 아이디얼 분해는 [[existence-of-prime-ideal-factorization|소 아이디얼 분해의 존재]]의 것이다. "갈라진다, 분기한다, 관성이다"는 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 것이다. $i = \sqrt{-1}$이다. 아래에서 $p$는 [[prime-number|소수]]이다.

1. ($d = -1$) $2$는 $\mathcal{O}_{-1}$에서 분기하고, $\iota(2)\mathcal{O}_{-1} = P^2$이며 $P$는 아이디얼 $(2, i - 1)$이고 $P = (1 + i)\mathcal{O}_{-1}$이다. 홀수인 $p$는 $p \equiv 1 \pmod 4$이면 갈라지고 $p \equiv 3 \pmod 4$이면 관성이다.
2. ($d = -3$) $2$는 $\mathcal{O}_{-3}$에서 관성이다. $3$은 분기하고, $\iota(3)\mathcal{O}_{-3} = P^2$이며 $P$는 아이디얼 $(3, \frac{1 + \sqrt{-3}}{2} - 2)$이고 $P = \sqrt{-3}\,\mathcal{O}_{-3}$이다. $p \ne 2, 3$이면 $p$는 $p \equiv 1 \pmod 3$일 때 갈라지고 $p \equiv 2 \pmod 3$일 때 관성이다.
3. ($d = 5$) $2$는 $\mathcal{O}_5$에서 관성이다. $5$는 분기하고, $\iota(5)\mathcal{O}_5 = P^2$이며 $P$는 아이디얼 $(5, \frac{1 + \sqrt{5}}{2} - 3)$이고 $P = \sqrt{5}\,\mathcal{O}_5$이다. $p \ne 2, 5$이면 $p$는 $p \equiv 1, 4 \pmod 5$일 때 갈라지고 $p \equiv 2, 3 \pmod 5$일 때 관성이다.
4. ($d = 7$) $2$는 $\mathcal{O}_7$에서 분기하고, $\iota(2)\mathcal{O}_7 = P_2^2$이며 $P_2$는 아이디얼 $(2, \sqrt{7} - 1)$이고 $P_2 = (3 + \sqrt{7})\mathcal{O}_7$이다. $3$은 갈라지고, $P_3$을 아이디얼 $(3, \sqrt{7} - 1)$이라 하면 $\sigma_7(P_3)$은 아이디얼 $(3, \sqrt{7} + 1)$이고 $\iota(3)\mathcal{O}_7 = P_3\,\sigma_7(P_3)$이며
   $$
   \begin{aligned}
   P_3 &= (2 + \sqrt{7})\mathcal{O}_7, \\
   \sigma_7(P_3) &= (2 - \sqrt{7})\mathcal{O}_7
   \end{aligned}
   $$
   이다.
5. ($d = 11$) $P_2$를 아이디얼 $(2, \sqrt{11} - 1)$, $P_5$를 아이디얼 $(5, \sqrt{11} - 1)$이라 하자. $2$는 $\mathcal{O}_{11}$에서 분기하고 $5$는 갈라지며, 길이 $4$인 열 $P_2, P_2, P_5, \sigma_{11}(P_5)$는 $\iota(10)\mathcal{O}_{11}$의 소 아이디얼 분해이다. 또
   $$
   \begin{aligned}
   P_2 &= (3 + \sqrt{11})\mathcal{O}_{11}, \\
   P_5 &= (4 + \sqrt{11})\mathcal{O}_{11}, \\
   \sigma_{11}(P_5) &= (4 - \sqrt{11})\mathcal{O}_{11}
   \end{aligned}
   $$
   이고, $\operatorname{Nm}_{11}(10 - 3\sqrt{11}) = 1$이며
   $$
   \begin{aligned}
   \iota(10) = {} &(3 + \sqrt{11})^2 (4 + \sqrt{11}) \\
   &\cdot (4 - \sqrt{11})(10 - 3\sqrt{11})
   \end{aligned}
   $$
   이다.
:::

:::english
1. ($d = -1$) $2$ ramifies with $\iota(2)\mathcal{O}_{-1} = ((1 + i)\mathcal{O}_{-1})^2$; an odd prime $p$ splits if $p \equiv 1 \pmod 4$ and is inert if $p \equiv 3 \pmod 4$.
2. ($d = -3$) $2$ is inert, $3$ ramifies with $\iota(3)\mathcal{O}_{-3} = (\sqrt{-3}\,\mathcal{O}_{-3})^2$, and $p \ne 2, 3$ splits if $p \equiv 1 \pmod 3$ and is inert if $p \equiv 2 \pmod 3$.
3. ($d = 5$) $2$ is inert, $5$ ramifies with $\iota(5)\mathcal{O}_5 = (\sqrt{5}\,\mathcal{O}_5)^2$, and $p \ne 2, 5$ splits if $p \equiv \pm 1 \pmod 5$ and is inert if $p \equiv \pm 2 \pmod 5$.
4. ($d = 7$) $\iota(2)\mathcal{O}_7 = ((3 + \sqrt{7})\mathcal{O}_7)^2$ and $\iota(3)\mathcal{O}_7 = (2 + \sqrt{7})\mathcal{O}_7 \cdot (2 - \sqrt{7})\mathcal{O}_7$.
5. ($d = 11$) $\iota(10)\mathcal{O}_{11} = P_2^2 P_5 \sigma_{11}(P_5)$ with $P_2 = (3 + \sqrt{11})$, $P_5 = (4 + \sqrt{11})$, $\sigma_{11}(P_5) = (4 - \sqrt{11})$, and $\iota(10) = (3 + \sqrt{11})^2(4 + \sqrt{11})(4 - \sqrt{11})(10 - 3\sqrt{11})$ with $10 - 3\sqrt{11}$ a unit.
:::

## 직관

일반 정리를 작은 $d$에 넣어 봅니다. $2$는 $d$를 $8$로 나눈 나머지로, $d$를 나누는 홀수인 소수는 분기로, 나머지 홀수인 소수는 르장드르 기호 $\left(\frac{d}{p}\right)$로 정해지고, $d = -1, -3, 5$에서는 정수론 2 의 계산이 그 기호를 $p$의 나머지로 바꿔 줍니다. (1)은 환론 2 의 [[gaussian-primes|가우스 소수]]의 (3)과 같은 갈래, 곧 $2$, $4$로 나눈 나머지가 $1$인 소수, $3$인 소수의 세 갈래입니다.

(4)와 (5)에서는 나온 소 아이디얼마다 노름이 같은 원소를 찾아 주 아이디얼임을 보입니다. 원소가 아이디얼에 들고 그 노름의 절댓값이 아이디얼의 노름과 같으면 두 아이디얼은 같습니다.

## 증명

:::idea
분해의 종류는 [[splitting-of-primes|소수의 분해]]의 (6)과 [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]]로, 르장드르 기호는 정수론 2 의 계산으로 정한다. 생성원은 "$\alpha \in P$이고 $|\operatorname{Nm}_d(\alpha)| = [\mathcal{O}_d : P]$이면 $P = \alpha\mathcal{O}_d$"를 쓴다.
:::

:::proof
**쓰는 사실.** "분해의 (n)"은 [[splitting-of-primes|이차 수체의 정수환에서 소수의 분해]]의 (n), "기호 판정의 (n)"은 [[splitting-and-legendre-of-discriminant|르장드르 기호로 가르는 소수의 분해]]의 (n)이다. 좌표로 쓴 노름은 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (3)이다.

**보조 사실.** $P$가 아이디얼이고 $\alpha \in P$, $\alpha \ne 0$이며 $|\operatorname{Nm}_d(\alpha)| = [\mathcal{O}_d : P]$이면 $P = \alpha\mathcal{O}_d$이다. [[ideal|아이디얼]]의 (6)의 (ii)에 의해 $\alpha\mathcal{O}_d \subseteq P$이고, [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해 $[\mathcal{O}_d : \alpha\mathcal{O}_d] = |\operatorname{Nm}_d(\alpha)| = [\mathcal{O}_d : P]$이므로 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (4)에 의해 $P = \alpha\mathcal{O}_d$이다. 아래에서 $P$가 아이디얼 $(p, \eta_r)$이면 분해의 (3)에 의해 $[\mathcal{O}_d : P] = p$이고, $\alpha = \eta_r + \iota(p)\iota(q)$($q$는 정수) 꼴이면 $\alpha \in P$이다.

**1의 증명.** $-1 \equiv 3 \pmod 4$이므로 분해의 (6)에 의해 $2$는 분기하고 $P$는 아이디얼 $(2, \eta_1) = (2, i - 1)$이다. $1 + i = \eta_1 + \iota(2)$이고 $\operatorname{Nm}_{-1}(1 + i) = 1 + 1 = 2$이므로 보조 사실에 의해 $P = (1 + i)\mathcal{O}_{-1}$이다. 홀수인 $p$는 $p \nmid -1$이므로, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{p}\right)$는 $p \equiv 1 \pmod 4$이면 $1$, $p \equiv 3 \pmod 4$이면 $-1$이다. 기호 판정의 (2), (3)에 의해 차례로 갈라지고 관성이다.

**2의 증명.** $-3 = -8 + 5$이므로 $-3 \equiv 5 \pmod 8$이고, 분해의 (6)에 의해 $2$는 관성이다. $3 \mid -3$이므로 기호 판정의 (1)에 의해 $3$은 분기한다. $-3 \equiv 1 \pmod 4$, $k = -1$이므로 $\operatorname{Nm}_{-3}(\eta_2) = 4 - 2 + 1 = 3$이고 $2 \equiv 1 - 2 \pmod 3$이므로, 분해의 (4)의 (ii)에 의해 $P$는 아이디얼 $(3, \eta_2)$이다. $\sqrt{-3} = 2 \cdot \frac{1 + \sqrt{-3}}{2} - 1 = 2\eta_2 + \iota(3)$이므로 $\sqrt{-3} \in P$이고 $\operatorname{Nm}_{-3}(\sqrt{-3}) = 3$이다. 보조 사실에 의해 $P = \sqrt{-3}\,\mathcal{O}_{-3}$이다. $p \ne 2, 3$이면 [[legendre-symbol-of-three-and-five|3과 5의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-3}{p}\right)$는 $p \equiv 1 \pmod 3$이면 $1$, $p \equiv 2 \pmod 3$이면 $-1$이고, 기호 판정의 (2), (3)을 쓴다.

**3의 증명.** $5 \equiv 5 \pmod 8$이므로 분해의 (6)에 의해 $2$는 관성이다. $5 \mid 5$이므로 기호 판정의 (1)에 의해 $5$는 분기한다. $k = 1$이므로 $\operatorname{Nm}_5(\eta_3) = 9 - 3 - 1 = 5$이고 $3 \equiv 1 - 3 \pmod 5$이므로, 분해의 (4)의 (ii)에 의해 $P$는 아이디얼 $(5, \eta_3)$이다. $\sqrt{5} = 2\eta_3 + \iota(5)$이므로 $\sqrt{5} \in P$이고 $|\operatorname{Nm}_5(\sqrt{5})| = |-5| = 5$이다. 보조 사실에 의해 $P = \sqrt{5}\,\mathcal{O}_5$이다. $p \ne 2, 5$이면 3과 5의 르장드르 기호의 (2)에 의해 $\left(\frac{5}{p}\right)$는 $p \equiv 1, 4 \pmod 5$이면 $1$, $p \equiv 2, 3 \pmod 5$이면 $-1$이고, 기호 판정의 (2), (3)을 쓴다.

**4의 증명.** $7 \equiv 3 \pmod 4$이므로 분해의 (6)에 의해 $2$는 분기하고 $P_2$는 아이디얼 $(2, \eta_1) = (2, \sqrt{7} - 1)$이다. $3 + \sqrt{7} = \eta_1 + \iota(2)\iota(2)$이고 $\operatorname{Nm}_7(3 + \sqrt{7}) = 9 - 7 = 2$이므로 $P_2 = (3 + \sqrt{7})\mathcal{O}_7$이다. $3$에 대하여 $\operatorname{Nm}_7(\eta_1) = 1 - 7 = -6$이므로 $1$은 법 $3$ 근이고, $1 \not\equiv -1 \pmod 3$이므로 분해의 (4)의 (i)에 의해 $3$은 갈라지고, $P_3$은 아이디얼 $(3, \eta_1)$, $\sigma_7(P_3)$은 아이디얼 $(3, \eta_{-1}) = (3, \sqrt{7} + 1)$이며 $\iota(3)\mathcal{O}_7 = P_3\,\sigma_7(P_3)$이다. $2 + \sqrt{7} = \eta_1 + \iota(3)$이고 $|\operatorname{Nm}_7(2 + \sqrt{7})| = |4 - 7| = 3$이므로 $P_3 = (2 + \sqrt{7})\mathcal{O}_7$이다. [[conjugate-ideal|켤레 아이디얼]]의 (2)에 의해 $\sigma_7(P_3) = \sigma_7(2 + \sqrt{7})\mathcal{O}_7 = (2 - \sqrt{7})\mathcal{O}_7$이다.

**5의 증명.** $11 \equiv 3 \pmod 4$이므로 분해의 (6)에 의해 $2$는 분기하고 $\iota(2)\mathcal{O}_{11} = P_2^2$이다. $\operatorname{Nm}_{11}(\eta_1) = 1 - 11 = -10$이므로 $1$은 법 $5$ 근이고 $1 \not\equiv -1 \pmod 5$이므로, 분해의 (4)의 (i)에 의해 $5$는 갈라지고 $\iota(5)\mathcal{O}_{11} = P_5\,\sigma_{11}(P_5)$이며 $\sigma_{11}(P_5)$는 아이디얼 $(5, \eta_{-1}) = (5, \sqrt{11} + 1)$이다. [[product-of-ideals|아이디얼의 곱]]의 (3)에 의해 $\iota(10)\mathcal{O}_{11} = (\iota(2)\mathcal{O}_{11})(\iota(5)\mathcal{O}_{11})$이고, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (4)에 의해 이것은 열 $P_2, P_2, P_5, \sigma_{11}(P_5)$의 곱이다. 네 항은 분해의 (3)에 의해 $\{0\}$이 아닌 소 아이디얼이므로 이 열은 소 아이디얼 분해이다.

생성원: $3 + \sqrt{11} = \eta_1 + \iota(2)\iota(2)$이고 $|\operatorname{Nm}_{11}(3 + \sqrt{11})| = |9 - 11| = 2$, $4 + \sqrt{11} = \eta_1 + \iota(5)$이고 $\operatorname{Nm}_{11}(4 + \sqrt{11}) = 16 - 11 = 5$이므로 보조 사실에 의해 $P_2 = (3 + \sqrt{11})\mathcal{O}_{11}$, $P_5 = (4 + \sqrt{11})\mathcal{O}_{11}$이다. 켤레 아이디얼의 (2)에 의해 $\sigma_{11}(P_5) = (4 - \sqrt{11})\mathcal{O}_{11}$이다. 마지막으로 $\operatorname{Nm}_{11}(10 - 3\sqrt{11}) = 100 - 99 = 1$이고,
$$
\begin{aligned}
(3 + \sqrt{11})^2 &= 20 + 6\sqrt{11}, \\
(4 + \sqrt{11})(4 - \sqrt{11}) &= 5
\end{aligned}
$$
이고
$$
\begin{aligned}
&(100 + 30\sqrt{11}) \\
&\quad \cdot (10 - 3\sqrt{11}) = 10
\end{aligned}
$$
이므로(이 식의 왼쪽 첫 인수는 앞 두 줄의 곱이고, 계산은 $1000 - 990 = 10$이다) 마지막 등식이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 11 에서 원소로 쓴 10 의 분해]
(5)의 마지막 등식에서 $10 - 3\sqrt{11}$은 노름이 $1$이므로 [[norm-and-divisibility-in-quadratic-ring|노름과 나누어떨어짐]]의 (3)에 의해 $\mathcal{O}_{11}$의 가역원입니다. 그래서 원소로는 $\iota(10)$이 $3 + \sqrt{11}$의 제곱과 $4 + \sqrt{11}$, $4 - \sqrt{11}$의 곱에 가역원을 곱한 것이고, 세 원소는 노름의 절댓값이 소수 $2$, $5$, $5$이므로 같은 항목의 (5)에 의해 기약원입니다. 정수에서의 분해 $10 = 2 \cdot 5$와 비교하면 $2$는 같은 원소의 제곱으로, $5$는 켤레인 두 원소의 곱으로 나뉩니다.
:::

:::counterexample[d = 7 에서 아이디얼 (2, √7 + 1)]
$\iota(2)\mathcal{O}_7$을 아이디얼 $(2, \sqrt{7} - 1)$과 아이디얼 $(2, \sqrt{7} + 1)$의 곱으로 쓰면 서로 다른 두 소 아이디얼로 갈라진 것처럼 보이지만, $(\sqrt{7} + 1) - (\sqrt{7} - 1) = \iota(2)$이므로 두 아이디얼은 같습니다. 소수의 분해의 (3)의 (i)로 말하면 $1$과 $-1$은 법 $2$로 합동입니다. 그래서 이 곱은 $P_2^2$이고, $2$는 갈라지지 않고 분기합니다.
:::

## 확인 질문

:::check[$d = -3$에서 $7$은 어떻게 쪼개지는가?]
$7 \equiv 1 \pmod 3$이므로 (2)에 의해 갈라집니다. 법 $7$ 근은 $r^2 - r + 1$이 $7$의 배수인 $r$이고 $r = 3$에서 $7$이므로, 짝 근은 $1 - 3 = -2 \equiv 5 \pmod 7$입니다. $\iota(7)\mathcal{O}_{-3}$은 아이디얼 $(7, \frac{1 + \sqrt{-3}}{2} - 3)$과 아이디얼 $(7, \frac{1 + \sqrt{-3}}{2} - 5)$의 곱입니다.
:::

:::check[$d = 5$에서 $11$과 $13$은 어떻게 쪼개지는가?]
$11 \equiv 1 \pmod 5$이므로 (3)에 의해 $11$은 갈라지고, $13 \equiv 3 \pmod 5$이므로 $13$은 관성입니다. 실제로 $r^2 - r - 1$은 $r = 4$에서 $11$입니다.
:::
