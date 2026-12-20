---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "22.4절 Exercise 7, p.289 — 문제 '길이 9인 이진 BCH 부호'의 인수분해와 같은 발상(출처는 ℤ₂[x] 에서 x⁹ − 1 을 인수분해하게 한다. 이 문제는 위수가 9 인 원소의 최소다항식으로 X⁶ + X³ + 1 과 X² + X + 1 을 얻고 그것으로 BCH 부호를 만든다)"
  - ref: sudan-algebra-algorithmic-coding-theory
    loc: "3절 The Reed-Solomon Codes, Definition 3.1, p.5; Theorem 3.2 와 그 증명, pp.5–6 — 문제 '원소가 일곱인 체 위의 길이 6인 리드–솔로몬 부호'의 2와 같은 발상(출처는 차수가 k − 1 이하인 다항식의 값으로 리드–솔로몬 부호를 정하고, 0 이 아닌 다항식의 근이 차수 이하라는 것으로 최소 거리를 얻는다. 이 문제는 k = 2 에서 두 자리의 값으로 다항식과 부호어를 되찾는다)"
added: 2026-12-20
---

:::exercise[길이 9인 이진 BCH 부호]
$F = \mathbb{Z}_2$이고, $E$가 유한체, $\iota : F \to E$가 $\iota(1) = 1$인 단사인 환 준동형이며, $\omega$가 $E$의 위수가 $9$인 원소라 하자. 최소다항식 $m_\beta$는 이 $\iota$에 대한 것이다.

1. $m_\omega = X^6 + X^3 + 1$이고 $m_{\omega^3} = X^2 + X + 1$임을 보여라.
2. $\omega$, $b = 1$, $\delta = 3$으로 정한 BCH 부호 $C$의 생성 다항식과 차원을 구하고, $C = \{abcabcabc : a, b, c \in F\}$이며 $d_{\min}(C) = 3$임을 보여라.
3. $4 \le \delta \le 9$이면 $\omega$, $b = 1$, $\delta$로 정한 BCH 부호는 모두 반복 부호 $R_9$와 같음을 보이고, 그 최소 거리를 $\delta$와 비교하라.
:::

:::solution
$\mathbb{Z}_2$의 원소를 $0, 1$로 쓰고, $\iota(1) = 1$이므로 계수가 $0, 1$인 다항식은 $\iota$로 옮겨도 같은 꼴로 쓴다. 단어 $(a_1, \dots, a_9)$를 $a_1 \cdots a_9$로 쓴다.

**1.** $\omega^9 = 1$이고 $9 \nmid 3$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\omega^3 \ne 1$이다. $E$에서
$$
\begin{aligned}
&(\omega^3 - 1)(\omega^6 + \omega^3 + 1) \\
&= \omega^9 - 1 = 0
\end{aligned}
$$
이고 $E$는 체이므로 $\omega^6 + \omega^3 + 1 = 0$이다. 곧 $\omega$는 $X^6 + X^3 + 1$의 근이고 $\omega^3$은 $X^2 + X + 1$의 근이다.

$q = 2$이다. $\omega^{2^d} = \omega$인 것은 정확히 $\omega^{2^d - 1} = 1$일 때, 곧 위수의 (2)에 의해 $9 \mid 2^d - 1$일 때이다. $2^1, \dots, 2^6$을 $9$로 나눈 나머지는 $2, 4, 8, 7, 5, 1$이므로 그런 가장 작은 자연수는 $d = 6$이다. [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (1)의 (viii)에 의해 $\deg m_\omega = 6$이다. 같은 항목의 (1)의 (iii)에 의해 $m_\omega \mid X^6 + X^3 + 1$이고, 둘 다 차수가 $6$인 모닉 다항식이므로 몫은 차수가 $0$인 모닉 다항식 $1$이다. 따라서 $m_\omega = X^6 + X^3 + 1$이다.

같은 방법으로 $(\omega^3)^{2^d} = \omega^3$인 것은 정확히 $9 \mid 3(2^d - 1)$, 곧 $3 \mid 2^d - 1$일 때이고, 그런 가장 작은 자연수는 $d = 2$이다. 따라서 $\deg m_{\omega^3} = 2$이고, $m_{\omega^3} \mid X^2 + X + 1$이므로 $m_{\omega^3} = X^2 + X + 1$이다.

**2.** 지수는 $1 \le i \le 2$이다. 근으로 정한 순환 부호의 (1)의 (vi)에 의해 $m_{\omega^2} = m_\omega$이므로 $\{m_\omega, m_{\omega^2}\} = \{m_\omega\}$이고, [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (4)의 (i)에 의해 생성 다항식은 $g = m_\omega = X^6 + X^3 + 1$이다. [[bch-code|BCH 부호]]의 (2)의 (i)에 의해 차원은 $9 - 6 = 3$이다.

[[dimension-of-cyclic-code|순환 부호의 차원]]의 (1)에 의해 $x \in C$인 것은 정확히 $m = 0$이거나 $\deg m \le 2$인 $m = a + bX + cX^2$에 대하여 $\operatorname{pol}(x) = mg$일 때이다.
$$
\begin{aligned}
&(a + bX + cX^2)(1 + X^3 + X^6) \\
&= a + bX + cX^2 + aX^3 + bX^4 \\
&\quad + cX^5 + aX^6 + bX^7 + cX^8
\end{aligned}
$$
이므로 $x = abcabcabc$이다. 따라서 $C = \{abcabcabc : a, b, c \in F\}$이다. $0$이 아닌 부호어 $abcabcabc$의 해밍 무게는 $abc$의 해밍 무게의 $3$배이므로 $3$ 이상이고, $100100100$의 해밍 무게는 $3$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (1)에 의해 $d_{\min}(C) = 3$이다. 이것은 $\delta = 3$과 같다.

**3.** 지수는 $1 \le i \le \delta - 1$이고 $\delta - 1 \le 8$이다. $\omega^9 = 1$이므로 $\omega^{2^k}$는 $\omega^r$($r$은 $2^k$를 $9$로 나눈 나머지)이다. 1의 셈에서 $k = 0, \dots, 5$의 $r$은 $1, 2, 4, 8, 7, 5$이고, 같은 방법으로 $(\omega^3)^{2^k}$($k = 0, 1$)는 $\omega^3, \omega^6$이므로, 근으로 정한 순환 부호의 (1)의 (vi)에 의해 $m_{\omega^i}$는 $i \in \{1, 2, 4, 5, 7, 8\}$이면 $m_\omega$이고 $i \in \{3, 6\}$이면 $m_{\omega^3}$이다. $\delta \ge 4$이면 지수에 $1$과 $3$이 들어 있으므로 $\{m_{\omega^i} : 1 \le i \le \delta - 1\} = \{m_\omega, m_{\omega^3}\}$이다. 두 다항식은 차수가 달라 서로 다르고, 근으로 정한 순환 부호의 (1)의 (ii)에 의해 모닉 기약 다항식이므로 다항식의 최소공배수의 (5)에 의해
$$
\begin{aligned}
g &= (X^6 + X^3 + 1)(X^2 + X + 1) \\
&= X^8 + X^7 + \cdots + X + 1
\end{aligned}
$$
이다. 차원은 $9 - 8 = 1$이고, 순환 부호의 차원의 (4)의 (iii)에 의해 $w_1 = c_g = 111111111$이 기저이므로 이 부호는 $\{000000000, 111111111\} = R_9$이다. 그 최소 거리는 $9$이고, $\delta = 4$일 때 $\delta$보다 $5$만큼 크다.
:::

:::exercise[원소가 일곱인 체 위의 길이 6인 리드–솔로몬 부호]
$F = \mathbb{Z}_7$, $\omega = 3$이라 하자.

1. $\omega$가 $F$의 위수가 $6$인 원소임을 보이고, $\omega$, $b = 1$, $\delta = 5$로 정한 리드–솔로몬 부호 $C$의 생성 다항식, 차원, 최소 거리를 구하라. $C$는 몇 개 이하의 오류를 정정하는가?
2. 셋째 좌표가 $1$이고 여섯째 좌표가 $4$인 $C$의 부호어가 정확히 하나 있음을 보이고 그것을 구하라.
3. $C$에서 $r = 021004$에 가장 가까운 부호어를 구하라.
:::

:::solution
$\mathbb{Z}_7$의 원소를 $0, 1, \dots, 6$으로 줄여 쓰고 단어 $(a_1, \dots, a_6)$을 $a_1 \cdots a_6$으로 쓴다.

**1.** $3^1, 3^2, \dots, 3^6$은 차례로 $3, 2, 6, 4, 5, 1$이므로 $3^k = 1$인 가장 작은 자연수는 $6$이고, $\omega = 3$은 위수가 $6 = 7 - 1$인 원소이다. 지수는 $1 \le i \le 4$이고 $\omega^1, \dots, \omega^4 = 3, 2, 6, 4$이다. [[reed-solomon-code|리드–솔로몬 부호]]의 (2)에 의해
$$
\begin{aligned}
g &= (X - 3)(X - 2)(X - 6)(X - 4) \\
&= (X^2 + 5)(X^2 + 6X + 5) \\
&= X^4 + 6X^3 + 3X^2 + 2X + 4
\end{aligned}
$$
이다. 여기서 $(X - 3)(X - 4) = X^2 - 7X + 12 = X^2 + 5$, $(X - 2)(X - 6) = X^2 - 8X + 12 = X^2 + 6X + 5$이고, 마지막 곱은 $X^4 + 6X^3 + 10X^2 + 30X + 25$를 $7$로 줄인 것이다. 같은 항목의 (2)와 (3)에 의해 차원은 $6 - 5 + 1 = 2$이고 $d_{\min}(C) = 5$이다. $5 \ge 2 \cdot 2 + 1$이고 $5 < 2 \cdot 3 + 1$이므로 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $C$는 $2$개 이하의 오류를 정정하고 $3$개 이하의 오류는 정정하지 않는다.

**2.** 리드–솔로몬 부호의 (4)에 의해 $C = \{\operatorname{ev}(P) : P \in L_2\}$이고, $L_2$의 원소는 $P = a + bX$($a, b \in F$)이며 $P$에 $\operatorname{ev}(P)$를 대응시키는 함수는 단사이다. $\operatorname{ev}(P)$의 좌표는 차례로 $P(1), P(3), P(2), P(6), P(4), P(5)$이다. 셋째 좌표가 $1$, 여섯째 좌표가 $4$인 것은
$$
a + 2b = 1, \qquad a + 5b = 4
$$
일 때이다. 둘째 식에서 첫째 식을 빼면 $3b = 3$이고, $3$은 $\mathbb{Z}_7$의 가역원이므로 $b = 1$이며 $a = 1 - 2 = 6$이다. 거꾸로 $P = 6 + X$는 두 식을 만족한다. 따라서 그런 $P$는 하나뿐이고, $\operatorname{ev}$가 단사이므로 그런 부호어도
$$
\begin{aligned}
\operatorname{ev}(6 + X) &= (0, 2, 1, 5, 3, 4) \\
&= 021534
\end{aligned}
$$
하나뿐이다.

**3.** $c = 021534$와 $r = 021004$는 넷째와 다섯째 좌표만 다르므로 $d_{\mathrm{H}}(r, c) = 2$이다. $2 \cdot 2 = 4 < 5 = d_{\min}(C)$이므로 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 (3)에 의해 $C$에서 $r$에 가장 가까운 부호어는 $c = 021534$ 하나뿐이다.
:::

:::exercise[설계 거리 2t와 2t + 1의 이진 BCH 부호]
$F = \mathbb{Z}_2$이고 $E$, $\iota$, $n$, $\omega$는 [[bch-code|BCH 부호]]의 정의의 것이라 하자. $t$가 자연수이고 $2t + 1 \le n$이라 하자.

1. $\omega$, $b = 1$, $\delta = 2t$로 정한 BCH 부호와 $\omega$, $b = 1$, $\delta = 2t + 1$로 정한 BCH 부호는 같음을 보여라.
2. 1의 부호가 $\{0\}$이 아니면 그 최소 거리는 $2t + 1$ 이상임을 보여라.
:::

:::solution
**1.** 두 부호의 [[designed-distance-of-bch-code|BCH 부호의 최소 거리와 차원]]의 $T$를 각각 $T_{2t}$, $T_{2t+1}$이라 하자. $q = 2$, $b = 1$이므로 같은 항목의 (4)에 의해
$$
\begin{aligned}
T_{2t} &= \{m_{\omega^i} : 1 \le i \le 2t - 1, \\
&\qquad\quad 2 \nmid i\}, \\
T_{2t+1} &= \{m_{\omega^i} : 1 \le i \le 2t, \\
&\qquad\quad 2 \nmid i\}
\end{aligned}
$$
이다. $1 \le i \le 2t$인 홀수 $i$는 $2t$가 짝수이므로 모두 $2t - 1$ 이하이다. 따라서 $T_{2t} = T_{2t+1}$이고, 같은 항목의 (2)에 의해 두 부호의 생성 다항식은 $\prod_{f \in T_{2t}} f$로 같다. [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (3)에 의해 두 부호는 같다.

**2.** 1에 의해 그 부호는 $\omega$, $b = 1$, $\delta = 2t + 1$로 정한 BCH 부호이므로, BCH 부호의 최소 거리와 차원의 (1)에 의해 그 최소 거리는 $2t + 1$ 이상이다. 예컨대 길이 $9$인 앞 문제에서 $\delta = 2$로 정한 부호도 $\{abcabcabc\}$이고 최소 거리는 $3$이다.
:::

:::exercise[원소가 셋인 체 위의 길이 8인 BCH 부호]
$F = \mathbb{Z}_3$이고, $E$가 유한체, $\iota : F \to E$가 $\iota(1) = 1$인 단사인 환 준동형이며, $\omega$가 $E$의 위수가 $8$인 원소라 하자. $\omega$, $b = 1$, $\delta = 3$으로 정한 BCH 부호를 $C$라 하자.

1. $\omega^4 = -1$이고 $m_{\omega^2} = X^2 + 1$임을 보여라. 또 $m_\omega$는 $X^2 + X + 2$와 $X^2 + 2X + 2$ 가운데 하나임을 보여라.
2. $m_\omega = X^2 + X + 2$일 때 $C$의 생성 다항식과 차원을 구하라.
3. $d_{\min}(C) = 4$임을 보여라. 곧 최소 거리가 설계 거리보다 크다.
:::

:::solution
$\mathbb{Z}_3$의 원소를 $0, 1, 2$로 줄여 쓰고, 계수는 $\iota$로 옮긴 같은 꼴로 쓴다. $q = 3$이다.

**1.** $\omega^8 = 1$이고 $8 \nmid 4$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\omega^4 \ne 1$이다. $(\omega^4 - 1)(\omega^4 + 1) = \omega^8 - 1 = 0$이고 $E$는 체이므로 $\omega^4 + 1 = 0$, 곧 $\omega^4 = -1$이다. 따라서 $\omega^2$는 $X^2 + 1$의 근이다. $X^2 + 1$에 $0, 1, 2$를 넣으면 $1, 2, 2$이므로 $\mathbb{Z}_3$ 안에 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 모닉 기약 다항식이다. [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (1)의 (iv)에 의해 $m_{\omega^2} = X^2 + 1$이다.

또 $\mathbb{Z}_3[X]$에서
$$
\begin{aligned}
&(X^2 + X + 2)(X^2 + 2X + 2) \\
&= X^4 + 3X^3 + 6X^2 + 6X + 4 \\
&= X^4 + 1
\end{aligned}
$$
이므로 $E$에서 두 인수의 $\omega$에서의 값의 곱은 $\omega^4 + 1 = 0$이고, 둘 가운데 하나는 $\omega$에서 $0$이다. 두 다항식에 $0, 1, 2$를 넣으면 각각 $2, 1, 2$와 $2, 2, 1$이므로 둘 다 근이 없어 모닉 기약 다항식이다. 근으로 정한 순환 부호의 (1)의 (iv)에 의해 $\omega$에서 $0$인 쪽이 $m_\omega$이다.

**2.** 지수는 $i = 1, 2$이고, $m_\omega$와 $m_{\omega^2}$는 서로 다른 모닉 기약 다항식이므로 [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 (5)에 의해
$$
\begin{aligned}
g &= (X^2 + 1)(X^2 + X + 2) \\
&= X^4 + X^3 + 3X^2 + X + 2 \\
&= X^4 + X^3 + X + 2
\end{aligned}
$$
이다. [[bch-code|BCH 부호]]의 (2)의 (i)에 의해 $C$의 생성 다항식은 $g$이고 차원은 $8 - 4 = 4$이다.

**3.** 근으로 정한 순환 부호의 (1)의 (vi)에 의해 $m_{\omega^3} = m_{\omega^q} = m_\omega$이므로 $m_\omega(\omega^3) = 0$이고, $m_\omega \mid g$이므로 $g(\omega^3) = 0$이다. 따라서 $g$는 $\omega^1, \omega^2, \omega^3$을 모두 근으로 갖고, [[bch-bound|BCH 한계]]의 (2)를 $b = 1$, $\delta = 4$에 쓰면 $C$의 $0$이 아닌 모든 부호어의 해밍 무게는 $4$ 이상이다.

한편 $x = 02020202$이면
$$
\begin{aligned}
\operatorname{pol}(x) &= 2X(1 + X^2 + X^4 + X^6) \\
&= 2X(X^2 + 1)(X^4 + 1)
\end{aligned}
$$
이고, 1에서 $X^4 + 1 = (X^2 + X + 2)(X^2 + 2X + 2)$이므로 $g \mid \operatorname{pol}(x)$이다. [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (2)의 (ii)에 의해 $x \in C$이고 그 해밍 무게는 $4$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (1)에 의해 $d_{\min}(C) = 4$이다.

($m_\omega = X^2 + 2X + 2$이면 $g = (X^2 + 1)(X^2 + 2X + 2) = X^4 + 2X^3 + 2X + 2$이고, 같은 논법으로 차원은 $4$, 최소 거리는 $4$이다.)
:::

:::exercise[근 ω와 ω³을 갖는 길이 8인 순환 부호]
앞 문제와 같이 $F = \mathbb{Z}_3$, $E$, $\iota$, 위수가 $8$인 $\omega$를 두고, $m_\omega$가 생성하는 길이 $8$인 순환 부호를 $D$라 하자.

1. $D$의 생성 다항식은 $\omega$와 $\omega^3$을 모두 근으로 가짐을 보여라.
2. $d_{\min}(D) = 2$임을 보여라.
3. "생성 다항식이 서로 다른 $\delta - 1$개의 $\omega^i$를 근으로 가지면 최소 거리가 $\delta$ 이상이다"는 $\delta = 3$에서 성립하지 않음을 설명하라.
:::

:::solution
**1.** $D$의 생성 다항식은 $m_\omega$이고([[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (4). [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (2)의 (ii)에 의해 $m_\omega \mid X^8 - 1$이다), $m_\omega(\omega) = 0$이다. 앞 문제의 3과 같이 $m_{\omega^3} = m_\omega$이므로 $m_\omega(\omega^3) = 0$이다.

**2.** 앞 문제의 1에서 $X^4 + 1 = (X^2 + X + 2)(X^2 + 2X + 2)$이고 $m_\omega$는 두 인수 가운데 하나이므로 $m_\omega \mid X^4 + 1$이다. $\operatorname{pol}(10001000) = 1 + X^4$이므로 순환 부호의 생성 다항식의 (2)의 (ii)에 의해 $10001000 \in D$이고, 그 해밍 무게는 $2$이다. 한편 $\omega$, $b = 1$, $\delta = 2$에 [[bch-bound|BCH 한계]]의 (2)를 쓰면($m_\omega(\omega) = 0$) $D$의 $0$이 아닌 부호어의 해밍 무게는 $2$ 이상이다. 따라서 [[minimum-distance-of-linear-code|선형 부호의 최소 거리는 최소 해밍 무게이다]]의 (1)에 의해 $d_{\min}(D) = 2$이다.

**3.** $\omega \ne \omega^3$이다($\omega^2 \ne 1$이므로). 따라서 $m_\omega$는 서로 다른 $2 = 3 - 1$개의 $\omega^i$를 근으로 갖지만 $d_{\min}(D) = 2 < 3$이다. BCH 한계가 요구하는 것은 지수가 $b, b + 1, \dots, b + \delta - 2$처럼 이어진 근이고, 여기서 지수 $1$과 $3$은 이어져 있지 않다. 앞 문제의 $C$는 지수 $1, 2, 3$이 이어진 근을 가져 최소 거리가 $4$였다.
:::
