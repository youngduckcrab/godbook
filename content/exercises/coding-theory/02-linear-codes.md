---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercises, 연습문제 18 (p.111) — 문제 '한 자리의 값이 0이 아닌 부호어의 개수'의 1과 같은 발상(출처는 이진 선형 부호에서 i번째 좌표가 모두 0이거나 정확히 반이 0임을 보이게 한다)"
added: 2026-12-20
---

이 파일에서 정수 $j$에 대하여 $\mathbb{Z}_p$의 원소 $[j]$를 $j$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓴다.

:::exercise[원소가 다섯인 체 위의 길이 5, 차원 2인 선형 부호]
$F = \mathbb{Z}_5$이고 $\mathbf{g}_1 = 10111$, $\mathbf{g}_2 = 01123$이며, $G \in M_{5 \times 2}(F)$는 열이 차례로 $\mathbf{g}_1$, $\mathbf{g}_2$인 행렬, $C = \operatorname{Ran} T_G$라 하자.

1. $G$가 $C$의 생성 행렬이고 $C$의 차원이 $2$임을 보여라.
2. $C$의 $0$이 아닌 부호어의 해밍 무게를 모두 구하여 해밍 무게가 $4$인 것과 $5$인 것의 개수를 세고, $d_{\min}(C)$와 $C$가 정정하는 오류의 최대 개수를 구하라.
3. 행이 차례로 $44100$, $43010$, $42001$인 $H \in M_{3 \times 5}(F)$가 $C$의 검사 행렬임을 보여라.
4. $C \cap C^{\perp} = \{0\}$임을 보여라.
:::

:::solution
**1.** $G$는 $I_2$와, 행이 차례로 $(1, 1)$, $(1, 2)$, $(1, 3)$인 $A \in M_{3 \times 2}(F)$를 위아래로 붙인 행렬이다. [[parity-check-matrix|검사 행렬]]의 (6)의 (iii)에 의해 $G$의 열은 일차독립이고, [[generator-matrix|생성 행렬]]의 (1)에 의해 $G$는 $C = \operatorname{Ran} T_G$의 생성 행렬이며 $C$의 차원은 열의 개수 $2$이다.

**2.** 생성 행렬의 (2)에 의해 $C = \{G(a, b) : a, b \in F\}$이고, 행렬의 곱을 성분으로 계산하면
$$
\begin{aligned}
G(a, b) &= (a,\ b,\ a + b, \\
&\qquad a + 2b,\ a + 3b)
\end{aligned}
$$
이다. $(a, b) \ne (0, 0)$인 $24$개를 네 경우로 나눈다.

- $a = 0$, $b \ne 0$: $(0, b, b, 2b, 3b)$이고 $b$, $2b$, $3b$는 $0$이 아니므로 해밍 무게 $4$이다. $4$개.
- $a \ne 0$, $b = 0$: $(a, 0, a, a, a)$이므로 해밍 무게 $4$이다. $4$개.
- $a \ne 0$, $b \ne 0$이면 처음 두 좌표는 $0$이 아니다. $j \in \{1, 2, 3, 4\}$에 대하여 $a + jb = 0$인 것은 정확히 $j = -ab^{-1}$일 때이므로, $a + b$, $a + 2b$, $a + 3b$ 가운데 $0$인 것은 많아야 하나이고, $-ab^{-1} = 4$, 곧 $a = b$일 때만 하나도 없다.
  - $a = b$: 해밍 무게 $5$이다. $4$개.
  - $a \ne b$: 해밍 무게 $4$이다. $4 \cdot 3 = 12$개.

따라서 $0$이 아닌 부호어 가운데 해밍 무게가 $4$인 것이 $20$개, $5$인 것이 $4$개이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d_{\min}(C) = 4$이다. 같은 항목의 (3)의 (ii)에 의해 $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $4 \ge 2t + 1$, 곧 $t \le 1$일 때이므로 최대 개수는 $1$이다.

**3.** $H$의 행을 $\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3$이라 하면
$$
\begin{aligned}
\mathbf{r}_1 \cdot \mathbf{g}_1 &= 4 + 1 = 0, \\
\mathbf{r}_1 \cdot \mathbf{g}_2 &= 4 + 1 = 0, \\
\mathbf{r}_2 \cdot \mathbf{g}_1 &= 4 + 1 = 0, \\
\mathbf{r}_2 \cdot \mathbf{g}_2 &= 3 + 2 = 0, \\
\mathbf{r}_3 \cdot \mathbf{g}_1 &= 4 + 1 = 0, \\
\mathbf{r}_3 \cdot \mathbf{g}_2 &= 2 + 3 = 0
\end{aligned}
$$
이므로 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (4)에 의해 $HG = O$이다. $H = (B \mid I_3)$이고 $B$의 행은 $(4, 4)$, $(4, 3)$, $(4, 2)$이므로 검사 행렬의 (6)의 (iii)에 의해 $H$의 행은 일차독립이다. $G$의 열은 일차독립이고 $H \in M_{(5-2) \times 5}(F)$이므로 검사 행렬의 (3)의 (ii)에 의해 $\operatorname{Ran} T_G = \operatorname{Ker} T_H$이고 $H$는 $C$의 검사 행렬이다.

**4.** [[dual-code|쌍대 부호]]의 (2)의 (i)에 의해 $C^{\perp} = \{x : x \cdot \mathbf{g}_1 = 0,\ x \cdot \mathbf{g}_2 = 0\}$이다. 직접 계산하면 $\mathbf{g}_1 \cdot \mathbf{g}_1 = 1 + 1 + 1 + 1 = 4$, $\mathbf{g}_1 \cdot \mathbf{g}_2 = 1 + 2 + 3 = 1$, $\mathbf{g}_2 \cdot \mathbf{g}_2 = 1 + 1 + 4 + 9 = 0$이다. $x = a\mathbf{g}_1 + b\mathbf{g}_2 \in C$이면 표준 쌍선형 형식의 (1)의 (i), (ii)에 의해
$$
\begin{aligned}
x \cdot \mathbf{g}_1 &= 4a + b, \\
x \cdot \mathbf{g}_2 &= a
\end{aligned}
$$
이다. $x \in C^{\perp}$이면 $a = 0$이고 $b = 4a + b = 0$이므로 $x = 0$이다. $0 \in C \cap C^{\perp}$이므로 $C \cap C^{\perp} = \{0\}$이다.
:::

:::exercise[한 자리의 값이 0이 아닌 부호어의 개수]
$F$가 유한체, $q = |F|$이고 $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $1$ 이상이라 하자. $M$을 $c_i \ne 0$인 $c \in C$가 있는 번호 $i \in \{1, \dots, n\}$ 전체의 집합이라 하고 $m = |M|$이라 하자.

1. $i \in M$이면 $c_i \ne 0$인 $c \in C$가 정확히 $q^k - q^{k-1}$개임을 보여라.
2. $C$의 모든 부호어의 해밍 무게의 합이 $m(q - 1)q^{k-1}$임을 보여라.
3. 실수로 보아 $d_{\min}(C) \le \dfrac{m(q - 1)q^{k-1}}{q^k - 1}$임을 보여라.
4. 문제 '원소가 다섯인 체 위의 길이 5, 차원 2인 선형 부호'의 $C$에서 2와 3을 확인하라.
:::

:::solution
**1.** $K = \{c \in C : c_i = 0\}$이라 하고, $b \in F$마다 $C_b = \{c \in C : c_i = b\}$라 하자. $C_0 = K$이다. $i \in M$이므로 $c^{\ast}_i = a \ne 0$인 $c^{\ast} \in C$가 있고, 모든 $b \in F$에서 $c_b := (ba^{-1})c^{\ast}$는 [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $C$에 속하며 $i$번째 좌표가 $b$이다. 곧 모든 $C_b$는 공집합이 아니다.

$x \in K$이면 $c_b + x \in C$이고 그 $i$번째 좌표는 $b + 0 = b$이므로 $c_b + x \in C_b$이다. 거꾸로 $c \in C_b$이면 $c - c_b \in C$이고 $i$번째 좌표가 $0$이므로 $c - c_b \in K$이다. 따라서 $x$를 $c_b + x$로 보내는 함수 $K \to C_b$는 전단사이고(역함수는 $c$를 $c - c_b$로 보낸다), 모든 $C_b$는 원소가 $|K|$개이다. $C_b$는 $c$를 $c_i$로 보내는 함수 $C \to F$의 $b$ 위의 섬유이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)과 선형 부호의 (1)의 (iii)에 의해 $q^k = |C| = q|K|$이고, $q \ne 0$이므로 $|K| = q^{k-1}$이다. 구하는 집합은 $C - K$이므로 [[disjoint-union-count|서로소인 합집합의 원소 개수]]의 (2)에 의해 원소가 $q^k - q^{k-1}$개이다.

**2.** $R = \{(c, i) \in C \times \{1, \dots, n\} : c_i \ne 0\}$이라 하고 [[double-counting|두 가지로 세기]]의 (3)을 쓴다. $c \in C$이면 $R_c = D(c, 0)$이므로 [[hamming-weight|해밍 무게]]의 (1)에 의해 $|R_c| = \operatorname{wt}(c)$이다. $i$에 대하여 $R^i = \{c \in C : c_i \ne 0\}$은 $i \in M$이면 1에 의해 원소가 $q^k - q^{k-1} = (q - 1)q^{k-1}$개이고, $i \notin M$이면 공집합이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)와 (4)의 (iv)에 의해
$$
\begin{aligned}
\sum_{c \in C} \operatorname{wt}(c) &= \sum_{i \in \{1, \dots, n\}} |R^i| \\
&= \sum_{i \in M} (q - 1)q^{k-1} + \sum_{i \notin M} 0 \\
&= m(q - 1)q^{k-1}
\end{aligned}
$$
이다. 둘째 합은 $\{1, \dots, n\} - M$ 위의 합이다.

**3.** $E = C - \{0\}$이라 하면 서로소인 합집합의 원소 개수의 (2)에 의해 $|E| = q^k - 1$이고, $k \ge 1$, $q \ge 2$이므로 $q^k - 1 > 0$이다. 유한집합 위의 합의 (5)의 (ii)와 (1)의 (iii)에 의해 $\sum_{c \in C} \operatorname{wt}(c) = \sum_{c \in E} \operatorname{wt}(c) + \operatorname{wt}(0)$이고 $\operatorname{wt}(0) = 0$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 모든 $c \in E$에서 $\operatorname{wt}(c) \ge d_{\min}(C)$이므로, 유한집합 위의 합의 (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
(q^k - 1)\,d_{\min}(C) &\le \sum_{c \in E} \operatorname{wt}(c) \\
&= m(q - 1)q^{k-1}
\end{aligned}
$$
이다. 양변을 양수 $q^k - 1$로 나누면 된다.

**4.** 그 문제의 $\mathbf{g}_1 = 10111$은 첫째, 셋째, 넷째, 다섯째 좌표가, $\mathbf{g}_2 = 01123$은 둘째 좌표가 $0$이 아니므로 $M = \{1, \dots, 5\}$, $m = 5$이다. $q = 5$, $k = 2$이므로 2의 값은 $5 \cdot 4 \cdot 5 = 100$이고, 그 문제의 2에서 센 해밍 무게로 계산한 $20 \cdot 4 + 4 \cdot 5 = 100$과 같다. 3의 상한은 $\dfrac{100}{24} < 5$이므로 정수 $d_{\min}(C)$는 $4$ 이하이고, 실제로 $d_{\min}(C) = 4$이다.
:::

:::exercise[길이 2인 자기 쌍대 부호]
$F$가 유한체일 때 $F$ 위의 길이 $2$인 자기 쌍대 부호를 생각한다.

1. $F$ 위의 길이 $2$인 선형 부호 $C$가 자기 쌍대 부호인 것은 정확히 $C = \operatorname{span}_F(\mathbf{g})$이고 $\mathbf{g} \cdot \mathbf{g} = 0$인 $\mathbf{g} \in F^2 - \{0\}$이 있을 때임을 보여라.
2. $F = \mathbb{Z}_2$, $\mathbb{Z}_3$, $\mathbb{Z}_5$ 각각에서 길이 $2$인 자기 쌍대 부호를 모두 구하라.
:::

:::solution
**1.** *자기 쌍대 부호라 하자.* [[dual-code|쌍대 부호]]의 (6)에 의해 $2 = 2k$이므로 차원은 $k = 1$이다. [[generator-matrix|생성 행렬]]의 (3)에 의해 $C$에는 생성 행렬 $G \in M_{2 \times 1}(F)$가 있고, 그 열 $\mathbf{g}$는 생성 행렬의 정의에 의해 일차독립인 길이 $1$인 열이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 $\mathbf{g} \ne 0$이며, $C = \operatorname{span}_F(\mathbf{g})$이다. $\mathbf{g} \in C = C^{\perp}$이므로 쌍대 부호의 정의에 의해 $\mathbf{g} \cdot \mathbf{g} = 0$이다.

*거꾸로* $C = \operatorname{span}_F(\mathbf{g})$, $\mathbf{g} \ne 0$, $\mathbf{g} \cdot \mathbf{g} = 0$이라 하자. [[linear-code|선형 부호]]의 (2)의 (iii)에 의해 $C$는 선형 부호이고, 체 위의 생성과 일차독립의 (3)의 (iii)에 의해 길이 $1$인 열 $\mathbf{g}$는 일차독립이며 $C$를 생성하므로 $C$의 기저이다. [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $C$의 차원은 $1$이다. 쌍대 부호의 (2)의 (i)에 의해 $C^{\perp} = \{x \in F^2 : x \cdot \mathbf{g} = 0\}$이고, $C$의 원소 $t\mathbf{g}$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)의 (ii)에 의해 $(t\mathbf{g}) \cdot \mathbf{g} = t(\mathbf{g} \cdot \mathbf{g}) = 0$을 만족한다. 따라서 $C \subseteq C^{\perp}$이고 $2 = 2 \cdot 1$이므로 쌍대 부호의 (6)에 의해 $C$는 자기 쌍대 부호이다.

$\mathbf{g} = (a, b)$이면 $\mathbf{g} \cdot \mathbf{g} = a^2 + b^2$이다. 또 $t \ne 0$이면 $\operatorname{span}_F(t\mathbf{g}) = \operatorname{span}_F(\mathbf{g})$이다(체 위의 생성과 일차독립의 (2)의 (iii)을 두 방향으로 쓴다).

**2.** 1에 의해 $a^2 + b^2 = 0$인 $(a, b) \ne (0, 0)$을 찾으면 된다.

- $\mathbb{Z}_2$: 제곱은 $0^2 = 0$, $1^2 = 1$이므로 $(1, 1)$만 조건을 만족한다. 길이 $2$인 자기 쌍대 부호는 $\{00, 11\}$ 하나이다.
- $\mathbb{Z}_3$: $1^2 = 1$, $2^2 = 4 = 1$이므로 $0$이 아닌 원소의 제곱은 모두 $1$이다. $(a, b) \ne (0, 0)$이면 $a^2 + b^2$은 $1$이나 $1 + 1 = 2$이고 $0$이 아니므로, 길이 $2$인 자기 쌍대 부호는 없다.
- $\mathbb{Z}_5$: $0$이 아닌 원소의 제곱은 $1^2 = 1$, $2^2 = 4$, $3^2 = 4$, $4^2 = 1$이다. $a = 0$이면 $b^2 = 0$이어서 $b = 0$이므로 $a \ne 0$이고, 같은 까닭으로 $b \ne 0$이다. $t = a^{-1}$로 두면 $t\mathbf{g} = (1, u)$, $u = a^{-1}b$이고 $1 + u^2 = t^2(a^2 + b^2) = 0$, 곧 $u^2 = 4$이므로 $u = 2$이거나 $u = 3$이다. 실제로 $1 + 4 = 5 = 0$이므로 둘 다 조건을 만족한다. 따라서 자기 쌍대 부호는
  $$
  \begin{aligned}
  &\operatorname{span}_F(12) \\
  &\quad = \{00, 12, 24, 31, 43\}, \\
  &\operatorname{span}_F(13) \\
  &\quad = \{00, 13, 21, 34, 42\}
  \end{aligned}
  $$
  둘이고, $12$가 뒤의 것에 들지 않으므로 둘은 다르다.
:::

:::exercise[합과 교집합의 쌍대 부호]
$F$가 유한체, $n$이 자연수이고 $C$, $D$가 $F$ 위의 길이 $n$인 선형 부호라 하자. $C + D = \{c + d : c \in C,\ d \in D\}$로 쓴다.

1. $C + D$는 $F$ 위의 길이 $n$인 선형 부호임을 보여라.
2. $(C + D)^{\perp} = C^{\perp} \cap D^{\perp}$임을 보여라.
3. $(C \cap D)^{\perp} = C^{\perp} + D^{\perp}$임을 보여라.
4. $F = \mathbb{Z}_2$, $n = 3$, $C = \{000, 111\}$, $D = \{000, 100\}$일 때 3의 양변이 모두 $F^3$임을 직접 확인하라.
:::

:::solution
**1.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (i)로 확인한다. [[linear-code|선형 부호]]의 (1)의 (i)에 의해 $0 \in C$, $0 \in D$이므로 $0 = 0 + 0 \in C + D$이다. $c + d$, $c' + d' \in C + D$와 $\alpha \in F$에 대하여 $(c + d) + (c' + d') = (c + c') + (d + d')$이고 $\alpha(c + d) = \alpha c + \alpha d$이며, 같은 항목에 의해 $c + c'$, $\alpha c \in C$, $d + d'$, $\alpha d \in D$이다. 따라서 $C + D$는 $F^n$의 부분공간, 곧 선형 부호이다.

**2.** $c \in C$이면 $c = c + 0 \in C + D$이므로 $C \subseteq C + D$이고, 같은 방법으로 $D \subseteq C + D$이다. [[dual-code|쌍대 부호]]의 (5)에 의해 $(C + D)^{\perp} \subseteq C^{\perp}$이고 $(C + D)^{\perp} \subseteq D^{\perp}$이다. 거꾸로 $x \in C^{\perp} \cap D^{\perp}$이면 모든 $c \in C$, $d \in D$에서 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]의 (1)의 (iii)에 의해 $x \cdot (c + d) = x \cdot c + x \cdot d = 0 + 0 = 0$이므로 $x \in (C + D)^{\perp}$이다.

**3.** 쌍대 부호의 (1)에 의해 $C^{\perp}$, $D^{\perp}$은 선형 부호이므로 2를 그 둘에 쓰고 쌍대 부호의 (4)를 쓰면
$$
\begin{aligned}
(C^{\perp} + D^{\perp})^{\perp} &= (C^{\perp})^{\perp} \cap (D^{\perp})^{\perp} \\
&= C \cap D
\end{aligned}
$$
이다. 1에 의해 $C^{\perp} + D^{\perp}$은 선형 부호이므로 양변의 쌍대 부호를 취하고 다시 (4)를 쓰면 $C^{\perp} + D^{\perp} = (C \cap D)^{\perp}$이다. ($C \cap D$가 선형 부호라는 것은 선형 부호의 (3)이다.)

**4.** $C \cap D = \{000\}$이므로 쌍대 부호의 (2)의 (iii)에 의해 왼쪽은 $F^3$이다. 오른쪽: $C = \operatorname{span}_F(111)$, $D = \operatorname{span}_F(100)$이므로 쌍대 부호의 (2)의 (i)과 표준 쌍선형 형식의 (2)의 (i)에 의해 $D^{\perp} = \{x : x_1 = 0\}$이고, $C^{\perp} = \{x : x_1 + x_2 + x_3 = 0\}$이다. $101 \in C^{\perp}$, $001 \in D^{\perp}$이므로 $100 = 101 + 001 \in C^{\perp} + D^{\perp}$이고, $010$, $001$은 $D^{\perp}$의 원소에 $C^{\perp}$의 원소 $000$을 더한 것이다. $C^{\perp} + D^{\perp}$은 1에 의해 $F^3$의 부분공간이고 $e_1$, $e_2$, $e_3$을 품으므로 체 위의 생성과 일차독립의 (2)의 (ii)에 의해 $\operatorname{span}_F(e_1, e_2, e_3) = F^3$을 품는다([[basis-over-a-field|체 위의 기저와 좌표]]의 (4)). 따라서 오른쪽도 $F^3$이다.
:::

:::exercise[생성 행렬의 개수]
$F$가 유한체, $q = |F|$이고 $C$가 $F$ 위의 길이 $n$인 선형 부호로서 차원 $k$가 $1$ 이상이라 하자. $1 \le i \le k$인 정수 $i$마다 $L_i$를, 모든 항이 $C$에 속하고 일차독립인 $F^n$의 원소의 길이 $i$인 열 전체의 집합이라 하자.

1. $|L_1| = q^k - 1$이고, $1 \le i < k$이면 $|L_{i+1}| = |L_i| \cdot (q^k - q^i)$임을 보여라.
2. $C$의 생성 행렬은 정확히 $|L_k|$개임을 보여라.
3. $q = 3$, $k = 2$일 때와 $q = 5$, $k = 2$일 때 생성 행렬의 개수를 구하고, $q = 2$, $k = 1$일 때의 값이 [[generator-matrix|생성 행렬]]의 (5)와 맞음을 확인하라.
:::

:::solution
[[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $|C| = q^k$이다.

**1.** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 길이 $1$인 열 $v$가 일차독립인 것은 정확히 $v \ne 0$일 때이므로 $L_1$은 $C - \{0\}$의 원소 하나로 된 열 전체이고 $|L_1| = q^k - 1$이다([[disjoint-union-count|서로소인 합집합의 원소 개수]]의 (2)).

$1 \le i < k$라 하자. 같은 항목의 (3)의 (v)에 의해 $L_{i+1}$의 열에서 마지막 항을 뗀 열은 $L_i$에 속하므로, 그렇게 떼는 함수 $p : L_{i+1} \to L_i$가 정해진다. $(v_1, \dots, v_i) \in L_i$를 하나 정하고 $S = \operatorname{span}_F(v_1, \dots, v_i)$라 하자.

- $C$는 $F^n$의 부분공간이고 모든 $v_j$가 $C$에 속하므로 같은 항목의 (2)의 (ii)에 의해 $S \subseteq C$이다.
- 스칼라의 열 $\alpha \in F^i$에 $\sum_{j=1}^{i} \alpha_j v_j$를 대응시키는 함수 $F^i \to S$는 생성의 정의에 의해 전사이고, 같은 항목의 (3)의 (iv)에 의해 단사이다. 따라서 [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소 개수]]의 (2)에 의해 $|S| = |F^i| = q^i$이다.
- 같은 항목의 (4)의 (i)에 의해 $x \in C$에 대하여 $(v_1, \dots, v_i, x) \in L_{i+1}$인 것은 정확히 $x \in C - S$일 때이다. 따라서 $p$의 $(v_1, \dots, v_i)$ 위의 섬유는 $x \in C - S$에 열 $(v_1, \dots, v_i, x)$를 대응시킨 것과 일대일이고, 원소가 $|C - S| = q^k - q^i$개이다(서로소인 합집합의 원소 개수의 (2)).

모든 섬유의 원소 개수가 $q^k - q^i$이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|L_{i+1}| = |L_i| \cdot (q^k - q^i)$이다.

**2.** [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $G \in M_{n \times k}(F)$에 그 열의 열 $(\mathbf{g}_1, \dots, \mathbf{g}_k)$를 대응시키는 함수는 $M_{n \times k}(F)$에서 길이 $k$인 열 전체로의 전단사이다. 생성 행렬의 정의에 의해 $C$의 생성 행렬의 열은 $L_k$에 속한다. 거꾸로 $(\mathbf{g}_1, \dots, \mathbf{g}_k) \in L_k$이면 1의 증명과 같이 $S = \operatorname{span}_F(\mathbf{g}_1, \dots, \mathbf{g}_k) \subseteq C$이고 $|S| = q^k = |C|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $S = C$이다. 곧 열은 $C$에 속하고 $C$를 생성하며 일차독립이므로, 이 열을 열로 갖는 행렬은 $C$의 생성 행렬이다. 따라서 생성 행렬 전체는 위 전단사에 의해 $L_k$와 일대일이고, 그 개수는 $|L_k|$이다.

**3.** 1에 의해 $k = 2$이면 $|L_2| = (q^2 - 1)(q^2 - q)$이다. $q = 3$이면 $8 \cdot 6 = 48$개, $q = 5$이면 $24 \cdot 20 = 480$개이다. 예컨대 문제 '원소가 다섯인 체 위의 길이 5, 차원 2인 선형 부호'의 $C$의 생성 행렬은 $480$개이다. $q = 2$, $k = 1$이면 $|L_1| = 2 - 1 = 1$이므로 생성 행렬은 하나뿐이고, 이것은 생성 행렬의 (5)와 맞는다.
:::

:::exercise[원소가 넷인 체에서 덧셈에 닫힌 부분집합]
원소가 $4$개인 체 $F$를 생각한다.

1. 그런 체 $F$가 있고, $F$에서 $1 + 1 = 0$임을 보여라.
2. $C = \{(0), (1)\} \subseteq F^1$은 공집합이 아니고 덧셈에 닫혀 있지만 $F$ 위의 선형 부호가 아님을 보여라.
3. 2가 [[linear-code|선형 부호]]의 (5)와 어긋나지 않는 까닭을 설명하라.
:::

:::solution
**1.** $4 = 2^2$이고 $2$는 소수이므로 [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (5)에 의해 원소가 $4$개인 체 $F$가 있다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (1), (3)에 의해 $p = \operatorname{char} F$는 소수이고 어떤 $n \ge 1$에서 $4 = p^n$이므로, $p$는 $4$를 나누는 소수, 곧 $p = 2$이다. [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $1 + 1 = 2 \cdot 1 = 0$이다.

**2.** $C$는 $(0)$을 품으므로 공집합이 아니고, $(0) + (0) = (0)$, $(0) + (1) = (1) + (0) = (1)$, 1에 의해 $(1) + (1) = (0)$이므로 덧셈에 닫혀 있다. 그러나 $F$는 원소가 $4$개이므로 $0$도 $1$도 아닌 원소 $\alpha$가 있고, $\alpha(1) = (\alpha) \notin C$이다. 선형 부호의 (1)의 (i)에 의해 선형 부호는 스칼라배에 닫혀 있으므로 $C$는 선형 부호가 아니다. (선형 부호의 (1)의 (iii)으로 보아도, 선형 부호의 원소 개수는 $4^k$이고 $|C| = 2$는 그런 꼴이 아니다.)

**3.** 선형 부호의 (5)는 체가 $\mathbb{Z}_p$일 때만 "공집합이 아니고 덧셈에 닫혀 있으면 선형 부호"라고 말한다. 원소가 $4$개인 체는 원소가 $p$개가 아니므로 그 가정을 만족하지 않고, 2는 그 가정이 필요함을 보여 준다.
:::
