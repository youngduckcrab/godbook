---
title: q-이항정리
title_en: q-binomial theorem
aliases: [유한 q-이항정리, 로테의 등식, q-binomial theorem, finite q-binomial theorem, Rothe identity]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15"]
level: undergrad
summary: q 의 거듭제곱을 차례로 붙인 일차식들의 곱을 펼치면 계수에 q-이항계수가 나온다는 것을 귀납법으로 증명한다. 그런 곱의 역원을 펼친 등식은 유한한 합과 나머지로 쓰고, 그것으로 형식적 멱급수환에서의 전개를 얻는다.
requires: [mathematical-induction, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, binomial-theorem, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, q-shifted-factorial, q-binomial-coefficient, q-pascal-identities]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.4. q-binomial formulas, Theorem 4.4.19 과 그 증명, pp. 259–261; A.3.4. q-binomial coefficients, Exercise A.3.4.2 (a), p. 552, Exercise A.3.4.5, p. 554, Exercise A.3.4.14, Exercise A.3.4.15, p. 557; A.4.4. V-permutations, Exercise A.4.4.3, p. 563; A.6.1. Definitions and examples of symmetric polynomials, Exercise A.6.1.5 (b), p. 613"
    checked: original
    note: "(1)이 출처 Theorem 4.4.19(the 1st q-binomial theorem)이다. 출처는 K[q] 에서 a, b ∈ K 로 진술하고, 부분집합에 걸쳐 곱을 펼친 뒤 원소의 합으로 센 q-이항계수의 꼴을 써서 증명하며, 귀납으로 하는 증명을 Exercise A.3.4.2 (a)로 남긴다. (2)는 Exercise A.3.4.5 (a), (4)는 (b)이다. 출처는 (b)를 부정원이 z, q 둘인 형식적 멱급수환의 무한합으로 적는다. 이 항목은 아무 환에서 성립하는 유한한 합의 등식을 먼저 적고, 부정원이 q 하나인 멱급수환에서 무한합을 얻는다. Exercise A.3.4.14 (b)는 (1)을 일반화한 등식이고, Exercise A.3.4.15 와 Exercise A.4.4.3 은 (1)의 다른 증명 둘을 이끈다. Exercise A.6.1.5 (b)는 기본 대칭다항식과 완전 동차 대칭다항식에 1, q, …, q^{N−1} 을 넣은 값이 (2)와 (4)의 계수라는 것이다."
  - ref: afp-partitions-and-q-series
    loc: "qbinomial_theorem, Combinatorial_Q_Analogues/Q_Binomial_Identities.thy:15; qbinomial_theorem', 같은 파일:59"
    checked: original
    note: "15 행이 (2)의 첫 등식이고 59 행이 그 부호를 바꾼 꼴이다. 형식 증명도 n 에 대한 귀납이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.9. The Hall algebra, 식 (4.9.3), p. 136, 식 (4.9.5), p. 137"
    checked: original
    note: "식 (4.9.3)이 n ≥ 1 인 (3)의 등식이고, 식 (4.9.5)가 (1)에서 인수마다 두 항의 자리를 바꾸고 부호를 붙인 꼴이다. 출처는 뒤의 것에 1 을 넣어 앞의 것을 얻는데, 이 항목이 (3)을 얻는 방법과 같다."
  - ref: etingof-lie-groups
    loc: "47.1. Grassmannians, 식 (47.1), p. 246"
    checked: original
    note: "(4)의 (iii)과 같은 전개를 무한합으로 적고 q-이항정리라 부른다. 증명은 Exercise 47.2 로 남긴다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7절의 Exercise 3.30, 1, pp.24–25"
    checked: original
    note: "첫 확인 질문의 곱을 인수가 끝없이 이어지는 경우로 바꾼 전개를 묻는 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$S$는 단위원을 갖는 가환환이고 $Q, x, y \in S$이다. $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$는 [[q-binomial-coefficient|q-이항계수]]의 값이고 $(x; Q)_n = (1 - x)(1 - xQ) \cdots (1 - xQ^{n-1})$은 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, $n$은 $0$ 이상인 정수이다. $k$가 $0$ 이상인 정수이면 $k(k - 1)/2$는 $0$ 이상인 정수이다.

1. (동차 꼴) 다음이 성립한다. 왼쪽은 길이 $n$인 열의 곱이다.
   $$
   \begin{aligned}
   &(y + x)(y + xQ) \cdots (y + xQ^{n-1}) \\
   &\quad = \sum_{k=0}^{n} Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k y^{n-k}
   \end{aligned}
   $$
2. ($y = 1$인 꼴) 다음이 성립한다.
   $$
   \begin{aligned}
   &(-x; Q)_n \\
   &\quad = \sum_{k=0}^{n} Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k, \\
   &(x; Q)_n \\
   &\quad = \sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k
   \end{aligned}
   $$
3. (교대합) $n \ge 1$이면 $\displaystyle \sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = 0$이다. $n = 0$이면 이 합은 $1$이다.
4. (역원의 전개) $n \ge 1$이고 $N$이 $0$ 이상인 정수라 하자.
   - (i) $\displaystyle (x; Q)_n \sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{Q} x^k = 1 - x^{N+1} g$인 $g \in S$가 있다.
   - (ii) $R$이 단위원을 갖는 가환환이고 $S$가 형식적 멱급수환 $R[[{q}]]$이며 $u \in R[[{q}]]$의 상수항이 $0$이라 하자. 그러면 $(u; q)_n$은 가역원이고, $(u; q)_n^{-1}$과 $\sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k$은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 뜻으로 계수가 $N$차까지 같다. 특히 모든 $z \in R[[{q}]]$에서 $u = zq$로 둘 수 있다.
   - (iii) (ii)의 $R$, $u$에 대하여 족 $\bigl(\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k\bigr)_{k \ge 0}$은 [[summable-family-of-power-series|합산 가능]]하고 $\displaystyle \sum_{k \ge 0} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k = (u; q)_n^{-1}$이다.
:::

:::english
$S$ is a commutative ring with identity and $Q, x, y \in S$. $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ is the value of a q-binomial coefficient, and $(x; Q)_n = (1 - x)(1 - xQ) \cdots (1 - xQ^{n-1})$ is as in the entry on q-shifted factorials. The summation sign is that of finite sums in a ring, and $n$ is an integer with $n \ge 0$. If $k \ge 0$ is an integer, then $k(k - 1)/2$ is an integer and is at least $0$.

1. (Homogeneous form) The following holds, where the left-hand side is the product of a sequence of length $n$.
   $$
   \begin{aligned}
   &(y + x)(y + xQ) \cdots (y + xQ^{n-1}) \\
   &\quad = \sum_{k=0}^{n} Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k y^{n-k}
   \end{aligned}
   $$
2. (The case $y = 1$) The following hold.
   $$
   \begin{aligned}
   &(-x; Q)_n \\
   &\quad = \sum_{k=0}^{n} Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k, \\
   &(x; Q)_n \\
   &\quad = \sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} x^k
   \end{aligned}
   $$
3. (Alternating sum) If $n \ge 1$, then $\displaystyle \sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q} = 0$. If $n = 0$, this sum is $1$.
4. (Expansion of the inverse) Let $n \ge 1$ and let $N \ge 0$ be an integer.
   - (i) There is $g \in S$ with $\displaystyle (x; Q)_n \sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{Q} x^k = 1 - x^{N+1} g$.
   - (ii) Let $R$ be a commutative ring with identity, let $S$ be the ring $R[[{q}]]$ of formal power series, and let $u \in R[[{q}]]$ have constant term $0$. Then $(u; q)_n$ is a unit, and $(u; q)_n^{-1}$ and $\sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k$ have the same coefficients up to degree $N$. In particular we may take $u = zq$ for any $z \in R[[{q}]]$.
   - (iii) For $R$ and $u$ as in (ii), the family $\bigl(\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k\bigr)_{k \ge 0}$ is summable and $\displaystyle \sum_{k \ge 0} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k = (u; q)_n^{-1}$.
:::

## 직관

$(1 + x)^n$을 펼칠 때는 인수가 모두 같으므로 어느 인수에서 $x$를 골랐는지가 결과에 남지 않습니다. 인수마다 $1, Q, Q^2, \dots$라는 꼬리표를 붙이면 고른 자리가 지수로 기록됩니다. $x$를 $k$번 고르면 꼬리표의 지수의 합은 서로 다른 $k$개의 수 $0, \dots, n - 1$의 합이고, 가장 작은 경우가 $0 + 1 + \cdots + (k - 1) = k(k - 1)/2$입니다. 그보다 얼마나 큰지를 세는 다항식이 q-이항계수입니다.

(4)는 거꾸로 $1/(1 - x)(1 - xQ) \cdots$를 펼치는 식입니다. 같은 인수를 여러 번 고를 수 있게 되므로 $\genfrac{[}{]}{0pt}{}{n}{k}$ 대신 $\genfrac{[}{]}{0pt}{}{n+k-1}{k}$가 나옵니다. 끝없이 이어지는 합을 쓰지 않으려고, $N$번째 항에서 자른 합과 그때 생기는 오차 $x^{N+1}g$를 함께 적었습니다. 형식적 멱급수환에서 $x$ 자리에 상수항이 $0$인 원소를 넣으면 오차는 $N$차보다 높은 계수에만 영향을 줍니다.

## 증명

:::idea
(1)은 곱에 인수를 하나 더할 때 $x^k y^{n+1-k}$의 계수가 첫째 q-파스칼 등식대로 바뀐다는 것이다. (4)는 자른 합 $T_n$에 $1 - xQ^{n-1}$을 곱하면 $T_{n-1}$과 $x^{N+1}$의 배수 하나가 남는다는 것을 되풀이해 쓴 것이다.
:::

:::hint
$\frac{(k-1)(k-2)}{2} + n = \frac{k(k-1)}{2} + (n + 1 - k)$이다.
:::

:::hint
(4)에서 $n \ge 2$일 때 $\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{Q} - \genfrac{[}{]}{0pt}{}{n+k-2}{k}_{Q}$는 무엇의 몇 배인가?
:::

:::proof
$0 \le k \le n + 1$일 때 [[q-pascal-identities|q-파스칼 등식]]의 (1)의 (i)을 $Q$에서의 값으로 옮긴 등식
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{k}_{Q} + Q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}
\end{aligned}
$$
을 $(*)$이라 하고 쓴다(q-이항계수의 (1)의 (ii)).

**(1)의 증명.** $c_{n,k} = Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$로 쓰고 왼쪽을 $P_n$이라 하자. $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 0$이면 양쪽이 $1$이다. $n$에서 성립한다고 하자. $P_{n+1} = P_n (y + xQ^n)$이므로
$$
\begin{aligned}
P_{n+1} &= \sum_{k=0}^{n} c_{n,k}\, x^k y^{n+1-k} \\
&\quad + \sum_{k=1}^{n+1} Q^n c_{n,k-1}\, x^k y^{n+1-k}
\end{aligned}
$$
이다. 둘째 합은 첨자를 하나 옮긴 것이다. $k \ge 1$이면 $(k-1)(k-2)/2 + n = k(k-1)/2 + (n + 1 - k)$이므로 $Q^n c_{n,k-1} = Q^{k(k-1)/2} Q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}$이다. $\genfrac{[}{]}{0pt}{}{n}{n+1}_{Q} = 0$이고 $\genfrac{[}{]}{0pt}{}{n}{-1}_{Q} = 0$이므로, $0 \le k \le n + 1$인 모든 $k$에서 $x^k y^{n+1-k}$에 곱해진 원소의 합은 $(*)$에 의해 $c_{n+1,k}$이다.

**(2)의 증명.** (1)에 $y = 1$을 넣으면 왼쪽의 $i$번째 인수는 $1 + xQ^{i-1} = 1 - (-x)Q^{i-1}$이므로 첫 등식을 얻는다. 첫 등식의 $x$에 $-x$를 넣으면 둘째 등식이다.

**(3)의 증명.** (2)의 둘째 등식에 $x = 1$을 넣는다. $n \ge 1$이면 $(1; Q)_n$의 첫 인수가 $1 - 1 = 0$이다. $n = 0$이면 빈 곱 $1$이다.

**(4)의 증명.** (i) $N$을 고정하고 $T_n = \sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{Q} x^k$로 쓴다. $n$에 대한 귀납법을 쓴다. $n = 1$이면 $\genfrac{[}{]}{0pt}{}{k}{k}_{Q} = 1$이므로 $T_1 = \sum_{k=0}^{N} x^k$이고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (11)의 (i)에 의해 $(1 - x)T_1 = 1 - x^{N+1}$이다. $g = 1$이면 된다.

$n \ge 2$이고 $n - 1$에서 성립한다고 하자. $1 \le k \le N$이면 $(*)$의 $n$ 자리에 $n + k - 2$를 넣어
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{Q} - \genfrac{[}{]}{0pt}{}{n+k-2}{k}_{Q} \\
&\quad = Q^{n-1} \genfrac{[}{]}{0pt}{}{n+k-2}{k-1}_{Q}
\end{aligned}
$$
를 얻고, $k = 0$이면 왼쪽은 $0$이다. $x^k$을 곱해 더하면
$$
\begin{aligned}
&T_n - T_{n-1} \\
&\ = Q^{n-1} x \sum_{k=1}^{N} \genfrac{[}{]}{0pt}{}{n+k-2}{k-1}_{Q} x^{k-1} \\
&\ = Q^{n-1} x\, \bigl(T_n - e\, x^N\bigr)
\end{aligned}
$$
이다. 여기서 $e = \genfrac{[}{]}{0pt}{}{n+N-1}{N}_{Q}$이다($N = 0$이면 가운데 합은 빈 합이고 $T_n = e = 1$이다). 따라서 $(1 - xQ^{n-1}) T_n = T_{n-1} - Q^{n-1} e\, x^{N+1}$이다. $(x; Q)_n = (x; Q)_{n-1} (1 - xQ^{n-1})$이므로(q-포흐하머 기호의 (1)) 귀납 가정의 원소를 $g'$이라 하면
$$
\begin{aligned}
&(x; Q)_n T_n = (x; Q)_{n-1} T_{n-1} \\
&\qquad - (x; Q)_{n-1} Q^{n-1} e\, x^{N+1} \\
&\ = 1 - x^{N+1} \bigl(g' + (x; Q)_{n-1} Q^{n-1} e\bigr)
\end{aligned}
$$
이다.

(ii) $u$의 상수항이 $0$이므로 $uq^i$의 상수항도 $0$이고, $(u; q)_n$은 상수항이 $1$인 원소들의 곱이므로 상수항이 $1$이다. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 가역원이다. (i)의 양쪽에 $(u; q)_n^{-1}$을 곱하면
$$
\begin{aligned}
&\sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k \\
&\quad = (u; q)_n^{-1} - u^{N+1} g''
\end{aligned}
$$
인 $g'' \in R[[{q}]]$가 있다. $u = q u'$인 $u' \in R[[{q}]]$가 있으므로([[formal-power-series|형식적 멱급수환]]의 (4)) $u^{N+1} g'' = q^{N+1} u'^{N+1} g''$이고, 같은 항목의 (4)에 의해 이 원소의 $N$차 이하의 계수는 모두 $0$이다. $zq$의 상수항은 $0$이다.

(iii) $k > N$이면 $u^k = q^k u'^k$이므로 $u^k$의 $N$차 이하의 계수는 모두 $0$이고, 여기에 $\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q}$를 곱한 것도 그렇다. 형식적 멱급수의 합산 가능한 족의 (2)의 (i)에 의해 이 족은 합산 가능하고, 그 합과 $\sum_{k=0}^{N} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} u^k$의 계수는 $N$차까지 같다. (ii)와 합치면 모든 $N$에서 족의 합과 $(u; q)_n^{-1}$의 계수가 $N$차까지 같으므로 둘은 같다.
:::

## 예시와 반례

:::example[인수가 셋인 곱]
$n = 3$이면 (2)의 첫 등식은
$$
\begin{aligned}
&(1 + x)(1 + xq)(1 + xq^2) \\
&\quad = 1 + (1 + q + q^2)\,x \\
&\qquad + q(1 + q + q^2)\,x^2 + q^3 x^3
\end{aligned}
$$
입니다. $x^2$의 계수는 두 인수를 고르는 세 가지 $1 \cdot q$, $1 \cdot q^2$, $q \cdot q^2$의 합 $q + q^2 + q^3$이고, $q^{2 \cdot 1/2} \genfrac{[}{]}{0pt}{}{3}{2}$와 같습니다. $q$에 $1$을 넣으면 [[binomial-theorem|이항정리]]의 $1 + 3x + 3x^2 + x^3$입니다.
:::

:::example[두 인수의 역원을 자르기]
$n = 2$, $N = 2$로 (4)의 (i)을 봅니다. $\genfrac{[}{]}{0pt}{}{1}{0} = 1$, $\genfrac{[}{]}{0pt}{}{2}{1} = 1 + q$, $\genfrac{[}{]}{0pt}{}{3}{2} = 1 + q + q^2$이므로 $Q = q$에서
$$
\begin{aligned}
&(1 - x)(1 - xq) \\
&\quad \cdot \bigl(1 + (1 + q)x + (1 + q + q^2)x^2\bigr) \\
&= 1 - (1 + q + q^2 + q^3)\,x^3 \\
&\quad + (q + q^2 + q^3)\,x^4
\end{aligned}
$$
입니다. $x$와 $x^2$의 항은 모두 지워지고 오차는 $x^3$의 배수입니다.
:::

:::counterexample[$Q$의 거듭제곱을 빼고 펼치기]
$(1 + x)(1 + xq)$를 $\sum_{k} \genfrac{[}{]}{0pt}{}{2}{k} x^k = 1 + (1 + q)x + x^2$이라 쓰면 틀립니다. $x^2$의 계수는 $q$입니다. $k(k - 1)/2$라는 지수는 $k = 0, 1$에서 $0$이어서 $k \ge 2$에서야 차이가 드러납니다. $n \ge 2$이면 $\sum_{k} \genfrac{[}{]}{0pt}{}{n}{k} x^k$과 $(1 + x) \cdots (1 + xq^{n-1})$은 $x^2$의 계수가 $q$배만큼 달라서 서로 다른 다항식입니다.
:::

## 확인 질문

:::check[$(1 + xq)(1 + xq^2) \cdots (1 + xq^n)$을 펼치면 $x^k$의 계수는 무엇인가?]
(2)의 첫 등식의 $x$에 $xq$를 넣으면 됩니다. $x^k$의 계수는 $q^{k(k-1)/2} \cdot q^k \genfrac{[}{]}{0pt}{}{n}{k} = q^{k(k+1)/2} \genfrac{[}{]}{0pt}{}{n}{k}$입니다. $\{1, \dots, n\}$에서 원소를 $k$개 고른 부분집합을 원소의 합으로 센 다항식과 같습니다. 인수에서 $xq^j$를 고르는 것이 원소 $j$를 고르는 것이기 때문입니다.
:::

:::check[(4)의 (ii)에서 상수항이 0이라는 가정을 빼면 어디가 무너지는가?]
$u = 1$이면 $(u; q)_n$의 첫 인수가 $0$이어서 역원이 없습니다. 상수항이 $0$이 아니면서 역원이 있는 경우에도 오차 $u^{N+1} g$의 낮은 차수의 계수가 $0$이라고 할 수 없습니다. 예를 들어 $R = \mathbb{Z}$, $u = 2$, $n = 1$이면 $1 - 2 = -1$의 역원은 $-1$이지만, $N$항까지 자른 합 $1 + 2 + \cdots + 2^N$은 $-1$이 아닙니다.
:::
