---
title: 가우스의 합 공식
title_en: Gauss's Summation Theorem
aliases: [가우스 합 정리, 추–방데르몽드 항등식, 방데르몽드 항등식, "Gauss summation formula", "Chu–Vandermonde identity", "Vandermonde convolution"]
kind: theorem
field: special-functions
msc: ["33C05", "05A19"]
level: undergrad
summary: "c − a − b 의 실수부가 양수일 때 초기하급수의 1 에서의 합은 감마함수 넷으로 쓰인다. c 를 1 씩 올리는 점화식을 되풀이해 증명하고, 급수가 유한 합으로 끝나는 경우로 추–방데르몽드 항등식과 이항계수의 곱의 합을 얻는다."
requires: [complex-number, complex-field, right-half-plane, complex-finite-sum, complex-power-of-a-positive-real, factorial-from-zero, binomial-series, rising-factorial, gamma-limit-product, extended-gamma-function, hypergeometric-series, hypergeometric-series-on-the-unit-circle, absolute-convergence-of-complex-series, limit-laws-for-complex-sequences, identity-theorem]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 3.3절 Gauss's summation formula, 보조정리 9.11, p.130–131; 정리 9.12 와 그 증명, 식 (9.48)–(9.51), p.131–132; 따름정리 9.13, p.132; 9장 연습문제 7, 8, p.139; 5절 Binomial sums, p.134–137"
    checked: original
    note: "(1)의 증명은 출처의 것과 같은 길이다. 보조정리 9.11 이 1단계의 점화식이고, 출처도 계수의 같은 등식을 더해 얻는다. c 가 c + N 으로 커질 때 합이 1 로 간다는 것은 출처가 |a| + 1, |b| + 1 을 매개변수로 갖는 초기하급수로 누르고, 이 항목은 c + N₀ 에서의 급수의 절댓값의 합으로 누른다. 출처는 (2)를 (1)에 음의 정수를 넣어 얻는다고 적는다. (1)의 조건은 c − b + n 의 실수부가 양수라는 것이므로, 이 항목은 나머지 c 를 일치 정리로 채운다. 확인 질문 '두 항짜리 초기하급수의 합'은 연습문제 8 의 등식에서 n = 2 인 경우를 직접 계산하는 것이다. 연습문제 7 은 (1)을 오일러 적분과 매개변수의 해석적 연장으로 다시 증명하라고 한다. 예시 '이항계수의 제곱의 합'은 5절의 보기들처럼 이항계수의 합을 초기하급수로 적어 (2)로 계산하는 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 복소수의 유한 합은 [[complex-finite-sum]], 계승은 [[factorial-from-zero|0부터의 계승]], 일반화한 이항계수 $\binom{\alpha}{n}$은 [[binomial-series|이항급수]]의 것이다. 올림 계승은 [[rising-factorial|올림 계승]], 정함수 $\mathsf{G}$는 [[gamma-limit-product|감마함수의 역수를 만드는 극한]], $P$와 $\Gamma$는 [[extended-gamma-function|감마함수의 연장과 극]], ${}_2F_1$은 [[hypergeometric-series|초기하급수]]의 것이다.

$a$, $b$는 복소수이고 $c \in P$라 하자. 다음이 성립한다.

1. (**가우스의 합 공식**) $\operatorname{Re}(c - a - b) > 0$이면
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; 1) \\
   &\ = \Gamma(c)\,\Gamma(c - a - b) \\
   &\qquad \cdot \mathsf{G}(c - a)\,\mathsf{G}(c - b)
   \end{aligned}
   $$
   이다. $c - a$, $c - b \in P$이면 오른쪽은
   $$
   \frac{\Gamma(c)\,\Gamma(c - a - b)}{\Gamma(c - a)\,\Gamma(c - b)}
   $$
   이고, $c - a$와 $c - b$ 가운데 하나가 $0$ 이하의 정수이면 합은 $0$이다.
2. (**추–방데르몽드 항등식**) $0$ 이상인 모든 정수 $n$에서
   $$
   {}_2F_1(-n, b; c; 1) = \frac{(c - b)^{\overline{n}}}{c^{\overline{n}}}
   $$
   이다. $\operatorname{Re}(c - b + n)$에 대한 조건은 없다.
3. (**올림 계승과 이항계수의 합**) $x$, $y$가 복소수이고 $n$이 $0$ 이상인 정수이면
   $$
   \sum_{k=0}^{n} \frac{x^{\overline{k}}}{k!}\,\frac{y^{\overline{n-k}}}{(n - k)!} = \frac{(x + y)^{\overline{n}}}{n!}
   $$
   이다. 특히 $p$, $q$가 실수이면
   $$
   \sum_{k=0}^{n} \binom{p}{k}\binom{q}{n - k} = \binom{p + q}{n}
   $$
   이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are those of the entry on complex numbers, the convention for writing real numbers in the place of complex numbers that of the entry on the field of complex numbers, finite sums of complex numbers those of the entry on finite sums of complex numbers, factorials those of the entry on factorials from zero, and the generalized binomial coefficients $\binom{\alpha}{n}$ those of the entry on the binomial series. Rising factorials are those of the entry on rising factorials, the entire function $\mathsf{G}$ that of the entry on the limit giving the reciprocal of the gamma function, $P$ and $\Gamma$ those of the entry on the extension of the gamma function and its poles, and ${}_2F_1$ that of the entry on the hypergeometric series.

Let $a$, $b$ be complex numbers and $c \in P$. The following hold.

1. (Gauss's summation formula) If $\operatorname{Re}(c - a - b) > 0$, then
   $$
   \begin{aligned}
   &{}_2F_1(a, b; c; 1) \\
   &\ = \Gamma(c)\,\Gamma(c - a - b) \\
   &\qquad \cdot \mathsf{G}(c - a)\,\mathsf{G}(c - b) .
   \end{aligned}
   $$
   If $c - a$, $c - b \in P$, the right-hand side is
   $$
   \frac{\Gamma(c)\,\Gamma(c - a - b)}{\Gamma(c - a)\,\Gamma(c - b)} ,
   $$
   and if one of $c - a$ and $c - b$ is an integer at most $0$, the sum is $0$.
2. (Chu–Vandermonde identity) For every integer $n$ at least $0$
   $$
   {}_2F_1(-n, b; c; 1) = \frac{(c - b)^{\overline{n}}}{c^{\overline{n}}} .
   $$
   There is no condition on $\operatorname{Re}(c - b + n)$.
3. (Sums of rising factorials and binomial coefficients) If $x$, $y$ are complex numbers and $n$ is an integer at least $0$, then
   $$
   \sum_{k=0}^{n} \frac{x^{\overline{k}}}{k!}\,\frac{y^{\overline{n-k}}}{(n - k)!} = \frac{(x + y)^{\overline{n}}}{n!} .
   $$
   In particular, if $p$, $q$ are real numbers, then
   $$
   \sum_{k=0}^{n} \binom{p}{k}\binom{q}{n - k} = \binom{p + q}{n} .
   $$
:::

## 직관

무한급수의 합이 감마함수 넷으로 정확히 적힌다는 것은 드문 일입니다. 비결은 $c$를 $1$ 올렸을 때의 합과 지금의 합의 비가 간단한 유리식이라는 데 있습니다. $c$를 계속 올리면 급수의 둘째 항부터는 분모가 커져 사라지고 합은 첫 항 $1$로 갑니다. 그러므로 처음의 합은 그동안 곱한 유리식들의 무한곱이고, 그런 곱은 감마함수의 몫입니다.

$\operatorname{Re}(c - a - b) > 0$은 급수가 $1$에서 절대수렴할 조건이고, 오른쪽에서는 $\Gamma(c - a - b)$가 그것을 기억합니다. $c - a - b$가 양의 실수이면서 $0$으로 가면 $\Gamma(c - a - b)$가 커지므로, 나머지 인수가 $0$이 아닌 한 합도 커집니다.

(2)와 (3)은 조합론의 등식입니다. 실수 대신 자연수 $p$, $q$로 읽으면 (3)은 $p$명과 $q$명으로 된 두 모둠에서 $n$명을 뽑는 방법을 첫 모둠에서 뽑는 수 $k$에 따라 나누어 센 것입니다. 이 정리는 사람의 수를 셀 수 없는 실수나 복소수에서도 같은 등식이 성립한다고 말합니다.

## 증명

:::idea
$c$의 합과 $c + 1$의 합을 잇는 점화식을 계수의 등식을 더해 얻는다. $N$번 되풀이한 뒤 $N$을 키우면 합은 $1$로, 곱은 감마함수로 간다. (2)는 양변이 $c$의 다항식이 되게 한 뒤 $c$가 큰 실수인 곳에서 (1)과 비교하고, (3)은 (2)의 문자를 바꾸어 쓴 것이다.
:::

:::hint
$A_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}$, $B_n = \frac{a^{\overline{n}}\,b^{\overline{n}}}{(c + 1)^{\overline{n}}\,n!}$이라 하고 $B_n / A_n$과 $(n + 1)A_{n+1}/A_n$을 계산해 본다.
:::

:::hint
$N$이 커질 때 ${}_2F_1(a, b; c + N; 1)$의 $n \ge 1$인 항들을, $N$에 따르지 않는 수렴하는 급수에 $\frac{1}{N}$쯤 되는 수를 곱한 것으로 누를 수 있는가?
:::

:::proof
$\delta = c - a - b$로 두고 $S(c) = {}_2F_1(a, b; c; 1)$로 쓴다. $0$ 이상인 모든 정수 $N$에서 $c + N \in P$이고 $\operatorname{Re}(\delta + N) > 0$이므로 [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (2)에 의해 $S(c + N)$이 정해진다.

**1단계: 점화식.** $n \ge 0$에서
$$
\begin{aligned}
A_n &= \frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}, \\
B_n &= \frac{a^{\overline{n}}\,b^{\overline{n}}}{(c + 1)^{\overline{n}}\,n!}
\end{aligned}
$$
으로 두자. [[rising-factorial|올림 계승]]의 (1)에 의해 $c\,(c + 1)^{\overline{n}} = c^{\overline{n}}\,(c + n)$이므로 $(c + n)B_n = c A_n$이고, $(c + n)(n + 1)A_{n+1} = (a + n)(b + n)A_n$이다. 또
$$
\begin{aligned}
&(c - a)(c - b) + n(c + n) \\
&\qquad - (a + n)(b + n) \\
&\quad = c^2 - (a + b)c + nc - n(a + b) \\
&\quad = (c + n)\,\delta
\end{aligned}
$$
이다. 이 등식에 $\frac{c}{c + n}A_n$을 곱하면
$$
\begin{aligned}
c\,\delta\,A_n &= (c - a)(c - b)\,B_n \\
&\quad + c\,n A_n - c\,(n + 1)A_{n+1}
\end{aligned}
$$
을 얻는다. $n = 0$부터 $K$까지 더하면 뒤의 두 항은 서로 지워져
$$
\begin{aligned}
&c\,\delta \sum_{n=0}^{K} A_n \\
&\quad = (c - a)(c - b)\sum_{n=0}^{K} B_n \\
&\qquad - c\,(K + 1)A_{K+1}
\end{aligned}
$$
이다. 수렴원 위의 초기하급수의 (2)에 의해 $(K + 1)A_{K+1}$은 $0$으로 수렴하므로, $c\,\delta \ne 0$으로 나누어
$$
S(c) = \frac{(c - a)(c - b)}{c\,\delta}\,S(c + 1)
$$
이다.

**2단계: 되풀이.** $c$ 자리에 $c + 1$, $c + 2$, …를 넣으면 $\delta$도 $1$씩 커지므로, $N$에 대한 귀납법에 의해
$$
S(c) = \frac{(c - a)^{\overline{N}}\,(c - b)^{\overline{N}}}{c^{\overline{N}}\,\delta^{\overline{N}}}\,S(c + N)
$$
이다. $\operatorname{Re}\delta > 0$이므로 $\delta \in P$이고 분모는 $0$이 아니다.

**3단계: $S(c + N) \to 1$.** $N_0$을 $-\operatorname{Re} c$ 이상인 자연수라 하고 $N \ge N_0$이라 하자. $k \ge 0$이면 $c + N + k$와 $c + N_0 + k$는 허수부가 같고 실수부가 $0 \le \operatorname{Re}(c + N_0 + k) \le \operatorname{Re}(c + N + k)$이므로 $|c + N + k| \ge |c + N_0 + k|$이다. 따라서 $n \ge 1$이면
$$
\begin{aligned}
&\bigl|(c + N)^{\overline{n}}\bigr| \\
&\ = |c + N|\,\bigl|(c + N + 1)^{\overline{n-1}}\bigr| \\
&\ \ge |c + N|\,\bigl|(c + N_0 + 1)^{\overline{n-1}}\bigr| \\
&\ = \frac{|c + N|}{|c + N_0|}\,\bigl|(c + N_0)^{\overline{n}}\bigr|
\end{aligned}
$$
이다. $c + N_0 \in P$이므로 분모는 $0$이 아니다. $S(c + N_0)$의 급수의 항의 절댓값의 합을 $T$라 하면 $T$는 유한하고, [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (3)에 의해
$$
|S(c + N) - 1| \le \frac{|c + N_0|}{|c + N|}\,T
$$
이다. $|c + N| \ge N - |c|$이므로 오른쪽은 $N$이 커질 때 $0$으로 간다.

**4단계: 1의 증명.** $c \in P$이고 $\delta \in P$이므로 올림 계승의 (7)에 의해
$$
\begin{aligned}
\frac{(c - a)^{\overline{N}}}{c^{\overline{N}}}\,N^{a} &\to \Gamma(c)\,\mathsf{G}(c - a), \\
\frac{(c - b)^{\overline{N}}}{\delta^{\overline{N}}}\,N^{-a} &\to \Gamma(\delta)\,\mathsf{G}(c - b)
\end{aligned}
$$
이다. 둘째 줄의 지수는 $\delta - (c - b) = -a$이다. [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 (3)의 (i)에 의해 $N^a N^{-a} = 1$이므로, 두 식을 곱하고 [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (2)와 2, 3단계를 쓰면 첫 식이 나온다. 나머지 두 문장은 $c - a \in P$이면 $\mathsf{G}(c - a) = 1/\Gamma(c - a)$이고 $0$ 이하의 정수에서 $\mathsf{G}$가 $0$이라는 것([[gamma-limit-product|감마함수의 역수를 만드는 극한]]의 (6)의 (i))에서 나온다.

**5단계: 2의 증명.** $b$와 $n$을 고정하자. 올림 계승의 (1)에 의해 $k \le n$이면 $c^{\overline{n}} = c^{\overline{k}}\,(c + k)^{\overline{n-k}}$이므로, $c \in P$일 때
$$
\begin{aligned}
&c^{\overline{n}}\;{}_2F_1(-n, b; c; 1) \\
&\quad = \sum_{k=0}^{n} \frac{(-n)^{\overline{k}}\,b^{\overline{k}}}{k!}\,(c + k)^{\overline{n-k}}
\end{aligned}
$$
이다. 오른쪽을 $p(c)$라 하면 $p$는 모든 복소수 $c$에서 정해진 복소 다항함수이고, $q(c) = (c - b)^{\overline{n}}$도 그렇다. $\operatorname{Re} c > |b|$이면 $c \in P$이고 $\operatorname{Re}(c + n - b) > 0$이므로 (1)과 올림 계승의 (2)에 의해
$$
\begin{aligned}
&{}_2F_1(-n, b; c; 1) \\
&\ = \Gamma(c)\,\mathsf{G}(c + n) \\
&\qquad \cdot \Gamma(c - b + n)\,\mathsf{G}(c - b) \\
&\ = \frac{1}{c^{\overline{n}}} \cdot (c - b)^{\overline{n}}
\end{aligned}
$$
이다. 곧 $p$와 $q$는 열린집합 $\{c : \operatorname{Re} c > |b|\}$에서 같다. 이 집합은 [[right-half-plane|오른쪽 반평면]]이므로 공집합이 아니고, $\mathbb{C}$는 영역이므로 [[identity-theorem|일치 정리]]의 (3)에 의해 모든 $c$에서 $p(c) = q(c)$이다. $c \in P$이면 $c^{\overline{n}} \ne 0$으로 나누어 (2)를 얻는다.

**6단계: 3의 증명.** $b = x$, $c = 1 - y - n$으로 두고 $p(c) = q(c)$를 읽는다. $0 \le k \le n$이면 올림 계승의 (3)에 의해 $(-n)^{\overline{k}} = (-1)^k\,\frac{n!}{(n - k)!}$이다. 또 일반적으로
$$
\begin{aligned}
&s(s + 1) \cdots (s + j - 1) \\
&\quad = (-1)^j\,(1 - s - j)^{\overline{j}}
\end{aligned}
$$
이다. 오른쪽의 인수를 거꾸로 읽으면 $-s$, $-s - 1$, …, $-s - j + 1$이기 때문이다. $s = c + k$, $j = n - k$이면 $1 - s - j = 1 - c - n = y$이므로 $(c + k)^{\overline{n-k}} = (-1)^{n-k}\,y^{\overline{n-k}}$이고, $s = c - x$, $j = n$이면 $1 - s - j = x + y$이므로 $q(c) = (-1)^n (x + y)^{\overline{n}}$이다. 따라서
$$
\begin{aligned}
&(-1)^n\,n! \sum_{k=0}^{n} \frac{x^{\overline{k}}\,y^{\overline{n-k}}}{k!\,(n - k)!} \\
&\quad = (-1)^n\,(x + y)^{\overline{n}}
\end{aligned}
$$
이고, $(-1)^n\,n!$로 나누면 첫 식이다. 둘째 식은 $x = -p$, $y = -q$로 두고 양변에 $(-1)^n = (-1)^k(-1)^{n-k}$을 곱한 뒤 올림 계승의 (5)를 쓴 것이다.
:::

## 예시와 반례

:::example[$F(1, 1; 3; 1)$]
예시와 확인 질문에서는 ${}_2F_1$의 첨자를 빼고 $F$로 씁니다. (1)에 의해
$$
F(1, 1; 3; 1) = \frac{\Gamma(3)\,\Gamma(1)}{\Gamma(2)\,\Gamma(2)} = 2
$$
입니다. 계수는 $\frac{2}{(n + 1)(n + 2)}$이므로 이것은 $\sum_{n=0}^{\infty}\frac{1}{(n + 1)(n + 2)} = 1$과 같은 말입니다.
:::

:::example[합이 $0$이 되는 경우]
$a = 2$, $c = 1$이면 $c - a = -1$입니다. $\operatorname{Re}(c - a - b) > 0$이 되려면 $\operatorname{Re} b < -1$이어야 합니다. $b = -2$이면 (1)에 의해 합은 $0$이고, 직접 계산해도 $F(2, -2; 1; z) = 1 - 4z + 3z^2$의 $1$에서의 값은 $0$입니다.
:::

:::example[이항계수의 제곱의 합]
(3)에서 $p = q = n$으로 두면 $\binom{n}{n - k} = \binom{n}{k}$이므로
$$
\sum_{k=0}^{n} \binom{n}{k}^2 = \binom{2n}{n}
$$
입니다. $n = 3$이면 $1 + 9 + 9 + 1 = 20 = \binom{6}{3}$입니다. $p = q = -\frac{1}{2}$이면 $\binom{-1}{n} = (-1)^n$이고, $(-1)^n\binom{-1/2}{n} = \frac{(1/2)^{\overline{n}}}{n!}$이므로 이 수들의 코시 곱이 모두 $1$이라는 것이 나옵니다.
:::

:::counterexample[조건 없이 오른쪽만 계산하기]
$a = b = 1$, $c = \frac{3}{2}$이면 $c - a - b = -\frac{1}{2}$이고 (1)의 오른쪽은
$$
\frac{\Gamma(3/2)\,\Gamma(-1/2)}{\Gamma(1/2)^2} = -1
$$
로 정해집니다. 그러나 왼쪽의 급수는 모든 항이 양수이고 [[hypergeometric-series-on-the-unit-circle|수렴원 위의 초기하급수]]의 (3)에 의해 발산합니다. 오른쪽이 뜻을 가진다고 해서 왼쪽이 그 값인 것은 아닙니다.
:::

## 확인 질문

:::check[두 항짜리 초기하급수의 합]
$\operatorname{Re} b > 0$일 때 $F(-1, -\frac{1}{2}; b + \frac{1}{2}; 1)$을 (2)로 구하고, 급수의 두 항을 더한 것과 비교하십시오.

**답.** (2)에서 $n = 1$이므로 값은 $\frac{(b + 1)^{\overline{1}}}{(b + \frac{1}{2})^{\overline{1}}} = \frac{2b + 2}{2b + 1}$입니다. 급수로는 $1 + \frac{(-1)(-\frac{1}{2})}{b + \frac{1}{2}} = 1 + \frac{1}{2b + 1}$이고 같은 값입니다.
:::

:::check[$1$에서의 합과 $n$]
$n$이 $0$ 이상인 정수일 때 $F(-n, n + 1; 1; 1)$을 구하십시오.

**답.** (2)에서 $b = n + 1$, $c = 1$이므로 $\frac{(-n)^{\overline{n}}}{1^{\overline{n}}} = \frac{(-1)^n\,n!}{n!} = (-1)^n$입니다. 이때 $c - a - b = 0$이므로 (1)의 조건은 만족되지 않지만, 급수가 유한 합이므로 (2)를 쓸 수 있습니다.
:::
