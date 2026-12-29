---
title: q-이항급수의 합 공식
title_en: The q-Binomial Series
aliases: ["q-이항급수", "무한한 q-이항정리", "q-binomial series", "Cauchy's q-binomial theorem", "infinite q-binomial theorem"]
kind: theorem
field: combinatorics
msc: ["33D15", "05A30"]
level: undergrad
summary: "계수가 두 q-포흐하머 기호의 몫인 급수의 합이 두 무한곱의 몫이라는 등식을 형식적 멱급수환에서 증명한다. 오일러의 두 q-급수를 곱하고 q-이항정리로 묶는다. 두 원소를 나란히 쓴 꼴도 함께 진술해 나누지 않고 쓸 수 있게 한다."
requires: [ring, formal-power-series, summable-family-of-power-series, product-over-a-finite-set-in-a-commutative-ring, q-shifted-factorial, q-binomial-coefficient, q-binomial-theorem, q-binomial-product-formula, euler-q-exponential-identities]
proof: full
sources:
  - ref: gasper-q-series-lecture-notes
    loc: "1.2 The q-binomial theorem, (1.2.3)–(1.2.8), pp. 2–3, (1.2.11)–(1.2.17), pp. 4–5; 1.3 Related formulas, (1.3.1), p. 5, (1.3.6), (1.3.8), p. 6"
    checked: original
    note: "(2)가 (1.2.8)이다. 출처의 z 가 이 항목의 zq 이고, 출처는 |z| < 1, |q| < 1 인 수렴하는 급수로 진술한다. 출처는 이 공식을 q-binomial theorem 이라 부르고 'derived by Cauchy [1843] and Heine [1847]'라고 적는다. 이 사이트에서 'q-이항정리'는 유한한 곱의 등식의 이름이다. 출처의 증명은 급수가 만족하는 함수 방정식을 되풀이해 쓰는 것이고, 하이네의 증명과 멱급수의 계수를 구하는 증명도 적는다. 이 항목은 오일러의 두 q-급수를 곱한다. (1.2.11)은 a 가 q 의 음의 거듭제곱이어서 급수가 끝나는 경우이고, (3)은 같은 일을 음의 거듭제곱 없이 적은 것이다. 반례 '$a$에 $q$의 음의 거듭제곱 넣기'가 말하는 것이 이 경우이다. (1.3.1)은 이 급수 둘의 곱을 급수 하나로 쓴 등식이고, 확인 질문 '(2)를 두 번 써서 $\\frac{(abzq; q)_{\\infty}}{(zq; q)_{\\infty}}$를 두 급수의 곱으로 쓰면?'이 그 유도이다. (1.3.6)과 (1.3.8)은 a = 0 인 경우와, z 를 −z/a 로 바꾸고 a 를 무한대로 보내는 경우이다. 예시 '한 원소가 $0$인 경우'가 이 둘에 해당하며, (1)에서는 극한 없이 0 을 넣는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.5 (b), p. 554"
    checked: original
    note: "예시 '$a = q^n$인 경우'의 전개를 부정원이 z, q 둘인 형식적 멱급수환에서 증명하라는 문제이다. 출처의 z 가 이 항목의 zq 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $(a; q)_m$과 $(a; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이며, $\prod_{i=0}^{m-1}$은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이다($m = 0$이면 빈 곱 $1$이다). $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다. $x, y, a, z \in R[[{q}]]$라 하자. $yq$와 $zq$의 상수항이 $0$이므로 아래의 분모는 모두 가역이다. 다음이 성립하고, 나오는 족은 모두 합산 가능하다.

1. (두 원소의 꼴)
   $$
   \begin{aligned}
   &\sum_{m \ge 0} \frac{q^m}{(q; q)_m} \prod_{i=0}^{m-1} (y - xq^i) \\
   &\quad = \frac{(xq; q)_{\infty}}{(yq; q)_{\infty}}
   \end{aligned}
   $$
2. (q-이항급수)
   $$
   \sum_{m \ge 0} \frac{(a; q)_m}{(q; q)_m}\, z^m q^m = \frac{(azq; q)_{\infty}}{(zq; q)_{\infty}}
   $$
3. (끝나는 급수) $n \ge 0$이 정수이면
   $$
   \begin{aligned}
   &\sum_{m=0}^{n} \frac{q^m}{(q; q)_m} \prod_{i=0}^{m-1} (xq^n - xq^i) \\
   &\quad = (xq; q)_n
   \end{aligned}
   $$
   이다.
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings), and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Infinite sums are sums of summable families of power series, $(a; q)_m$ and $(a; q)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol, and $\prod_{i=0}^{m-1}$ is a product over a finite set with values in a commutative ring (for $m = 0$ it is the empty product $1$). $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$. Let $x, y, a, z \in R[[{q}]]$. Since the constant terms of $yq$ and $zq$ are $0$, all denominators below are units. The following hold, and all families that occur are summable.

1. (The form with two elements)
   $$
   \begin{aligned}
   &\sum_{m \ge 0} \frac{q^m}{(q; q)_m} \prod_{i=0}^{m-1} (y - xq^i) \\
   &\quad = \frac{(xq; q)_{\infty}}{(yq; q)_{\infty}}
   \end{aligned}
   $$
2. (The $q$-binomial series)
   $$
   \sum_{m \ge 0} \frac{(a; q)_m}{(q; q)_m}\, z^m q^m = \frac{(azq; q)_{\infty}}{(zq; q)_{\infty}}
   $$
3. (The terminating series) If $n \ge 0$ is an integer, then
   $$
   \begin{aligned}
   &\sum_{m=0}^{n} \frac{q^m}{(q; q)_m} \prod_{i=0}^{m-1} (xq^n - xq^i) \\
   &\quad = (xq; q)_n.
   \end{aligned}
   $$
:::

## 직관

[[euler-q-exponential-identities|오일러의 두 q-급수]]는 $\frac{1}{(yq; q)_{\infty}}$과 $(xq; q)_{\infty}$를 따로 펼친 등식입니다. 둘을 곱한 $\frac{(xq; q)_{\infty}}{(yq; q)_{\infty}}$도 펼칠 수 있을 것입니다. $x$와 $y$의 거듭제곱의 지수를 더한 것이 $m$인 항끼리 모으면 $y^{m-k}(-x)^k$에 q-이항계수와 $q$의 거듭제곱이 붙은 합이 생기고, 그것이 바로 [[q-binomial-theorem|q-이항정리]]로 펼친 곱 $(y - x)(y - xq) \cdots (y - xq^{m-1})$입니다.

$y = z$, $x = az$로 두면 이 곱이 $z^m (a; q)_m$이 되어 흔히 보는 꼴 (2)가 됩니다. (1)은 $x$가 $y$의 배수가 아니어도 쓸 수 있습니다. 뒤에서 $x$와 $y$가 서로를 나누지 않는 경우에 이 꼴을 씁니다.

(3)은 곱 속의 인수 하나가 $0$이 되어 급수가 저절로 끝나는 경우입니다.

## 증명

:::idea
두 급수의 곱을 번호의 쌍 $(j, k)$에 걸친 합으로 쓰고 $m = j + k$로 묶는다.
:::

:::hint
$j = m - k$이면 $q$의 지수는 $(m - k) + k(k+1)/2 = m + k(k-1)/2$이다.
:::

:::proof
**1의 증명.** [[euler-q-exponential-identities|오일러의 두 q-급수]]의 (1)을 $y$에, (3)을 $x$에 쓰면
$$
\begin{aligned}
\frac{1}{(yq; q)_{\infty}} &= \sum_{j \ge 0} \frac{y^j q^j}{(q; q)_j}, \\
(xq; q)_{\infty} &= \sum_{k \ge 0} \frac{(-x)^k q^{k(k+1)/2}}{(q; q)_k}
\end{aligned}
$$
이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)에 의해 두 합의 곱은 $j, k \ge 0$인 쌍 $(j, k)$ 전체에 걸친, 항의 곱의 합이다. 이것을 $m = j + k$의 값으로 묶는다(같은 항목의 (4)). $m$을 고정하면 쌍은 $0 \le k \le m$인 $(m - k, k)$이고 유한 개이다. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\frac{1}{(q; q)_{m-k}\, (q; q)_k} \\
&\quad = \frac{1}{(q; q)_m} \genfrac{[}{]}{0pt}{}{m}{k}_{q}
\end{aligned}
$$
이고($\genfrac{[}{]}{0pt}{}{m}{k}_{q}$는 [[q-binomial-coefficient|q-이항계수]]의 값이다) $(m - k) + k(k+1)/2 = m + k(k-1)/2$이므로, $m$에 해당하는 묶음의 합은
$$
\begin{aligned}
&\frac{q^m}{(q; q)_m} \sum_{k=0}^{m} q^{k(k-1)/2} \\
&\qquad \cdot \genfrac{[}{]}{0pt}{}{m}{k}_{q} (-x)^k y^{m-k}
\end{aligned}
$$
이다. [[q-binomial-theorem|q-이항정리]]의 (1)을 환 $R[[{q}]]$에서 $Q = q$와 두 원소 $-x$, $y$에 쓰면 안의 합은 $\prod_{i=0}^{m-1} (y - xq^i)$이다. 묶음의 합들의 족은 합산 가능하고 그 합은 처음의 곱과 같으므로 (1)이다.

**2의 증명.** (1)에 $y = z$, $x = az$를 넣는다. $z - azq^i = z(1 - aq^i)$이므로 $\prod_{i=0}^{m-1} (z - azq^i) = z^m (a; q)_m$이다.

**3의 증명.** (1)에 $y = xq^n$을 넣는다. $m > n$이면 $i = n$인 인수가 $xq^n - xq^n = 0$이므로 항이 $0$이고, 왼쪽은 $0 \le m \le n$에 걸친 합이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해 $(xq; q)_{\infty} = (xq; q)_n (xq^{n+1}; q)_{\infty}$이므로 오른쪽은 $(xq; q)_n$이다.
:::

## 예시와 반례

:::example[한 원소가 $0$인 경우]
(1)에 $x = 0$을 넣으면 $\prod_{i=0}^{m-1} (y - 0) = y^m$이므로 오일러의 두 q-급수의 (1)입니다. $y = 0$을 넣으면 $\prod_{i=0}^{m-1} (-xq^i) = (-x)^m q^{m(m-1)/2}$이므로 같은 항목의 (3)입니다. (2)는 $x$가 $az$ 꼴이고 $y = z$인 경우이므로 $a = 0$으로 앞의 것을 줍니다. 뒤의 것은 $z = 0$이어서 $x \ne 0$이면 $x = az$ 꼴이 아닙니다.
:::

:::example[$a = q^n$인 경우]
$n \ge 1$이 정수이고 $a = q^n$이면 (2)의 오른쪽은 $\frac{(zq^{n+1}; q)_{\infty}}{(zq; q)_{\infty}} = \frac{1}{(zq; q)_n}$입니다. 왼쪽의 계수 $\frac{(q^n; q)_m}{(q; q)_m}$은 $\genfrac{[}{]}{0pt}{}{n+m-1}{m}_{q}$이고, 이것은 q-이항정리의 (4)에서 얻는 전개입니다. $n = 1$이면 $\sum_{m \ge 0} z^m q^m = \frac{1}{1 - zq}$입니다.
:::

:::example[$y = 1$, $x = -1$인 경우]
(1)은 $\sum_{m \ge 0} \frac{(-1; q)_m}{(q; q)_m} q^m = \frac{(-q; q)_{\infty}}{(q; q)_{\infty}}$입니다. 왼쪽에서 $2$차 계수를 셉니다. $m = 1$인 항 $\frac{2q}{1 - q}$가 $2$를, $m = 2$인 항 $\frac{2(1 + q)q^2}{(1 - q)(1 - q^2)}$이 $2$를 내므로 $4$입니다. 오른쪽은 $(1 + q + q^2 + \cdots)(1 + q + 2q^2 + \cdots)$이므로 $2$차 계수는 $2 + 1 + 1 = 4$입니다.
:::

:::counterexample[$a$에 $q$의 음의 거듭제곱 넣기]
수렴하는 급수로 쓴 책에서는 (2)의 $a$에 $q^{-n}$을 넣어 끝나는 급수를 만들기도 합니다. $q$는 $R[[{q}]]$의 가역원이 아니므로 여기서는 $q^{-n}$이라는 원소가 없습니다. (3)은 (1)의 $y$에 $xq^n$을 넣어 이 문제를 피합니다. $n = 1$이면 (3)은 $1 + \frac{q}{1 - q}(xq - x) = 1 - xq$입니다.
:::

## 확인 질문

:::check[$x = y$이면 (1)은 무엇을 말하는가?]
오른쪽은 $1$입니다. 왼쪽에서 $m \ge 1$이면 $i = 0$인 인수가 $y - y = 0$이므로 $m = 0$인 항 $1$만 남습니다. (2)에서 $a = 1$로 둔 경우와 같습니다.
:::

:::check[(2)를 두 번 써서 $\frac{(abzq; q)_{\infty}}{(zq; q)_{\infty}}$를 두 급수의 곱으로 쓰면?]
이 몫은 $\frac{(azq; q)_{\infty}}{(zq; q)_{\infty}}$와 $\frac{(abzq; q)_{\infty}}{(azq; q)_{\infty}}$의 곱입니다. 앞의 것은 (2) 그대로이고, 뒤의 것은 (2)의 $a$에 $b$를, $z$에 $az$를 넣은 것입니다. 따라서 $\sum_{m \ge 0} \frac{(a; q)_m}{(q; q)_m} z^m q^m$과 $\sum_{m \ge 0} \frac{(b; q)_m}{(q; q)_m} a^m z^m q^m$의 곱입니다.
:::
