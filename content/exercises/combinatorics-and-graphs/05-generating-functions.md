---
written_by: Claude
status: reviewed
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 'Differencing' 소절의 예 (source/sec_addtops-genfun.ptx:420–458)와 'Solving Recurrence Relations with Generating Functions' 소절의 예 (560–638) — 문제 '2의 거듭제곱의 부분합'과 같은 수열(1, 3, 7, 15, 31, …)을 다룬다. 출처는 점화식 a_n = 3a_{n−1} − 2a_{n−2} 에서 생성함수 1/(1 − 3x + 2x²)를 얻고 부분분수로 일반항을 구한다. 이 문제는 부분합의 생성함수로 시작한다"
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, Additional Exercises 7번 (source/exercises/addtops-genfun.ptx:158–173) — 문제 '2의 거듭제곱의 부분합'의 (1)과 같은 발상(부분합의 생성함수를 1/(1 − x)를 곱해 얻는다. 출처는 피보나치 수의 부분합에 쓴다)"
  - ref: judson-abstract-algebra
    loc: "17.1 Polynomial Rings, Proposition 17.4 와 그 증명, pp.211–212 — 문제 '정역 위의 형식적 멱급수환'과 같은 발상(0 이 아닌 두 원소의 곱에서 한 계수가 두 계수의 곱 하나만 남는다. 출처는 다항식의 최고차항을 쓰고, 이 문제는 0 이 아닌 가장 낮은 차수의 계수를 쓴다)"
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.1 Newton's Binomial Theorem, Exercises 3.1 의 9번, p.56 — 문제 '몫과 나머지로 나눈 세 변수'에서 m = 2 인 경우와 같다(파란 초는 짝수 개, 초록 초는 아무 개수, 금색 초는 많아야 하나)"
added: 2026-12-03
---

:::exercise[2의 거듭제곱의 부분합]
$\mathbb{Z}$의 수열 $s$를 $s_n = \sum_{k=0}^{n} 2^k$로 정하고, 그 생성함수를 $S \in \mathbb{Z}[[X]]$라 하자.

1. $S = (1 - X)^{-1}(1 - 2X)^{-1}$임을 보여라.
2. $\mathbb{Z}[[X]]$에서 $2(1 - X) - (1 - 2X) = 1$임을 써서 $S = 2(1 - 2X)^{-1} - (1 - X)^{-1}$임을 보이고, 모든 $n \ge 0$에서 $s_n = 2^{n+1} - 1$임을 보여라.
:::

:::solution
1. $n$에서의 값이 $2^n$인 $\mathbb{Z}$의 수열을 $a$라 하자. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (i)에서 $c = 2$로 두면 $1 - 2X$는 가역이고 $(1 - 2X)^{-1} = \sum_{n \ge 0} 2^n X^n$이므로, $(1 - 2X)^{-1}$은 $a$의 생성함수이다. $s_n = \sum_{k=0}^{n} a_k$이므로 [[generating-function|수열의 생성함수]]의 (6)에 의해 $s$의 생성함수는
   $$
   S = (1 - X)^{-1}(1 - 2X)^{-1}
   $$
   이다.

2. *등식.* [[formal-power-series|형식적 멱급수환]]의 (1)에 의해 $\mathbb{Z}[[X]]$는 가환환이므로 분배법칙으로
   $$
   \begin{aligned}
   &2(1 - X) - (1 - 2X) \\
   &\quad = 2 - 2X - 1 + 2X = 1
   \end{aligned}
   $$
   이다. 양변에 $(1 - X)^{-1}(1 - 2X)^{-1}$을 곱하면, $(1 - X)(1 - X)^{-1} = 1$과 $(1 - 2X)(1 - 2X)^{-1} = 1$이므로
   $$
   2(1 - 2X)^{-1} - (1 - X)^{-1} = S
   $$
   이다.

   *계수.* 형식적 멱급수환의 (2)와 (4)에 의해
   $$
   \begin{aligned}
   s_n &= \operatorname{coef}_n(S) \\
   &= 2\operatorname{coef}_n\bigl((1 - 2X)^{-1}\bigr) \\
   &\quad - \operatorname{coef}_n\bigl((1 - X)^{-1}\bigr)
   \end{aligned}
   $$
   이다(첫 등호는 생성함수의 (1)). 형식적 멱급수의 역원의 (3)의 (i), (ii)에 의해 두 계수는 $2^n$과 $1$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $2 \cdot 2^n = 2^n \cdot 2 = 2^{n+1}$이므로 $s_n = 2^{n+1} - 1$이다.

   예를 들어 $n = 3$이면 $1 + 2 + 4 + 8 = 15 = 2^4 - 1$이다.
:::

:::exercise[정역 위의 형식적 멱급수환]
$R$이 [[integral-domain|정역]]이면 $R[[X]]$도 정역임을 보여라.
:::

:::solution
[[formal-power-series|형식적 멱급수환]]의 (1)에 의해 $R[[X]]$는 단위원을 갖는 가환환이므로, 정역의 정의에 의해 $f, g \in R[[X]]$가 $f \ne 0$, $g \ne 0$이면 $fg \ne 0$임을 보이면 된다.

$f \ne 0$이면 영급수와 다르므로 계수가 $0$이 아닌 차수가 있다(형식적 멱급수환의 진술의 같음). 따라서 정수의 집합 $I = \{n \in \mathbb{Z}_{\ge 0} : \operatorname{coef}_n(f) \ne 0\}$은 공집합이 아니고 $0$으로 아래로 유계이므로, [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $i$를 갖는다. 같은 방법으로 $J = \{n \in \mathbb{Z}_{\ge 0} : \operatorname{coef}_n(g) \ne 0\}$의 최소 원소 $j$를 잡는다. $a_n = \operatorname{coef}_n(f)$, $b_n = \operatorname{coef}_n(g)$라 하면 $n < i$이면 $a_n = 0$이고 $n < j$이면 $b_n = 0$이다.

곱의 정의에 의해
$$
\operatorname{coef}_{i+j}(fg) = \sum_{k=0}^{i+j} a_k b_{i+j-k}
$$
이다. $0 \le k \le i + j$이고 $k \ne i$인 번호 $k$에서 이 항은 $0$이다.

- $k < i$이면 $a_k = 0$이므로 $a_k b_{i+j-k} = 0$이다.
- $k > i$이면 $i + j - k < j$이고 $i + j - k \ge 0$이므로 $b_{i+j-k} = 0$이고 항이 $0$이다.

$0 \le i \le i + j$이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (v)에 의해 $\operatorname{coef}_{i+j}(fg) = a_i b_j$이다. $a_i \ne 0$, $b_j \ne 0$이고 $R$은 정역이므로 $a_i b_j \ne 0$이다. 따라서 $fg$는 영급수가 아니다.
:::

:::exercise[상수항이 0 인 급수의 거듭제곱]
$R$이 단위원을 갖는 가환환이고 $f \in R[[X]]$의 상수항이 $0$이라 하자.

1. $0$ 이상인 모든 정수 $n$과 $m < n$인 $0$ 이상인 모든 정수 $m$에서 $\operatorname{coef}_m(f^n) = 0$임을 보여라.
2. $1 - f$는 가역이고, $0$ 이상인 정수 $N$과 $m \le N$인 모든 $m \ge 0$에서
   $$
   \begin{aligned}
   &\operatorname{coef}_m\bigl((1 - f)^{-1}\bigr) \\
   &\quad = \operatorname{coef}_m\Bigl(\sum_{n=0}^{N} f^n\Bigr)
   \end{aligned}
   $$
   임을 보여라.
3. $R = \mathbb{Z}$, $f = X + 2X^3$일 때 2를 써서 $(1 - X - 2X^3)^{-1}$의 $0$차부터 $3$차까지의 계수를 구하라.
:::

:::solution
1. $n$에 대한 귀납법으로 보인다. $n = 0$이면 $m < 0$인 $m \ge 0$이 없으므로 할 것이 없다. $n$에서 성립한다고 하고 $m < n + 1$, 곧 $m \le n$이라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $f^{n+1} = f^n f$이므로
   $$
   \begin{aligned}
   &\operatorname{coef}_m(f^{n+1}) \\
   &\quad = \sum_{k=0}^{m} \operatorname{coef}_k(f^n)\operatorname{coef}_{m-k}(f)
   \end{aligned}
   $$
   이다. $0 \le k \le m$인 각 $k$에서 이 항은 $0$이다. $k < n$이면 귀납 가정에 의해 $\operatorname{coef}_k(f^n) = 0$이다. $k \ge n$이면 $n \le k \le m \le n$이므로 $k = m$이고, $\operatorname{coef}_{m-k}(f) = \operatorname{coef}_0(f) = 0$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 모든 항이 $0$인 합은 $0$이다.

2. *가역.* $1 - f$의 상수항은 [[formal-power-series|형식적 멱급수환]]의 (1), (2)에 의해 $1 - 0 = 1$이고 $1$은 $R$의 가역원이므로, [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)에 의해 $1 - f$는 가역이다. $u = (1 - f)^{-1}$로 쓴다.

   *등비합.* $P = \sum_{n=0}^{N} f^n$이라 하자. 가환환의 유한 곱과 거듭제곱의 (11)의 (i)의 "특히" 부분을 $x = f$, $q = N + 1$로 쓰면 $(f - 1)P = f^{N+1} - 1$이고, 양변에 $-1$을 곱하면 $(1 - f)P = 1 - f^{N+1}$이다. 양변에 $u$를 곱하면
   $$
   P = u - u f^{N+1}
   $$
   이다.

   *계수.* $m \le N$이면
   $$
   \begin{aligned}
   &\operatorname{coef}_m(u f^{N+1}) \\
   &\quad = \sum_{k=0}^{m} \operatorname{coef}_k(u) \\
   &\qquad\quad \cdot \operatorname{coef}_{m-k}(f^{N+1})
   \end{aligned}
   $$
   이고, $0 \le k \le m$에서 $m - k \le m \le N < N + 1$이므로 1에 의해 $\operatorname{coef}_{m-k}(f^{N+1}) = 0$이다. 따라서 이 합은 $0$이고, 형식적 멱급수환의 (2)에 의해 $\operatorname{coef}_m(P) = \operatorname{coef}_m(u) - 0 = \operatorname{coef}_m(u)$이다.

3. $1 - X - 2X^3 = 1 - f$이다. 2에서 $N = 3$으로 두면 $0 \le m \le 3$에서 구하는 계수는 $1 + f + f^2 + f^3$의 $m$차 계수이다. 형식적 멱급수환의 (3)의 (ii)에 의해 이 곱은 $\mathbb{Z}[X]$에서 계산해도 되고
   $$
   \begin{aligned}
   f^2 &= X^2 + 4X^4 + 4X^6, \\
   f^3 &= X^3 + 6X^5 + 12X^7 + 8X^9
   \end{aligned}
   $$
   이므로, $3$차까지의 계수는 $1$에서 $1$, $f$에서 $X + 2X^3$, $f^2$에서 $X^2$, $f^3$에서 $X^3$을 얻는다. 따라서 $(1 - X - 2X^3)^{-1}$의 $0$차부터 $3$차까지의 계수는 차례로 $1$, $1$, $1$, $3$이다.

   $N = 3$으로는 $4$차 계수를 얻지 못한다. $1 + f + f^2 + f^3$의 $4$차 계수는 $4$이지만, 형식적 멱급수의 역원의 (2)의 점화식 $b_4 = b_3 + 2b_1$로 계산한 $(1 - X - 2X^3)^{-1}$의 $4$차 계수는 $3 + 2 = 5$이다. 이 차이는 $f^4 = X^4 + \cdots$의 $4$차 계수 $1$에서 온다.
:::

:::exercise[몫과 나머지로 나눈 세 변수]
$m$이 자연수라 하자. $0$ 이상인 정수 $n$에 대하여, 방정식 $x_1 + x_2 + x_3 = n$의 $0$ 이상인 정수해 가운데 $0 \le x_1 \le m - 1$이고 $x_2$가 $m$의 배수인 것의 개수를 $w_n$이라 하자. [[counting-with-generating-functions|생성함수로 세기]]를 써서 $w_n = n + 1$임을 보여라.
:::

:::solution
$S_1 = \{0, \dots, m - 1\}$, $S_2 = \{mj : j \in \mathbb{Z}_{\ge 0}\}$, $S_3 = \mathbb{Z}_{\ge 0}$으로 두면, 생성함수로 세기의 $k = 3$인 $W(n)$의 원소의 개수가 $w_n$이고, 그 항목의 (1)에 의해 $w_n = \operatorname{coef}_n(g_{S_1} g_{S_2} g_{S_3})$이다.

*$g_{S_3}$와 $g_{S_1}$.* 생성함수로 세기의 (2)의 (i)에 의해 $g_{S_3} = (1 - X)^{-1}$이다. (2)의 (iii)에서 $N = m - 1$로 두면 $g_{S_1} = \sum_{j=0}^{m-1} X^j$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)의 "특히" 부분을 $x = X$, $q = m$으로 쓰고 양변에 $-1$을 곱하면
$$
(1 - X)\,g_{S_1} = 1 - X^m
$$
이다.

*$g_{S_2}$.* $h = (1 - X^m) g_{S_2}$의 계수를 계산한다. [[formal-power-series|형식적 멱급수환]]의 (2)와 (4)에 의해 $\operatorname{coef}_n(h) = \operatorname{coef}_n(g_{S_2}) - \operatorname{coef}_n(X^m g_{S_2})$이다.

- $n < m$이면 $\operatorname{coef}_n(X^m g_{S_2}) = 0$이므로 $\operatorname{coef}_n(h) = \operatorname{coef}_n(g_{S_2})$이다. $n = mj$($j \ge 0$)이면 $j \ge 1$일 때 $n \ge m$이므로 $j = 0$, 곧 $n = 0$이다. 따라서 이 범위에서 $n \in S_2$인 것은 정확히 $n = 0$일 때이고, $\operatorname{coef}_0(h) = 1$, $0 < n < m$이면 $\operatorname{coef}_n(h) = 0$이다.
- $n \ge m$이면 $\operatorname{coef}_n(h) = \operatorname{coef}_n(g_{S_2}) - \operatorname{coef}_{n-m}(g_{S_2})$이다. $n = mj$이면 $j \ge 1$이고 $n - m = m(j - 1)$, $j - 1 \ge 0$이다. 거꾸로 $n - m = mj'$이면 $n = m(j' + 1)$이다. 따라서 $n \in S_2$인 것은 정확히 $n - m \in S_2$일 때이고 두 계수가 같으므로 $\operatorname{coef}_n(h) = 0$이다.

그러므로 $h = 1$이다. $1 - X^m$의 상수항은 $1$이므로, [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (2)의 유일성에 의해 $g_{S_2} = (1 - X^m)^{-1}$이다.

*곱.* $(1 - X) g_{S_1} = 1 - X^m$의 양변에 $(1 - X)^{-1}$을 곱하면 $g_{S_1} = (1 - X)^{-1}(1 - X^m)$이므로
$$
\begin{aligned}
&g_{S_1} g_{S_2} g_{S_3} \\
&\quad = (1 - X)^{-1}(1 - X^m) \\
&\qquad \cdot (1 - X^m)^{-1}(1 - X)^{-1} \\
&\quad = \bigl((1 - X)^{-1}\bigr)^2 = (1 - X)^{-2}
\end{aligned}
$$
이다. [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (2)에서 $k = 2$로 두면 이 급수의 $n$차 계수는 $C(n + 1, 1)$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n + 1, 1) = n + 1$이다. 따라서 $w_n = n + 1$이다.

$m = 1$이면 $x_1 = 0$이고 $x_2$는 아무 수나 되므로, 이것은 생성함수로 세기의 (3)에서 $k = 2$인 경우와 같은 셈이다.
:::

:::exercise[이항계수의 곱의 합성곱]
$a$, $b$가 $0$ 이상인 정수일 때, $0$ 이상인 모든 정수 $n$에서
$$
\begin{aligned}
&\sum_{k=0}^{n} C(k + a, a) \cdot C(n - k + b, b) \\
&\quad = C(n + a + b + 1, a + b + 1)
\end{aligned}
$$
임을 $\mathbb{Z}[[X]]$의 원소 $(1 - X)^{-(a+1)}$, $(1 - X)^{-(b+1)}$의 곱으로 보여라. 또 $a = 0$일 때 이 등식이 말하는 것을 적어라.
:::

:::solution
[[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 진술 머리말에 의해 자연수 $k$에 대하여 $(1 - X)^{-k} = \bigl((1 - X)^{-1}\bigr)^k$이다. $u = (1 - X)^{-1}$이라 하자.

*계수.* 그 항목의 (2)에서 $k = a + 1$로 두면 $\operatorname{coef}_j(u^{a+1}) = C(j + a, a)$이고, 같은 방법으로 $\operatorname{coef}_j(u^{b+1}) = C(j + b, b)$이다. 이 둘을 $c_j$, $d_j$로 쓰면 [[formal-power-series|형식적 멱급수환]]의 곱의 정의에 의해
$$
\operatorname{coef}_n(u^{a+1} u^{b+1}) = \sum_{k=0}^{n} c_k d_{n-k}
$$
이고, 이것은 문제의 왼쪽이다.

*곱.* [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (ii)에 의해 $u^{a+1} u^{b+1} = u^{a+b+2}$이다. $a + b + 2$는 자연수이므로 다시 (2)에서 $k = a + b + 2$로 두면
$$
\begin{aligned}
&\operatorname{coef}_n(u^{a+b+2}) \\
&\quad = C(n + a + b + 1, a + b + 1)
\end{aligned}
$$
이다. 두 계수가 같으므로 등식이 성립한다.

*$a = 0$일 때.* [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(k, 0) = 1$이므로, 등식은 $\sum_{k=0}^{n} C(n - k + b, b) = C(n + b + 1, b + 1)$이 된다. 왼쪽의 항을 $k$ 대신 $j = n - k$로 읽으면 $C(b, b) + C(b + 1, b) + \cdots + C(b + n, b)$이고, 이것은 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)의 하키 스틱 항등식과 같은 꼴이다.

예를 들어 $a = b = 1$, $n = 2$이면 왼쪽은 $1 \cdot 3 + 2 \cdot 2 + 3 \cdot 1 = 10$이고 오른쪽은 $C(5, 3) = 10$이다.
:::

:::exercise[1 + X 는 정수 계수의 제곱이 아니다]
1. $g \in \mathbb{Z}[[X]]$이고 $g^2 = 1 + X$인 $g$는 없음을 보여라.
2. 환 $\mathbb{Z}_2$([[ring-examples|환의 예]]의 (3))에서도 $g^2 = 1 + X$인 $g \in \mathbb{Z}_2[[X]]$가 없음을 보여라.
3. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)은 상수항만 보고 가역을 판정한다. 1의 결과는 "상수항이 어떤 원소의 제곱이면 급수도 어떤 급수의 제곱이다"가 일반적으로 거짓임을 보여 준다. 그 까닭을 1과 연결해 설명하라.
:::

:::solution
1. $g^2 = 1 + X$인 $g$가 있다고 하고 $b_n = \operatorname{coef}_n(g)$라 하자. [[formal-power-series|형식적 멱급수환]]의 곱의 정의와 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해
   $$
   \begin{aligned}
   \operatorname{coef}_0(g^2) &= b_0 b_0, \\
   \operatorname{coef}_1(g^2) &= b_0 b_1 + b_1 b_0 = 2 b_0 b_1
   \end{aligned}
   $$
   이다. $1 + X$의 $1$차 계수는 $1$이므로 $2b_0 b_1 = 1$이다. 왼쪽은 정수 $b_0 b_1$의 $2$배이므로 짝수이고 $1$은 홀수인데, 짝수이면서 홀수인 정수는 없다. 모순이므로 그런 $g$는 없다.

2. 그런 $g$가 있다고 하고, $\mathbb{Z}_2$의 원소는 정수의 동치류이므로 $\operatorname{coef}_0(g) = [c_0]$, $\operatorname{coef}_1(g) = [c_1]$인 정수 $c_0$, $c_1$을 잡자. 1과 같은 계산과 [[integers-modulo-n|법 n의 정수]]의 (2)의 연산 $[x][y] = [xy]$, $[x] + [y] = [x + y]$에 의해
   $$
   \begin{aligned}
   \operatorname{coef}_1(g^2) &= [c_0 c_1 + c_1 c_0] \\
   &= [2 c_0 c_1]
   \end{aligned}
   $$
   이다. $2 c_0 c_1 - 0$은 $2$의 배수이므로 $2 c_0 c_1 \equiv 0 \pmod 2$이다. 법 $2$ 합동은 동치관계이므로([[congruence-is-an-equivalence-relation|합동은 동치관계]]) [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]의 2에 의해 $[2 c_0 c_1] = [0]$이다. 그런데 $1 + X$의 $1$차 계수는 $[1]$이고, 법 $n$의 정수의 (1)에 의해 $[1] \ne [0]$이므로 모순이다.

3. $1 + X$의 상수항 $1$은 $1 = 1 \cdot 1$이므로 $\mathbb{Z}$에서 제곱이다. 그런데 1에 의해 $1 + X$는 $\mathbb{Z}[[X]]$에서 제곱이 아니다. 역원의 경우에는 형식적 멱급수의 역원의 (2)의 점화식에서 $n$차 계수를 구할 때 $a_0^{-1}$을 곱하면 되었다. 제곱근의 경우에는 1의 계산처럼 $1$차 계수가 $2b_0 b_1$이 되어 $b_1$을 정하려면 $2b_0$으로 나누어야 하는데, $\mathbb{Z}$에서는 $2$가 가역이 아니어서 이 나눗셈을 할 수 없다. 2의 $\mathbb{Z}_2$에서는 $2 = 0$이어서 $1$차 계수가 늘 $[0]$이 된다.
:::
