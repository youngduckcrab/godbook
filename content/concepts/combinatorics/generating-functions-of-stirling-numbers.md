---
title: 스털링 수와 벨 수의 생성함수
title_en: Generating Functions of Stirling and Bell Numbers
aliases: [지수 생성함수, 제2종 스털링 수의 생성함수, 벨 수의 지수 생성함수, exponential generating function, generating function of Stirling numbers, generating function of Bell numbers]
kind: theorem
field: combinatorics
msc: ["05A15", "11B73"]
level: undergrad
summary: k 를 정했을 때 제2종 스털링 수 S(n, k)의 생성함수가 X^k 을 1 − X, 1 − 2X, …, 1 − kX 로 나눈 것이라는 것과, n! 로 나눈 계수를 쓰는 지수 생성함수가 (E − 1)^k / k! 이라는 것을 증명한다(E 는 n차 계수가 1/n! 인 형식적 멱급수). 벨 수의 지수 생성함수 G 는 (n + 1)coef_{n+1}(G) = coef_n(GE)와 상수항 1 로 정해지고 (E − 1)^k / k! 들을 계수마다 더한 것이다.
requires: [mathematical-induction, strong-induction, ring, ring-examples, real-number-arithmetic, factorial-from-zero, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, binomial-coefficient, binomial-theorem, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, formal-power-series, invertible-formal-power-series, generating-function, coefficients-of-powers-of-geometric-series, stirling-number-of-the-second-kind, surjections-and-stirling-numbers, bell-number]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.2 Exponential Generating Functions, 지수 생성함수의 정의, p.57, Exercises 3.2 의 5번, p.58; 1.4 Bell numbers, Theorem 1.4.3 의 식 (1.4.1), p.22"
    checked: original
    note: "57쪽은 x^n/n! 의 계수가 a_n 인 급수를 수열의 지수 생성함수라 한다. 5번 연습문제는 벨 수의 지수 생성함수 f(x)의 도함수를 점화식 (1.4.1)로 계산해 f(x)와 다른 급수 g(x)의 곱으로 쓸 수 있다고 적고, g(x)를 찾은 다음 미분방정식을 풀어 f(x)를 구하라고 한다. 이 항목의 (3)은 그 곱의 등식을 도함수 없이 계수의 등식으로 적은 것이다. 출처의 f(x)는 실수 x 의 함수로서의 멱급수이고, 이 항목은 형식적 멱급수만 쓰므로 미분방정식을 풀지 않는다. 이 항목은 (1)을 제2종 스털링 수의 점화식에서, (2)를 이항정리와 전사의 개수로 얻은 명시식에서 얻고, (4)는 (2)를 k 에 대해 더한 것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Exponential generating functions, source/s_genfunction_exponential.ptx:10–34, 82–108"
    checked: original
    note: "출처는 모든 항이 1 인 수열의 지수 생성함수를 E(x)로 쓰고 지수함수의 멱급수라고 적는다. 이 항목의 E 와 같은 계수이다. 82–108행의 예는 길이 n 인 0, 1, 2 의 열 가운데 0 과 1 이 모두 나오는 것을 세면서, 적어도 한 번 나오는 글자마다 e^x − 1 을 곱한다. (2)에서 비어 있지 않은 조각마다 E − 1 을 곱하는 것, 그리고 예시 '비어 있지 않은 두 조각'과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식적 멱급수환 $R[[X]]$, 계수 $\operatorname{coef}_n$, 상수항, 기호 $\sum_{n \ge 0} a_n X^n$은 [[formal-power-series|형식적 멱급수환]]의 것이고, 역원 $(1 - jX)^{-1}$은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 것이다. 생성함수와 $0$부터 번호가 붙은 수열은 [[generating-function|수열의 생성함수]]의 것이다. 유한 곱, 빈 곱, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 유한 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다. 환 $\mathbb{Z}$, $\mathbb{R}$은 [[ring-examples|환의 예]]의 (1), (2)의 것이다. $0$ 이상인 정수의 계승은 [[factorial-from-zero|0부터의 계승]]의 것이고, $S(n, k)$는 [[stirling-number-of-the-second-kind|제2종 스털링 수]], $\operatorname{Bell}(n)$은 [[bell-number|벨 수]]의 것이다. 정수는 [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 실수로도 본다.

**지수 생성함수.** $0$부터 번호가 붙은 $\mathbb{R}$의 수열 $a$에 대하여 $n$차 계수가 $a_n / n!$인 $\mathbb{R}[[X]]$의 원소
$$
\sum_{n \ge 0} \frac{a_n}{n!}\, X^n
$$
을 $a$의 **지수 생성함수**(exponential generating function)라 한다. 모든 항이 $1$인 수열의 지수 생성함수를
$$
E = \sum_{n \ge 0} \frac{1}{n!}\, X^n
$$
으로, 벨 수의 수열의 지수 생성함수를
$$
G = \sum_{n \ge 0} \frac{\operatorname{Bell}(n)}{n!}\, X^n
$$
으로 쓴다. $E$와 $G$는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. 아래에서 $n$, $k$는 $0$ 이상인 정수이다.

1. (제2종 스털링 수의 생성함수) $\mathbb{Z}[[X]]$에서
   $$
   \begin{aligned}
   &\sum_{n \ge 0} S(n, k)\, X^n \\
   &\quad = X^k (1 - X)^{-1} (1 - 2X)^{-1} \\
   &\qquad \cdots (1 - kX)^{-1}
   \end{aligned}
   $$
   이다. 오른쪽에서 역원들의 곱은 $j$번째 항이 $(1 - jX)^{-1}$인 길이 $k$인 열의 곱이고, $k = 0$이면 빈 곱 $1$이다.
2. (제2종 스털링 수의 지수 생성함수) $\mathbb{R}[[X]]$에서
   $$
   \sum_{n \ge 0} \frac{S(n, k)}{n!}\, X^n = \frac{1}{k!}\, (E - 1)^k
   $$
   이다.
3. (벨 수의 지수 생성함수) $\operatorname{coef}_0(G) = 1$이고 $0$ 이상인 모든 정수 $n$에서
   $$
   (n + 1) \operatorname{coef}_{n+1}(G) = \operatorname{coef}_n(GE)
   $$
   이다. 거꾸로 $H \in \mathbb{R}[[X]]$가 $\operatorname{coef}_0(H) = 1$이고 $0$ 이상인 모든 정수 $n$에서 $(n + 1) \operatorname{coef}_{n+1}(H) = \operatorname{coef}_n(HE)$이면 $H = G$이다.
4. (스털링 수로 쓴 꼴) $k > n$이면 $\operatorname{coef}_n\bigl((E - 1)^k\bigr) = 0$이고
   $$
   \begin{aligned}
   &\operatorname{coef}_n(G) \\
   &\quad = \sum_{k=0}^{n} \operatorname{coef}_n\Bigl(\frac{1}{k!}\, (E - 1)^k\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
The ring of formal power series $R[[X]]$, the coefficients $\operatorname{coef}_n$, the constant term and the symbol $\sum_{n \ge 0} a_n X^n$ are as in the entry on the ring of formal power series, and the inverses $(1 - jX)^{-1}$ are as in the entry on invertible formal power series. Generating functions and sequences indexed from $0$ are as in the entry on the generating function of a sequence. Finite products, the empty product and powers are as in the entry on finite products and powers in a commutative ring, and finite sums are as in the entry on finite sums in a ring. The rings $\mathbb{Z}$ and $\mathbb{R}$ are as in (1) and (2) of the entry on examples of rings. Factorials of integers at least $0$ are as in the entry on factorials from zero, $S(n, k)$ is as in the entry on Stirling numbers of the second kind, and $\operatorname{Bell}(n)$ is as in the entry on Bell numbers. Integers are also regarded as real numbers by (K7) of the entry on real-number arithmetic.

**Exponential generating function.** For a sequence $a$ in $\mathbb{R}$ indexed from $0$, the element
$$
\sum_{n \ge 0} \frac{a_n}{n!}\, X^n
$$
of $\mathbb{R}[[X]]$ whose coefficient of degree $n$ is $a_n / n!$ is called the **exponential generating function** of $a$. The exponential generating function of the sequence all of whose terms are $1$ is written
$$
E = \sum_{n \ge 0} \frac{1}{n!}\, X^n,
$$
and that of the sequence of Bell numbers is written
$$
G = \sum_{n \ge 0} \frac{\operatorname{Bell}(n)}{n!}\, X^n.
$$
The names $E$ and $G$ are used only in this entry.

The following hold. Below, $n$ and $k$ are integers at least $0$.

1. (Generating function of Stirling numbers of the second kind) In $\mathbb{Z}[[X]]$,
   $$
   \begin{aligned}
   &\sum_{n \ge 0} S(n, k)\, X^n \\
   &\quad = X^k (1 - X)^{-1} (1 - 2X)^{-1} \\
   &\qquad \cdots (1 - kX)^{-1}.
   \end{aligned}
   $$
   The product of inverses on the right is the product of the sequence of length $k$ whose $j$th term is $(1 - jX)^{-1}$; for $k = 0$ it is the empty product $1$.
2. (Exponential generating function of Stirling numbers of the second kind) In $\mathbb{R}[[X]]$,
   $$
   \sum_{n \ge 0} \frac{S(n, k)}{n!}\, X^n = \frac{1}{k!}\, (E - 1)^k.
   $$
3. (Exponential generating function of Bell numbers) $\operatorname{coef}_0(G) = 1$, and for every integer $n \ge 0$
   $$
   (n + 1) \operatorname{coef}_{n+1}(G) = \operatorname{coef}_n(GE).
   $$
   Conversely, if $H \in \mathbb{R}[[X]]$ satisfies $\operatorname{coef}_0(H) = 1$ and $(n + 1) \operatorname{coef}_{n+1}(H) = \operatorname{coef}_n(HE)$ for every integer $n \ge 0$, then $H = G$.
4. (In terms of Stirling numbers) If $k > n$, then $\operatorname{coef}_n\bigl((E - 1)^k\bigr) = 0$, and
   $$
   \begin{aligned}
   &\operatorname{coef}_n(G) \\
   &\quad = \sum_{k=0}^{n} \operatorname{coef}_n\Bigl(\frac{1}{k!}\, (E - 1)^k\Bigr).
   \end{aligned}
   $$
:::

## 직관

$k = 2$에서 (1)을 먼저 봅니다. $(1 - X)^{-1}$의 계수는 $1, 1, 1, \dots$이고 $(1 - 2X)^{-1}$의 계수는 $1, 2, 4, \dots$입니다. 두 급수를 곱한 계수는 $1$, $1 + 2 = 3$, $1 + 2 + 4 = 7$, $15$로 이어지고, $X^2$을 곱하면 두 칸씩 밀려 $0, 0, 1, 3, 7, 15, \dots$가 됩니다. 제2종 스털링 수의 표의 $k = 2$인 세로줄입니다. 세로줄 하나의 점화식에서 "$k$배"가 $(1 - kX)^{-1}$을 곱하는 일로 바뀐 것입니다.

(2)에서는 계수를 $n!$로 나눕니다. 이름이 붙은 물건을 나누어 담는 셈에는 이쪽이 맞습니다. 두 지수 생성함수를 곱하면 $a_k b_{n-k}$ 앞에 $C(n, k)$가 저절로 붙는데, 이것이 이름표 $n$개를 $k$개와 $n - k$개로 나누는 방법의 수이기 때문입니다. $E - 1$은 "비어 있지 않은 조각 하나", $(E - 1)^k$은 "비어 있지 않은 조각 $k$개를 차례로 늘어놓은 것", $k!$로 나누는 것은 "차례를 잊는 것"에 해당합니다.

미적분을 아는 독자에게는 $E$가 지수함수 $e^x$의 멱급수로 보일 것입니다. 그 말로 하면 (2)는 $(e^x - 1)^k / k!$이고, 모든 $k$에 대해 더한 벨 수의 지수 생성함수는 $e^{e^x - 1}$입니다. (3)은 이 함수 $y$가 만족하는 $y' = y e^x$, $y(0) = 1$을 계수의 말로 적은 것입니다. 이 항목은 형식적 멱급수를 다른 멱급수에 넣는 일이나 미분을 정의하지 않았으므로 그 식을 진술로 쓰지 않고, 같은 내용을 (3)과 (4)로 적습니다.

## 증명

:::idea
(1)은 점화식이 $(1 - kX)F_k = XF_{k-1}$이라는 뜻임을 보고 $k$에 대해 귀납한다. (2)는 $E^j$의 $n$차 계수가 $j^n / n!$임을 이항정리로 보인 뒤 $(E - 1)^k$을 펼쳐 전사의 개수로 얻은 명시식과 맞춘다. (3)은 벨 수의 점화식을 $n!$로 나눈 것이고, (4)는 (2)를 $k$에 대해 더한 것이다.
:::

:::hint
$E^2$의 $n$차 계수는 $\sum_{i=0}^{n} \frac{1}{i!} \cdot \frac{1}{(n - i)!}$입니다. $n!$을 곱하면 어떤 수의 합이 됩니까?
:::

:::hint
(3)의 둘째 문장에서는 $\operatorname{coef}_n(HE)$가 $H$의 $0$차부터 $n$차까지의 계수로 정해진다는 것을 쓰세요.
:::

:::proof
"급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "계승의 (n)"은 [[factorial-from-zero|0부터의 계승]]의 (n)을 뜻한다. 정수 $q$와 실수 $a$에서 환 $\mathbb{R}$의 정수배 $q \cdot a$는 실수의 곱 $qa$와 같다([[coefficients-of-powers-of-geometric-series|기하급수의 거듭제곱의 계수]]의 (3)). $0 \le k \le n$이면 실수로
$$
\frac{1}{k!} \cdot \frac{1}{(n - k)!} = \frac{1}{n!}\, C(n, k)
$$
이다. 이것을 (가)라 하자. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (3)과 [[number-of-injections|단사의 개수와 순열의 수]]의 (5)의 (i)에 의해 $C(n, k)\, k!\, (n - k)! = n!$이고, 계승의 (3)에 의해 계승은 $0$이 아니므로 나눌 수 있다.

**(1)의 증명.** $F_k = \sum_{n \ge 0} S(n, k)\, X^n \in \mathbb{Z}[[X]]$라 하자. [[stirling-number-of-the-second-kind|제2종 스털링 수]]의 (2)에 의해 $S(0, 0) = 1$이고 $n \ge 1$이면 $S(n, 0) = 0$이므로 $F_0 = 1$이다. 이것은 $k = 0$인 경우의 오른쪽이다.

$k \ge 1$이라 하자. 급수의 (4)에 의해 $XF_{k-1} + kXF_k$의 $0$차 계수는 $0$이고, $S(0, k) = 0$이므로 $F_k$의 $0$차 계수와 같다. $n \ge 1$이면 $XF_{k-1} + kXF_k$의 $n$차 계수는 $S(n - 1, k - 1) + k S(n - 1, k)$이고, 제2종 스털링 수의 (3)에 의해 $S(n, k)$, 곧 $F_k$의 $n$차 계수이다. 따라서 $F_k = XF_{k-1} + kXF_k$이고
$$
(1 - kX) F_k = X F_{k-1}
$$
이다. [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (i)에 의해 $1 - kX$는 가역이므로 $F_k = X F_{k-1} (1 - kX)^{-1}$이다. $F_{k-1} = X^{k-1} (1 - X)^{-1} \cdots (1 - (k - 1)X)^{-1}$이면 이 식과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (2), (6)의 (i)에 의해 $F_k = X^k (1 - X)^{-1} \cdots (1 - kX)^{-1}$이다. $k$에 대한 [[mathematical-induction|수학적 귀납법]]에 의해 (1)이 성립한다.

**(2)의 증명.** 먼저 $0$ 이상인 모든 정수 $j$, $n$에서 $\operatorname{coef}_n(E^j) = j^n / n!$임을 $j$에 대한 귀납법으로 보인다. 이것을 (나)라 하자. $E^0 = 1$의 $n$차 계수는 $n = 0$이면 $1$이고 $n \ge 1$이면 $0$이며, $0^0 = 1$이고 $n \ge 1$이면 $0^n = 0$이므로 $0^n / n!$과 같다. $j$에서 성립하면 급수의 곱의 정의와 (가), [[binomial-theorem|이항정리]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{coef}_n(E^{j+1}) &= \operatorname{coef}_n(E^j E) \\
&= \sum_{i=0}^{n} \frac{j^i}{i!} \cdot \frac{1}{(n - i)!} \\
&= \frac{1}{n!} \sum_{i=0}^{n} C(n, i)\, j^i \\
&= \frac{(j + 1)^n}{n!}
\end{aligned}
$$
이다. 마지막 등식은 이항정리에서 $a = j$, $b = 1$로 둔 것이다.

환 $\mathbb{R}[[X]]$에서 $a = E$, $b = -1$로 이항정리의 (1)을 쓰면
$$
\begin{aligned}
&(E - 1)^k \\
&\quad = \sum_{j=0}^{k} C(k, j) \cdot \bigl(E^j (-1)^{k-j}\bigr)
\end{aligned}
$$
이다. 계수를 취하는 사상은 덧셈군의 준동형이므로(급수의 (2)) 정수배도 지키고, 급수의 (4)와 (나)에 의해
$$
\begin{aligned}
&\operatorname{coef}_n\bigl((E - 1)^k\bigr) \\
&\quad = \frac{1}{n!} \sum_{j=0}^{k} (-1)^{k-j}\, C(k, j)\, j^n
\end{aligned}
$$
이다. 오른쪽의 합을 뒤집어 $j$ 대신 $k - j$를 쓰고([[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (3)) [[binomial-coefficient|이항계수]]의 (3)의 $C(k, k - j) = C(k, j)$를 쓰면 그 합은
$$
\sum_{j=0}^{k} (-1)^j\, C(k, j)\, (k - j)^n
$$
이고, [[surjections-and-stirling-numbers|전사와 제2종 스털링 수]]의 (2)에 의해 $k!\, S(n, k)$이다(그 항목의 정수의 합은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 실수로 더해도 같다). 그러므로 모든 $n$에서
$$
\begin{aligned}
&\operatorname{coef}_n\Bigl(\frac{1}{k!}\, (E - 1)^k\Bigr) \\
&\quad = \frac{1}{k!} \cdot \frac{k!\, S(n, k)}{n!} = \frac{S(n, k)}{n!}
\end{aligned}
$$
이다.

**(3)의 증명.** [[bell-number|벨 수]]의 (1)에 의해 $\operatorname{coef}_0(G) = \operatorname{Bell}(0) / 0! = 1$이다. 급수의 곱의 정의와 (가), 벨 수의 (3)에 의해
$$
\begin{aligned}
\operatorname{coef}_n(GE) &= \sum_{k=0}^{n} \frac{\operatorname{Bell}(k)}{k!} \cdot \frac{1}{(n - k)!} \\
&= \frac{1}{n!} \sum_{k=0}^{n} C(n, k)\, \operatorname{Bell}(k) \\
&= \frac{\operatorname{Bell}(n + 1)}{n!}
\end{aligned}
$$
이다. 계승의 (4)에 의해 $(n + 1) / (n + 1)! = 1 / n!$이므로 이것은 $(n + 1) \operatorname{coef}_{n+1}(G)$와 같다.

거꾸로 $H$가 두 조건을 만족한다고 하자. 모든 $n$에서 $\operatorname{coef}_n(H) = \operatorname{coef}_n(G)$임을 [[strong-induction|강한 귀납법]]으로 보인다. $n = 0$이면 둘 다 $1$이다. $0$차부터 $n$차까지의 계수가 같다고 하자. 급수의 (5)의 (iii)에 의해 $\operatorname{coef}_n(HE) = \operatorname{coef}_n(GE)$이므로 $(n + 1) \operatorname{coef}_{n+1}(H) = (n + 1) \operatorname{coef}_{n+1}(G)$이고, $n + 1 \ne 0$이므로 $\operatorname{coef}_{n+1}(H) = \operatorname{coef}_{n+1}(G)$이다. 모든 계수가 같으므로 $H = G$이다.

**(4)의 증명.** (2)에 의해 $\operatorname{coef}_n\bigl((E - 1)^k\bigr) = k!\, S(n, k) / n!$이고, $k > n$이면 $S(n, k) = 0$이므로 이 값은 $0$이다. 벨 수의 (1)에 의해 $\operatorname{Bell}(n) = \sum_{k=0}^{n} S(n, k)$이므로 양변을 $n!$로 나누고 (2)를 쓰면 (4)의 등식이다.
:::

## 예시와 반례

:::example[세 조각의 세로줄]
(1)에서 $k = 3$인 급수를 $k = 2$인 급수에서 얻어 봅니다. $F_2$의 계수는 $n = 0$부터 $0, 0, 1, 3, 7, 15, \dots$입니다. $(1 - 3X)F_3 = XF_2$이므로 $F_3$의 계수는 앞 계수의 $3$배에 $F_2$의 바로 앞 계수를 더한 것입니다. 그래서
$$
\begin{aligned}
S(3, 3) &= 1, \\
S(4, 3) &= 3 \cdot 1 + 3 = 6, \\
S(5, 3) &= 3 \cdot 6 + 7 = 25, \\
S(6, 3) &= 3 \cdot 25 + 15 = 90
\end{aligned}
$$
입니다.
:::

:::example[비어 있지 않은 두 조각]
$E - 1$의 계수는 $0, 1, \frac{1}{2}, \frac{1}{6}, \frac{1}{24}, \dots$입니다. $(E - 1)^2$의 $4$차 계수는
$$
\begin{aligned}
&1 \cdot \frac{1}{6} + \frac{1}{2} \cdot \frac{1}{2} + \frac{1}{6} \cdot 1 \\
&\quad = \frac{1}{6} + \frac{1}{4} + \frac{1}{6} = \frac{7}{12}
\end{aligned}
$$
입니다. $2!$로 나누고 $4! = 24$를 곱하면 $\frac{7}{24} \cdot 24 = 7 = S(4, 2)$입니다.
:::

:::counterexample[계승으로 나누지 않은 벨 수의 급수]
(3)의 등식은 계수를 $n!$로 나눈 급수의 것입니다. 나누지 않은 $G' = \sum_{n \ge 0} \operatorname{Bell}(n)\, X^n$에서 $n = 1$이면 $2 \operatorname{coef}_2(G') = 2 \cdot 2 = 4$이지만 $\operatorname{coef}_1(G'E) = 1 \cdot 1 + 1 \cdot 1 = 2$입니다.
:::

## 확인 질문

:::check[G 의 처음 네 계수를 (3)만 써서 구하라.]
$\operatorname{coef}_0(G) = 1$입니다. $n = 0$이면 $\operatorname{coef}_1(G) = 1 \cdot 1 = 1$입니다. $n = 1$이면 $2\operatorname{coef}_2(G) = 1 \cdot 1 + 1 \cdot 1 = 2$이므로 $\operatorname{coef}_2(G) = 1$입니다. $n = 2$이면 $3\operatorname{coef}_3(G) = 1 \cdot \frac{1}{2} + 1 \cdot 1 + 1 \cdot 1 = \frac{5}{2}$이므로 $\operatorname{coef}_3(G) = \frac{5}{6}$입니다. $0!, 1!, 2!, 3!$을 곱하면 $1, 1, 2, 5$입니다.
:::

:::check[S(n, 1)의 생성함수를 (1)과 (2)에서 각각 읽고, 둘이 같은 수를 말하는지 확인하라.]
(1)은 $X(1 - X)^{-1}$이고 $n \ge 1$인 계수가 모두 $1$, $0$차 계수가 $0$입니다. (2)는 $E - 1$이고 $n \ge 1$인 계수가 $1/n!$, $0$차 계수가 $0$입니다. $n!$을 곱하면 역시 $n \ge 1$에서 $S(n, 1) = 1$, $S(0, 1) = 0$입니다.
:::
