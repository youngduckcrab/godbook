---
title: 이차 수체의 정수환의 예
title_en: Examples of Rings of Integers of Quadratic Fields
aliases: [정수환의 예, 정수환의 계산 예, examples of rings of integers, "𝒪_{−1}", "𝒪_{−3}", "𝒪_5", "𝒪_{−5}"]
kind: proposition
field: number-theory
msc: ["11R11"]
level: undergrad
summary: d = −1, −3, 5, −5, −7, 2, 3, 13 의 이차 수체에서 정수환과 판별식을 구하고, (1 + √d)/2 꼴의 원소가 정수환에 드는지를 노름과 대각합으로 판정한다. d = −3, 5, −7, 13 에서는 (1 + √d)/2 가 정수환에 들고, d = −5, 3 에서는 들지 않는다. 판별식은 차례로 −4, −3, 5, −20, −7, 8, 12, 13 이다.
requires: [division-theorem, congruence-modulo-n, complex-field, gaussian-integers, real-quadratic-integers, roots-of-unity, squarefree-integer-for-quadratic-fields, quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integrality-by-norm-and-trace, integral-basis-of-quadratic-field, discriminant-of-quadratic-field, quadratic-field-examples, quadratic-integer-ring-as-lattice, subrings-z-sqrt-d-in-ring-of-integers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절 Number fields, rings of integers, and orders, Example 2.3.14, Example 2.3.15, p.30; 6.2절 Discriminants, Example 6.2.8, p.74; 20장 Exercises, 4번 p.201, 15번 p.203, 24번 p.204"
    checked: original
    note: "Example 2.3.14 는 ℚ(i) 의 정수환이 ℤ[i] 라고 적고, Example 2.3.15 는 황금비 (1 + √5)/2 가 x² − x − 1 을 만족해 정수환에 들며 ℚ(√5) 의 정수환이 ℤ[(1 + √5)/2] 라고 보인다. 이 항목의 (1), (3)이 그 두 경우이다. Example 6.2.8 은 ℚ(√5) 의 판별식 5 를 계산한다. 연습문제 4번은 (1 + √5)/2 와 (2 + √5)/2 가 대수적 정수인지를 묻는데, 이 항목의 (3)이 두 수를 판정한다. 연습문제 24번(a)는 ℚ(√5) 와 ℚ(i) 의 정수환을 구하라고 하고, 15번은 ℚ(√11) 과 ℚ(√−6) 의 정수환을 구하라고 한다. 24번(a)의 답이 이 항목의 (1), (3)이다."
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, Example [Ring of integers of K = ℚ(√3)] alg-NT/norm-trace.tex:274–286, Example [Ring of integers of K = ℚ(√5)] :287–297; Minkowski bound and class groups 장, The discriminant of a number field 절, Example [Discriminant of K = ℚ(√2)] alg-NT/classgrp.tex:199–206, Example [Discriminant of ℚ(i)] :207–228, Example [Discriminant of ℚ(√5)] :229–247"
    checked: original
    note: "norm-trace.tex 274–297행의 두 예는 ℚ(√3) 의 정수환이 ℤ[√3], ℚ(√5) 의 정수환이 ℤ[(1 + √5)/2] 라고 적는다. 이 항목의 (6)의 d = 3 과 (3)이 그 두 경우이다. classgrp.tex 199–247행은 ℚ(√2), ℚ(i), ℚ(√5) 의 판별식을 8, −4, 5 로 계산하고, 이 항목의 (6), (1), (3)의 판별식이 그 값이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체, 유리수를 복소수 자리에 쓰는 약속, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]], 판별식 $\Delta_d$는 [[discriminant-of-quadratic-field|이차 수체의 판별식]], 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]], $\iota(\mathbb{Z})[\sqrt{d}]$는 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 것이다. 가우스 정수 $\mathbb{Z}[i]$는 [[gaussian-integers|가우스 정수]], 실수의 부분환 $\mathbb{Z}[\sqrt{d}]$는 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]], $\omega_3$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 아래의 $d$는 모두 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

1. ($d = -1$) $-1 \equiv 3 \pmod 4$이고 $\mathcal{O}_{-1} = \mathbb{Z}[i]$, $\Delta_{-1} = -4$이다. $3 + 2i \in \mathcal{O}_{-1}$이고 $\operatorname{Nm}_{-1}(3 + 2i) = 13$이다.
2. ($d = -3$) $-3 \equiv 1 \pmod 4$이고 $\mathcal{O}_{-3} = \{m + n \cdot \frac{1 + \sqrt{-3}}{2} : m, n \in \mathbb{Z}\}$, $\Delta_{-3} = -3$이다. $\frac{1 + \sqrt{-3}}{2}$은 노름 $1$, 대각합 $1$이고 $X^2 - X + 1$을 옮긴 다항식의 근이다. $\omega_3 = -\frac{1}{2} + \frac{1}{2}\sqrt{-3} \in \mathcal{O}_{-3}$이고 그 좌표벡터는 $(-1, 1)$이다.
3. ($d = 5$) $5 \equiv 1 \pmod 4$이고 $\mathcal{O}_5 = \{m + n \cdot \frac{1 + \sqrt{5}}{2} : m, n \in \mathbb{Z}\}$, $\Delta_5 = 5$이다. $\frac{1 + \sqrt{5}}{2}$는 노름 $-1$, 대각합 $1$이고 $X^2 - X - 1$을 옮긴 다항식의 근이다. $\frac{3 + \sqrt{5}}{2} \in \mathcal{O}_5$이고 노름은 $1$이다. $\frac{2 + \sqrt{5}}{2} \notin \mathcal{O}_5$이고 그 노름은 $-\frac{1}{4}$이다.
4. ($d = -5$) $-5 \equiv 3 \pmod 4$이고 $\mathcal{O}_{-5} = \iota(\mathbb{Z})[\sqrt{-5}]$, $\Delta_{-5} = -20$이다. $\frac{1 + \sqrt{-5}}{2} \notin \mathcal{O}_{-5}$이고 그 노름은 $\frac{3}{2}$이다. $1 + \sqrt{-5} \in \mathcal{O}_{-5}$이고 노름은 $6$이다.
5. ($d = -7$) $-7 \equiv 1 \pmod 4$이고 $\Delta_{-7} = -7$이다. $\frac{1 + \sqrt{-7}}{2} \in \mathcal{O}_{-7}$은 노름 $2$, 대각합 $1$이고 $X^2 - X + 2$를 옮긴 다항식의 근이다.
6. ($d = 2$, $d = 3$) $2 \equiv 2$, $3 \equiv 3 \pmod 4$이고 $\mathcal{O}_2 = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{2}]\}$, $\mathcal{O}_3 = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{3}]\}$, $\Delta_2 = 8$, $\Delta_3 = 12$이다. $\frac{1 + \sqrt{3}}{2} \notin \mathcal{O}_3$이고 그 노름은 $-\frac{1}{2}$이다.
7. ($d = 13$) $13 \equiv 1 \pmod 4$이고 $\Delta_{13} = 13$이다. $\frac{1 + \sqrt{13}}{2} \in \mathcal{O}_{13}$은 노름 $-3$, 대각합 $1$이다. $\frac{1}{2} + \sqrt{13} \notin \mathcal{O}_{13}$이고 그 노름은 $-\frac{51}{4}$이다.
:::

:::english
$\iota(\mathbb{Z})$, $\sqrt{d}$, quadratic fields with the convention for rational numbers, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, the ring of integers $\mathcal{O}_d$, the discriminant $\Delta_d$, the standard integral basis $\mathcal{E}_d$ and coordinate vectors $[\alpha]_{\mathcal{E}_d}$, $\iota(\mathbb{Z})[\sqrt{d}]$, the Gaussian integers $\mathbb{Z}[i]$, $\omega_3$ and the real subring $\mathbb{Z}[\sqrt{d}]$ are as in the respective entries. Every $d$ below is a squarefree integer other than $1$.

1. ($d = -1$) $-1 \equiv 3 \pmod 4$, $\mathcal{O}_{-1} = \mathbb{Z}[i]$ and $\Delta_{-1} = -4$. $3 + 2i \in \mathcal{O}_{-1}$ and $\operatorname{Nm}_{-1}(3 + 2i) = 13$.
2. ($d = -3$) $-3 \equiv 1 \pmod 4$, $\mathcal{O}_{-3} = \{m + n \cdot \frac{1 + \sqrt{-3}}{2} : m, n \in \mathbb{Z}\}$ and $\Delta_{-3} = -3$. $\frac{1 + \sqrt{-3}}{2}$ has norm $1$ and trace $1$ and is a root of the image of $X^2 - X + 1$. $\omega_3 = -\frac{1}{2} + \frac{1}{2}\sqrt{-3} \in \mathcal{O}_{-3}$ with coordinate vector $(-1, 1)$.
3. ($d = 5$) $5 \equiv 1 \pmod 4$, $\mathcal{O}_5 = \{m + n \cdot \frac{1 + \sqrt{5}}{2} : m, n \in \mathbb{Z}\}$ and $\Delta_5 = 5$. $\frac{1 + \sqrt{5}}{2}$ has norm $-1$ and trace $1$ and is a root of the image of $X^2 - X - 1$. $\frac{3 + \sqrt{5}}{2} \in \mathcal{O}_5$ with norm $1$. $\frac{2 + \sqrt{5}}{2} \notin \mathcal{O}_5$, and its norm is $-\frac{1}{4}$.
4. ($d = -5$) $-5 \equiv 3 \pmod 4$, $\mathcal{O}_{-5} = \iota(\mathbb{Z})[\sqrt{-5}]$ and $\Delta_{-5} = -20$. $\frac{1 + \sqrt{-5}}{2} \notin \mathcal{O}_{-5}$, and its norm is $\frac{3}{2}$. $1 + \sqrt{-5} \in \mathcal{O}_{-5}$ with norm $6$.
5. ($d = -7$) $-7 \equiv 1 \pmod 4$ and $\Delta_{-7} = -7$. $\frac{1 + \sqrt{-7}}{2} \in \mathcal{O}_{-7}$ has norm $2$ and trace $1$ and is a root of the image of $X^2 - X + 2$.
6. ($d = 2$, $d = 3$) $2 \equiv 2$, $3 \equiv 3 \pmod 4$, $\mathcal{O}_2 = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{2}]\}$, $\mathcal{O}_3 = \{\iota(\beta) : \beta \in \mathbb{Z}[\sqrt{3}]\}$, $\Delta_2 = 8$ and $\Delta_3 = 12$. $\frac{1 + \sqrt{3}}{2} \notin \mathcal{O}_3$, and its norm is $-\frac{1}{2}$.
7. ($d = 13$) $13 \equiv 1 \pmod 4$ and $\Delta_{13} = 13$. $\frac{1 + \sqrt{13}}{2} \in \mathcal{O}_{13}$ has norm $-3$ and trace $1$. $\frac{1}{2} + \sqrt{13} \notin \mathcal{O}_{13}$, and its norm is $-\frac{51}{4}$.
:::

## 직관

정수환을 구하는 일은 $d$를 $4$로 나눈 나머지를 보는 일로 줄어듭니다. 나머지가 $2$나 $3$이면 정수환은 $m + n\sqrt{d}$ 전체이고 판별식은 $4d$, 나머지가 $1$이면 $\frac{1 + \sqrt{d}}{2}$가 더해지고 판별식은 $d$입니다. 음수 $d$의 나머지는 $d = 4q + r$($r \in \{1, 2, 3\}$)의 $r$이므로 $-1$은 $3$, $-3$과 $-7$은 $1$, $-5$는 $3$입니다. 부호를 바꾸면 나머지도 바뀔 수 있어서, $d = -3$에서는 $\frac{1 + \sqrt{-3}}{2}$가 정수환에 들지만 $d = 3$에서는 $\frac{1 + \sqrt{3}}{2}$가 들지 않습니다.

## 증명

:::idea
각 $d$를 $4q + r$로 써서 나머지를 정한 뒤, 정수환의 꼴의 (2), 판별식의 정의, 노름과 대각합의 식 $x^2 - dy^2$, $2x$와 노름과 대각합에 의한 판정의 (1)을 쓴다.
:::

:::proof
**쓰는 사실.** [[division-theorem|나눗셈 정리]]와 [[congruence-modulo-n|합동]]의 정의로 $-1 = 4 \cdot (-1) + 3$, $-3 = 4 \cdot (-1) + 1$, $5 = 4 \cdot 1 + 1$, $-5 = 4 \cdot (-2) + 3$, $-7 = 4 \cdot (-2) + 1$, $2 = 4 \cdot 0 + 2$, $3 = 4 \cdot 0 + 3$, $13 = 4 \cdot 3 + 1$이므로 각 합동이 성립한다. 판별식은 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 정의에서 나머지가 $1$이면 $d$, 아니면 $4d$이다. 노름과 대각합은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)로 $\operatorname{Nm}_d(x + y\sqrt{d}) = x^2 - dy^2$, $\operatorname{Tr}_d(x + y\sqrt{d}) = 2x$이고, 정수환에 드는지는 [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (1)로 정한다. 그 (1)의 마지막 문장에 의해 정수환의 원소 $\alpha$는 $X^2 - \operatorname{Tr}_d(\alpha)X + \operatorname{Nm}_d(\alpha)$를 옮긴 다항식의 근이다. $d \equiv 1 \pmod 4$일 때의 정수환의 꼴은 [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (ii)이다.

**(1)** [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 (4)의 (ii)에 의해 $\mathcal{O}_{-1} = \mathbb{Z}[i]$이다. $\Delta_{-1} = 4 \cdot (-1) = -4$이다. $3 + 2i = 3 + 2\sqrt{-1}$의 노름은 $9 - (-1) \cdot 4 = 13$, 대각합은 $6$이어서 둘 다 정수이다.

**(2)** 노름은 $\frac{1}{4} - (-3)\frac{1}{4} = 1$, 대각합은 $1$이므로 $\frac{1 + \sqrt{-3}}{2} \in \mathcal{O}_{-3}$이고 $X^2 - X + 1$을 옮긴 다항식의 근이다. $\Delta_{-3} = -3$이다. $\omega_3 = -1 + \bigl(\frac{1}{2} + \frac{1}{2}\sqrt{-3}\bigr)$이므로 $\omega_3$은 $\mathcal{O}_{-3}$에 들고(이 값은 [[quadratic-field-examples|이차 수체의 예]]의 (2)에서 노름 $1$, 대각합 $-1$로도 확인된다), [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (2)에 의해 좌표벡터는 $(-1, 1)$이다.

**(3)** $\frac{1 + \sqrt{5}}{2}$의 노름 $-1$과 대각합 $1$은 이차 수체의 예의 (3)이다. $\Delta_5 = 5$이다. $\frac{3 + \sqrt{5}}{2}$의 노름은 $\frac{9}{4} - \frac{5}{4} = 1$, 대각합은 $3$이다. $\frac{2 + \sqrt{5}}{2} = 1 + \frac{1}{2}\sqrt{5}$의 노름은 $1 - \frac{5}{4} = -\frac{1}{4}$이어서 정수가 아니다.

**(4)** 정수환의 꼴의 (2)의 (i)과 $\iota(\mathbb{Z})[\sqrt{d}]$의 정의에 의해 $\mathcal{O}_{-5} = \iota(\mathbb{Z})[\sqrt{-5}]$이고, $\Delta_{-5} = -20$이다. $\frac{1 + \sqrt{-5}}{2}$의 노름은 $\frac{1}{4} + \frac{5}{4} = \frac{3}{2}$이어서 정수가 아니다. $1 + \sqrt{-5}$의 노름은 $1 + 5 = 6$, 대각합은 $2$이다.

**(5)** 노름 $2$와 대각합 $1$은 이차 수체의 예의 (6)이다. $\Delta_{-7} = -7$이다.

**(6)** √d 가 생성하는 부분환과 정수환의 (4)의 (i)의 마지막 문장에 의해 두 정수환의 꼴이 나온다. $\Delta_2 = 8$, $\Delta_3 = 12$이다. $\frac{1 + \sqrt{3}}{2}$의 노름은 $\frac{1}{4} - \frac{3}{4} = -\frac{1}{2}$이다.

**(7)** $\Delta_{13} = 13$이다. $\frac{1 + \sqrt{13}}{2}$의 노름은 $\frac{1}{4} - \frac{13}{4} = -3$, 대각합은 $1$이다. $\frac{1}{2} + \sqrt{13}$의 노름은 $\frac{1}{4} - 13 = -\frac{51}{4}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 5 에서 좌표벡터와 곱셈 행렬]
$\frac{3 + \sqrt{5}}{2} = 1 + \frac{1 + \sqrt{5}}{2}$이므로 좌표벡터는 $(1, 1)$이고, $k = \frac{5 - 1}{4} = 1$이므로 정수 기저의 (4)의 곱셈 행렬은
$$
A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}
$$
이며 $\det A = 1$이 노름과 같습니다. 이 원소는 $\bigl(\frac{1 + \sqrt{5}}{2}\bigr)^2$과 같습니다. 정수환의 꼴의 (3)에 의해 $\bigl(\frac{1 + \sqrt{5}}{2}\bigr)^2 = \frac{1 + \sqrt{5}}{2} + 1$이기 때문입니다.
:::

:::counterexample[절댓값이 같은 판별식 8 과 −8]
판별식의 (2)는 $\Delta_d$가 같으면 $d$가 같다는 것이고, 절댓값만 같은 경우는 말하지 않습니다. $-2 = 4 \cdot (-1) + 2$이므로 $\Delta_{-2} = -8$이고 $\Delta_2 = 8$입니다. 절댓값이 같은 두 판별식이 서로 다른 두 체에서 나옵니다.
:::

## 확인 질문

:::check[$d = -11$의 판별식과 $\frac{1 + \sqrt{-11}}{2}$의 노름은?]
$-11 = 4 \cdot (-3) + 1$이므로 $\Delta_{-11} = -11$이고, 노름은 $\frac{1}{4} + \frac{11}{4} = 3$입니다. 대각합도 $1$로 정수이므로 이 원소는 $\mathcal{O}_{-11}$에 듭니다.
:::

:::check[$d = 6$에서 $\frac{1 + \sqrt{6}}{2}$는 정수환에 드는가?]
들지 않습니다. $6 \equiv 2 \pmod 4$이므로 정수환의 꼴의 (1)의 (i)에 의해 좌표 $x = y = \frac{1}{2}$이 정수여야 합니다. 노름 $\frac{1}{4} - \frac{6}{4} = -\frac{5}{4}$로도 확인됩니다.
:::
