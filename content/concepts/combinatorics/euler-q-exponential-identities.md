---
title: 오일러의 두 q-급수
title_en: Euler's Two q-Series
aliases: ["q-지수함수의 등식", "오일러의 등식", "Euler's identities", "q-exponential identities", "q-exponential function"]
kind: theorem
field: combinatorics
msc: ["05A30", "33D15", "05A17"]
level: undergrad
summary: "무한곱 ∏(1 − zqⁱ)의 역원과 무한곱 ∏(1 + zqⁱ)을 z의 거듭제곱에 따라 펼친 두 급수를 형식적 멱급수의 등식으로 증명한다. q-이항정리의 유한한 등식을 먼저 쓰고 항마다 계수별 극한을 취한다."
requires: [ring, formal-power-series, summable-family-of-power-series, q-shifted-factorial, q-binomial-coefficient, q-binomial-theorem, limits-of-q-binomial-coefficients, coefficientwise-limit, partitions-with-bounded-length, partition-generating-function, euler-pentagonal-number-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.11 (a), (b), p. 555"
    checked: original
    note: "(a)가 (2), (b)가 (1)이다. 출처는 정수 계수이고 부정원이 z, q 둘인 형식적 멱급수환에서 두 등식을 증명하라는 문제로 낸다. 이 항목은 부정원이 q 하나인 멱급수환에서 z 를 그 환의 원소로 두고 진술한다."
  - ref: gasper-q-series-lecture-notes
    loc: "1.3 Related formulas, (1.3.5), (1.3.6), (1.3.8), p. 6"
    checked: original
    note: "출처는 (1)과 (2)의 급수에 해당하는 것을 지수함수의 두 q-유사 e_q(z), E_q(z)라 하고, 수렴하는 급수의 등식 e_q(z) = 1/(z; q)_∞ (|z| < 1)과 E_q(z) = (−z; q)_∞ 를 적는다. 출처의 z 가 이 항목의 zq 이다. 출처는 q-이항급수의 합 공식 (1.2.8)에서 a = 0 으로 두는 것과, z 를 −z/a 로 바꾸고 a 를 무한대로 보내는 것으로 두 식을 얻는다. (3)의 마지막 등식에 해당하는 e_q(z)E_q(−z) = 1 도 같은 쪽에 있다."
  - ref: afp-partitions-and-q-series
    loc: "qbinomial_theorem_inf, Combinatorial_Q_Analogues/Q_Binomial_Identities.thy:72"
    checked: original
    note: "(2)에 해당하는 등식을 |q| < 1 인 수렴하는 급수로 적은 정리이다. 분모를 q-계승과 1 − q 의 거듭제곱의 곱으로 쓴다. 형식 증명도 q-이항정리에서 n 을 무한대로 보내고, 극한과 합의 순서는 태너리의 정리로 바꾼다."
  - ref: cohen-introduction-modular-forms
    loc: "3.7 Product Expansions and the Dedekind Eta Function, Exercise 3.30, 1, 3, pp. 24–25"
    checked: original
    note: "1 이 (3), 3 이 (1)이다. 출처는 1 에서 무한곱을 a 의 멱급수로 전개하고 a 를 aq 로 바꾸었을 때의 함수 방정식으로 계수를 구하게 한다. a 를 1, −1, −1/q, q^{1/2}, −q^{1/2} 으로 두어 얻는 등식도 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$은 단위원을 갖는 가환환([[ring|환]]의 뜻)이고, $R[[{q}]]$는 부정원을 $q$로 쓴 [[formal-power-series|형식적 멱급수환]]이다. 무한합은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 합이고, $(q; q)_k$와 $(a; q)_{\infty}$는 [[q-shifted-factorial|q-포흐하머 기호]]의 것이다. $\frac{g}{f}$는 가역인 $f$에 대하여 $g f^{-1}$이다. $z \in R[[{q}]]$라 하자. $zq$의 상수항이 $0$이므로 $(q; q)_k$와 $(zq; q)_{\infty}$는 가역이다. 다음이 성립하고, 나오는 족은 모두 합산 가능하다.

1. (곱의 역원)
   $$
   \sum_{k \ge 0} \frac{z^k q^k}{(q; q)_k} = \frac{1}{(zq; q)_{\infty}}
   $$
2. (곱)
   $$
   \sum_{k \ge 0} \frac{z^k q^{k(k+1)/2}}{(q; q)_k} = (-zq; q)_{\infty}
   $$
3. (부호가 번갈아 붙는 꼴)
   $$
   \sum_{k \ge 0} \frac{(-1)^k z^k q^{k(k+1)/2}}{(q; q)_k} = (zq; q)_{\infty}
   $$
   이다. 따라서 이 급수와 (1)의 급수의 곱은 $1$이다.
:::

:::english
$R$ is a commutative ring with unity (in the sense of the entry on rings), and $R[[{q}]]$ is the ring of formal power series with the indeterminate written $q$. Infinite sums are sums of summable families of power series, and $(q; q)_k$ and $(a; q)_{\infty}$ are as in the entry on the $q$-Pochhammer symbol. $\frac{g}{f}$ means $g f^{-1}$ for a unit $f$. Let $z \in R[[{q}]]$. Since the constant term of $zq$ is $0$, $(q; q)_k$ and $(zq; q)_{\infty}$ are units. The following hold, and all families that occur are summable.

1. (The inverse of the product)
   $$
   \sum_{k \ge 0} \frac{z^k q^k}{(q; q)_k} = \frac{1}{(zq; q)_{\infty}}
   $$
2. (The product)
   $$
   \sum_{k \ge 0} \frac{z^k q^{k(k+1)/2}}{(q; q)_k} = (-zq; q)_{\infty}
   $$
3. (The form with alternating signs) We have
   $$
   \sum_{k \ge 0} \frac{(-1)^k z^k q^{k(k+1)/2}}{(q; q)_k} = (zq; q)_{\infty}.
   $$
   Hence the product of this series and the series in (1) is $1$.
:::

## 직관

$z$가 $R$의 원소일 때 두 등식은 분할을 길이로 나누어 센 것입니다. $\frac{1}{(zq; q)_{\infty}}$에서 $z$는 항을 하나 쓸 때마다 하나씩 곱해지므로, $z^k$에 곱해진 부분은 길이가 $k$인 분할을 셉니다. 그 생성함수가 $\frac{q^k}{(q; q)_k}$입니다. $(-zq; q)_{\infty}$에서는 같은 항을 두 번 쓸 수 없으므로 $z^k$에 곱해진 부분이 항이 서로 다르고 길이가 $k$인 분할을 셉니다. 이때 항은 가장 작아도 $1, 2, \dots, k$이므로 생성함수는 $\frac{q^k}{(q; q)_k}$ 대신 $\frac{q^{k(k+1)/2}}{(q; q)_k}$입니다.

아래의 증명은 분할을 쓰지 않고 [[q-binomial-theorem|q-이항정리]]에서 출발합니다. 인수가 $n$개인 유한한 곱을 q-이항계수로 펼친 다음 $n$을 키우면, q-이항계수 자리에 $\frac{1}{(q; q)_k}$가 남습니다. 이 길에서는 $z$ 자리에 $q$가 들어 있는 멱급수를 넣어도 됩니다.

$k(k+1)/2$는 $k$보다 빨리 커집니다. $10$차까지의 계수를 구하려면 (1)에서는 $k \le 10$인 항이 모두 필요할 수 있지만 (2)에서는 $k \le 4$인 항이면 됩니다.

## 증명

:::idea
유한한 등식의 $k$번째 항은 $n$이 커질 때 급수의 $k$번째 항으로 계수별로 수렴한다. 항마다 $q^k$이 곱해져 있어서, 정해진 차수까지는 $n$과 상관없이 처음 몇 항만 영향을 준다.
:::

:::hint
(1)에는 유한한 곱의 역원을 펼친 등식을 쓴다. 그 등식의 q-이항계수는 $\genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q}$이다.
:::

:::proof
q-이항계수의 값 $\genfrac{[}{]}{0pt}{}{n}{k}_{q}$는 [[q-binomial-coefficient|q-이항계수]]의 것이고, 극한은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이다.

**1의 증명.** $n \ge 1$인 정수마다 q-이항정리의 (4)의 (ii), (iii)을 $u = zq$에 쓰면
$$
\begin{aligned}
&\sum_{k \ge 0} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} z^k q^k \\
&\quad = (zq; q)_n^{-1}
\end{aligned}
$$
이다. 왼쪽의 $k$번째 항을 $f_{n,k}$라 하고 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (7)을 쓴다.

(가) $k = 0$이면 모든 $n$에서 $f_{n,0} = 1$이고 $(q; q)_0 = 1$이다. $k \ge 1$이면 $n + k - 1 \ge n$이므로, [[limits-of-q-binomial-coefficients|q-이항계수의 계수별 극한]]의 (2)의 (i)과 계수별 극한의 (3)의 (ii)에 의해 $\lim_{n \to \infty} \genfrac{[}{]}{0pt}{}{n+k-1}{k}_{q} = \frac{1}{(q; q)_k}$이다. $z^k q^k$을 곱하면(계수별 극한의 (4)) $\lim_{n \to \infty} f_{n,k} = \frac{z^k q^k}{(q; q)_k}$이다.

(나) $N \ge 0$이 정수이면 $E = \{0, 1, \dots, N\}$으로 둔다. $k > N$이면 $f_{n,k}$는 $q^k$의 배수이므로 모든 $n$에서 $N$차까지의 계수가 $0$이다([[formal-power-series|형식적 멱급수환]]의 (4)).

그러므로 급수는 합산 가능하고 왼쪽은 $\sum_{k \ge 0} \frac{z^k q^k}{(q; q)_k}$로 수렴한다. $zq$의 상수항이 $0$이므로 $(zq; q)_n$은 모두 가역이고, [[q-shifted-factorial|q-포흐하머 기호]]의 (2), (3)과 계수별 극한의 (5)에 의해 오른쪽은 $(zq; q)_{\infty}^{-1}$로 수렴한다. 극한은 하나뿐이므로 (1)이다.

**2의 증명.** $n \ge 0$인 정수마다 q-이항정리의 (2)의 첫 등식을 환 $R[[{q}]]$에서 $x = zq$, $Q = q$에 쓴다. $k(k-1)/2 + k = k(k+1)/2$이고 $k > n$이면 q-이항계수가 $0$이므로
$$
\begin{aligned}
&(-zq; q)_n \\
&\quad = \sum_{k \ge 0} q^{k(k+1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{q} z^k
\end{aligned}
$$
이다. 오른쪽에 다시 합산 가능한 족의 (7)을 쓴다. $k$를 고정하면 $n \to \infty$일 때 $k$번째 항은 $\frac{z^k q^{k(k+1)/2}}{(q; q)_k}$로 수렴하고, $k(k+1)/2 \ge k$이므로 $k > N$인 항은 모든 $n$에서 $N$차까지의 계수가 $0$이다. 따라서 오른쪽은 (2)의 급수로 수렴한다. 왼쪽은 q-포흐하머 기호의 (2)에 의해 $(-zq; q)_{\infty}$로 수렴한다.

**3의 증명.** (2)의 $z$에 $-z$를 넣는다. $(-z)^k = (-1)^k z^k$이다. (1)의 급수는 $(zq; q)_{\infty}$의 역원이므로 곱은 $1$이다.
:::

## 예시와 반례

:::example[$z = 1$로 분할의 개수를 세기]
(1)은 $\frac{1}{(q; q)_{\infty}} = 1 + \frac{q}{(q; q)_1} + \frac{q^2}{(q; q)_2} + \cdots$이 됩니다. $4$차 계수를 보면 $k = 1, 2, 3, 4$인 항이 차례로 $1, 2, 1, 1$을 내고 $k \ge 5$인 항은 $0$을 냅니다. 더하면 $\operatorname{pt}(4) = 5$입니다. $4$의 분할 가운데 길이가 $1, 2, 3, 4$인 것의 개수가 차례로 $1, 2, 1, 1$이기도 합니다([[partitions-with-bounded-length|길이를 제한한 분할]]의 (2)).
:::

:::example[$z = 1$인 (3)과 오각수 정리]
$(q; q)_{\infty} = \sum_{k \ge 0} \frac{(-1)^k q^{k(k+1)/2}}{(q; q)_k}$입니다. $5$차 계수는 $k = 1$에서 $-1$, $k = 2$에서 $\frac{q^3}{(1-q)(1-q^2)}$의 $5$차 계수 $2$이고, $k = 3$부터는 $q^6$의 배수이므로 $0$입니다. 합은 $1$입니다. [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 $1 - q - q^2 + q^5 + q^7 - \cdots$에서 $q^5$의 계수와 같습니다.
:::

:::example[$z$ 자리에 $q$ 넣기]
$z = q$도 $R[[{q}]]$의 원소이므로 (1)에 넣을 수 있습니다. $\sum_{k \ge 0} \frac{q^{2k}}{(q; q)_k} = \frac{1}{(q^2; q)_{\infty}}$이고, 오른쪽은 $1$인 항이 없는 분할의 생성함수입니다([[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (i)).
:::

:::counterexample[$q^k$을 뺀 급수]
(1)의 $zq$를 새 글자로 바꾸어 $\sum_{k \ge 0} \frac{x^k}{(q; q)_k} = \frac{1}{(x; q)_{\infty}}$로 적고 $x = 1$을 넣으면 뜻을 잃습니다. 왼쪽은 모든 항의 상수항이 $1$이어서 합산 가능하지 않고, 오른쪽은 $(1; q)_{\infty} = 0$이어서 역원이 없습니다. 상수항이 $0$인 $x$는 $x = zq$로 쓸 수 있으므로 문제가 없습니다.
:::

## 확인 질문

:::check[$z = 0$이면 세 등식은 무엇이 되는가?]
$z^0 = 1$이고 $k \ge 1$이면 $z^k = 0$이므로 급수는 $k = 0$인 항 $1$만 남습니다. 무한곱도 인수가 모두 $1$이므로 $1$입니다. 세 등식 모두 $1 = 1$입니다.
:::

:::check[(2)의 등식에서 $z = 1$, $4$차 계수를 세면 어떤 분할이 나오는가?]
$k = 1$인 항 $\frac{q}{1 - q}$가 $1$, $k = 2$인 항 $\frac{q^3}{(1-q)(1-q^2)}$이 $1$을 냅니다. $k = 3$인 항은 $q^6$의 배수입니다. 합 $2$는 항이 서로 다른 $4$의 분할 $(4)$, $(3, 1)$의 개수입니다. $(4)$는 길이가 $1$이고 $(3, 1)$은 길이가 $2$입니다.
:::
