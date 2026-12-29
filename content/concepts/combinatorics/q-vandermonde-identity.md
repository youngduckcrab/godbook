---
title: q-반데르몽드 등식
title_en: q-Vandermonde identity
aliases: [q-반데르몬데 등식, q-이항계수의 합성 등식, q-Vandermonde identity, q-Chu-Vandermonde identity]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15"]
level: undergrad
summary: 인수가 m + n 개인 q-이항정리의 곱을 앞의 m 개와 뒤의 n 개로 나누어 계수를 견주면 q-이항계수 하나가 두 q-이항계수의 곱의 합으로 쓰인다. 지수를 붙이는 두 방법과, 아래 번호의 차가 일정한 두 q-이항계수의 곱의 합, 제곱의 합을 얻는다.
requires: [sum-over-a-finite-set-in-an-abelian-group, finite-products-in-a-commutative-ring, polynomial-ring, q-binomial-coefficient, q-pascal-identities, q-binomial-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.8, pp. 554–555; A.6.1. Definitions and examples of symmetric polynomials, Exercise A.6.1.5 (c), p. 613"
    checked: original
    note: "출처 Exercise A.3.4.8 의 (b)가 (1), (a)가 (2)이다(출처의 a, b, n, k 가 이 항목의 m, n, K, i 이다). 출처는 증명을 연습문제로 남기고, 지수가 음수가 되는 항은 q-이항계수가 0 이라고 덧붙인다. 이 항목은 합의 범위를 q-이항계수가 0 이 아닌 i 로 줄여 음의 지수가 나오지 않게 한다. Exercise A.6.1.5 (c)는 대칭다항식의 등식에 q 의 거듭제곱을 넣어 q-이항계수의 등식을 얻으라는 열린 물음이다."
  - ref: afp-partitions-and-q-series
    loc: "qvandermonde, Combinatorial_Q_Analogues/Q_Binomial_Identities.thy:232; qbinomial_square_sum, 같은 파일:375"
    checked: original
    note: "형식 증명의 진술은 노름이 있는 체의 원소 q 가 |q| ≠ 1 일 때의 (1)이고, 증명은 이 항목처럼 인수가 m + n 개인 곱을 둘로 나누어 계수를 견준다. 375 행은 같은 조건에서 (4)이고, (1)에서 두 수를 같게 두고 대칭으로 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\genfrac{[}{]}{0pt}{}{n}{k}$는 [[q-binomial-coefficient|q-이항계수]]의 것이다. $m$, $n$은 $0$ 이상인 정수이고 $K$, $s$는 정수이다. 정수 $K$에 대하여
$$
\begin{aligned}
&I_K = \{i \in \mathbb{Z} : 0 \le i \le m, \\
&\qquad 0 \le K - i \le n\}
\end{aligned}
$$
로 쓴다. 이 유한집합은 $K < 0$이거나 $K > m + n$이면 공집합이다. 합은 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 것이다. 다음이 $\mathbb{Z}[q]$에서 성립하고, 나오는 지수는 모두 $0$ 이상이다.

1. $\displaystyle \genfrac{[}{]}{0pt}{}{m+n}{K} = \sum_{i \in I_K} q^{(m-i)(K-i)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{K-i}$
2. $\displaystyle \genfrac{[}{]}{0pt}{}{m+n}{K} = \sum_{i \in I_K} q^{i(n-K+i)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{K-i}$
3. (차가 일정한 두 번호) $\displaystyle \sum_{i} q^{i(i+s)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{i+s} = \genfrac{[}{]}{0pt}{}{m+n}{m+s}$이다. 왼쪽의 합은 $0 \le i \le m$이고 $0 \le i + s \le n$인 정수 $i$ 전체에 걸친 것이다.
4. (제곱의 합) $\displaystyle \sum_{i=0}^{n} q^{i^2} \genfrac{[}{]}{0pt}{}{n}{i}^2 = \genfrac{[}{]}{0pt}{}{2n}{n}$

$S$가 단위원을 갖는 가환환이고 $Q \in S$이면 q-이항계수를 $Q$에서의 값으로, $q$를 $Q$로 바꾼 등식이 $S$에서 성립한다.
:::

:::english
$\genfrac{[}{]}{0pt}{}{n}{k}$ is as in the entry on q-binomial coefficients. $m$ and $n$ are integers with $m, n \ge 0$, and $K$ and $s$ are integers. For an integer $K$ we write
$$
\begin{aligned}
&I_K = \{i \in \mathbb{Z} : 0 \le i \le m, \\
&\qquad 0 \le K - i \le n\} .
\end{aligned}
$$
This finite set is empty if $K < 0$ or $K > m + n$. Sums are sums over finite sets as in the entry on sums over a finite set with values in an abelian group. The following hold in $\mathbb{Z}[q]$, and all exponents that occur are at least $0$.

1. $\displaystyle \genfrac{[}{]}{0pt}{}{m+n}{K} = \sum_{i \in I_K} q^{(m-i)(K-i)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{K-i}$
2. $\displaystyle \genfrac{[}{]}{0pt}{}{m+n}{K} = \sum_{i \in I_K} q^{i(n-K+i)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{K-i}$
3. (Lower indices with a constant difference) $\displaystyle \sum_{i} q^{i(i+s)} \genfrac{[}{]}{0pt}{}{m}{i} \genfrac{[}{]}{0pt}{}{n}{i+s} = \genfrac{[}{]}{0pt}{}{m+n}{m+s}$, where the sum on the left is over all integers $i$ with $0 \le i \le m$ and $0 \le i + s \le n$.
4. (Sum of squares) $\displaystyle \sum_{i=0}^{n} q^{i^2} \genfrac{[}{]}{0pt}{}{n}{i}^2 = \genfrac{[}{]}{0pt}{}{2n}{n}$

If $S$ is a commutative ring with identity and $Q \in S$, the identities obtained by replacing the q-binomial coefficients by their values at $Q$ and $q$ by $Q$ hold in $S$.
:::

## 직관

$m + n$개에서 $K$개를 고르는 일을 앞의 $m$개에서 $i$개, 뒤의 $n$개에서 $K - i$개를 고르는 일로 나누면 이항계수의 반데르몽드 등식이 나옵니다. $q$를 붙이면 앞쪽과 뒤쪽을 따로 셀 때 놓치는 것이 생깁니다. 역전으로 말하면 앞 묶음의 글자와 뒤 묶음의 글자 사이의 역전입니다. 앞 묶음에 고르지 않은 것이 $m - i$개, 뒤 묶음에 고른 것이 $K - i$개 있으면 그 사이의 쌍이 $(m - i)(K - i)$개이고, 이것이 (1)의 지수입니다. (2)는 두 묶음의 차례를 바꾼 것입니다.

(4)는 그림으로도 읽을 수 있습니다. $n \times n$ 상자에 드는 영 그림의 왼쪽 위에 들어가는 가장 큰 정사각형의 한 변을 $i$라 합시다. 정사각형의 칸이 $i^2$개이고, 그 오른쪽과 아래쪽에 남은 두 조각은 각각 두 변이 $i$와 $n - i$인 상자에 드는 그림입니다. 정사각형의 크기로 나누어 세면 왼쪽의 합이 됩니다.

## 증명

:::idea
부정원이 $X$인 다항식환에서 $1 + Xq^j$들의 곱을 앞의 $m$개와 뒤의 $n$개로 나눈다. 세 곱에 q-이항정리를 쓰고 $X^K$의 계수를 견준다. 나머지는 대칭 등식과 첨자 바꾸기이다.
:::

:::hint
뒤의 $n$개의 인수의 곱은 $x = Xq^m$으로 둔 q-이항정리의 곱이다.
:::

:::hint
$\frac{i(i-1)}{2} + \frac{(K-i)(K-i-1)}{2} = \frac{K(K-1)}{2} - i(K - i)$이다.
:::

:::proof
**지수와 합의 범위.** $i \in I_K$이면 $m - i \ge 0$, $K - i \ge 0$, $i \ge 0$, $n - (K - i) \ge 0$이므로 (1), (2)의 지수는 $0$ 이상이다. (3)의 합에서도 $i \ge 0$, $i + s \ge 0$이다. $i \in I_K$이면 $0 \le K \le m + n$이므로, $K < 0$이거나 $K > m + n$이면 (1)과 (2)의 양쪽은 $0$이다.

**(1)의 증명.** $0 \le K \le m + n$이라 하자. $A = \mathbb{Z}[q]$로 두고 $A$ 위의 [[polynomial-ring|다항식환]] $A[X]$에서 계산한다. [[q-binomial-theorem|q-이항정리]]의 (2)를 $S = A[X]$, $Q = q$에 쓰면 $1 + Xq^{j}$($0 \le j \le m + n - 1$)들의 곱은
$$
\sum_{k=0}^{m+n} q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{m+n}{k} X^k
$$
이다. 이 곱은 앞의 $m$개의 인수의 곱과 뒤의 $n$개의 인수의 곱을 곱한 것이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (3)). 뒤의 인수는 $1 + (Xq^m) q^{j}$($0 \le j \le n - 1$)이므로 q-이항정리의 (2)를 $x = X$와 $x = Xq^m$에 쓰면 두 곱은 차례로
$$
\begin{aligned}
&\sum_{i=0}^{m} q^{i(i-1)/2} \genfrac{[}{]}{0pt}{}{m}{i} X^i, \\
&\sum_{l=0}^{n} q^{l(l-1)/2 + ml} \genfrac{[}{]}{0pt}{}{n}{l} X^l
\end{aligned}
$$
이다. 양쪽의 $X^K$의 계수를 견준다. 오른쪽에서는 $i + l = K$인 항, 곧 $i \in I_K$, $l = K - i$인 항이 모인다. 지수의 합은
$$
\begin{aligned}
&\frac{i(i-1)}{2} + \frac{(K-i)(K-i-1)}{2} \\
&\qquad + m(K - i) \\
&\quad = \frac{K(K-1)}{2} - i(K - i) \\
&\qquad + m(K - i) \\
&\quad = \frac{K(K-1)}{2} + (m - i)(K - i)
\end{aligned}
$$
이다. 따라서 (1)의 양쪽에 $q^{K(K-1)/2}$을 곱한 등식이 성립한다. 다항식환의 (4)의 (ii)에 의해 $q^j f = q^j h$이면 $f = h$이므로 (1)이 성립한다.

**(2)의 증명.** (1)에서 $m$과 $n$을 바꾸면
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{m+n}{K} \\
&\quad = \sum_{l} q^{(n-l)(K-l)} \genfrac{[}{]}{0pt}{}{n}{l} \genfrac{[}{]}{0pt}{}{m}{K-l}
\end{aligned}
$$
이고, 합은 $0 \le l \le n$이고 $0 \le K - l \le m$인 $l$에 걸친 것이다. $i = K - l$로 바꾸면 $i$는 $I_K$ 전체에 걸치고(유한집합 위의 합의 (3)) 지수는 $(n - K + i) i$이다.

**(3)의 증명.** (2)에 $K = n - s$를 넣는다. 조건 $0 \le K - i \le n$은 $0 \le i + s \le n$과 같고, 지수는 $i(n - K + i) = i(i + s)$이다. 대칭 등식(q-이항계수의 (3))에 의해 $\genfrac{[}{]}{0pt}{}{n}{K-i} = \genfrac{[}{]}{0pt}{}{n}{n-s-i} = \genfrac{[}{]}{0pt}{}{n}{i+s}$이고 $\genfrac{[}{]}{0pt}{}{m+n}{n-s} = \genfrac{[}{]}{0pt}{}{m+n}{m+s}$이다.

**(4)의 증명.** (3)에 $m = n$, $s = 0$을 넣는다.

마지막 문장은 q-이항계수의 (1)의 (ii)이다.
:::

## 예시와 반례

:::example[$m = n = 2$인 제곱의 합]
(4)의 왼쪽은
$$
\begin{aligned}
&1 + q (1 + q)^2 + q^4 \\
&\quad = 1 + q + 2q^2 + q^3 + q^4
\end{aligned}
$$
이고 $\genfrac{[}{]}{0pt}{}{4}{2}$와 같습니다. $2 \times 2$ 상자의 여섯 그림 가운데 정사각형의 한 변이 $0$인 것은 빈 그림, $2$인 것은 상자 전체이고, 나머지 넷은 한 변이 $1$입니다.
:::

:::example[번호의 차가 1인 합]
$m = 2$, $n = 3$, $s = 1$이면 $i$는 $0, 1, 2$이고
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{3}{1} + q^2 \genfrac{[}{]}{0pt}{}{2}{1} \genfrac{[}{]}{0pt}{}{3}{2} + q^6 \genfrac{[}{]}{0pt}{}{3}{3} \\
&= (1 + q + q^2) \\
&\quad + q^2(1 + 2q + 2q^2 + q^3) + q^6 \\
&= 1 + q + 2q^2 + 2q^3 + 2q^4 \\
&\quad + q^5 + q^6
\end{aligned}
$$
입니다. (3)의 오른쪽 $\genfrac{[}{]}{0pt}{}{5}{3}$과 같습니다.
:::

:::counterexample[지수를 붙이지 않은 제곱의 합]
$q$의 거듭제곱을 빼면 $n = 1$에서 이미 틀립니다. $\genfrac{[}{]}{0pt}{}{1}{0}^2 + \genfrac{[}{]}{0pt}{}{1}{1}^2 = 2$이지만 $\genfrac{[}{]}{0pt}{}{2}{1} = 1 + q$입니다. $q$에 $1$을 넣으면 둘 다 $2$이므로, [[q-pascal-identities|q-파스칼 등식]]의 (3)으로 읽은 이항계수의 등식만 보아서는 지수를 알아낼 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (1)과 (2)는 무엇이 되는가?]
$I_K$는 $K - 1$과 $K$ 가운데 $0$ 이상 $m$ 이하인 것입니다. $1 \le K \le m$이면 (1)은 $\genfrac{[}{]}{0pt}{}{m+1}{K} = q^{m-K+1} \genfrac{[}{]}{0pt}{}{m}{K-1} + \genfrac{[}{]}{0pt}{}{m}{K}$이고 (2)는 $\genfrac{[}{]}{0pt}{}{m+1}{K} = \genfrac{[}{]}{0pt}{}{m}{K-1} + q^{K} \genfrac{[}{]}{0pt}{}{m}{K}$입니다. 두 q-파스칼 등식입니다.
:::

:::check[$n = 2$인 제곱의 합에서 $q$ 자리에 $2$를 넣으면 무엇이 되는가?]
$\genfrac{[}{]}{0pt}{}{4}{2}_{2} = 1 + 2 \cdot 3^2 + 2^4 = 1 + 18 + 16 = 35$입니다. 등식은 $\mathbb{Z}[q]$에서 증명되었으므로 어떤 정수를 넣어도 됩니다.
:::
