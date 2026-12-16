---
title: 기본 가역원의 예
title_en: Examples of Fundamental Units
aliases: [기본 가역원 계산, ε_3, ε_10, ε_33, ε_37, ε_53, ε_21, examples of fundamental units]
kind: proposition
field: number-theory
msc: ["11R11", "11R27", "11D09"]
level: undergrad
summary: d = 3, 10, 33, 37, 53, 21 의 기본 가역원 ε_d 를 가장 작은 첫째 좌표로 찾고, 노름과 ε_d 가 ι(ℤ)[√d] 에 드는지에 따라 펠 방정식의 기본해, 음의 펠 방정식의 가장 작은 양의 해와 어떻게 맞물리는지 본다. d ≡ 2, 3 (mod 4) 와 d ≡ 1 (mod 8) 이면 ε_d 가 바로 해를 주고, d ≡ 5 (mod 8) 이면 d = 37 처럼 바로 주기도 하고 d = 53, 21 처럼 세제곱이 처음으로 해를 주기도 한다.
requires: [squarefree-integer-for-quadratic-fields, even-and-odd, congruence-modulo-n, order-properties-of-reals, complex-field, quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, subrings-z-sqrt-d-in-ring-of-integers, units-of-quadratic-integer-ring, fundamental-unit-of-real-quadratic-field, real-quadratic-integers, pell-equation, fundamental-solution-of-pell, negative-pell-equation, units-of-real-quadratic-ring-with-half-integers]
proof: full
sources:
  - ref: chen-napkin
    loc: "Bonus: Let's solve Pell's equation! 장, Finding fundamental units 절 alg-NT/pell.tex:132–145; Pell's equation 절, 예 'x² − 5y² = ±1' :192–224; 연습문제 [Fictitious account of the battle of Hastings] :227–243"
    checked: original
    note: "132–145행의 표는 d = 2, 3, 5, 6, 7, 10, 11 의 기본 가역원을 들고, 그 가운데 d = 3 의 2 + √3, d = 10 의 3 + √10 은 이 항목의 (1)의 (i), (ii)와 같은 수이다. 예 'x² − 5y² = ±1' 은 a² − 5b² = ±4 의 더 작은 정수 해가 없다는 것으로 u = ½ + ½√5 를 기본 가역원으로 정하고 u³ = 2 + √5, u⁶ = 9 + 4√5 를 표로 든다. 첫째 확인 질문과 같은 수이다. 연습문제 [Fictitious account of the battle of Hastings] 는 13 개의 같은 정사각형과 하나의 정사각형으로 나타나는 병사 수를 묻는 문제로, x² − 13y² = 1 꼴의 방정식에 닿는다. 둘째 확인 질문이 그 방정식의 기본해를 구한다."
  - ref: stein-algebraic-number-theory
    loc: "8.2.1절 Pell's Equation, p.93"
    checked: original
    note: "8.2.1절은 Q(√5) 의 가역원군의 생성원 √5/2 − 1/2 와 그 거듭제곱 u, …, u⁶ 을 Sage 로 늘어놓고 세제곱이 정수 좌표의 가역원을 준다고 적는다. 첫째 확인 질문이 같은 계산을 기본 가역원 (1 + √5)/2 로 한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 기본 가역원과 그 거듭제곱의 값을 다시 계산했다"
updated: 2026-12-16
---

:::statement
이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, $\iota(\mathbb{Z})$, 노름 $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $\iota(\mathbb{Z})[\sqrt{d}]$는 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 것이다. 기본 가역원 $\varepsilon_d$는 [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 것이고, 지수 $t$는 [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]의 (4)의 (ii)의 것이다. 펠 방정식과 음의 펠 방정식, 그 양의 해는 [[pell-equation|펠 방정식]]의 것이고, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다. 아래의 $d$는 모두 $1$보다 큰 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]).

다음이 성립한다.

1. ($d \equiv 2, 3 \pmod 4$)
   - (i) $\varepsilon_3 = 2 + \sqrt{3}$이고 $\operatorname{Nm}_3(\varepsilon_3) = 1$이다. 음의 펠 방정식 $x^2 - 3y^2 = -1$에는 해가 없고, $(2, 1)$은 펠 방정식 $x^2 - 3y^2 = 1$의 기본해이다.
   - (ii) $\varepsilon_{10} = 3 + \sqrt{10}$이고 $\operatorname{Nm}_{10}(\varepsilon_{10}) = -1$이다. $(3, 1)$은 음의 펠 방정식 $x^2 - 10y^2 = -1$의 가장 작은 양의 해이고, $\varepsilon_{10}^2 = 19 + 6\sqrt{10}$에서 $(19, 6)$은 펠 방정식 $x^2 - 10y^2 = 1$의 기본해이다.
2. ($d \equiv 1 \pmod 8$) $\varepsilon_{33} = 23 + 4\sqrt{33}$이고 $\operatorname{Nm}_{33}(\varepsilon_{33}) = 1$이다. 음의 펠 방정식 $x^2 - 33y^2 = -1$에는 해가 없고, $(23, 4)$는 펠 방정식 $x^2 - 33y^2 = 1$의 기본해이다.
3. ($d \equiv 5 \pmod 8$이고 $t = 1$) $\varepsilon_{37} = 6 + \sqrt{37}$이고 $\operatorname{Nm}_{37}(\varepsilon_{37}) = -1$이다. $(6, 1)$은 음의 펠 방정식 $x^2 - 37y^2 = -1$의 가장 작은 양의 해이고, $\varepsilon_{37}^2 = 73 + 12\sqrt{37}$에서 $(73, 12)$는 펠 방정식의 기본해이다.
4. ($d \equiv 5 \pmod 8$이고 $t = 3$, 노름 $-1$) $\varepsilon_{53} = \frac{7 + \sqrt{53}}{2}$이고 $\operatorname{Nm}_{53}(\varepsilon_{53}) = -1$이며
   $$
   \begin{aligned}
   \varepsilon_{53}^2 &= \frac{51 + 7\sqrt{53}}{2}, \\
   \varepsilon_{53}^3 &= 182 + 25\sqrt{53}, \\
   \varepsilon_{53}^6 &= 66249 + 9100\sqrt{53}
   \end{aligned}
   $$
   이다. $(182, 25)$는 음의 펠 방정식 $x^2 - 53y^2 = -1$의 가장 작은 양의 해이고, $(66249, 9100)$은 펠 방정식 $x^2 - 53y^2 = 1$의 기본해이다.
5. ($d \equiv 5 \pmod 8$이고 $t = 3$, 노름 $1$) $\varepsilon_{21} = \frac{5 + \sqrt{21}}{2}$이고 $\operatorname{Nm}_{21}(\varepsilon_{21}) = 1$이며
   $$
   \begin{aligned}
   \varepsilon_{21}^2 &= \frac{23 + 5\sqrt{21}}{2}, \\
   \varepsilon_{21}^3 &= 55 + 12\sqrt{21}
   \end{aligned}
   $$
   이다. 음의 펠 방정식 $x^2 - 21y^2 = -1$에는 해가 없고, $(55, 12)$는 펠 방정식 $x^2 - 21y^2 = 1$의 기본해이다.
:::

:::english
1. $\varepsilon_3 = 2 + \sqrt{3}$ (norm $1$, fundamental solution $(2, 1)$); $\varepsilon_{10} = 3 + \sqrt{10}$ (norm $-1$, least solution $(3, 1)$ of $x^2 - 10y^2 = -1$, fundamental solution $(19, 6)$).
2. $\varepsilon_{33} = 23 + 4\sqrt{33}$ (norm $1$, fundamental solution $(23, 4)$).
3. $\varepsilon_{37} = 6 + \sqrt{37}$ (norm $-1$, though $37 \equiv 5 \pmod 8$).
4. $\varepsilon_{53} = \frac{7 + \sqrt{53}}{2}$ (norm $-1$); $\varepsilon_{53}^3 = 182 + 25\sqrt{53}$ gives the least solution of $x^2 - 53y^2 = -1$ and $\varepsilon_{53}^6 = 66249 + 9100\sqrt{53}$ the fundamental solution of Pell's equation.
5. $\varepsilon_{21} = \frac{5 + \sqrt{21}}{2}$ (norm $1$); $\varepsilon_{21}^3 = 55 + 12\sqrt{21}$ gives the fundamental solution.
:::

## 직관

기본 가역원은 $a^2 - db^2 = \pm 4$를 만족하는 가장 작은 자연수 $a$로 찾습니다. $b$가 커지면 $a^2 \ge db^2 - 4$도 커지므로, 작은 $b$부터 $db^2 \pm 4$가 제곱수인지 보면 됩니다. 찾은 $\varepsilon_d$의 좌표가 정수인지(곧 $t$)와 노름의 부호, 이 두 가지가 정수론 3 의 펠 방정식과의 관계를 정합니다.

$d \equiv 1 \pmod 8$인 $33$에서는 반정수 좌표의 가역원이 없어서 정수 좌표만 찾으면 됩니다. $d \equiv 5 \pmod 8$이면 경우가 갈립니다. $37$에서는 기본 가역원의 좌표가 정수이지만, $53$과 $21$에서는 반정수이고 세제곱에서 처음 정수가 됩니다. 나머지만 보고는 어느 쪽인지 알 수 없습니다.

## 증명

:::idea
각 $d$에서 $b = 1, 2, \dots$의 순서로 $db^2 \pm 4$가 제곱수인지 보고, 그보다 큰 $b$는 $a^2 \ge db^2 - 4$로 지운다. 찾은 $\varepsilon_d$의 노름과 $t$를 반정수 좌표의 가역원과 펠 방정식의 (5)에 넣는다.
:::

:::proof
**쓰는 사실.** [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]](아래에서 "기본 가역원 항목")의 (4)에 의해 $\varepsilon_d = \frac{a_0 + b_0\sqrt{d}}{2}$이고, $a_0$은 $a^2 - db^2 = \pm 4$인 자연수 $b$가 있는 자연수 $a$ 가운데 가장 작은 것, $b_0$은 그 $b$이다. 그런 자연수 $a$, $b$에서 $a^2 = db^2 \pm 4 \ge db^2 - 4$이므로, $b \ge B$이면 $a^2 \ge dB^2 - 4$이다. 또 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)에 의해 자연수 $a$, $c$에서 $a^2 \le c^2$이면 $a \le c$이고, $a^2 < c^2$이면 $a < c$이다. 노름은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)로 $\operatorname{Nm}_d\bigl(\frac{a + b\sqrt{d}}{2}\bigr) = \frac{a^2 - db^2}{4}$이다. 아래에서 "정리"는 [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]을 가리킨다. 정리의 (5)의 (iii)에 의해 노름이 $1$이면 음의 펠 방정식에 해가 없고 $-1$이면 해가 있다. $d \equiv r \pmod n$은 [[congruence-modulo-n|합동]]의 정의대로 확인한다: $3 = 4 \cdot 0 + 3$, $10 = 4 \cdot 2 + 2$, $33 = 8 \cdot 4 + 1$, $37 = 8 \cdot 4 + 5$, $53 = 8 \cdot 6 + 5$, $21 = 8 \cdot 2 + 5$.

**(1)** (i) $b = 1$이면 $a^2$은 $3 - 4 = -1$이거나 $3 + 4 = 7$인데, $-1 < 0$이고 $2^2 < 7 < 3^2$이어서 제곱수가 아니다. $b \ge 2$이면 $a^2 \ge 12 - 4 = 8 > 2^2$이므로 $a \ge 3$이다. $a = 3$이면 $3b^2 = 9 \mp 4$는 $5$이거나 $13$인데 둘 다 $3$의 배수가 아니다. $a = 4$이면 $16 - 4 = 12 = 3 \cdot 2^2$이다. 따라서 $a_0 = 4$, $b_0 = 2$이고 $\varepsilon_3 = \frac{4 + 2\sqrt{3}}{2} = 2 + \sqrt{3}$이며 노름은 $4 - 3 = 1$이다. $3 \equiv 3 \pmod 4$이므로 정리의 (4)의 (iii)에 의해 $t = 1$이고, (4)의 (iv)의 $(x_0, y_0)$은 $(2, 1)$이다. 정리의 (5)의 (i)에 의해 $(2, 1)$은 펠 방정식의 기본해이다.

(ii) $b = 1$이면 $a^2$은 $6$이거나 $14$인데 $2^2 < 6 < 3^2 < 14 < 4^2$이다. $b \ge 2$이면 $a^2 \ge 40 - 4 = 36$이므로 $a \ge 6$이고, $a = 6$이면 $36 + 4 = 40 = 10 \cdot 2^2$이다. 따라서 $\varepsilon_{10} = \frac{6 + 2\sqrt{10}}{2} = 3 + \sqrt{10}$이고 노름은 $9 - 10 = -1$이다. $10 \equiv 2 \pmod 4$이므로 정리의 (4)의 (iii)에 의해 $t = 1$이고, 정리의 (5)의 (ii)에 의해 $(3, 1)$은 음의 펠 방정식의 가장 작은 양의 해이고, $\varepsilon_{10}^2 = 9 + 10 + 6\sqrt{10} = 19 + 6\sqrt{10}$에서 $(19, 6)$은 펠 방정식의 기본해이다.

**(2)** $33 \equiv 1 \pmod 8$이므로 정리의 (2)에 의해 $\mathcal{O}_{33}$의 가역원은 모두 $\iota(\mathbb{Z})[\sqrt{33}]$에 들고, 정리의 (1)에 의해 가역원 $\frac{a + b\sqrt{33}}{2}$의 $a$, $b$는 짝수이다. 실수부가 $1$보다 큰 가역원은 기본 가역원 항목의 (2)의 (i)에 의해 $a$, $b$가 자연수이므로, 짝수인 $b$만 보면 된다. $33 \cdot 2^2 = 132$, $33 \cdot 4^2 = 528$, $33 \cdot 6^2 = 1188$이고
$$
\begin{aligned}
11^2 &< 128 < 136 < 12^2, \\
22^2 &< 524 < 529 = 23^2 < 532, \\
34^2 &< 1184 < 1192 < 35^2
\end{aligned}
$$
이므로 $b = 2, 4, 6$에서 $33b^2 \pm 4$는 제곱수가 아니다($528 \pm 4$는 $524$, $532$이다). $b \ge 8$이면 $a^2 \ge 2112 - 4 = 2108 > 45^2 = 2025$이므로 $a \ge 46$이고, $a = 46$이면 $46^2 = 2116 = 2112 + 4$이다. 따라서 $\varepsilon_{33} = \frac{46 + 8\sqrt{33}}{2} = 23 + 4\sqrt{33}$이고 노름은 $529 - 528 = 1$이다. $\varepsilon_{33} \in \iota(\mathbb{Z})[\sqrt{33}]$이므로 $t = 1$이고 정리의 (5)의 (i)에 의해 $(23, 4)$는 펠 방정식의 기본해이다.

**(3)** $b = 1$이면 $a^2$은 $33$이거나 $41$인데 $5^2 < 33 < 6^2 < 41 < 7^2$이다. $b \ge 2$이면 $a^2 \ge 148 - 4 = 144$이므로 $a \ge 12$이고, $a = 12$이면 $144 + 4 = 148 = 37 \cdot 2^2$이다. 따라서 $\varepsilon_{37} = \frac{12 + 2\sqrt{37}}{2} = 6 + \sqrt{37} \in \iota(\mathbb{Z})[\sqrt{37}]$이고 $t = 1$이며, 노름은 $36 - 37 = -1$이다. 정리의 (5)의 (ii)에 의해 $(6, 1)$은 음의 펠 방정식의 가장 작은 양의 해이고, $\varepsilon_{37}^2 = 36 + 37 + 12\sqrt{37} = 73 + 12\sqrt{37}$에서 $(73, 12)$는 펠 방정식의 기본해이다.

**(4)** $b = 1$이면 $a^2$은 $49$이거나 $57$이고, $49 = 7^2$이며 $7^2 < 57 < 8^2$이다. $b \ge 2$이면 $a^2 \ge 212 - 4 = 208 > 7^2$이므로 $a > 7$이다. 따라서 $a_0 = 7$, $b_0 = 1$이고 $\varepsilon_{53} = \frac{7 + \sqrt{53}}{2}$이며 노름은 $\frac{49 - 53}{4} = -1$이다. $7$과 $1$이 홀수이므로 정리의 (1)에 의해 $\varepsilon_{53} \notin \iota(\mathbb{Z})[\sqrt{53}]$이고 $t = 3$이다. 정리의 (3)의 식에 $a = 7$, $b = 1$, $e = -1$을 넣으면
$$
\begin{aligned}
\varepsilon_{53}^2 &= \frac{(49 + 2) + 7\sqrt{53}}{2}, \\
\varepsilon_{53}^3 &= \frac{7 \cdot 52 + 50\sqrt{53}}{2} \\
&= 182 + 25\sqrt{53}
\end{aligned}
$$
이다. 정리의 (5)의 (ii)에 의해 $(182, 25)$는 음의 펠 방정식의 가장 작은 양의 해이고($182^2 - 53 \cdot 25^2 = 33124 - 33125 = -1$), 펠 방정식의 기본해는 $\varepsilon_{53}^6$에서 오며
$$
\begin{aligned}
\varepsilon_{53}^6 &= (182 + 25\sqrt{53})^2 \\
&= 33124 + 33125 + 9100\sqrt{53} \\
&= 66249 + 9100\sqrt{53}
\end{aligned}
$$
이다($2 \cdot 182 \cdot 25 = 9100$).

**(5)** $b = 1$이면 $a^2$은 $17$이거나 $25$이고, $4^2 < 17 < 5^2 = 25$이다. $b \ge 2$이면 $a^2 \ge 84 - 4 = 80 > 5^2$이므로 $a > 5$이다. 따라서 $\varepsilon_{21} = \frac{5 + \sqrt{21}}{2}$이고 노름은 $\frac{25 - 21}{4} = 1$이다. $5$와 $1$이 홀수이므로 정리의 (1)에 의해 $t = 3$이다. 정리의 (3)의 식에 $a = 5$, $b = 1$, $e = 1$을 넣으면
$$
\begin{aligned}
\varepsilon_{21}^2 &= \frac{(25 - 2) + 5\sqrt{21}}{2}, \\
\varepsilon_{21}^3 &= \frac{5 \cdot 22 + 24\sqrt{21}}{2} \\
&= 55 + 12\sqrt{21}
\end{aligned}
$$
이다. 노름이 $1$이므로 음의 펠 방정식에는 해가 없고, 정리의 (5)의 (i)에 의해 $(55, 12)$는 펠 방정식의 기본해이다($55^2 - 21 \cdot 12^2 = 3025 - 3024 = 1$). $\blacksquare$
:::

## 예시와 반례

:::example[나머지만으로는 t 가 정해지지 않는다]
$37$, $53$, $21$은 모두 $8$로 나눈 나머지가 $5$입니다. 그런데 (3)에서 $\varepsilon_{37} = 6 + \sqrt{37}$은 좌표가 정수이고, (4)와 (5)에서 $\varepsilon_{53}$, $\varepsilon_{21}$은 좌표가 반정수입니다. [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]의 (4)의 (iii)은 $t = 3$이면 $d \equiv 5 \pmod 8$이라는 한 방향만 말하고, $d \equiv 5 \pmod 8$이라고 $t = 3$인 것은 아닙니다.
:::

:::counterexample[d = 21 에서 ε_21 은 펠 방정식의 해가 아니다]
$\varepsilon_{21}$의 노름은 $1$이지만 $\varepsilon_{21} = \frac{5 + \sqrt{21}}{2}$의 좌표 $\frac{5}{2}$, $\frac{1}{2}$은 정수가 아니어서 펠 방정식 $x^2 - 21y^2 = 1$의 해를 주지 않습니다. 제곱 $\frac{23 + 5\sqrt{21}}{2}$도 마찬가지이고, 해는 세제곱 $55 + 12\sqrt{21}$에서 처음 나옵니다. 노름이 $1$인 것만으로는 $\varepsilon_d$가 펠 방정식의 기본해를 주지 않고, 좌표가 정수라는 것($t = 1$)이 함께 필요합니다.
:::

## 확인 질문

:::check[$d = 5$에서 음의 펠 방정식 $x^2 - 5y^2 = -1$의 가장 작은 양의 해는?]
$(2, 1)$입니다. $a = 1$, $b = 1$에서 $1 - 5 = -4$이므로 가장 작은 자연수 $a$는 $1$이고 $\varepsilon_5 = \frac{1 + \sqrt{5}}{2}$, 노름은 $-1$입니다. 좌표를 두 배 한 $1$, $1$이 홀수이므로 $t = 3$이고, [[units-of-real-quadratic-ring-with-half-integers|반정수 좌표의 가역원과 펠 방정식]]의 (3)의 식에 $a = b = 1$, $e = -1$을 넣으면 $\varepsilon_5^3 = \frac{1 \cdot 4 + 1 \cdot 2\sqrt{5}}{2} = 2 + \sqrt{5}$입니다. 그 (5)의 (ii)에 의해 $(2, 1)$이 가장 작은 양의 해이고, 펠 방정식의 기본해는 $\varepsilon_5^6 = (2 + \sqrt{5})^2 = 9 + 4\sqrt{5}$에서 $(9, 4)$입니다.
:::

:::check[$d = 13$에서 펠 방정식 $x^2 - 13y^2 = 1$의 기본해는?]
$(649, 180)$입니다. [[fundamental-unit-of-real-quadratic-field|실이차체의 기본 가역원]]의 예시 'd = 13 의 기본 가역원 (3 + √13)/2' 에서 $\varepsilon_{13} = \frac{3 + \sqrt{13}}{2}$이고 노름은 $-1$입니다. $3$, $1$이 홀수이므로 $t = 3$이고, 반정수 좌표의 가역원과 펠 방정식의 (3)의 식에 $a = 3$, $b = 1$, $e = -1$을 넣으면 $\varepsilon_{13}^3 = \frac{3 \cdot 12 + 10\sqrt{13}}{2} = 18 + 5\sqrt{13}$입니다. 그 (5)의 (ii)에 의해 펠 방정식의 기본해는 $\varepsilon_{13}^6 = (18 + 5\sqrt{13})^2 = 324 + 325 + 180\sqrt{13} = 649 + 180\sqrt{13}$에서 옵니다.
:::
