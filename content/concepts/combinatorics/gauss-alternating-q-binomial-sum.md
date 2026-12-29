---
title: 가우스의 교대합과 부분공간 전체의 개수
title_en: Gauss's alternating sum and the total number of subspaces
aliases: [가우스 공식, q-이항계수의 교대합, 부분공간 전체의 개수, Gauss formula for q-binomial coefficients, total number of subspaces]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15"]
level: undergrad
summary: q-이항계수에 t 의 거듭제곱을 곱해 더한 합이 세 항 사이의 점화식을 만족함을 보인다. t = −1 을 넣으면 가우스의 교대합이 곱으로 쓰이고, t = 1 을 넣으면 유한체 위 벡터공간의 부분공간 전체의 개수를 셈하는 점화식이 된다.
requires: [mathematical-induction, finite-sums-in-a-ring, binomial-theorem, order-of-a-finite-field, q-shifted-factorial, q-binomial-coefficient, q-pascal-identities, q-binomial-product-formula, number-of-subspaces-over-finite-field, q-binomial-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.6, Exercise A.3.4.7, p. 554; 4.4.5. Counting subspaces of vector spaces, Theorem 4.4.24, p. 263"
    checked: original
    note: "(2)가 출처 Exercise A.3.4.6(the Gauss formula)이고 (4)가 Exercise A.3.4.7 이다. 출처는 둘 다 증명을 연습문제로 남긴다. 이 항목의 증명은 (1)의 점화식 하나에서 둘을 얻는다. (3)의 개수는 Theorem 4.4.24 를 모든 차원에 걸쳐 더한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$는 단위원을 갖는 가환환이고 $Q, t \in S$이다. $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 [[q-binomial-coefficient|q-이항계수]]의 값이고, 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. $0$ 이상인 정수 $n$에 대하여
$$
H_n(t) = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} t^k \in S
$$
로 쓴다. 이 기호는 이 항목에서만 쓴다.

1. (점화식) $H_0(t) = 1$, $H_1(t) = 1 + t$이고, 모든 자연수 $n$에서
   $$
   \begin{aligned}
   H_{n+1}(t) &= (1 + t) H_n(t) \\
   &\quad - t (1 - Q^n) H_{n-1}(t)
   \end{aligned}
   $$
   이다.
2. (가우스의 교대합) $m$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &\sum_{k=0}^{2m+1} (-1)^k \genfrac{[}{]}{0pt}{}{2m+1}{k}_{Q} = 0, \\
   &\sum_{k=0}^{2m} (-1)^k \genfrac{[}{]}{0pt}{}{2m}{k}_{Q} \\
   &\ = (1 - Q)(1 - Q^3) \\
   &\qquad \cdots (1 - Q^{2m-1}) \\
   &\ = (Q; Q^2)_m
   \end{aligned}
   $$
   이다. $(Q; Q^2)_m$은 [[q-shifted-factorial|q-포흐하머 기호]]의 것이고, $m = 0$이면 빈 곱 $1$이다.
3. (부분공간 전체의 개수) $F$가 [[order-of-a-finite-field|유한체]]이고 $V$가 $F$ 위의 $n$차원 벡터공간이면, $V$의 부분공간은 모두 $G_n = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$개이다. 또 $G_0 = 1$, $G_1 = 2$이고 모든 자연수 $n$에서
   $$
   G_{n+1} = 2G_n + (|F|^n - 1) G_{n-1}
   $$
   이다.
4. (제곱에서의 값) $0$ 이상인 모든 정수 $n$에서 $\displaystyle \sum_{k=0}^{n} Q^k \genfrac{[}{]}{0pt}{}{n}{k}_{Q^2} = (1 + Q)(1 + Q^2) \cdots (1 + Q^n)$이다.
:::

:::english
$S$ is a commutative ring with identity and $Q, t \in S$. $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ is the value of a q-binomial coefficient, and sums are finite sums in a ring. For an integer $n \ge 0$ we write
$$
H_n(t) = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} t^k \in S .
$$
This symbol is used only in this entry.

1. (Recurrence) $H_0(t) = 1$, $H_1(t) = 1 + t$, and for every natural number $n$
   $$
   \begin{aligned}
   H_{n+1}(t) &= (1 + t) H_n(t) \\
   &\quad - t (1 - Q^n) H_{n-1}(t) .
   \end{aligned}
   $$
2. (Gauss's alternating sum) If $m \ge 0$ is an integer, then
   $$
   \begin{aligned}
   &\sum_{k=0}^{2m+1} (-1)^k \genfrac{[}{]}{0pt}{}{2m+1}{k}_{Q} = 0, \\
   &\sum_{k=0}^{2m} (-1)^k \genfrac{[}{]}{0pt}{}{2m}{k}_{Q} \\
   &\ = (1 - Q)(1 - Q^3) \\
   &\qquad \cdots (1 - Q^{2m-1}) \\
   &\ = (Q; Q^2)_m .
   \end{aligned}
   $$
   Here $(Q; Q^2)_m$ is as in the entry on q-shifted factorials, and for $m = 0$ it is the empty product $1$.
3. (Total number of subspaces) If $F$ is a finite field and $V$ is an $n$-dimensional vector space over $F$, then $V$ has exactly $G_n = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$ subspaces. Moreover $G_0 = 1$, $G_1 = 2$, and for every natural number $n$
   $$
   G_{n+1} = 2G_n + (|F|^n - 1) G_{n-1} .
   $$
4. (Values at a square) For every integer $n \ge 0$, $\displaystyle \sum_{k=0}^{n} Q^k \genfrac{[}{]}{0pt}{}{n}{k}_{Q^2} = (1 + Q)(1 + Q^2) \cdots (1 + Q^n)$.
:::

## 직관

이항계수에 $t^k$을 곱해 더하면 $(1 + t)^n$입니다. 한 번에 $1 + t$씩 곱해지는 두 항 사이의 점화식입니다. q-이항계수로 같은 합을 만들면 $1 + t$만으로는 맞지 않고, 바로 앞 항의 $t(1 - Q^n)$배만큼 고쳐야 합니다. $Q = 1$이면 고치는 항이 사라져 $(1 + t)^n$으로 돌아갑니다.

$t = -1$이면 이번에는 $1 + t$가 $0$이 되어 고치는 항만 남습니다. 그래서 두 칸씩 건너뛰는 점화식이 되고, 홀수 번째는 $0$에서, 짝수 번째는 $1$에서 출발해 곱이 쌓입니다. 이항계수의 교대합은 $n \ge 1$에서 언제나 $0$이지만, 여기서는 $n$이 짝수이면 $(1 - q)(1 - q^3) \cdots (1 - q^{n-1})$이라는 $0$이 아닌 다항식이 남습니다. $q$에 $1$을 넣으면 $n \ge 2$에서 이 곱도 $0$이 됩니다.

$t = 1$이고 $Q$가 체의 원소의 개수이면 합은 모든 차원의 부분공간을 함께 센 수입니다. 점화식 덕분에 q-이항계수를 하나하나 셈하지 않고도 이 수를 차례로 얻습니다.

## 증명

:::idea
첫째 q-파스칼 등식을 더하면 $H_{n+1}(t)$가 $H_n(t)$와 $Q^{n-j}$이 끼어든 합으로 갈라진다. 끼어든 거듭제곱은 이웃한 q-이항계수 사이의 등식으로 없앤다. (2), (3), (4)는 $t$에 $-1$, $1$을 넣거나 $Q$를 $Q^2$으로 바꾸고 $t = Q$를 넣은 것이다.
:::

:::hint
$Q^{n-j} \genfrac{[}{]}{0pt}{}{n}{j}_{Q} = \genfrac{[}{]}{0pt}{}{n}{j}_{Q} - (1 - Q^{n-j}) \genfrac{[}{]}{0pt}{}{n}{j}_{Q}$이다.
:::

:::proof
**(1)의 증명.** $H_0(t) = \genfrac{[}{]}{0pt}{}{0}{0}_{Q} = 1$이고 $H_1(t) = \genfrac{[}{]}{0pt}{}{1}{0}_{Q} + \genfrac{[}{]}{0pt}{}{1}{1}_{Q} t = 1 + t$이다. $n \ge 1$이라 하자. $0 \le k \le n + 1$에서 [[q-pascal-identities|q-파스칼 등식]]의 (1)의 (i)을 $Q$에서의 값으로 옮기고 $t^k$을 곱해 더한다. $\genfrac{[}{]}{0pt}{}{n}{n+1}_{Q} = 0$, $\genfrac{[}{]}{0pt}{}{n}{-1}_{Q} = 0$이므로 $j = k - 1$로 두면
$$
\begin{aligned}
H_{n+1}(t) &= H_n(t) \\
&\quad + t \sum_{j=0}^{n} Q^{n-j} \genfrac{[}{]}{0pt}{}{n}{j}_{Q} t^j
\end{aligned}
$$
이다. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (2)의 (ii)에 의해 $0 \le j \le n$에서
$$
\begin{aligned}
&Q^{n-j} \genfrac{[}{]}{0pt}{}{n}{j}_{Q} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{j}_{Q} - (1 - Q^n) \genfrac{[}{]}{0pt}{}{n-1}{j}_{Q}
\end{aligned}
$$
이고, $\genfrac{[}{]}{0pt}{}{n-1}{n}_{Q} = 0$이므로 위의 합은 $H_n(t) - (1 - Q^n) H_{n-1}(t)$이다. 이것을 넣으면 점화식이 된다.

**(2)의 증명.** (1)에 $t = -1$을 넣으면 $H_0(-1) = 1$, $H_1(-1) = 0$이고, $n \ge 1$에서 $H_{n+1}(-1) = (1 - Q^n) H_{n-1}(-1)$이다. $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $m = 0$이면 두 합은 $H_1(-1) = 0$, $H_0(-1) = 1$이다. $m$에서 성립하면
$$
\begin{aligned}
&H_{2m+3}(-1) \\
&\quad = (1 - Q^{2m+2}) H_{2m+1}(-1) = 0, \\
&H_{2m+2}(-1) \\
&\quad = (1 - Q^{2m+1}) H_{2m}(-1) \\
&\quad = (Q; Q^2)_{m+1}
\end{aligned}
$$
이다. $(Q; Q^2)_{m+1}$의 마지막 인수가 $1 - Q \cdot (Q^2)^m = 1 - Q^{2m+1}$이기 때문이다(q-포흐하머 기호의 (1)).

**(3)의 증명.** $V$의 부분공간의 차원은 $0$ 이상 $n$ 이하이고, 차원마다의 개수는 [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (2)이다. 이것을 더하면 $G_n$이다. $G_n$은 $S = \mathbb{Z}$, $Q = |F|$에서의 $H_n(1)$이므로 나머지는 (1)에 $t = 1$을 넣은 것이다.

**(4)의 증명.** 왼쪽을 $K_n$, 오른쪽을 $L_n$이라 하자. (1)을 $Q$ 대신 $Q^2$, $t = Q$로 쓰면 $K_0 = 1$, $K_1 = 1 + Q$이고, $n \ge 1$에서
$$
\begin{aligned}
K_{n+1} &= (1 + Q) K_n \\
&\quad - Q(1 - Q^{2n}) K_{n-1}
\end{aligned}
$$
이다. $L_0 = 1$, $L_1 = 1 + Q$이므로 $L_n$이 같은 점화식을 만족함을 보이면 귀납법으로 $K_n = L_n$이다. $L_n = L_{n-1}(1 + Q^n)$이고 $1 - Q^{2n} = (1 - Q^n)(1 + Q^n)$이므로
$$
\begin{aligned}
&(1 + Q) L_n - Q (1 - Q^{2n}) L_{n-1} \\
&\quad = \bigl((1 + Q) - Q(1 - Q^n)\bigr) L_n \\
&\quad = (1 + Q^{n+1}) L_n = L_{n+1}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$n = 4$인 교대합]
$1 - (1 + q + q^2 + q^3)$을 두 번 쓰고 가운데 항을 더하면
$$
\begin{aligned}
&2 - 2(1 + q + q^2 + q^3) \\
&\quad + (1 + q + 2q^2 + q^3 + q^4) \\
&= 1 - q - q^3 + q^4 \\
&= (1 - q)(1 - q^3)
\end{aligned}
$$
입니다. $n = 3$이면 $1 - (1 + q + q^2) + (1 + q + q^2) - 1 = 0$입니다.
:::

:::example[원소가 둘인 체 위의 부분공간 전체의 개수]
$|F| = 2$이면 $G_0 = 1$, $G_1 = 2$이고
$$
\begin{aligned}
G_2 &= 2 \cdot 2 + 1 \cdot 1 = 5, \\
G_3 &= 2 \cdot 5 + 3 \cdot 2 = 16, \\
G_4 &= 2 \cdot 16 + 7 \cdot 5 = 67
\end{aligned}
$$
입니다. $67 = 1 + 15 + 35 + 15 + 1$이어서 차원마다 센 수의 합과 맞습니다.
:::

:::counterexample[교대합에 $Q$의 거듭제곱을 곱했을 때와의 차이]
$n = 2$에서 $\sum_{k} (-1)^k \genfrac{[}{]}{0pt}{}{2}{k} = 1 - (1 + q) + 1 = 1 - q$이고 $0$이 아닙니다. [[q-binomial-theorem|q-이항정리]]의 (3)에서 $0$이 되는 것은 $q^{k(k-1)/2}$을 곱한 $1 - (1 + q) + q$입니다. $q$에 $1$을 넣으면 둘 다 이항계수의 교대합 $1 - 2 + 1 = 0$이 됩니다([[binomial-theorem|이항정리]]).
:::

## 확인 질문

:::check[홀수 $n$에서 교대합이 $0$이라는 것을 점화식 없이 볼 수 있는가?]
$k$와 $n - k$의 항을 짝지으면 됩니다. 대칭 등식에 의해 두 q-이항계수는 같고, $n$이 홀수이면 $k$와 $n - k$의 짝홀이 달라 부호가 반대입니다. $n$이 홀수이면 $k = n - k$인 $k$가 없으므로 모든 항이 짝지어 지워집니다.
:::

:::check[$V = \{0_V\}$일 때 (3)은 맞는가?]
$n = 0$이고 부분공간은 $V$ 하나이므로 $G_0 = 1$입니다. $1$차원이면 $\{0_V\}$와 $V$의 둘이고 $G_1 = 2$입니다. 이 두 값은 $F$의 원소의 개수와 상관이 없고, $G_2 = |F| + 3$에서 처음 $|F|$가 나타납니다.
:::
