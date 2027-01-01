---
title: 파프–잘쉬츠 항등식
title_en: The Pfaff–Saalschütz Identity
aliases: [잘쉬츠 정리, 파프–잘쉬츠 정리, "Saalschütz theorem", "Pfaff–Saalschütz theorem", "Saalschützian sum"]
kind: theorem
field: special-functions
msc: ["33C20", "05A19"]
level: undergrad
summary: "올림 계승 셋의 곱의 유한 합이 올림 계승의 몫 하나로 적히는 항등식을, 오일러 변환의 양변에서 z 의 n 제곱의 계수를 비교해 증명한다. 이항계수의 제곱이 든 합을 계산하는 데 쓴다."
requires: [complex-number, complex-finite-sum, factorial-from-zero, rising-factorial, extended-gamma-function, principal-logarithm, addition-law-of-complex-exponential, cauchy-product-of-complex-series, taylor-coefficients-of-complex-power-series, hypergeometric-series, pfaff-and-euler-transformations, gauss-summation-theorem]
proof: full
sources:
  - ref: petronilho-orthogonal-polynomials
    loc: "9장 4절 The Pfaff-Saalschütz, Dixon's, and Dougall's identities, 정리 9.14 와 그 증명, 식 (9.53), (9.54), p.132–133; 5절 Binomial sums, p.134–137"
    checked: original
    note: "(2)가 (9.53), (1)이 그 증명에 나오는 (9.54)이고 증명의 길도 같다. 출처는 (2)의 왼쪽을 매개변수가 위에 셋, 아래에 둘인 초기하급수의 1 에서의 값으로 적는다. 이 항목은 그 기호를 정하지 않고 유한 합으로 적으며, 나누는 수가 0 이 아니라는 조건을 밝힌다. 예시 '이항계수의 제곱이 든 합'은 5절의 보기들처럼 이항계수가 든 합을 이런 항등식으로 계산하는 것이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 공식과 예시의 값을 25자리로 계산해 맞추고 경계에서 거짓이던 설명 문장 아홉을 고쳤다. 지휘자가 진술·증명의 계수 계산과 예시를 다시 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
복소수는 [[complex-number]], 복소수의 유한 합은 [[complex-finite-sum]], 계승은 [[factorial-from-zero|0부터의 계승]], 올림 계승은 [[rising-factorial|올림 계승]], $0$ 이하의 정수를 뺀 복소평면 $P$는 [[extended-gamma-function|감마함수의 연장과 극]]의 것이다.

$a$, $b$는 복소수, $c \in P$, $n$은 $0$ 이상인 정수라 하자. 다음이 성립한다.

1. (곱의 계수로 쓴 꼴)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} \frac{a^{\overline{k}}\,b^{\overline{k}}\,(c - a - b)^{\overline{n-k}}}{c^{\overline{k}}\,k!\,(n - k)!} \\
   &\quad = \frac{(c - a)^{\overline{n}}\,(c - b)^{\overline{n}}}{c^{\overline{n}}\,n!}
   \end{aligned}
   $$
   이다.
2. (**파프–잘쉬츠 항등식**) $(c - a - b)^{\overline{n}} \ne 0$이면 $d = 1 + a + b - c - n$으로 둘 때 $0 \le k \le n$인 모든 정수 $k$에서 $d^{\overline{k}} \ne 0$이고
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} \frac{(-n)^{\overline{k}}\,a^{\overline{k}}\,b^{\overline{k}}}{c^{\overline{k}}\,d^{\overline{k}}\,k!} \\
   &\quad = \frac{(c - a)^{\overline{n}}\,(c - b)^{\overline{n}}}{c^{\overline{n}}\,(c - a - b)^{\overline{n}}}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, finite sums of complex numbers those of the entry on finite sums of complex numbers, factorials those of the entry on factorials from zero, rising factorials those of the entry on rising factorials, and the complex plane $P$ without the integers at most $0$ that of the entry on the extension of the gamma function and its poles.

Let $a$, $b$ be complex numbers, $c \in P$, and $n$ an integer at least $0$. The following hold.

1. (The form as coefficients of a product)
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} \frac{a^{\overline{k}}\,b^{\overline{k}}\,(c - a - b)^{\overline{n-k}}}{c^{\overline{k}}\,k!\,(n - k)!} \\
   &\quad = \frac{(c - a)^{\overline{n}}\,(c - b)^{\overline{n}}}{c^{\overline{n}}\,n!} .
   \end{aligned}
   $$
2. (Pfaff–Saalschütz identity) If $(c - a - b)^{\overline{n}} \ne 0$ and we put $d = 1 + a + b - c - n$, then $d^{\overline{k}} \ne 0$ for every integer $k$ with $0 \le k \le n$, and
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} \frac{(-n)^{\overline{k}}\,a^{\overline{k}}\,b^{\overline{k}}}{c^{\overline{k}}\,d^{\overline{k}}\,k!} \\
   &\quad = \frac{(c - a)^{\overline{n}}\,(c - b)^{\overline{n}}}{c^{\overline{n}}\,(c - a - b)^{\overline{n}}} .
   \end{aligned}
   $$
:::

## 직관

두 함수가 같으면 멱급수의 계수도 모두 같습니다. 오일러 변환은 두 급수의 곱이 하나의 급수와 같다는 등식이므로, $z^n$의 계수를 견주면 $n$마다 유한 합에 관한 등식이 하나씩 나옵니다. 그것이 (1)입니다.

(2)는 (1)을 다시 적은 것이지만 이 꼴이 알아보기 쉽습니다. 이웃한 두 항의 비가 $k$의 유리식
$$
\frac{(k - n)(k + a)(k + b)}{(k + c)(k + d)(k + 1)}
$$
이기 때문입니다. 이항계수가 든 합을 만나면 이웃한 항의 비를 이렇게 인수로 쪼개어 $a$, $b$, $c$, $d$를 읽고, $c + d = 1 + a + b - n$인지를 봅니다. 맞으면 합이 바로 나옵니다. 매개변수 다섯 사이에 이 관계가 하나 있어야 한다는 것이 이 항등식의 조건입니다.

## 증명

:::idea
오일러 변환을 $1 - z$의 거듭제곱을 옮겨 적으면 두 멱급수의 곱이 한 멱급수와 같다는 식이 된다. 코시 곱으로 계수를 비교한다.
:::

:::hint
$\delta = c - a - b$일 때 $\exp(-\delta\operatorname{Log}(1 - z))$의 멱급수의 $n$번째 계수는 무엇인가?
:::

:::hint
$\delta^{\overline{n}} = \delta^{\overline{n-k}}\,(\delta + n - k)^{\overline{k}}$이다. 뒤의 인수를 거꾸로 읽는다.
:::

:::proof
$\delta = c - a - b$로 둔다.

**1의 증명.** $|z| < 1$이라 하고 $\operatorname{Log}$를 [[principal-logarithm|주 로그]]라 하자. [[pfaff-and-euler-transformations|파프 변환과 오일러 변환]]의 (1)의 양변에 $\exp\bigl(-\delta\operatorname{Log}(1 - z)\bigr)$을 곱하면, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)에 의해
$$
\begin{aligned}
&\exp\bigl(-\delta\operatorname{Log}(1 - z)\bigr) \\
&\qquad \cdot {}_2F_1(a, b; c; z) \\
&\quad = {}_2F_1(c - a, c - b; c; z)
\end{aligned}
$$
이다. [[hypergeometric-series|초기하급수]]의 (6)에 의해 왼쪽의 첫 인수는 $\sum_{n=0}^{\infty} \frac{\delta^{\overline{n}}}{n!}\,z^n$이다. 왼쪽의 두 급수는 초기하급수의 (1)의 (iii)에 의해 절대수렴하므로, [[cauchy-product-of-complex-series|복소 급수의 코시 곱]]의 (4)에 의해 왼쪽은 $n$번째 계수가
$$
\sum_{k=0}^{n} \frac{a^{\overline{k}}\,b^{\overline{k}}}{c^{\overline{k}}\,k!} \cdot \frac{\delta^{\overline{n-k}}}{(n - k)!}
$$
인 멱급수의 합이다. 오른쪽의 $n$번째 계수는 $\frac{(c - a)^{\overline{n}}\,(c - b)^{\overline{n}}}{c^{\overline{n}}\,n!}$이다. 두 멱급수는 $B(0, 1)$의 모든 점에서 수렴하고 합이 같으므로 [[taylor-coefficients-of-complex-power-series|복소 멱급수의 계수와 도함수]]의 (5)의 (ii)에 의해 계수가 같다.

**2의 증명.** $0 \le k \le n$이라 하자. [[rising-factorial|올림 계승]]의 (1)에 의해
$$
\delta^{\overline{n}} = \delta^{\overline{n-k}}\,(\delta + n - k)^{\overline{k}}
$$
이다. 뒤의 곱의 인수는 $\delta + n - k$, …, $\delta + n - 1$이고, $d = 1 - \delta - n$이므로 이것을 거꾸로 읽으면 $-d$, $-(d + 1)$, …, $-(d + k - 1)$이다. 따라서 $(\delta + n - k)^{\overline{k}} = (-1)^k\,d^{\overline{k}}$이고
$$
\delta^{\overline{n}} = (-1)^k\,\delta^{\overline{n-k}}\,d^{\overline{k}}
$$
이다. 왼쪽이 $0$이 아니면 $d^{\overline{k}} \ne 0$이고 $\delta^{\overline{n-k}} = (-1)^k\,\delta^{\overline{n}}/d^{\overline{k}}$이다. 또 올림 계승의 (3)에 의해 $\frac{1}{(n - k)!} = (-1)^k\,\frac{(-n)^{\overline{k}}}{n!}$이다. 둘을 (1)의 왼쪽에 넣으면 부호가 지워지고 합은
$$
\frac{\delta^{\overline{n}}}{n!} \sum_{k=0}^{n} \frac{(-n)^{\overline{k}}\,a^{\overline{k}}\,b^{\overline{k}}}{c^{\overline{k}}\,d^{\overline{k}}\,k!}
$$
이 된다. $\delta^{\overline{n}}/n!$로 나누면 (2)이다.
:::

## 예시와 반례

:::example[$a = b = 1$, $c = 3$]
$c - a - b = 1$이므로 (1)의 왼쪽의 항은 $\frac{k!}{3^{\overline{k}}} = \frac{2}{(k + 1)(k + 2)}$이고, 오른쪽은 $\frac{2^{\overline{n}}\,2^{\overline{n}}}{3^{\overline{n}}\,n!}$입니다. $2^{\overline{n}} = (n + 1)!$, $3^{\overline{n}} = \frac{(n + 2)!}{2}$이므로
$$
\begin{aligned}
&\sum_{k=0}^{n} \frac{2}{(k + 1)(k + 2)} \\
&\quad = \frac{2\,(n + 1)}{n + 2}
\end{aligned}
$$
입니다. 이 합은 $\frac{2}{k + 1} - \frac{2}{k + 2}$를 차례로 더해도 나옵니다. $n$을 키우면 $2$로 가고, 이것은 ${}_2F_1$의 첨자를 빼고 $F$로 쓸 때 $F(1, 1; 3; 1)$의 값입니다.
:::

:::example[이항계수의 제곱이 든 합]
$m$이 $0$ 이상인 정수일 때 (1)에 $a = b = -m$, $c = 1$을 넣습니다. $\frac{(-m)^{\overline{k}}}{k!} = (-1)^k\binom{m}{k}$이고, $c - a - b = 2m + 1$이며
$$
\frac{(2m + 1)^{\overline{n-k}}}{(n - k)!} = \binom{2m + n - k}{2m}
$$
입니다. 오른쪽은 $\Bigl(\frac{(m + 1)^{\overline{n}}}{n!}\Bigr)^2$이므로
$$
\begin{aligned}
&\sum_{k=0}^{n} \binom{m}{k}^2 \binom{2m + n - k}{2m} \\
&\quad = \binom{m + n}{m}^2
\end{aligned}
$$
입니다. $m = 1$, $n = 2$이면 왼쪽은 $6 + 3 + 0 = 9$이고 오른쪽은 $3^2 = 9$입니다.
:::

:::counterexample[$c + d = 1 + a + b - n$이 아니면 공식이 맞지 않을 수 있다]
$n = 1$, $a = b = 1$, $c = 3$이면 (2)의 $d$는 $-1$이고, 왼쪽은 $1 + \frac{(-1) \cdot 1 \cdot 1}{3 \cdot (-1)} = \frac{4}{3}$, 오른쪽은 $\frac{2 \cdot 2}{3 \cdot 1} = \frac{4}{3}$입니다. $d$를 $2$로 바꾸면 왼쪽은 $1 - \frac{1}{6} = \frac{5}{6}$이 되어 오른쪽과 다릅니다.
:::

## 확인 질문

:::check[$c = b$인 경우]
$b \in P$이고 $c = b$, $n \ge 1$일 때 (1)은 무엇을 말합니까?

**답.** 오른쪽은 $0^{\overline{n}} = 0$을 인수로 가지므로 $0$입니다. 왼쪽은 $b^{\overline{k}}$이 약분되어
$$
\sum_{k=0}^{n} \frac{a^{\overline{k}}}{k!}\,\frac{(-a)^{\overline{n-k}}}{(n - k)!} = 0
$$
입니다. [[gauss-summation-theorem|가우스의 합 공식]]의 (3)에서 $x = a$, $y = -a$로 둔 것과 같습니다.
:::

:::check[$(c - a - b)^{\overline{n}} = 0$인 경우]
$c = a + b \in P$이고 $n \ge 1$이면 (2)를 쓸 수 없습니다. 이때 (1)은 어떤 등식이 됩니까?

**답.** $0^{\overline{n-k}}$은 $k < n$이면 $0$이고 $k = n$이면 $1$이므로 왼쪽에는 $k = n$인 항 $\frac{a^{\overline{n}}\,b^{\overline{n}}}{c^{\overline{n}}\,n!}$만 남습니다. 오른쪽은 $c - a = b$, $c - b = a$이므로 같은 수입니다. 곧 (1)은 양변이 처음부터 같은 식입니다.
:::
